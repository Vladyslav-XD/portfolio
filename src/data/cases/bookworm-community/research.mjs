// Bookworm Community case page: 02 (the research), 03 (the two personas), 04 (jobs to be done) and the band "Safety by
// design". The legacy page's texts, word for word, in both languages. The texts the legacy page showed in English on
// its Ukrainian page too (the kickers, two devices, the personas' details, the people's names) got Ukrainian on
// 8 Dec 2026 (Vlad's answer; draft() until his proofread). The method name "04 / JOBS TO BE DONE" stays English,
// marked lang="en".

import { draft } from './intro.mjs';

const same = (text) => ({ en: text, uk: text });
/** A text the legacy page shows in English in both languages: marked lang="en" on the Ukrainian page. */
const english = (text) => ({ ...same(text), english: true });

/** A bar of the survey: its label and its length (the legacy page's width in per cent). */
const bar = (label, width) => ({ label, width });

export const research = {
  kicker: draft('02 / USER RESEARCH', '02 / ДОСЛІДЖЕННЯ КОРИСТУВАЧІВ'),
  title: { en: 'I researched with both kids and their parents.', uk: 'Я досліджував і дітей, і їхніх батьків.' },
  lead: {
    en: 'A survey of 25 families, plus interviews with children (7–12) and their parents, captured how kids find books today — and what parents need to feel safe letting them explore online.',
    uk: 'Опитування 25 родин разом з інтерв’ю з дітьми (7–12) та батьками показало, як діти знаходять книжки сьогодні — і що потрібно батькам, щоб спокійно відпускати їх онлайн.',
  },
  // Three bars each, in red, yellow and blue.
  charts: [
    { label: { en: 'HOW OFTEN KIDS READ', uk: 'ЯК ЧАСТО ЧИТАЮТЬ ДІТИ' }, bars: [bar({ en: 'Daily', uk: 'Щодня' }, 90), bar({ en: 'Weekly', uk: 'Щотижня' }, 62), bar({ en: 'Occasionally', uk: 'Інколи' }, 40)] },
    { label: { en: 'DEVICE KIDS USE', uk: 'ПРИСТРІЙ ДИТИНИ' }, bars: [bar(draft('Tablet', 'Планшет'), 88), bar({ en: 'Phone', uk: 'Телефон' }, 55), bar(draft('Computer', 'Комп’ютер'), 42)] },
    { label: { en: 'HOW KIDS FIND BOOKS', uk: 'ЯК ДІТИ ЗНАХОДЯТЬ КНИЖКИ' }, bars: [bar({ en: 'Parents & teachers', uk: 'Батьки й вчителі' }, 84), bar({ en: 'School library', uk: 'Шкільна бібліотека' }, 58), bar({ en: 'Friends at school', uk: 'Друзі у школі' }, 46)] },
    { label: { en: 'PREFERRED FORMAT', uk: 'ФОРМАТ ЧИТАННЯ' }, bars: [bar({ en: 'Print books', uk: 'Паперові' }, 82), bar({ en: 'E-books', uk: 'Е-книги' }, 64), bar({ en: 'Audiobooks', uk: 'Аудіокниги' }, 38)] },
  ],
  note: { en: 'Relative preference across surveyed families · n = 25', uk: 'Відносні вподобання серед опитаних родин · n = 25' },
  // who: the name as the legacy page writes it in both languages, then the role.
  quotes: [
    { text: { en: '“She loves stories, but I worry about what she finds online. I need to see what she reads and who she talks to.”', uk: '«Вона обожнює історії, але я хвилююся, що вона знайде онлайн. Мені треба бачити, що вона читає і з ким спілкується.»' }, who: draft('Olena', 'Олена'), role: { en: 'Parent', uk: 'Мама' } },
    { text: { en: '“I want my own bookshelf with cool covers — and a badge every time I finish a book!”', uk: '«Хочу власну поличку з класними обкладинками — і бейдж щоразу, як дочитаю книжку!»' }, who: draft('Sofia, 9', 'Софія, 9'), role: { en: 'Young reader', uk: 'Юна читачка' } },
    { text: { en: '“If it’s safe and helps her learn without nagging, I’m happy to let her explore on her own.”', uk: '«Якщо це безпечно й допомагає їй вчитися без нудних повчань — я радо відпущу її досліджувати самій.»' }, who: draft('Marko', 'Марко'), role: { en: 'Parent', uk: 'Тато' } },
    { text: { en: '“I like talking about books with my friends — but only my friends.”', uk: '«Люблю говорити про книжки з друзями — але тільки з друзями.»' }, who: draft('Danylo, 11', 'Данило, 11'), role: { en: 'Young reader', uk: 'Юний читач' } },
  ],
};

