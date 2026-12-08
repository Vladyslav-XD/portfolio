// The home page in dist/, in both languages: what was decided and verified on the legacy page (the list that lived in
// tests/legacy/check-home.mjs), checked on the markup. What needs a browser is in tests/browser/home-*.test.mjs.
// Texts come from src/data: a test names a text only where the wording itself was a decision.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync } from 'node:fs';
import path from 'node:path';
import { closest, find, findAll, hasClass, textOf } from '../../build/lib/html-reader.mjs';
import { DIST, readDist, readTree, requireDist } from '../lib/site.mjs';
import { home } from '../../src/data/home.mjs';
import { hero } from '../../src/data/hero.mjs';
import { album } from '../../src/data/album.mjs';
import { fund } from '../../src/data/about.mjs';
import { contact } from '../../src/data/contact.mjs';
import { talk } from '../../src/data/talk.mjs';
import { recommendations } from '../../src/data/recommendations.mjs';
import { hasStory } from '../../src/components/story/links.mjs';
import { pagePath } from '../../build/lib/i18n.mjs';
import { pages } from '../../src/pages/index.mjs';

requireDist();

const PAGES = [{ lang: 'en', file: 'index.html' }, { lang: 'uk', file: 'uk/index.html' }];
const js = (name) => (node) => (node.attrs['data-js'] || '') === name;
const one = (root, name) => { const node = find(root, js(name)); assert.ok(node, `[data-js="${name}"]`); return node; };
const ARROWS = /[→←↓↑↗✕]/;

