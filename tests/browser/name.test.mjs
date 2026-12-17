// The name VLAD FILON as Chrome draws it (docs/architecture.md, "The name"). The three elements that show the name
// take their own face first, VF Name: the variable Archivo with a dotted i, in one file. On the home page in both
// languages and on Paintings, in a laptop and a phone window: the face is loaded; the name takes exactly the room it
// takes in Archivo, so the face never moves the layout; the i has its dot, at 1 and at 2 pixels per point; when the
// font file does not arrive the name is drawn in Archivo with every box where it was; and, the direct proof, at
// 1000 px the name is as wide in both faces at five weights. The widths of VF Name are Archivo's own data, so the
// boxes are compared exactly on every system: a static file could not do that (at weight 800 macOS gives Archivo
// widths with fractions). Only the middle column of the I is read from the screenshots: the I is the one letter that
// differs. The markup and the style sheets: tests/static/name.test.mjs.

import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { startBrowser } from '../lib/browser.mjs';
import { readPng } from '../lib/png.mjs';
import { until } from '../lib/wait.mjs';

let browser;
before(async () => { browser = await startBrowser(); });
after(async () => { await browser?.close(); });

const WINDOWS = [[1440, 900], [390, 664]];
/** Which name elements a page shows. */
const PAGES = { '/': ['hero-name__title', 'home-footer__name'], '/uk/': ['hero-name__title', 'home-footer__name'], '/art.html': ['site-footer__home'] };
// The weight of each element, and the fewest rows of paper between the dot and the stem at 1 and at 2 pixels per
// point. The footers are 15 px: in Chrome on Linux Cowork measured 2 and 4 rows, of which one may be a soft edge row.
const ELEMENTS = {
  'hero-name__title': { weight: '900', band: { 1: 5, 2: 5 } },
  'home-footer__name': { weight: '800', band: { 1: 1, 2: 3 } },
  'site-footer__home': { weight: '800', band: { 1: 1, 2: 3 } },
};
const FILE = '/assets/fonts/vf-name/vf-name.woff2';
/** The one face of VF Name, as document.fonts tells it: its weights and its status. */
const LOADED = ['700 900 loaded'];
/** Boxes and widths are compared to this many px: less than Chrome's smallest layout step, 1/64 px. */
const CLOSE = 0.01;
/** The weights of the direct proof: the two the site uses, the ends of the face and two between. */
const WEIGHTS = [700, 750, 800, 850, 900];
/** A screenshot shows the letter when its ink and its paper are at least this far apart (of 765). */
const CONTRAST = 150;

/** In the page: the faces of VF Name that document.fonts holds, each as '<weights> <status>'. */
const FACES = `[...document.fonts].filter((face) => face.family.replace(/["']/g, '') === 'VF Name').map((face) => face.weight + ' ' + face.status)`;

// In the page: every name element, with `family` set on it first ('' leaves the page's own). Boxes are in page
// coordinates: the element, each box of its text, and the letter I.
const MEASURE = `async (family) => {
  const frames = () => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
  const box = (rect) => [rect.left + scrollX, rect.top + scrollY, rect.width, rect.height];
  const names = [];
  for (const element of document.querySelectorAll('${Object.keys(ELEMENTS).map((name) => `.${name}`).join(', ')}')) {
    element.style.fontFamily = family;
    const style = getComputedStyle(element);
    if (family) await document.fonts.load(style.fontWeight + ' ' + style.fontSize + ' ' + family, element.textContent);
    await document.fonts.ready;
    await frames();
    const text = document.createRange();
    text.selectNodeContents(element);
    const node = [...element.childNodes].find((child) => child.nodeType === Node.TEXT_NODE && child.data.includes('I'));
    const letter = document.createRange();
    letter.setStart(node, node.data.indexOf('I'));
    letter.setEnd(node, node.data.indexOf('I') + 1);
    names.push({ kind: element.classList[0], family: style.fontFamily, weight: style.fontWeight, text: element.innerText,
      boxes: [element.getBoundingClientRect(), ...text.getClientRects()].map(box), letter: box(letter.getBoundingClientRect()) });
  }
  return { names, faces: ${FACES} };
}`;
const measure = (page, family = '') => page.evaluate(`(${MEASURE})(${JSON.stringify(family)})`);