export const personas = {
  kicker: draft('03 / USER PERSONAS', '03 / ПЕРСОНИ КОРИСТУВАЧІВ'),
  title: { en: 'Two people decide: the child and the parent.', uk: 'Рішення ухвалюють двоє: дитина і батьки.' },
  lead: {
    en: 'A child is the everyday user, but a parent grants access and trust. I designed for both — the explorer and the gatekeeper. Hover a card to bring it forward.',
    uk: 'Дитина — щоденний користувач, але доступ і довіру дають батьки. Я проєктував для обох — для дослідника й для «воротаря». Наведи на картку, щоб винести її вперед.',
  },
  // tone: the card's ground, blue (the child) or the page's surface (the parent). meter: the bar under the quote.
  cards: [
    {
      tone: 'child',
      letter: draft('S', 'С'),
      name: draft('Sofia Koval', 'Софія Коваль'),
      about: draft('9 · 3rd grade · Kyiv', '9 · 3-й клас · Київ'),
      role: { en: 'THE YOUNG READER', uk: 'ЮНА ЧИТАЧКА' },
      quote: { en: '“I want my own shelf with cool covers — and to read more books than my best friend!”', uk: '«Хочу власну поличку з класними обкладинками — і прочитати більше книжок, ніж моя найкраща подруга!»' },
      meter: { label: { en: 'BOOKS REVIEWED', uk: 'ВІДГУКІВ НАПИСАНО' }, count: '12', unit: { en: 'books', uk: 'книжок' }, width: 80 },
      lists: [
        { label: { en: 'GOALS', uk: 'ЦІЛІ' }, items: [{ en: 'Find fun books for her age', uk: 'Знаходити цікаві книжки за віком' }, { en: 'Grow a shelf she can show off', uk: 'Збирати поличку, якою можна хвалитися' }, { en: 'Earn badges for finishing', uk: 'Заробляти бейджі за прочитане' }, { en: 'Chat about books with friends', uk: 'Балакати про книжки з друзями' }] },
        { label: { en: 'FRUSTRATIONS', uk: 'ЩО ДРАТУЄ' }, items: [{ en: 'Grown-up apps are confusing', uk: 'Дорослі застосунки заплутані' }, { en: 'Too much reading, tiny buttons', uk: 'Багато тексту, крихітні кнопки' }, { en: 'Nothing feels made for her', uk: 'Ніщо не зроблено для неї' }] },
      ],
    },
    {
      tone: 'parent',
      letter: draft('O', 'О'),
      name: draft('Olena Koval', 'Олена Коваль'),
      about: draft('36 · HR manager · Sofia’s mum', '36 · HR-менеджерка · мама Софії'),
      role: { en: 'THE GATEKEEPER', uk: '«ВОРОТАР»' },
      quote: { en: '“I want her to love reading — but I need to know it’s safe and not just more screen time.”', uk: '«Хочу, щоб вона полюбила читати — але мені треба знати, що це безпечно й не просто ще один екран.»' },
      meter: { label: { en: 'TRUST IN APP (BEFORE → AFTER)', uk: 'ДОВІРА (ДО → ПІСЛЯ)' }, value: { en: 'high', uk: 'висока' }, width: 88 },
      lists: [
        { label: { en: 'NEEDS', uk: 'ПОТРЕБИ' }, items: [{ en: 'Age-appropriate, safe content', uk: 'Безпечний контент за віком' }, { en: 'Control over friends & chat', uk: 'Контроль друзів і чату' }, { en: 'A clear view of what she reads', uk: 'Чіткий огляд, що вона читає' }, { en: 'Screen-time limits', uk: 'Ліміти екранного часу' }] },
        { label: { en: 'FEARS', uk: 'СТРАХИ' }, items: [{ en: 'Strangers contacting her child', uk: 'Незнайомці пишуть дитині' }, { en: 'Inappropriate books or reviews', uk: 'Невідповідні книжки чи відгуки' }, { en: 'Addictive, manipulative design', uk: 'Залежний, маніпулятивний дизайн' }] },
      ],
    },
  ],
};

