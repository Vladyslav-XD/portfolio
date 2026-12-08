// Pace Tape case page, sections 08 and 09: the design system and the key screens. The legacy page's texts, word for
// word, in both languages. A picture with a Ukrainian twin names both files: { en, uk }.

const same = (text) => ({ en: text, uk: text });
// An image description the legacy page had in English only: its Ukrainian is new copy (rebuild step 4), approved by
// Vlad on 8 Dec 2026.
const added = (en, uk) => ({ en, uk });
// A picture of the app with a Ukrainian twin, as the legacy page swapped them: the English file, then the Ukrainian one.
const twin = (en, uk = `${en}-uk`) => ({ en: `${en}.webp`, uk: `${uk}.webp` });

export const system = {
  kicker: { en: '08 / DESIGN SYSTEM: FIGMA ↔ CODE', uk: '08 / ДИЗАЙН-СИСТЕМА: FIGMA ↔ КОД' },
  title: { en: 'One set of tokens — in Figma and in code.', uk: 'Один набір токенів — у Figma і в коді.' },
  lead: { en: 'Widgetbook is the Flutter version of Storybook. Every state is visible without clicking through the app, and every UI change updates its Widgetbook story in the same commit.', uk: 'Widgetbook — це Storybook для Flutter. Кожен стан видно без проходження застосунку, а кожна зміна UI оновлює свою історію у Widgetbook в тому ж коміті.' },
  more: { en: 'Design side: a Figma library generated from the same tokens as the code — colour variables for light and dark, sizes, shadow and text styles. Code side: Widgetbook. Same values, same names.', uk: 'Дизайн-частина: бібліотека Figma, згенерована з тих самих токенів, що й код, — змінні кольорів для світлої та темної тем, розміри, стилі тіней і тексту. Кодова частина: Widgetbook. Ті самі значення, ті самі назви.' },
  layers: [
    { label: { en: 'LAYER 1 · TOKENS', uk: 'ШАР 1 · ТОКЕНИ' }, text: { en: 'Colours light/dark, type, hard shadows, tilts.', uk: 'Кольори світлі/темні, шрифти, жорсткі тіні, нахили.' } },
    { label: { en: 'LAYER 2 · BASE COMPONENTS', uk: 'ШАР 2 · БАЗОВІ КОМПОНЕНТИ' }, text: same('HardBox, Pressable, Sticker, OutlineButton, InkButton, chips, icons.') },
    { label: { en: 'LAYER 3 · APP COMPONENTS', uk: 'ШАР 3 · КОМПОНЕНТИ ЗАСТОСУНКУ' }, text: { en: 'Card, keypad, header, tab bar, ticker, toast, tips and guide, More menu, consent card, settings, aid station, race total, launch intro.', uk: 'Картка, клавіатура, хедер, таб-бар, стрічка, тост, підказки й путівник, меню «…», картка згоди, налаштування, пункт харчування, підсумок старту, інтро.' } },
  ],
  // `tone`: the tile's ground.
  numbers: [
    { tone: 'blue', value: '27', text: { en: 'components', uk: 'компонентів' } },
    { tone: 'red', value: '106', text: { en: 'use cases', uk: 'сценаріїв' } },
    { tone: 'yellow', value: '185', text: { en: 'reference screenshots', uk: 'еталонних скриншотів' } },
    { tone: 'ink', value: '1:1', text: { en: 'UI change = story update, same commit', uk: 'зміна UI = оновлення історії, той самий коміт' } },
  ],
  ruleTitle: { en: 'Rule: accent = result only', uk: 'Правило: акцент = лише результат' },
  rule: { en: 'The number you’re typing gets an ink outline and a caret. Only the calculated number gets the sport colour.', uk: 'Число, яке вводиш, отримує чорну рамку й курсор. Колір виду спорту — лише в обчисленого числа.' },
  card: { image: 'tf-figma-card.jpg', alt: added('Figma value card component states: with chevrons, replace state, dimmed, result in three sport colours', 'Стани компонента картки значення у Figma: із шевронами, стан заміни, приглушена, результат у трьох кольорах видів спорту'), caption: { en: 'FIGMA · COMPONENT STATES: chevrons, replace state, dimmed, result', uk: 'FIGMA · СТАНИ КОМПОНЕНТА: шеврони, стан заміни, приглушена, результат' } },
};