// In the page: "VLAD FILON" on one line at 1000 px, in a probe with the display role, at each weight: its width with
// the name's families and with Archivo alone. { faces, widths: { weight: [in VF Name, in Archivo] } }.
const WIDTHS = `async (weights) => {
  const probe = document.createElement('span');
  probe.className = 't-display';
  probe.textContent = 'VLAD FILON';
  probe.style.cssText = 'position: absolute; left: 0; top: 0; white-space: nowrap; font-size: 1000px; visibility: hidden';
  document.body.append(probe);
  const widths = {};
  for (const weight of weights) {
    probe.style.fontWeight = weight;
    widths[weight] = [];
    for (const family of ["'VF Name', Archivo", 'Archivo']) {
      probe.style.fontFamily = family;
      await document.fonts.load(weight + ' 1000px ' + family, probe.textContent);
      await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
      widths[weight].push(probe.getBoundingClientRect().width);
    }
  }
  probe.remove();
  return { widths, faces: ${FACES} };
}`;

/** The window's pixels per point, with its size kept. */
const pixelRatio = (page, [width, height], ratio) => page.send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: ratio, mobile: width < 900 });

/**
 * Down the middle column of the letter I of each name element, on a screenshot: how much of each row of pixels is
 * ink, from 0 (the paper above the letter) to 1. { kind: { rows, contrast } }.
 */
async function middleOfTheI(page, names) {
  const columns = {};
  for (const name of names) {
    await page.evaluate(`document.querySelector('.${name.kind}').scrollIntoView({ block: 'center' })`);
    await page.evaluate('new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)))');
    const [x, y, width, height] = name.letter;
    const png = readPng(await page.screenshot({ x, y, width, height }));
    const channels = png.data.length / (png.width * png.height);
    const pixel = (row) => png.data.subarray((row * png.width + Math.floor(png.width / 2)) * channels).subarray(0, 3);
    const paper = pixel(0);
    const away = Array.from({ length: png.height }, (_, row) => pixel(row).reduce((sum, value, at) => sum + Math.abs(value - paper[at]), 0));
    const contrast = Math.max(...away);
    columns[name.kind] = { contrast, rows: away.map((value) => (contrast ? value / contrast : 0)) };
  }
  return columns;
}

/** The runs of ink in a column, as [first row, last row]: a row is ink when it is nearer to the ink than to the paper. */
function inkRuns(rows) {
  const runs = [];
  rows.forEach((ink, row) => {
    if (ink < 0.5) return;
    if (runs.length && runs.at(-1)[1] === row - 1) runs.at(-1)[1] = row;
    else runs.push([row, row]);
  });
  return runs;
}

/** Opens a page with the analytics answer given and nothing moving; `refuse` adds addresses Chrome does not fetch. */
async function open(pathname, [width, height], refuse = []) {
  const network = (page) => page.send('Network.setBlockedURLs', { urls: ['https://*', ...refuse] });
  const page = await browser.open(pathname, { width, height, consent: 'denied', reducedMotion: true, network });
  await until(page, "document.fonts.status === 'loaded'");
  return page;
}

// One look at a page in a window, shared by its tests: the name in the page's own face and in Archivo alone (set
// through the DOM), the I of both at 1 and 2 pixels per point, and the widths at 1000 px.
const looks = new Map();
function look(pathname, size) {
  const key = `${pathname} ${size}`;
  if (!looks.has(key)) looks.set(key, lookAt(pathname, size));
  return looks.get(key);
}
async function lookAt(pathname, size) {
  const page = await open(pathname, size);
  try {
    const own = await measure(page);
    const dots = { 1: await middleOfTheI(page, own.names) };
    const archivo = await measure(page, 'Archivo');
    const plain = { 1: await middleOfTheI(page, archivo.names) };
    const wide = await page.evaluate(`(${WIDTHS})(${JSON.stringify(WEIGHTS)})`);
    await pixelRatio(page, size, 2);
    plain[2] = await middleOfTheI(page, archivo.names);
    await measure(page);
    dots[2] = await middleOfTheI(page, own.names);
    return { own, archivo, dots, plain, wide };
  } finally { page.disconnect(); }
}

/** [kind, box number, the one, the other] for every box that is not the same to 0.01 px. */
function movedBoxes(one, other) {
  const moved = [];
  one.names.forEach((name, at) => name.boxes.forEach((box, number) => {
    const there = other.names[at]?.boxes[number] || [];
    if (box.some((value, side) => !(Math.abs(value - there[side]) <= CLOSE))) moved.push([name.kind, number, box, there]);
  }));
  return moved;
}