export const jobs = {
  kicker: english('04 / JOBS TO BE DONE'),
  title: { en: 'When… I want… so that…', uk: 'Коли… я хочу… щоб…' },
  lead: {
    en: 'Four core jobs a young reader hires Bookworm to do — each traced from the trigger, through the motivation, to the result.',
    uk: 'Чотири ключові задачі, заради яких юний читач «наймає» Bookworm — кожна простежена від тригера через мотивацію до результату.',
  },
  // Three rows of four: the trigger, the motivation, the result.
  rows: [
    { name: 'when', label: { en: 'WHEN', uk: 'КОЛИ' }, cells: [{ en: 'I’m looking for my next great book.', uk: 'Шукаю свою наступну класну книжку.' }, { en: 'I just finished a book I loved.', uk: 'Щойно дочитала книжку, яка дуже сподобалась.' }, { en: 'My friend keeps talking about a series.', uk: 'Подруга весь час говорить про серію.' }, { en: 'I want to know which books are popular now.', uk: 'Хочу знати, які книжки зараз популярні.' }] },
    { name: 'want', label: { en: 'I WANT', uk: 'Я ХОЧУ' }, cells: [{ en: 'Discover books that fit my age and what I love.', uk: 'Знаходити книжки за віком і до смаку.' }, { en: 'Rate it, write a short review and share it.', uk: 'Оцінити, написати короткий відгук і поділитися.' }, { en: 'Join the discussion and ask questions.', uk: 'Долучитися до обговорення й ставити питання.' }, { en: 'See what other kids my age recommend most.', uk: 'Бачити, що найбільше радять однолітки.' }] },
    { name: 'so', label: { en: 'SO THAT', uk: 'ЩОБ' }, cells: [{ en: 'I add them to my shelf and never run out of ideas.', uk: 'Додаю їх на поличку й завжди маю що читати.' }, { en: 'Friends see my opinion and I earn a badge.', uk: 'Друзі бачать мою думку, а я отримую бейдж.' }, { en: 'I feel part of a club of readers like me.', uk: 'Почуваюся частиною клубу таких самих читачів.' }, { en: 'I pick trusted books and recommend my own.', uk: 'Обираю перевірені книжки й раджу свої.' }] },
  ],
  hypothesesLabel: { en: 'HYPOTHESES THAT FOLLOWED', uk: 'ГІПОТЕЗИ, ЩО ВИПЛИВЛИ' },
  // colour: the number's, red, blue or ink.
  hypotheses: [
    { colour: 'red', text: { en: 'Kids want recommendations from peers, not algorithms alone.', uk: 'Діти хочуть порад від однолітків, а не лише від алгоритму.' } },
    { colour: 'blue', text: { en: 'Sharing reviews and badges drives them to read and return.', uk: 'Відгуки й бейджі спонукають їх читати й повертатися.' } },
    { colour: 'ink', text: { en: 'Parents will allow it only if it feels safe and controllable.', uk: 'Батьки дозволять це лише якщо відчуватимуть безпеку й контроль.' } },
  ],
};

export const safety = {
  kicker: { en: 'SAFETY BY DESIGN', uk: 'БЕЗПЕКА ЗА ЗАМОВЧУВАННЯМ' },
  title: { en: 'A place parents can trust.', uk: 'Місце, якому довіряють батьки.' },
  lead: {
    en: 'For a children’s product, safety isn’t a feature — it’s the foundation. Every decision was checked against one question: would a parent feel comfortable here?',
    uk: 'Для дитячого продукту безпека — не фіча, а фундамент. Кожне рішення перевірялося одним питанням: чи буде батькам тут спокійно?',
  },
  // colour: the number's, yellow, green, red or blue. A soft hyphen (U+00AD) breaks a long Ukrainian word, as on the
  // legacy page.
  pillars: [
    { colour: 'yellow', title: { en: 'Parental dashboard', uk: 'Батьківська панель' }, text: { en: 'Parents see what their child reads, sets time limits and approves friends.', uk: 'Батьки бачать, що читає дитина, ставлять ліміти часу й підтверджують друзів.' } },
    { colour: 'green', title: { en: 'Private by default', uk: 'Приватність за замовчу­ванням' }, text: { en: 'No real names, no public profiles — kids connect only with approved friends.', uk: 'Без справжніх імен і публічних профілів — діти спілкуються лише з підтвердженими друзями.' } },
    { colour: 'red', title: { en: 'Moderated content', uk: 'Модеро­ваний контент' }, text: { en: 'Age-rated books and reviews; reporting is one friendly tap away.', uk: 'Книжки й відгуки з віковим рейтингом; поскаржитися — один дружній тап.' } },
    { colour: 'blue', title: { en: 'Healthy habits', uk: 'Здорові звички' }, text: { en: 'Gentle reading goals and breaks — built to encourage, never to addict.', uk: 'М’які цілі читання й перерви — щоб заохочувати, а не «затягувати».' } },
  ],
};
