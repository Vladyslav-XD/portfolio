// CHARON case page, sections 04 (tone of voice), 05 (visual system) and 06 (atmosphere). The legacy page's texts,
// word for word, in both languages; its image descriptions and the icons' names get new Ukrainian (draft()).

import { draft } from './intro.mjs';

export const tone = {
  kicker: { en: '04 / TONE OF VOICE AS STRATEGY', uk: '04 / ТОН ГОЛОСУ ЯК СТРАТЕГІЯ' },
  // The title in three parts: the middle one is the violet italic.
  // The title in three parts: its middle is the violet italic.
  title: {
    before: { en: 'Death isn’t the end — ', uk: 'Смерть — не кінець. ' },
    em: { en: 'just a change', uk: 'Лише зміна' },
    after: { en: ' of logistics.', uk: ' логістики.' },
  },
  lead: { en: 'The whole site rests on four writing rules. They decide what a button says, what the ticker whispers and where the joke stops.', uk: 'Увесь сайт тримається на чотирьох правилах письма. Вони вирішують, що каже кнопка, що шепоче тікер і де закінчується жарт.' },
  rules: [
    { title: { en: 'Honest, never grim', uk: 'Чесно, але не похмуро' }, text: { en: 'Say “cremation”, not “eternal rest”. Name prices. Name what happens to the body.', uk: 'Кажи «кремація», а не «вічний спокій». Називай ціни. Називай, що станеться з тілом.' } },
    { title: { en: 'One smile per screen', uk: 'Одна усмішка на екран' }, text: { en: 'Humour is a pressure valve, not a gag reel. Each section gets exactly one line that lands.', uk: 'Гумор — запобіжний клапан, а не набір гегів. Кожна секція отримує рівно одну влучну фразу.' } },
    { title: { en: 'Never at the mourner’s expense', uk: 'Ніколи за рахунок тих, хто сумує' }, text: { en: 'We joke about death, logistics and ourselves. Never about the person who died or the one who is grieving.', uk: 'Жартуємо про смерть, логістику й себе. Ніколи — про померлого чи того, хто сумує.' } },
    { title: { en: 'Myth as the metaphor', uk: 'Міф як метафора' }, text: { en: 'Charon, the obol, the Styx: one ancient story carries the naming, the icons and the coin in the hero.', uk: 'Харон, обол, Стікс: одна давня історія тримає нейминг, іконки й монету в hero.' } },
  ],
  linesLabel: { en: 'LINES THAT MADE THE CUT', uk: 'РЯДКИ, ЩО ПРОЙШЛИ ВІДБІР' },
  lines: [
    { en: '“Everyone boards the boat.” — hero', uk: '«Усі колись сідають у човен.» — hero' },
    { en: '“Trusted — clients never complain.” — ticker', uk: '«Нам можна довіряти — клієнти не скаржаться.» — тікер' },
    { en: '“Loading… like everything in this world — temporary.” — preloader', uk: '«Завантаження… як і все у цьому світі — тимчасове.» — прелоадер' },
    { en: '“We don’t bury. We see off.” — philosophy', uk: '«Ми не ховаємо. Ми проводжаємо.» — філософія' },
    { en: 'Quiet Exit · Final Chord · Total Darkness — the three tiers', uk: 'Quiet Exit · Final Chord · Total Darkness — три тарифи' },
    { en: '“Send across the Styx →” — the submit button', uk: '«Відправити через Стікс →» — кнопка форми' },
  ],
};