for (const [pathname, shown] of Object.entries(PAGES)) {
  for (const size of WINDOWS) {
    const where = `${pathname} at ${size.join(' × ')}`;

    test(`${where}: each name element has VF Name first, the one face of VF Name is loaded, and the text is VLAD FILON`, { timeout: 60000 }, async () => {
      const { own } = await look(pathname, size);
      assert.deepEqual(own.names.map((name) => name.kind), shown);
      assert.deepEqual(own.faces, LOADED, 'document.fonts has one face of VF Name, for the weights 700 to 900, and it is loaded');
      for (const name of own.names) {
        assert.match(name.family, /^"?VF Name"?, Archivo, /, `.${name.kind}: the computed font-family`);
        assert.equal(name.weight, ELEMENTS[name.kind].weight, `.${name.kind}: the weight`);
        assert.equal(name.text.replace(/\s+/g, ' '), 'VLAD FILON', `.${name.kind}: the text`);
      }
    });

    test(`${where}: the name and its text take the same boxes in VF Name as in Archivo alone`, { timeout: 60000 }, async () => {
      const { own, archivo } = await look(pathname, size);
      assert.ok(archivo.names.every((name) => /^Archivo$/.test(name.family)), 'the family was set to Archivo alone');
      assert.ok(own.names.every((name) => name.boxes.length >= 2 && name.boxes.every((box) => box[3] > 0)), 'every name has a box and a text box');
      assert.deepEqual(movedBoxes(own, archivo), [], '[element, box, in VF Name, in Archivo]: x, y, width, height');
    });

    test(`${where}: the i has its dot, a band of paper between the dot and the stem, at 1 and 2 pixels per point; in Archivo alone it has none`, { timeout: 60000 }, async () => {
      const { dots, plain } = await look(pathname, size);
      for (const ratio of [1, 2]) {
        for (const kind of shown) {
          const what = `.${kind} at ${ratio} pixel(s) per point`;
          assert.ok(dots[ratio][kind].contrast > CONTRAST && plain[ratio][kind].contrast > CONTRAST, `${what}: the screenshot shows the letter`);
          const runs = inkRuns(dots[ratio][kind].rows);
          assert.equal(runs.length, 2, `${what}: a dot and a stem down the middle of the I (ink per row: ${dots[ratio][kind].rows.map((ink) => ink.toFixed(1)).join(' ')})`);
          const [dot, stem] = runs;
          const band = stem[0] - dot[1] - 1;
          assert.ok(band >= ELEMENTS[kind].band[ratio], `${what}: ${band} row(s) of paper under the dot, at least ${ELEMENTS[kind].band[ratio]}`);
          assert.ok(dot[1] - dot[0] < stem[1] - stem[0], `${what}: the dot is above the stem and shorter`);
          assert.equal(inkRuns(plain[ratio][kind].rows).length, 1, `${what}: Archivo's I is one stem`);
        }
      }
    });

    test(`${where}: when the font file does not arrive, the name is drawn in Archivo and every box is where it was`, { timeout: 60000 }, async () => {
      const { own } = await look(pathname, size);
      const page = await open(pathname, size, [`*${FILE}`]);
      try {
        const without = await measure(page);
        assert.ok(page.requests.some((url) => url.endsWith(FILE)), 'the page asked for the file');
        assert.deepEqual(without.faces, ['700 900 error'], 'the face of VF Name did not load');
        assert.deepEqual(movedBoxes(own, without), [], '[element, box, with the file, without it]: x, y, width, height');
        const drawn = await middleOfTheI(page, without.names);
        for (const kind of shown) assert.equal(inkRuns(drawn[kind].rows).length, 1, `.${kind}: Archivo's I, one stem`);
      } finally { page.disconnect(); }
    });

    test(`${where}: at 1000 px "VLAD FILON" on one line is as wide in VF Name as in Archivo alone, at weights ${WEIGHTS.join(', ')}`, { timeout: 60000 }, async () => {
      const { wide } = await look(pathname, size);
      assert.deepEqual(wide.faces, LOADED, 'the widths were taken with the face of VF Name loaded');
      const told = WEIGHTS.map((weight) => `${weight}: ${wide.widths[weight].join(' and ')} px`).join('; ');
      for (const weight of WEIGHTS) {
        const [own, archivo] = wide.widths[weight];
        assert.ok(Math.abs(own - archivo) <= CLOSE, `weight ${weight}: ${own} px in VF Name, ${archivo} px in Archivo (${told})`);
      }
      const inArchivo = WEIGHTS.map((weight) => wide.widths[weight][1]);
      assert.ok(inArchivo.every((width, at) => width > 5000 && (at === 0 || width > inArchivo[at - 1])), `each weight has its own width, wider as it gets heavier (${told})`);
    });
  }
}
