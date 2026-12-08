// E-commerce UX Audit case page, section 12: the tone switch and the music. The legacy page's texts, word for word, in both languages; a mock's
// texts are listed in reading order.

// An image description the legacy page had in English only: its Ukrainian is new copy (rebuild step 4),
// approved by Vlad on 8 Dec 2026.
const added = (en, uk) => ({ en, uk });

// The 18+ switch: a screenshot, its mock, the verdict and scores, findings, what switches; then the music.
export const tone = {
  label: { en: '12 / TONE SWITCH 18+ & MUSIC', uk: '12 / ПЕРЕМИКАЧ ТОНУ 18+ І МУЗИКА' },
  title: { en: 'The site’s strongest idea — under-delivered.', uk: 'Найсильніша ідея сайту — не додавлена.' },
  shot: {
    file: 'tone-hero.webp',
    alt: added('Barista school hero in 18+ mode: a blunt headline and a button that both promises details and jokes', 'Перший екран школи бариста в режимі 18+: різкий заголовок і кнопка, що водночас обіцяє деталі й жартує'),
    source: { en: 'FROM THE SITE · 08.2025', uk: 'З САЙТУ · 08.2025' },
    caption: { en: '18+ mode, the school page: the button promises details and makes a joke in the same breath.', uk: 'Режим 18+, сторінка школи: кнопка одночасно обіцяє деталі й жартує.' },
    label: { en: 'WHAT THE MARKS POINT TO', uk: 'НА ЩО ВКАЗУЮТЬ ПОЗНАЧКИ' },
    items: [
      { en: 'Headline: “We train coffee pros in Dnipro — and anyone who wants to manage more than pouring boiling water into a 3-in-1.” The 18+ tone', uk: 'Заголовок у режимі 18+: «Навчаємо кавових профі у Дніпрі і тих, хто хоче вміти бодай щось, крім налити кип’ятка в 3в1»' },
      { en: 'Button: “More about the course — down there, don’t be a wimp” — a promise and a joke in one', uk: 'Кнопка: «Детальніше про курс — унизу, не фільоньси» — обіцянка і жарт в одному' },
    ],
  },
  fix: {
    tag: { en: 'SHOULD BE', uk: 'ЯК МАЄ БУТИ' },
    title: { en: 'The button names one action; the joke gets its own line', uk: 'Кнопка називає одну дію; жарт — окремим рядком' },
    mock: [
      { en: 'Tone: calm / <strong>unfiltered</strong>', uk: 'Тон: спокійний / <strong>без фільтра</strong>' },
      { en: 'We train coffee pros in Dnipro — and anyone who wants to manage more than pouring boiling water into a 3-in-1.', uk: 'Навчаємо кавових профі у Дніпрі і тих, хто хоче вміти бодай щось, крім налити кип’ятка в 3в1.' },
      { en: 'Open courses', uk: 'Відкрити курси' },
      { en: 'They’re down there. Don’t be a wimp.', uk: 'Вони внизу. Не фільоньси.' },
    ],
    notes: [
      { en: 'The switch says what it does and stays visible; the choice is remembered.', uk: 'Перемикач каже, що робить, і завжди видимий; вибір запам’ятовується.' },
      { en: 'Character lives in subheads and asides — never in buttons, prices or field names.', uk: 'Характер — у підзаголовках і ремарках, ніколи в кнопках, цінах і назвах полів.' },
    ],
  },
  verdict: [
    { en: 'A switch in the top bar turns the tone of the whole site direct and conversational. Very untypical for Ukrainian roasters’ sites.', uk: 'Перемикач у верхній панелі змінює тон усього сайту на прямий і розмовний. Це дуже нетипове рішення для сайтів українських обсмажувачів.' },
    { en: 'A blunt tone across a whole site is always a risk: a café owner looking for a supplier, or someone choosing a gift, walk away from it. The switch removes that risk — everyone sees the calm version by default, and the sharp one is turned on by those who like it.', uk: 'Різкий тон на весь сайт — завжди ризик: власник кав’ярні, який шукає постачальника, і людина, що обирає подарунок, від такого тону відходять. Перемикач знімає цей ризик: за замовчуванням усі бачать спокійну версію, а різку вмикає той, кому вона зайшла.' },
    { en: 'And the copy itself is good — it sounds like a person, not a shop. The one problem: the idea wasn’t pushed through. Nobody can discover it, and the tone crept into places where it does harm.', uk: 'І сам текст добрий — звучить як людина, а не як магазин. Проблема одна: ідею не додавили. Про неї неможливо дізнатися, а сам тон заліз туди, де він шкодить.' },
  ],
  scores: [
    { label: { en: 'THE IDEA', uk: 'ІДЕЯ' }, value: '8/10' },
    { label: { en: 'THE EXECUTION', uk: 'РЕАЛІЗАЦІЯ' }, value: '4/10' },
  ],
  findings: [
    {
      sev: 'crit',
      title: { en: 'The feature can’t be discovered', uk: 'Про можливість неможливо дізнатися' },
      text: { en: '“UA|18+” reads as a language plus an age mark. Nothing says it switches the site’s style, and “18+” hints at adult content that isn’t there. Call it what it is — “Tone: calm / unfiltered” — plus a one-time hint on the first visit.', uk: '«UA|18+» читається як мова плюс вікова позначка. Ніщо не підказує, що це перемикач стилю сайту, а «18+» ще й натякає на дорослий контент, якого тут немає. Назвати те, чим воно є: «Тон: спокійний / без фільтра». Плюс одноразова підказка при першому візиті.' },
    },
    {
      sev: 'crit',
      title: { en: 'The tone crept into a button', uk: 'Тон заліз у кнопку' },
      text: { en: 'In 18+ mode the course button carries two things at once: a promise to show details and a joke. A button names one action — “Open courses”; the joke moves to a line beneath it.', uk: 'У режимі 18+ на кнопці курсу — і обіцянка показати деталі, і жарт. Кнопка має називати одну дію — «Відкрити курси»; жарт переїжджає рядком під неї.' },
    },
    {
      sev: 'imp',
      title: { en: 'Character set in the smallest type', uk: 'Характер набраний найдрібнішим' },
      text: { en: 'The 18+ course descriptions carry the whole character of the brand, yet they’re set small and grey under the key facts. These are the lines people remember — they need body-text size.', uk: 'Описи курсів у режимі 18+ несуть весь характер бренду, а подані дрібним сірим під основними даними. Це рядки, за які запам’ятовують — їм потрібен розмір основного тексту.' },
    },
    {
      sev: 'imp',
      title: { en: 'Jokes in brackets, keywords in headings', uk: 'Жарти в дужках і ключі в заголовках' },
      text: { en: 'Half the lines arrive as bracketed asides — the rhythm breaks. And a joke in a heading removes the search query from it. Give the lines their own row; keep keyword headings calm and put the character into subheadings.', uk: 'Половина реплік іде припискою в дужках — ритм збивається. А жарт у заголовку більше не містить пошукового запиту. Реплікам — власний рядок. Заголовки з ключами лишити спокійними, характер віддати підзаголовкам.' },
    },
    {
      sev: 'minor',
      title: { en: 'The calm version is weaker than 18+', uk: 'Спокійна версія слабша за 18+' },
      text: { en: '“10+ cafés opened” is ambiguous — whose? The 18+ copy is precise: “cafés opened by our graduates”. Pull the calm version up to the same precision.', uk: '«10+ відкритих кав’ярень» двозначно — чиїх. У 18+ сказано точно: «кав’ярень відкрили наші випускники». Спокійну версію варто підтягнути до тієї ж конкретності.' },
    },
  ],
  next: {
    label: { en: 'WHAT TO DO NEXT', uk: 'ЩО ЗРОБИТИ ДАЛІ' },
    items: [
      { en: 'Rename the switch and make it visible', uk: 'Перейменувати перемикач і зробити помітним' },
      { en: 'Remember the choice between visits', uk: 'Запам’ятовувати вибір між візитами' },
      { en: 'Never send paid traffic to 18+ by default', uk: 'Не вести платний трафік на 18+ за замовчуванням' },
    ],
  },
  lists: [
    {
      label: { en: 'WHAT CAN SWITCH', uk: 'ЩО МОЖНА ПЕРЕМИКАТИ' },
      items: [
        { en: 'Subheads and course descriptions', uk: 'Підзаголовки й описи курсів' },
        { en: 'Taste descriptions and “who it’s for”', uk: 'Опис смаку кави й «кому підійде»' },
        { en: 'Set names, package inserts', uk: 'Назви наборів, вкладиші в упаковку' },
        { en: 'Emails, social media, the 404', uk: 'Листи, соцмережі, 404' },
        { en: 'Empty cart and the thank-you page', uk: 'Порожній кошик і подяку за замовлення' },
      ],
    },
    {
      label: { en: 'WHAT NEVER SWITCHES', uk: 'ЩО НЕ ПЕРЕМИКАТИ НІКОЛИ' },
      items: [
        { en: 'Buttons and field names', uk: 'Кнопки й назви полів' },
        { en: 'Prices, weight, delivery cost', uk: 'Ціни, вагу, вартість доставки' },
        { en: 'Cart, checkout, payment', uk: 'Кошик, оформлення, оплату' },
        { en: 'Validation errors and order statuses', uk: 'Помилки валідації й статуси замовлення' },
        { en: 'B2B section, offer, legal texts', uk: 'Розділ для бізнесу, оферту, юридичні тексти' },
      ],
    },
  ],
  music: {
    title: { en: 'Music — the same case.', uk: 'Музика — той самий випадок.' },
    lead: { en: 'A second attempt at what the tone switch does — conveying the brand’s atmosphere. Right for a roaster with its own café, but the two tools live apart and neither is framed as part of the experience.', uk: 'Друга спроба зробити те саме, що робить перемикач тону: передати атмосферу бренду. Ідея доречна для обсмажувача з власною кав’ярнею — але обидва інструменти живуть окремо, і жоден не оформлений як частина досвіду.' },
    findings: [
      {
        sev: 'good',
        title: { en: 'Doesn’t autoplay', uk: 'Не грає само' },
        text: { en: 'Sound is manual only — the right call. Autoplay on a commercial site means an instantly closed tab, especially on a phone.', uk: 'Звук увімкнений тільки вручну — це правильне рішення. Автоплей на комерційному сайті дає негайне закриття вкладки, особливо з телефона.' },
      },
      {
        sev: 'imp',
        title: { en: 'Nobody knows what it is or why', uk: 'Ніхто не знає, що це і навіщо' },
        text: { en: 'An icon without a label or a promise. People don’t press an unknown sound on a work laptop. Give it a reason — “Our café’s playlist” — and it becomes brand, not a surprise.', uk: 'Іконка без підпису й без обіцянки. Людина не натискає невідомий звук на робочому ноутбуці. Потрібна причина: «Плейлист нашої кав’ярні» — тоді це вже частина бренду, а не сюрприз.' },
      },
      {
        sev: 'imp',
        title: { en: 'The player works but says nothing about itself', uk: 'Плеєр працює, але мовчить про себе' },
        text: { en: 'Playback survives page changes and tracks can be skipped — the mechanics are good. Missing: a volume control and the name of what’s playing. The playlist keeps one mood — that’s worth a caption.', uk: 'Відтворення не переривається між сторінками, треки можна перемикати — механіка зроблена добре. Не вистачає гучності й назви того, що грає: плейлист витриманий в одному настрої, і саме це варто підписати.' },
      },
      {
        sev: 'minor',
        title: { en: 'Rights to the tracks', uk: 'Права на трек' },
        text: { en: 'Make sure the music is licensed for a commercial site. Rarely checked — and the reason music sometimes has to be removed after launch.', uk: 'Варто переконатися, що музика ліцензована для комерційного сайту. Це рідко перевіряють — і саме тому іноді доводиться прибирати вже після запуску.' },
      },
    ],
    box: [
      { en: '<strong>What I propose:</strong> merge music and tone into one labelled “atmosphere” block instead of two nameless icons in a corner. One gesture — and the site sounds and speaks like your café.', uk: '<strong>Що я пропоную:</strong> звести музику й тон в один блок «атмосфера» з підписами, а не два безіменні значки в кутку. Один жест — і сайт звучить і говорить як ваша кав’ярня.' },
      { en: 'Music must never be on in the cart or at checkout — there people count money and type details. And the player weighs 1.25 MB, loading for every visitor even if nobody presses play (more in the technical section).', uk: 'При цьому музика ніколи не має бути ввімкненою в кошику й на оформленні: там людина рахує гроші й вводить дані. А плеєр важить 1,25 МБ і вантажиться в кожного відвідувача, навіть якщо музику ніхто не ввімкнув (докладніше в технічному розділі).' },
    ],
  },
};