export const screens = {
  kicker: { en: '09 / KEY SCREENS AND INTERACTIONS', uk: '09 / КЛЮЧОВІ ЕКРАНИ Й ВЗАЄМОДІЇ' },
  title: { en: 'Run, swim, bike, Σ — and a keypad that tells you what it’s typing.', uk: 'Біг, плавання, вело, Σ — і клавіатура, яка показує, що саме вводиш.' },
  store: [
    { image: twin('store-1', 'store-uk-1'), alt: added('Store screenshot: run — pick one, we do the rest', 'Скриншот для App Store, біг: обери одне, решту зробимо ми'), caption: { en: 'RUN', uk: 'БІГ' } },
    { image: twin('store-2', 'store-uk-2'), alt: added('Store screenshot: swim — drag it, second by second', 'Скриншот для App Store, плавання: тягни, посекундно'), caption: { en: 'SWIM · DRAG', uk: 'ПЛАВАННЯ · ПЕРЕТЯГУВАННЯ' } },
    { image: twin('store-3', 'store-uk-3'), alt: added('Store screenshot: bike — the ticker talks back', 'Скриншот для App Store, вело: стрічка відповідає'), caption: { en: 'BIKE · TICKER', uk: 'ВЕЛО · СТРІЧКА' } },
    { image: twin('store-4', 'store-uk-4'), alt: added('Store screenshot: Σ triathlon with T1 and T2', 'Скриншот для App Store: Σ тріатлон з T1 і T2'), caption: { en: 'Σ TRIATHLON', uk: 'Σ ТРІАТЛОН' } },
    { image: twin('store-5', 'store-uk-5'), alt: added('Store screenshot: keypad and race distances', 'Скриншот для App Store: клавіатура й дистанції стартів'), caption: { en: 'KEYPAD', uk: 'КЛАВІАТУРА' } },
    { image: twin('store-6', 'store-uk-6'), alt: added('Store screenshot: dark theme', 'Скриншот для App Store: темна тема'), caption: { en: 'DARK MODE', uk: 'ТЕМНА ТЕМА' } },
  ],
  storeNote: { en: 'App Store screenshot frames — matched to the real app before release.', uk: 'Кадри скриншотів для App Store — звірені з реальним застосунком перед релізом.' },
  details: [
    { image: twin('crop-card-drag'), alt: added('Value card with the drag hint tag', 'Картка значення з підказкою про перетягування'), title: { en: 'Drag to scrub', uk: 'Перетягування' }, text: { en: 'Slide any number left or right — second by second, with a haptic tick.', uk: 'Тягни будь-яке число вліво чи вправо — посекундно, з тактильним відгуком.' } },
    { image: same('crop-ticker.webp'), alt: added('Ticker band with a running joke', 'Рухома стрічка з жартом'), title: { en: 'Ticker jokes', uk: 'Жарти в стрічці' }, text: { en: 'A line reacts to the numbers, never covers a result, and can be switched off in Settings.', uk: 'Рядок реагує на числа, ніколи не закриває результат і вимикається в налаштуваннях.' } },
    { image: twin('wbp-launch-intro'), alt: added('Launch intro with the tape', 'Інтро під час запуску зі стрічкою'), title: { en: 'Launch intro', uk: 'Інтро при запуску' }, text: { en: 'The app opens with the tape — the brand’s one signature moment.', uk: 'Застосунок відкривається стрічкою — єдиний фірмовий момент бренду.' } },
    { image: same('tf-after-8.jpg'), alt: added('Onboarding step 1 of 2: this is your result', 'Онбординг, крок 1 з 2: це твій результат'), title: { en: 'Onboarding 1/2', uk: 'Онбординг 1/2' }, text: { en: 'This is your result — it recalculates when you change the other two.', uk: 'Це твій результат — він перераховується, коли змінюєш два інші.' } },
    { image: same('tf-after-4.jpg'), alt: added('Onboarding step 2 of 2: drag it or tap it, demo finger beside the pace', 'Онбординг, крок 2 з 2: тягни або торкнись, демо-палець поруч із темпом'), title: { en: 'Onboarding 2/2', uk: 'Онбординг 2/2' }, text: { en: 'Drag it ← → or tap it to type your own.', uk: 'Тягни ← → або торкнись, щоб ввести своє.' } },
    { image: twin('crop-keypad-decimal'), alt: added('Decimal keypad for bike speed', 'Десяткова клавіатура для швидкості на велосипеді'), title: { en: 'Locale-aware keypad', uk: 'Клавіатура за локаллю' }, text: { en: 'Decimal point in English, comma in Ukrainian.', uk: 'Десяткова кома українською, крапка англійською.' } },
    { image: twin('crop-chips'), alt: added('Distance chips on an input card and on the result card', 'Чипи дистанцій на картці вводу й на картці результату'), title: { en: 'Chips follow the rule', uk: 'Чипи за тим самим правилом' }, text: { en: 'Selected chip is ink on input cards and on the accent.', uk: 'Обраний чип — чорний і на картці вводу, і на акценті.' } },
    { image: twin('store-6', 'store-uk-6'), alt: added('Dark theme', 'Темна тема'), title: { en: 'Dark mode', uk: 'Темна тема' }, text: { en: 'Follows the system; accents stay the same.', uk: 'Слідує за системою; акценти незмінні.' } },
  ],
};