for (const { lang, file } of PAGES) {
  const root = readTree(file);
  const html = readDist(file);
  const body = find(root, (node) => node.tag === 'body');
  const pick = (text) => text[lang];
  const name = `/${lang === 'uk' ? 'uk/' : ''}:`;

  test(`${name} title and description are the approved ones`, () => {
    assert.equal(textOf(find(root, (node) => node.tag === 'title')), pick(home.title));
    assert.equal(find(root, (node) => node.tag === 'meta' && node.attrs.name === 'description').attrs.content, pick(home.description));
  });

  test(`${name} the header: Let's Talk is «Поговорімо» in Ukrainian, the language switch reads EN / УКР`, () => {
    assert.ok(!html.includes('Зв’язок'), 'the old Ukrainian label');
    if (lang === 'uk') assert.ok(findAll(body, (node) => node.tag === 'a' && textOf(node).startsWith('Поговорімо')).length >= 1);
    for (const link of findAll(body, js('language-switch'))) assert.match(textOf(link, { visibleOnly: true }), /EN \/ УКР/);
  });

  test(`${name} the phone menu: Work, About, FAQ, Paintings, the same on the home page and on Paintings`, () => {
    const links = (tree) => findAll(tree, (node) => hasClass(node, 'phone-menu__link')).map((node) => (node.attrs.href || '').replace('/uk/', '/'));
    const menu = ['/#works', '/#about', '/#faq', '/art.html'];
    assert.deepEqual(links(body), menu);
    assert.deepEqual(links(readTree(file.replace('index.html', 'art.html'))), menu);
  });

  test(`${name} arrows in links and buttons are hidden from screen readers; no long dash in a hidden name or an image description`, () => {
    for (const control of findAll(body, (node) => node.tag === 'a' || node.tag === 'button')) {
      assert.ok(!ARROWS.test(textOf(control, { forReaders: true, skipHidden: true })), `"${textOf(control)}" reads an arrow aloud`);
    }
    for (const node of findAll(body, (el) => el.attrs['aria-label'] || el.attrs.alt)) {
      assert.ok(!`${node.attrs['aria-label'] || ''}${node.attrs.alt || ''}`.includes('—'), `<${node.tag}> has a long dash in its name`);
    }
  });

  test(`${name} the hero: #top, then the hint with a close button; four numbered services; the tilt texts`, () => {
    const top = find(body, (node) => node.attrs.id === 'top');
    assert.ok(top && html.indexOf('data-js="hero-hint"') > html.indexOf('id="top"'), 'the hint comes after the hero');
    assert.ok(!closest(one(body, 'hero-hint'), (node) => node === top), 'the hint is not inside the hero');
    const close = one(body, 'hero-hint-close');
    assert.deepEqual([close.tag, close.attrs['aria-label']], ['button', pick(hero.hint.close)]);
    assert.deepEqual(findAll(body, js('hero-service-number')).map((node) => textOf(node)), ['01', '02', '03', '04']);
    for (const text of [hero.tilt.wait, hero.tilt.on]) assert.ok(html.includes(pick(text)), `the tilt chip text "${pick(text)}"`);
    assert.deepEqual([hero.tilt.wait.en, hero.tilt.wait.uk, hero.tilt.on.en, hero.tilt.on.uk], ['↻ Tap, then tilt', '↻ Натисни і нахиляй', 'Tilt on ✓', 'Нахил увімкнено ✓']);
  });

  test(`${name} Selected Work: 14 rows, each with a closed toggle; 11 lead to a case and a story, named with the project`, () => {
    const rows = findAll(body, js('work-row'));
    assert.equal(rows.length, 14);
    for (const row of rows) {
      const toggle = find(row, js('work-toggle'));
      assert.deepEqual([toggle.tag, toggle.attrs['aria-expanded']], ['button', 'false']);
      assert.ok(find(row, (node) => node.attrs.id === toggle.attrs['aria-controls']), 'the toggle controls a part of its own row');
    }
    const withStory = rows.filter((row) => 'data-clickable' in row.attrs);
    assert.equal(withStory.length, 11);
    for (const row of withStory) {
      const read = find(row, js('work-read'));
      const story = find(row, js('work-story'));
      // READ (laptops) opens the case page, in the page's language once the case is rebuilt (step 4); "Read the
      // story" (phones) the story, or the case page while it is not built.
      const page = story.attrs['data-project'].replace(/\.html$/, '');
      const casePage = pages.some((entry) => entry.id === page) ? pagePath(`${page}.html`, lang) : `/${page}.html`;
      assert.equal(read.attrs.href, casePage, 'READ leads to the case page');
      assert.equal(story.attrs.href, hasStory(page) ? pagePath(`stories/${page}.html`, lang) : casePage, '"Read the story" leads to the story');
      assert.ok(story.attrs['aria-label'].startsWith(lang === 'uk' ? 'Читати історію: ' : 'Read the story: '), story.attrs['aria-label']);
      assert.ok(story.attrs['aria-label'].endsWith(row.attrs['data-project']));
    }
    for (const row of rows.filter((entry) => !withStory.includes(entry))) assert.ok(!find(row, js('work-read')) && !find(row, js('work-story')), 'no link without a story');
  });

  test(`${name} More about me: the cat button, the pronunciation pill, the distance line, the marathons not run yet`, () => {
    const cat = one(body, 'cat');
    assert.deepEqual([cat.tag, cat.attrs['aria-pressed'], 'aria-label' in cat.attrs], ['button', 'false', false]);
    assert.deepEqual(findAll(cat, (node) => node.tag === 'img').map((img) => img.attrs.alt), ['', ''], 'the caption names the button');
    assert.equal(textOf(cat), lang === 'uk' ? 'Мій кіт вміє усміхатися. Погладь його.' : 'My cat can smile. Pet him.');
    assert.ok(!html.includes('🔊'));
    const hear = one(body, 'pronounce');
    assert.equal(find(hear, (node) => node.tag === 'svg').attrs['aria-hidden'], 'true');
    for (const part of ['distance', 'distance-note']) assert.ok('hidden' in one(body, part).attrs, `${part} waits for a distance`);
    const empty = findAll(body, (node) => hasClass(node, 'major__time') && textOf(node) === '—:—:—');
    assert.equal(empty.length, 4, 'Tokyo, Boston, Berlin, New York');
    for (const node of empty) {
      assert.equal(node.attrs['aria-hidden'], 'true');
      const spoken = node.parent.children[node.parent.children.indexOf(node) + 1];
      assert.ok(hasClass(spoken, 'u-sr-only') && textOf(spoken) === (lang === 'uk' ? 'ще не пробіг' : 'not run yet'));
    }
  });

  test(`${name} More about me: five habits with a toggle each, two fundraising buttons, the album captions`, () => {
    const habits = findAll(body, js('habit'));
    assert.equal(habits.length, 5);
    for (const habit of habits) {
      const toggle = find(habit, js('habit-toggle'));
      assert.ok(toggle.tag === 'button' && find(habit, (node) => node.attrs.id === toggle.attrs['aria-controls']));
    }
    const links = findAll(body, (node) => hasClass(node, 'fund__link'));
    assert.deepEqual(links.map((link) => link.attrs.href), fund.links.map((link) => (typeof link.href === 'string' ? link.href : pick(link.href))));
    // Vlad's current fundraising page (changed 3 Dec 2026); the old one is linked nowhere.
    assert.equal(links[0].attrs.href, 'https://eventmaster.ie/fundraising/pages/VF09077710');
    assert.ok(textOf(links[0]).startsWith(lang === 'uk' ? 'Моя сторінка збору' : 'My fundraising page'), textOf(links[0]));
    assert.ok(!html.includes('VF02760421'));
    const captions = lang === 'uk'
      ? ['З острова на материк разом із дружиною.', 'Ретроспектива ще триває.', 'Заплив відбувся за розкладом.', 'Естафета — це командна робота із секундоміром.', 'Друге місце — першокласне озеро.']
      : ['From the island to the mainland, with my wife.', 'Retrospective in progress.'];
    for (const caption of captions) assert.ok(html.includes(caption), caption);
    assert.ok(!/Dublin · Ireland|Дублін · Ірландія/.test(html), 'the city is written with a comma');
    assert.equal(textOf(find(body, (node) => hasClass(node, 'album__tag'))), pick(album.showing));
  });

  test(`${name} recommendations: a named pager, a Pause pill without aria-pressed, the hint`, () => {
    const pager = find(body, (node) => hasClass(node, 'recs__pager'));
    assert.deepEqual([pager.attrs.role, pager.attrs['aria-label']], ['group', lang === 'uk' ? 'Рекомендації' : 'Recommendations']);
    assert.deepEqual(['recs-previous', 'recs-next'].map((part) => [one(body, part).tag, one(body, part).attrs['aria-label']]), [['button', pick(recommendations.previous)], ['button', pick(recommendations.next)]]);
    assert.equal(one(body, 'recs-count').attrs['aria-live'], 'polite');
    const pause = one(body, 'recs-pause');
    assert.ok(!('aria-pressed' in pause.attrs));
    assert.deepEqual([pause.attrs['data-pause'], pause.attrs['data-play']], lang === 'uk' ? ['Пауза', 'Далі'] : ['Pause', 'Play']);
    assert.ok(html.includes(lang === 'uk' ? 'НАТИСНИ НА БЛОК, ЩОБ ПРОЧИТАТИ' : 'CLICK A BLOCK TO READ'));
    assert.ok(!/HOVER TO PAUSE|Recommendation from /.test(html));
    assert.equal(findAll(body, js('rec')).length, 5);
  });

  test(`${name} Let's Talk: a named dialog, the step labels, fields that help the keyboard, one error line per field`, () => {
    const dialog = one(body, 'talk');
    assert.deepEqual([dialog.tag, dialog.attrs['aria-label']], ['dialog', lang === 'uk' ? 'Почати проєкт' : 'Start a project']);
    assert.equal(one(dialog, 'talk-close').attrs['aria-label'], lang === 'uk' ? 'Закрити' : 'Close');
    const step = one(dialog, 'talk-step');
    assert.deepEqual([textOf(step), step.attrs['data-step-1'], step.attrs['data-step-2'], step.attrs['data-step-done']], lang === 'uk' ? ['КРОК 1 З 2', 'КРОК 1 З 2', 'КРОК 2 З 2', 'ОСТАННІЙ КРОК'] : ['STEP 1 OF 2', 'STEP 1 OF 2', 'STEP 2 OF 2', 'LAST STEP']);
    for (const label of lang === 'uk' ? ['ТВОЄ ІМ’Я *', 'EMAIL *', 'КОМПАНІЯ', 'ІДЕЯ ПРОЄКТУ *', 'Дублін, Ірландія'] : ['YOUR NAME *', 'EMAIL *', 'COMPANY', 'PROJECT IDEA *', 'Dublin, Ireland']) assert.ok(textOf(dialog, { skipHidden: false }).includes(label), label);
    const field = (part) => one(dialog, `talk-${part}`).attrs;
    assert.deepEqual([field('name').autocomplete, 'required' in field('name'), Boolean(field('name').enterkeyhint)], ['name', true, true]);
    assert.deepEqual([field('email').autocomplete, field('email').type, 'required' in field('email'), Boolean(field('email').enterkeyhint)], ['email', 'email', true, true]);
    assert.deepEqual([field('company').autocomplete, 'required' in field('company'), Boolean(field('company').enterkeyhint)], ['organization', false, true]);
    assert.ok('required' in field('idea'));
    const errors = lang === 'uk' ? ['Вкажи ім’я', 'Вкажи правильний email', 'Додай кілька слів про проєкт'] : ['Enter your name', 'Enter a valid email', 'Add a few words about the project'];
    ['name', 'email', 'idea'].forEach((part, index) => {
      const line = one(dialog, `talk-${part}-error`);
      assert.ok('hidden' in line.attrs && line.attrs.id, 'hidden until the field is wrong');
      assert.equal(textOf(line, { skipHidden: true, forReaders: true }), errors[index]);
      assert.equal(textOf(find(line, (node) => node.attrs['aria-hidden'] === 'true'), { skipHidden: false }), '!', 'the ! mark is not read aloud');
      assert.ok(!('aria-describedby' in field(part)) && !('aria-invalid' in field(part)), 'tied to its field only while it shows (the script does it)');
    });
  });

  test(`${name} Let's Talk: four budget chips; the last step opens the email again, copies it or goes to WhatsApp`, () => {
    const dialog = one(body, 'talk');
    const chips = findAll(dialog, js('talk-budget'));
    assert.deepEqual(chips.map((chip) => [chip.tag, chip.attrs.type, chip.attrs['aria-pressed'], chip.attrs['data-budget']]), talk.budgets.map((budget) => ['button', 'button', 'false', budget.value]));
    assert.ok(textOf(one(dialog, 'talk-again'), { skipHidden: false }).startsWith(lang === 'uk' ? 'Відкрити лист ще раз' : 'Open the email again'));
    const copy = one(dialog, 'talk-copy');
    assert.deepEqual([copy.attrs.type, copy.attrs['data-copy'], copy.attrs['data-copied']], lang === 'uk' ? ['button', 'Скопіювати текст', 'Скопійовано ✓'] : ['button', 'Copy the message', 'Copied ✓']);
    const whatsapp = find(dialog, (node) => hasClass(node, 'talk__whatsapp'));
    assert.equal(whatsapp.attrs.href, contact.whatsapp);
    assert.match(contact.whatsapp, /^https:\/\/wa\.me\//);
    assert.ok(textOf(whatsapp, { skipHidden: false }).startsWith(lang === 'uk' ? 'Або напиши у WhatsApp' : 'Or write on WhatsApp'));
    assert.equal(one(dialog, 'talk-status').attrs.role, 'status');
    assert.deepEqual(findAll(dialog, js('talk-pane')).map((pane) => [pane.attrs['data-pane'], 'hidden' in pane.attrs]), [['1', false], ['2', true], ['done', true]]);
  });

  test(`${name} the footer: CV, email, LinkedIn, GitHub, WhatsApp with its QR code, and the shared Privacy control`, () => {
    const footer = find(body, (node) => node.tag === 'footer');
    const hrefs = findAll(footer, (node) => node.tag === 'a').map((link) => link.attrs.href);
    assert.deepEqual(hrefs, [contact.cv.file, `mailto:${contact.email}`, contact.linkedin, contact.github, contact.whatsapp]);
    assert.equal(find(footer, (node) => node.attrs.download).attrs.download, contact.cv.saveAs);
    assert.equal(find(footer, (node) => node.tag === 'img').attrs.src, contact.qr);
    const privacy = one(footer, 'privacy-open');
    assert.equal(privacy.tag, 'button');
    assert.ok(!find(body, (node) => node.attrs.id === 'vf-privacy'), 'the page has no Privacy panel of its own');
  });

  test(`${name} no style sheet of the page sets text under 12 px`, () => {
    const sheet = readDist(find(root, (node) => node.tag === 'link' && node.attrs.rel === 'stylesheet').attrs.href);
    for (const [, size] of sheet.matchAll(/font-size:\s*(\d+(?:\.\d+)?)px/g)) assert.ok(Number(size) >= 12, `font-size ${size}px`);
  });
}

test('the home page loads no React and no Claude Design runtime, and asks for nothing outside assets/site and its own images', () => {
  for (const { file } of PAGES) {
    const html = readDist(file);
    assert.ok(!/<x-dc|support\.js|vendor\/react|image-slot|vf-nav\.js|vf-base\.css|vf-analytics\.js/i.test(html), `${file} names a legacy runtime file`);
    for (const script of findAll(readTree(file), (node) => node.tag === 'script' && node.attrs.src)) assert.match(script.attrs.src, /^\/assets\/site\//);
  }
});

test('no llms.txt and no Markdown copies of pages are published', () => {
  const walk = (folder) => readdirSync(path.join(DIST, folder), { withFileTypes: true }).flatMap((entry) => (entry.isDirectory() ? walk(path.join(folder, entry.name)) : [path.join(folder, entry.name)]));
  assert.deepEqual(walk('').filter((name) => /(^|\/)llms(-full)?\.txt$|\.md$/i.test(name)), []);
});
