// The CHARON story: 9 slides, from the canvas boards "Story · 03 CHARON" (charon-01 … -09 and their -ua twins).
// Texts, hidden names and image descriptions are the boards', in both languages.
// A slide's `kind` picks its template (src/components/story/); `name` is its hidden name. `perch` marks a line a
// raven may stand on (src/scripts/story/ravens.js): its x, as a share of the slide's width, as on the boards.

const SCREENS = { en: 'Screens', uk: 'Екрани' };

const same = (text) => ({ en: text, uk: text });

/** A screenshot of the CHARON site: picture `file` of public/assets/images/stories/charon/. */
const screen = (file, { name, alt, caption }) => ({ kind: 'charon-screen', name, label: SCREENS, heading: name, image: `/assets/images/stories/charon/${file}.jpg`, alt, caption });

export const charon = {
  id: 'charon',
  slides: [
    {
      kind: 'charon-cover',
      name: same('CHARON'),
      label: { en: 'Website · Concept · 2026', uk: 'Сайт · Концепт · 2026' },
      emblem: same('C'),
      title: same('CHARON'),
      lead: { en: 'A concept funeral agency for people who want their final farewell to feel personal, not predictable.', uk: 'Концепт похоронної агенції для тих, хто хоче, щоб останнє прощання було особистим, а не шаблонним.' },
      meta: { en: 'Design + AI-assisted build', uk: 'Дизайн і розробка з AI' },
    },
    {
      kind: 'charon-did',
      name: { en: 'What I did', uk: 'Що я зробив' },
      label: { en: 'What I did · 2026', uk: 'Що я зробив · 2026' },
      heading: { en: 'One person, from research to a live site.', uk: 'Одна людина: від дослідження до живого сайту.' },
      facts: [
        { label: { en: 'Role', uk: 'Роль' }, value: same('Design engineer'), perch: '92' },
        { label: { en: 'Tools', uk: 'Інструменти' }, value: same('Figma · Illustrator · Photoshop · Claude Code · GitHub · Vercel') },
      ],
      points: [
        { mark: 'violet', text: { en: 'Research and competitor analysis', uk: 'Дослідження й аналіз конкурентів' } },
        { mark: 'black', text: { en: 'Positioning and tone of voice', uk: 'Позиціонування й тон комунікації' } },
        // The board sets this one a size smaller and lets it take only its own height.
        { mark: 'violet', text: { en: 'Copy and user flow in English and Ukrainian', uk: 'Тексти й шлях користувача англійською та українською' }, long: true, perch: '90' },
        { mark: 'black', text: { en: 'Visual system: palette, type and icons', uk: 'Візуальна система: палітра, шрифти й іконки' } },
        { mark: 'violet', text: { en: 'Product cards and the cart', uk: 'Картки продуктів і кошик' } },
        { mark: 'black', text: { en: 'Atmosphere: sound, candle cursor, ravens, moon and fog', uk: 'Атмосфера: звук, курсор-свічка, ворони, місяць і туман' } },
        { mark: 'violet', text: { en: 'Build with AI agents and release on Vercel', uk: 'Розробка з AI-агентами й публікація на Vercel' } },
      ],
    },
    {
      kind: 'charon-what',
      name: { en: 'What it is', uk: 'Що це' },
      label: { en: 'What it is', uk: 'Що це' },
      heading: { en: 'A farewell that feels personal, whether you are planning your own or arranging one this week.', uk: 'Особисте прощання: і коли плануєш власне, і коли маєш організувати його вже цього тижня.' },
      rows: [
        { title: { en: 'Category', uk: 'Категорія' }, text: { en: 'Competitors look the same. Trust is built by tone, not by templates.', uk: 'Конкуренти виглядають однаково. Довіру будує тон, а не шаблони.' } },
        { title: { en: 'People', uk: 'Люди' }, text: { en: 'Planners avoid the subject because the language is unbearable; the bereaved get one default package. Both want something personal.', uk: 'Ті, хто планує заздалегідь, уникають теми, бо про неї говорять надто важкою мовою. Тим, хто втратив близьку людину, пропонують один стандартний пакет. І ті, й інші хочуть чогось особистого.' }, perch: '88' },
        { title: { en: 'Market', uk: 'Ринок' }, text: { en: 'Eco and “beyond” send-offs are a real, growing niche. Nobody sells them like a product you can compare.', uk: 'Еко-прощання й прощання «поза звичним» займають реальну нішу, яка росте. Але ніхто не продає їх як продукт, який можна порівняти.' }, perch: '88' },
      ],
    },
    screen('first-screen', {
      name: { en: 'First screen', uk: 'Перший екран' },
      alt: { en: 'Hero: Everyone boards the boat, with Choose a send-off and Consultation buttons', uk: 'Перший екран: заголовок “Everyone boards the boat” і кнопки “Choose a send-off” та “Consultation”' },
      caption: { en: 'Honesty with one smile per screen: dark humour makes a hard subject easier to approach.', uk: 'Чесність і одна усмішка на екран: чорний гумор допомагає підступитися до важкої теми.' },
    }),
    screen('services', {
      name: { en: 'Services, lit by the candle', uk: 'Послуги при світлі свічки' },
      alt: { en: 'Service cards lit by a candle cursor: Cremation, Earth burial, Human composting and more', uk: 'Картки послуг, освітлені курсором-свічкою: Cremation, Earth burial, Human composting та інші' },
      caption: { en: 'The cursor is a lit candle. Its light reveals the dimmed service cards, and a chosen card keeps its own candle lit.', uk: 'Курсор тут став запаленою свічкою. Її світло проявляє приглушені картки послуг, а на обраній картці свічка горить і далі.' },
    }),
    screen('add-ons', {
      name: { en: 'Add-ons with clear prices', uk: 'Доповнення з чіткими цінами' },
      alt: { en: 'The Final Chord add-on tier, marked popular: + €4 500, everything in Quiet Exit plus live post-punk, black dahlias, ceremony direction and a motorcade', uk: 'Рівень-доповнення Final Chord з позначкою популярного: + €4 500, усе з Quiet Exit, а ще живий пост-панк, чорні жоржини, режисура церемонії й кортеж' },
      caption: { en: 'Tiers are add-ons, never packages, so a tier never undoes the ceremony already chosen.', uk: 'Рівні працюють як доповнення, а не як пакети, тож новий рівень не скасовує вже обрану церемонію.' },
    }),
    screen('cart', {
      name: { en: 'The send-off cart', uk: 'Кошик прощання' },
      alt: { en: 'Send-off cart with Cremation, Human composting and Cryonics and an estimated total', uk: 'Кошик прощання з Cremation, Human composting і Cryonics та орієнтовною сумою' },
      caption: { en: 'The cart hands over to a three-field form, the message pre-filled with the list.', uk: 'З кошика людина переходить до форми з трьох полів, а повідомлення вже містить список.' },
    }),
    screen('faq', {
      name: { en: 'Frequently asked', uk: 'Часті запитання' },
      alt: { en: 'Frequently asked questions: Isn’t this a bit too dark? Are you a serious company?', uk: 'Часті запитання: “Isn’t this a bit too dark?”, “Are you a serious company?”' },
      caption: { en: 'Objections are answered right above the form, in the same voice.', uk: 'Відповіді на сумніви стоять просто над формою і звучать тим самим голосом.' },
    }),
    {
      kind: 'end',
      name: { en: 'The full case', uk: 'Повний кейс' },
      points: [
        { en: 'The process, from research to a live site', uk: 'Процес від дослідження до живого сайту' },
        { en: 'The user flow, decision by decision', uk: 'User flow, рішення за рішенням' },
        { en: 'Tone of voice as a strategy', uk: 'Tone of voice як стратегія' },
        { en: 'Atmosphere and interactive details', uk: 'Атмосфера та інтерактивні деталі' },
        { en: 'The cart, built like a product you can compare', uk: 'Кошик, зроблений як продукт, який можна порівняти' },
        { en: 'What I learned, and what I would test first', uk: 'Чого я навчився і що перевірив би першим' },
      ],
    },
  ],
};
