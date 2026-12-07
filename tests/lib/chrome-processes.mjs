// Chrome's processes and its own log, for the error of a page that gave no answer (tests/lib/no-answer.mjs): the kind
// of each process, whether it runs or waits, and how much processor time it has used. On Linux (GitHub's runners) from
// /proc, which also says where the kernel holds a waiting process; elsewhere from ps.

import { execFileSync } from 'node:child_process';
import { readdirSync, readFileSync } from 'node:fs';

/** Clock ticks per second in /proc/<pid>/stat: 100 on every Linux that GitHub runs. */
const TICKS = 100;
/** A renderer that used at least this share of the time is busy: layout, drawing or a script that does not end. */
const BUSY_SHARE = 0.5;

const STATES = { R: 'running', S: 'waiting', I: 'waiting', D: 'waiting for the disk', U: 'waiting for the disk', T: 'stopped', t: 'stopped', Z: 'ended' };

const read = (file) => { try { return readFileSync(file, 'utf8'); } catch { return null; } };

/** Linux: every process from /proc. */
function fromProc() {
  const found = [];
  for (const name of readdirSync('/proc')) {
    if (!/^\d+$/.test(name)) continue;
    const stat = read(`/proc/${name}/stat`);
    if (!stat) continue;
    // "pid (name) state ppid … utime stime …"; the name may hold spaces and brackets, so the fields start after the last ")".
    const fields = stat.slice(stat.lastIndexOf(')') + 2).split(' ');
    const waits = (read(`/proc/${name}/wchan`) || '').trim();
    found.push({
      pid: Number(name),
      parent: Number(fields[1]),
      state: fields[0],
      cpu: (Number(fields[11]) + Number(fields[12])) / TICKS,
      command: (read(`/proc/${name}/cmdline`) || '').split('\0').join(' '),
      waits: waits && waits !== '0' ? waits : '',
    });
  }
  return found;
}

/** "1-02:03:04.56", "02:03.45" or "0:01.23" as seconds. */
function seconds(time) {
  const [days, rest] = time.includes('-') ? time.split('-') : ['0', time];
  return Number(days) * 86400 + rest.split(':').reduce((total, part) => total * 60 + Number(part), 0);
}

/** macOS and others: every process from ps. */
function fromPs() {
  return execFileSync('ps', ['-ax', '-o', 'pid=,ppid=,state=,time=,command='], { encoding: 'utf8', maxBuffer: 1 << 24 })
    .trim().split('\n')
    .map((line) => line.trim().match(/^(\d+)\s+(\d+)\s+(\S+)\s+(\S+)\s+(.*)$/))
    .filter(Boolean)
    .map(([, pid, parent, state, time, command]) => ({ pid: Number(pid), parent: Number(parent), state: state[0], cpu: seconds(time), command, waits: '' }));
}

/** Chrome's processes: the one with `rootPid` and all under it, as { pid, kind, state, cpu (seconds), waits }. */
export function chromeProcesses(rootPid) {
  const all = process.platform === 'linux' ? fromProc() : fromPs();
  const ours = new Set([rootPid]);
  for (let grew = true; grew;) {
    grew = false;
    for (const { pid, parent } of all) if (!ours.has(pid) && ours.has(parent)) { ours.add(pid); grew = true; }
  }
  return all.filter(({ pid }) => ours.has(pid)).map(({ pid, state, cpu, command, waits }) => ({
    pid, state, cpu, waits,
    kind: pid === rootPid ? 'browser' : (command.match(/--type=([\w-]+)/)?.[1] || 'other'),
  }));
}

/**
 * What Chrome's processes did between two looks `ms` apart: { busy, text }. busy: a renderer used at least half of the
 * time, so a page is working (layout, drawing or a script that does not end) and not waiting for Chrome or the machine.
 */
export function betweenLooks(first, second, ms) {
  const before = new Map(first.map((found) => [found.pid, found]));
  const seen = second.filter(({ pid }) => before.has(pid)).map((found) => ({ ...found, used: Math.max(0, found.cpu - before.get(found.pid).cpu) }));
  const busy = seen.some(({ kind, used }) => kind === 'renderer' && used >= (BUSY_SHARE * ms) / 1000);
  const text = seen
    .filter(({ kind }) => kind !== 'zygote' && kind !== 'crashpad-handler')
    .map(({ kind, pid, state, waits, used }) => `${kind} ${pid} ${STATES[state] || state}${waits ? ` in ${waits}` : ''}, ${used.toFixed(2)} s`)
    .join('; ');
  return { busy, text: `Processor time of Chrome's processes in ${(ms / 1000).toFixed(1)} s: ${text || 'none of them could be read'}.` };
}

/**
 * The lines Chrome wrote to its own log (its stderr, kept in a file: tests/lib/chrome.mjs) in the last `seconds`: at most
 * 12, each cut short. A line starts "[pid:thread:MMDD/HHMMSS.micro:LEVEL:file(line)]", in the machine's local time.
 */
export function recentLog(file, seconds = 120) {
  const now = new Date();
  const today = now.getHours() * 3600 + now.getMinutes() * 60 + now.getSeconds();
  return (read(file) || '').split('\n').filter((line) => {
    const time = line.match(/^\[\d+:\d+:\d{4}\/(\d{2})(\d{2})(\d{2})\.\d+:/);
    return time && (today - (Number(time[1]) * 3600 + Number(time[2]) * 60 + Number(time[3])) + 86400) % 86400 <= seconds;
  }).slice(-12).map((line) => line.slice(0, 220));
}