export const visual = {
  kicker: { en: '05 / VISUAL SYSTEM', uk: '05 / ВІЗУАЛЬНА СИСТЕМА' },
  title: { en: 'Black on black, one neon violet, and a serif that behaves like a headstone.', uk: 'Чорне на чорному, один неоновий фіолет і антиква, що поводиться як надгробок.' },
  paletteLabel: { en: 'PALETTE', uk: 'ПАЛІТРА' },
  // The five colours of the site; `swatch` names the token of each (tokens.css, CHARON).
  palette: [
    { swatch: 'night', name: 'BG', hex: '#0b0a0a' },
    { swatch: 'panel', name: 'PANEL', hex: '#111010' },
    { swatch: 'bone', name: 'BONE', hex: '#e9e5dc' },
    { swatch: 'ash', name: 'ASH', hex: '#8c877c' },
    { swatch: 'neon', name: 'NEON', hex: '#9d4edd' },
  ],
  paletteText: { en: 'Two near-blacks give depth without gradients. Violet is the only saturated colour on the site and it is always allowed to glow — text-shadow, box-shadow, drop-shadow — because in this world the accent is a light source, not a fill.', uk: 'Два майже-чорних дають глибину без градієнтів. Фіолет — єдиний насичений колір на сайті, і йому завжди дозволено світитися (text-shadow, box-shadow, drop-shadow), бо в цьому світі акцент — джерело світла, а не заливка.' },
  typeLabel: { en: 'TYPE & MARKS', uk: 'ШРИФТ І ЗНАКИ' },
  // The site's own words, in English on both pages, as on the legacy page.
  headline: { before: 'Everyone ', em: 'boards', after: ' the boat.' },
  headlineNote: 'CORMORANT 700 / ITALIC 500 · HEADLINES',
  body: 'Pick any methods, add them to the cart and build your own send-off.',
  bodyNote: 'IBM PLEX MONO 400 · BODY, LABELS, UI',
  icons: [
    { icon: 'candle', name: draft('Candle icon', 'Іконка свічки') },
    { icon: 'coffin', name: draft('Coffin icon', 'Іконка труни') },
    { icon: 'headstone', name: draft('Headstone icon', 'Іконка надгробка') },
    { icon: 'skull', name: draft('Skull icon', 'Іконка черепа') },
    { icon: 'moon', name: draft('Moon icon', 'Іконка місяця') },
  ],
  iconsNote: { en: '1.4PX STROKE ICON SET · EACH SECTION GETS ONE', uk: 'ІКОНКИ ЛІНІЄЮ 1.4PX · ПО ОДНІЙ НА СЕКЦІЮ' },
  hero: {
    image: 'charon-hero.webp',
    alt: draft(
      'CHARON hero section: headline “Everyone boards the boat.”, the floating 1 OBOL coin and three metrics — 15 ways to go, 24/7, ∞ silence guaranteed',
      'Перший екран сайту CHARON: заголовок «Everyone boards the boat.», монета 1 OBOL, що ширяє, і три цифри: 15 ways to go, 24/7, ∞ silence guaranteed',
    ),
    caption: { en: 'HERO · THE OBOL — FARE FOR THE FERRYMAN — FLOATS INSIDE A SLOW-SPINNING DASHED ORBIT', uk: 'HERO · ОБОЛ — ПЛАТА ПЕРЕВІЗНИКУ — ПЛАВАЄ В ПОВІЛЬНІЙ ПУНКТИРНІЙ ОРБІТІ' },
  },
};

