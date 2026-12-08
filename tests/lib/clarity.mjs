// What Clarity's real script sends, read from Chrome's own report of each request (nothing is added to the page).
// An upload is a POST to …/collect with `{ e: envelope, a: [events], p: [events] }`; an event is [time, type, …], the
// time in ms on Clarity's own clock. The regular upload is gzipped; the last one, sent by clarity('stop'), is plain
// and has 1 at place 9 of its envelope. Used by tests/live/services.test.mjs; tests/unit/clarity-uploads.test.mjs
// holds the rule to examples.

import { gunzipSync } from 'node:zlib';
import { isClarityHost } from './analytics.mjs';

const END_AT = 9; // the envelope's "end" flag
const CLICK = 9;
const QUOTE = 140; // characters of an event that a failure message quotes
// Clarity's closing records, written by its stop from what it had counted until then: Metric, Dimension (the hosts
// the page had asked, such as Clarity's own upload server), Baseline, Variable, Summary. They carry the time of the
// stop, a millisecond or more after the click. The site stops Clarity in the same task as the click
// (tests/browser/consent-choice), so nothing of the visitor's can lie between. Nothing else may be that late.
const CLOSING = [0, 1, 4, 34, 36];
// Clarity's own exception when its stop catches one of its uploads. The upload waits for the compression of its
// payload and then reads `sequence` of an object that Clarity's stop has set to null meanwhile (clarity.js 0.8.82: the
// envelope's `stop:function(){an=null}`, then `Nr(c,l,an.sequence,n)` in the upload). The exception ends that upload
// before it is sent, so nothing recorded leaves. The site's scripts read no `sequence`. Seen once on GitHub's runner,
// on 8 Dec 2026, in a run where both rules about "Allow" and "Don't allow" held.
const STOPPED_UPLOAD = /^exception: (?:Uncaught \(in promise\) )?TypeError: Cannot read properties of null \(reading 'sequence'\)/;
/** True for that exception when every script its note names is Clarity's own; false for any other console note. */
export function isStoppedUpload(note) {
  const scripts = note.match(/https?:\/\/[^\s)]+/g) || [];
  return STOPPED_UPLOAD.test(note) && scripts.every((url) => isClarityHost(new URL(url).host));
}

/** After "Don't allow", the time in which Clarity's uploads may still leave (Vlad, 5 Dec 2026). */
export const UPLOADS_WITHIN_MS = 1000;

export const isUpload = (url) => isClarityHost(new URL(url).host) && new URL(url).pathname.endsWith('/collect');

function bytesOf(request) {
  if (request.postDataEntries) return Buffer.concat(request.postDataEntries.map((entry) => Buffer.from(entry.bytes || '', 'base64')));
  return request.postData === undefined ? null : Buffer.from(request.postData, 'utf8');
}

/** One upload as Chrome reports its request: `{ last, events: [{ time, type, text }] }`, or `{ unread: why }`. */
export function readUpload(request) {
  const bytes = bytesOf(request);
  if (!bytes) return { unread: 'Chrome reported no body' };
  try {
    const data = JSON.parse((bytes[0] === 0x1f && bytes[1] === 0x8b ? gunzipSync(bytes) : bytes).toString('utf8'));
    const events = [...(data.a || []), ...(data.p || [])].map((event) => ({ time: event[0], type: event[1], text: JSON.stringify(event).slice(0, QUOTE) }));
    const known = Array.isArray(data.e) && [0, 1].includes(data.e[END_AT]) && events.every((event) => Number.isFinite(event.time) && Number.isInteger(event.type));
    return known ? { last: data.e[END_AT] === 1, events } : { unread: 'not the format this test knows' };
  } catch (error) {
    return { unread: error.message };
  }
}

/** Keeps every upload of the page in `page.uploads`, each with how many moments (watchMoments) were noted before it. */
export function watchUploads(page) {
  page.uploads = [];
  page.on(({ method, params }) => {
    if (method !== 'Network.requestWillBeSent' || !isUpload(params.request.url)) return;
    page.uploads.push({ at: Date.now(), moments: page.moments.length, ...readUpload(params.request) });
  });
}

/** The uploads that left after a noted moment. */
export const uploadsSince = (page, moment) => page.uploads.filter((upload) => upload.moments > page.moments.indexOf(moment));

/** Events later than the click that the upload may not hold: any in a regular upload, all but the closing records in the last. */
const lateIn = (upload, clickAt) => upload.events.filter((event) => event.time > clickAt && !(upload.last && CLOSING.includes(event.type)));

/**
 * The rule after "Don't allow" (`answeredAt`, the test's clock): at most two uploads, within UPLOADS_WITHIN_MS: the
 * regular one, collected before the answer, and the last one. Neither holds an event recorded after the click on
 * "Don't allow", except Clarity's closing records in the last one. The click is the newest click of the last upload.
 * Returns what breaks the rule, in words; an empty list when it holds.
 */
export function brokenAfterAnswer(uploads, answeredAt) {
  const name = (upload) => `${upload.unread ? 'an' : upload.last ? 'the last' : 'a regular'} upload ${upload.at - answeredAt} ms after the answer`;
  const read = uploads.filter((upload) => !upload.unread);
  const last = read.filter((upload) => upload.last);
  const broken = uploads.filter((upload) => upload.unread).map((upload) => `${name(upload)} could not be read: ${upload.unread}`);
  if (uploads.length > 2 || last.length > 1 || read.length - last.length > 1) broken.push(`more than one regular and one last upload: ${uploads.map(name).join(', ')}`);
  broken.push(...uploads.filter((upload) => upload.at - answeredAt > UPLOADS_WITHIN_MS).map((upload) => `${name(upload)}, later than ${UPLOADS_WITHIN_MS} ms`));
  const clicks = last.flatMap((upload) => upload.events).filter((event) => event.type === CLICK).map((event) => event.time);
  if (read.length && !clicks.length) return [...broken, 'no last upload with the click on "Don\'t allow" in it, so no event can be placed before or after the answer'];
  const clickAt = Math.max(...clicks);
  for (const upload of read) {
    const late = lateIn(upload, clickAt).map((event) => `type ${event.type} ${event.time - clickAt} ms after the click ${event.text}`);
    if (late.length) broken.push(`${name(upload)} holds what was recorded after the click: ${late.join(', ')}`);
  }
  return broken;
}
