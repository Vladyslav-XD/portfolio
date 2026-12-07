// The Drug Dozy story: 6 slides, from the canvas boards "Story · 04 Drug Dozy" (drug-dozy-01 … -06 and their -ua
// twins). Texts, hidden names and image descriptions are the boards', in both languages.
// A slide's `kind` picks its template (src/components/story/); `name` is its hidden name.

const same = (text) => ({ en: text, uk: text });

// The pill organiser of the cover and of "What it is": one lid for each time of day, in its colour.
const ORGANISER = [
  { time: same('08:00'), lid: 'morning' },
  { time: same('13:00'), lid: 'noon' },
  { time: same('19:00'), lid: 'evening' },
  { time: same('22:00'), lid: 'night' },
];

export const drugDozy = {
  id: 'drug-dozy',
  slides: [
    {
      kind: 'drug-dozy-cover',
      name: same('Drug Dozy'),
      label: { en: 'Physical UI · AI · Concept prototype · 2026', uk: 'Фізичний інтерфейс · AI · Концепт-прототип · 2026' },
      organiser: ORGANISER,
      title: same('Drug Dozy'),
      lead: { en: 'A smart pill organiser that reads the physical act of taking medication.', uk: 'Розумний органайзер для таблеток, який розпізнає, як людина фізично приймає ліки.' },
      meta: { en: 'Physical device concept · CS coursework', uk: 'Концепт фізичного пристрою · навчальний проєкт з Computer Science' },
    },
    {
      kind: 'drug-dozy-did',
      name: { en: 'What I did', uk: 'Що я зробив' },
      label: { en: 'What I did · 2026', uk: 'Що я зробив · 2026' },
      heading: { en: 'A pill organiser that asks before it decides.', uk: 'Органайзер для таблеток, який питає, перш ніж вирішити.' },
      facts: [
        { label: { en: 'Role', uk: 'Роль' }, value: same('Interaction designer') },
        { label: { en: 'Tools', uk: 'Інструменти' }, value: same('Figma · Wokwi · Raspberry Pi Pico · Claude Code') },
      ],
      points: [
        { mark: 'blue', text: { en: 'Research and personas', uk: 'Дослідження й персони' } },
        { mark: 'red', text: { en: 'Interaction principles', uk: 'Принципи взаємодії' } },
        { mark: 'blue', text: { en: 'State logic, safe mode and manual override', uk: 'Логіка станів, безпечний режим і ручне підтвердження' } },
        { mark: 'red', text: { en: 'Physical prototype', uk: 'Фізичний прототип' } },
        { mark: 'blue', text: { en: 'The AI’s role and privacy rules', uk: 'Роль AI і правила приватності' } },
        { mark: 'red', text: same('Usability testing') },
      ],
    },
    {
      kind: 'drug-dozy-what',
      name: { en: 'What it is', uk: 'Що це' },
      label: { en: 'What it is', uk: 'Що це' },
      heading: { en: 'Older adults rarely get the dose wrong. They get the sequence and timing wrong.', uk: 'Літні люди рідко помиляються з дозою. Вони плутають порядок і час.' },
      rows: [
        { mark: 'red', title: { en: 'Nina, 72 · primary user', uk: 'Ніна, 72 · основна користувачка' }, text: { en: 'Takes 4 medications, 4 times a day.', uk: 'Приймає 4 препарати 4 рази на день.' } },
        { mark: 'blue', title: { en: 'Small text is out', uk: 'Дрібний текст не підходить' }, text: { en: 'Reduced vision and motor control: she can’t read small text.', uk: 'Слабкий зір і моторика: дрібний текст вона не прочитає.' } },
        { mark: 'yellow', title: { en: '“Did I already take it?”', uk: '«Я вже випила?»' }, text: { en: 'She barely uses a smartphone. The organiser has to answer this itself.', uk: 'Смартфоном вона майже не користується. Органайзер має відповісти на це сам.' } },
      ],
      organiser: ORGANISER,
    },
    {
      kind: 'drug-dozy-laws',
      name: { en: 'The laws behind the buttons', uk: 'Закони, що стоять за кнопками' },
      label: { en: 'Interaction principles', uk: 'Принципи взаємодії' },
      heading: { en: 'The AI should ask, never decide silently.', uk: 'AI має питати, а не вирішувати мовчки.' },
      laws: [
        { number: same('01'), title: { en: 'Visibility of status.', uk: 'Видимість стану.' }, text: { en: 'The due lid pulses with light and sound; one colour per state.', uk: 'Кришка, яку час відкрити, пульсує світлом і звуком; кожен стан має свій колір.' } },
        { number: same('02'), title: { en: 'Doherty threshold.', uk: 'Поріг Доерті.' }, text: { en: '“Checking…” held at a steady 1.5 s.', uk: 'Напис “Checking…” тримається рівно 1,5 с.' } },
        { number: same('03'), title: { en: 'Hick’s law.', uk: 'Закон Хіка.' }, text: { en: 'Only the compartment that is due lights up.', uk: 'Світиться лише та секція, яку час відкрити.' } },
        { number: same('04'), title: { en: 'Fitts’s law.', uk: 'Закон Фіттса.' }, text: { en: 'Whole lids and big Yes / Cancel buttons are the targets.', uk: 'Ціль для натискання: уся кришка й великі кнопки Yes / Cancel.' } },
        { number: same('05'), title: { en: 'Recognition over recall.', uk: 'Впізнавання замість пригадування.' }, text: { en: 'Reopen within 60 s and it asks: take it again?', uk: 'Відкриєш знову протягом 60 с, і пристрій спитає: прийняти ще раз?' } },
        { number: same('06'), title: { en: 'Error prevention.', uk: 'Запобігання помилкам.' }, text: { en: 'A wrong lid asks, it never blocks.', uk: 'Якщо відкрито не ту кришку, пристрій питає, а не блокує.' } },
        { number: same('07'), title: { en: 'Natural mapping.', uk: 'Природна відповідність.' }, text: { en: 'Four lids are the four times of day.', uk: 'Чотири кришки відповідають чотирьом часам доби.' } },
        { number: same('08'), title: { en: 'Graceful degradation.', uk: 'Плавна деградація.' }, text: { en: 'With the AI offline, the clock still reminds on schedule.', uk: 'Навіть коли AI офлайн, годинник нагадує за розкладом.' } },
      ],
    },
    {
      kind: 'drug-dozy-verdicts',
      name: { en: 'Every dose gets a verdict', uk: 'Кожна доза отримує вердикт' },
      label: { en: 'The AI layer', uk: 'Шар AI' },
      heading: { en: 'Every dose gets a verdict.', uk: 'Кожна доза отримує вердикт.' },
      verdicts: [
        { tone: 'normal', word: { en: 'normal', uk: 'норма' }, text: { en: 'The dose fits the plan. A calm confirmation, nothing more.', uk: 'Доза відповідає плану. Спокійне підтвердження, і все.' } },
        { tone: 'risky', word: { en: 'risky', uk: 'ризик' }, text: { en: 'A double dose or the wrong compartment. The device warns at once.', uk: 'Подвійна доза чи не та секція. Пристрій одразу попереджає.' } },
        { tone: 'uncertain', word: { en: 'uncertain', uk: 'невизначено' }, text: { en: 'Not sure what happened. The device asks instead of guessing.', uk: 'Незрозуміло, що сталося. Пристрій питає, а не вгадує.' } },
      ],
      rule: { en: 'AI should ask, never decide silently.', uk: 'AI має питати, а не вирішувати мовчки.' },
    },
    {
      kind: 'end',
      name: { en: 'The full case', uk: 'Повний кейс' },
      points: [
        { en: 'The interaction laws behind every button', uk: 'Закони взаємодії за кожною кнопкою' },
        { en: 'State logic: rules first, AI only for the grey zone', uk: 'Логіка станів: спершу правила, AI лише для сірої зони' },
        { en: 'The physical prototype', uk: 'Фізичний прототип' },
        { en: 'The AI’s limited role and the architecture', uk: 'Обмежена роль AI та архітектура' },
        { en: 'A working interactive prototype', uk: 'Робочий інтерактивний прототип' },
        { en: 'Usability testing and evaluation', uk: 'Usability testing та оцінка' },
      ],
    },
  ],
};