export const atmosphere = {
  kicker: { en: '06 / ATMOSPHERE & INTERACTIVE DETAILS', uk: '06 / АТМОСФЕРА ТА ІНТЕРАКТИВНІ ДЕТАЛІ' },
  title: { en: 'The site is a place, not a page. Everything moves a little, like a candlelit room.', uk: 'Сайт — це місце, а не сторінка. Усе трохи рухається, як кімната при свічках.' },
  lead: { en: 'Every detail earns its place: subtle motion holds attention, builds atmosphere and gives the dark tone a pulse. The experience was art-directed and built through an AI-assisted workflow using custom CSS and vanilla JavaScript — without animation libraries and with reduced-motion preferences in mind.', uk: 'Кожна деталь виправдовує своє місце: ненав’язливий рух утримує увагу, будує атмосферу й дає темному тону пульс. Арт-дирекція та збірка виконані в AI-асистованому процесі на кастомному CSS і чистому JavaScript — без анімаційних бібліотек і з урахуванням налаштувань reduced motion.' },
  // The six details; `mark` is the small drawing at the top right of each card (components/case/charon/tone.mjs).
  details: [
    {
      tag: 'CURSOR', mark: 'candle', title: { en: 'A candle for a cursor', uk: 'Свічка замість курсора' },
      text: { en: 'The pointer is a lit candle. Its 240px light reveals dimmed service cards; light a card’s own candle and it stays lit forever. It leaves a wisp of smoke on click and flickers faster over anything interactive.', uk: 'Вказівник — запалена свічка. Її світло радіусом 240px проявляє затемнені картки послуг; запали свічку картки — і вона горітиме назавжди. Лишає димок при кліку й швидше мерехтить над інтерактивними елементами.' },
    },
    {
      tag: 'RAVENS', mark: 'star', title: { en: 'Ravens that mind their own business', uk: 'Ворони, які живуть своїм життям' },
      text: { en: 'Six SVG ravens perch on section anchors and fly off along bezier paths; touch one with the candle flame and it disintegrates into ash. They caw with a real voice — a public-domain field recording (Corvus corax, U.S. National Park Service) cleaned in-browser with Web Audio filters.', uk: 'Шість SVG-воронів сидять на якорях секцій і злітають по кривих Безьє; торкнись полум’ям свічки — розсипається попелом. Кричать справжнім голосом: польовий запис (Corvus corax, U.S. National Park Service, public domain), очищений у браузері фільтрами Web Audio.' },
    },
    {
      tag: 'SCROLL', mark: 'moon', title: { en: 'A moon instead of a progress bar', uk: 'Місяць замість прогрес-бару' },
      text: { en: 'The nav holds a small moon that waxes as you scroll — new moon at the top, full moon at the contact form. The same information as a progress bar, told in the site’s own language.', uk: 'У навігації — маленький місяць, що росте зі скролом: новий угорі, повний — біля форми контакту. Та ж інформація, що й у прогрес-бару, але мовою сайту.' },
    },
    {
      tag: 'FOG', mark: 'fog', title: { en: 'Four layers of fog, one film grain', uk: 'Чотири шари туману, одна плівкова зернистість' },
      text: { en: 'Blurred violet ellipses drift on 40–70 s loops in screen blend mode; an SVG turbulence grain at 5% sits on top. Together they stop flat #0b0a0a from reading as “dark mode”.', uk: 'Розмиті фіолетові еліпси дрейфують циклами 40–70 с у режимі screen; зверху — SVG-зерно 5%. Разом вони не дають пласкому #0b0a0a читатись як «темна тема».' },
    },
    {
      tag: 'SOUND', mark: 'notes', title: { en: 'A room tone you can switch off', uk: 'Звук кімнати, який можна вимкнути' },
      text: { en: 'A macabre 3/4 organ waltz (Am–Dm–E7–Am, 84 BPM) is synthesised live with Web Audio — zero music files. The nav toggle controls music only; the match strike, cart chime, burning and the heartbeat near the contact form stay on. Nothing plays before the first click.', uk: 'Макабричний органний вальс на 3/4 (Am–Dm–E7–Am, 84 BPM) синтезується наживо через Web Audio — жодного аудіофайлу. Перемикач у навігації керує лише музикою; чиркання сірника, дзвіночок кошика, горіння та серцебиття біля форми лишаються. Нічого не грає до першого кліку.' },
    },
    {
      tag: 'ENTRANCE', mark: 'line', title: { en: 'A preloader that sets the tone', uk: 'Прелоадер, що задає тон' },
      text: { en: '2.5 seconds of black, the wordmark, and one line: “Loading… like everything in this world — temporary.” The joke is the first thing you read, so the tone is set before the content.', uk: '2,5 секунди чорного, логотип і один рядок: «Завантаження… як і все у цьому світі — тимчасове». Жарт — перше, що читаєш, тож тон задано ще до контенту.' },
    },
  ],
  horizon: {
    image: 'charon-horizon.webp',
    alt: draft(
      'Cemetery horizon: a full-bleed SVG skyline of gravestones, a bare tree, a chapel and an iron fence under a violet moon, with fog drifting across the ground',
      'Цвинтарний горизонт: SVG на всю ширину з надгробками, голим деревом, каплицею й залізною огорожею під фіолетовим місяцем, по землі стелиться туман',
    ),
    caption: { en: 'CEMETERY HORIZON · ONE HAND-DRAWN SVG, 1440×240, BETWEEN THE HERO AND THE MANIFESTO — THE ONLY “ILLUSTRATION” ON THE SITE', uk: 'ЦВИНТАРНИЙ ГОРИЗОНТ · ОДИН НАМАЛЬОВАНИЙ ВРУЧНУ SVG 1440×240 МІЖ HERO І МАНІФЕСТОМ — ЄДИНА «ІЛЮСТРАЦІЯ» НА САЙТІ' },
  },
};

