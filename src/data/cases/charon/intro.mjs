// CHARON case page: the title, the hero with the live concept site and section 01. Texts, hidden names and links are
// the legacy page's (charon.html), word for word, in both languages; tests/static/case-texts.test.mjs keeps them.

export const same = (text) => ({ en: text, uk: text });
// An image description or hidden name the legacy page had in English only: its Ukrainian is new copy (rebuild
// step 4), waiting for Vlad's proofread. Once he has approved it, it becomes added() and goes into the fixture.
export const draft = (en, uk) => ({ en, uk });

/** The live concept site, embedded in the hero as on the legacy page (Vlad's decision 7 of rebuild step 4). */
export const LIVE_SITE = 'https://charon-beta.vercel.app/';

export const meta = {
  title: {
    en: 'CHARON — a funeral agency that talks about death honestly · Vlad Filon',
    uk: 'CHARON: похоронна агенція, яка чесно говорить про смерть · Влад Філон',
  },
  description: 'CHARON case study — concept funeral-agency website: tone of voice as strategy, interactive atmosphere, send-off cart and tier logic. Designed and built by Vlad Filon.',
};

export const hero = {
  kind: { en: 'WEBSITE · 2026', uk: 'ВЕБСАЙТ · 2026' },
  name: 'CHARON',
  lead: {
    en: 'A concept funeral agency for people who want their final farewell to feel personal, not predictable. Unconventional send-offs, bold art direction and dark humour turn a difficult subject into an experience that feels human, memorable and easier to approach.',
    uk: 'Концепт похоронної агенції для людей, які хочуть, щоб останнє прощання було особистим, а не передбачуваним. Нестандартні проводи, смілива арт-дирекція та темний гумор перетворюють важку тему на досвід, що відчувається людяним, пам’ятним і легшим для сприйняття.',
  },
  role: { en: 'ROLE', uk: 'РОЛЬ' },
  roleText: 'Design Engineer',
  live: { en: 'LIVE · SCROLL, HOVER OR TAP, ADD TO CART', uk: 'ЖИВИЙ САЙТ · СКРОЛЬ, НАВОДЬ АБО ТИЦЯЙ, ДОДАВАЙ У КОШИК' },
  open: { en: 'OPEN FULL SITE ↗', uk: 'ВІДКРИТИ САЙТ ↗' },
  // The site's hero, where the legacy page could show its live site (its fallback). English only on the legacy page.
  still: draft('CHARON hero: “Everyone boards the boat.” and the 1 OBOL coin', 'Hero сайту CHARON: «Everyone boards the boat.» і монета 1 OBOL'),
};

export const brief = {
  kicker: { en: '01 / BRIEF', uk: '01 / БРИФ' },
  title: {
    en: 'A farewell that feels personal — whether you are planning your own or arranging one this week.',
    uk: 'Прощання, яке відчувається особистим — і коли плануєш власне, і коли організовуєш чиєсь цього тижня.',
  },
  paragraphs: [
    {
      en: 'I set myself a hard category on purpose. Death is the one product everybody buys and nobody wants to browse. The category compensates with euphemisms, stock photography and a visual language that hasn’t changed since the nineties — which is exactly why it is worth redesigning.',
      uk: 'Я навмисно обрав складну категорію. Смерть — єдиний продукт, який купують усі, але який ніхто не хоче роздивлятись. Категорія компенсує це евфемізмами, стоковими фото й візуальною мовою, що не змінювалась із дев’яностих — саме тому її варто перепроєктувати.',
    },
    {
      en: 'The brief: an agency for two kinds of people. Those who plan ahead and want their own send-off to be theirs — a tree, a reef, a diamond rather than a plot with carnations. And those who have just lost someone and refuse the default package — they want something better, more personal, and they need it this week. Both deserve honesty, real prices and a service that talks to them like adults. Not a joke site. A serious service with a sense of humour, built on the Stoic idea of memento mori: remembering that you will die is not morbid — it is what makes you choose deliberately while you can. Charon, the ferryman of Greek myth, gives that idea a face, a name and a coin.',
      uk: 'Бриф: агенція для двох типів людей. Ті, хто планує наперед і хоче, щоб їхні проводи були саме їхніми — дерево, риф, діамант замість ділянки з гвоздиками. І ті, хто щойно втратив близького й відмовляється від стандартного пакета — вони хочуть чогось кращого, особистішого, і потрібно це вже цього тижня. Обидві групи заслуговують на чесність, реальні ціни та сервіс, який говорить із ними як із дорослими. Не сайт-жарт. Серйозний сервіс із почуттям гумору, побудований на стоїчній ідеї memento mori: пам’ятати про смерть — не похмуро; саме це змушує обирати свідомо, поки можеш. Харон, перевізник із грецького міфу, дає цій ідеї обличчя, ім’я та монету.',
    },
  ],
  signals: [
    {
      label: { en: 'SIGNAL 01 · CATEGORY', uk: 'СИГНАЛ 01 · КАТЕГОРІЯ' },
      text: { en: 'Visually interchangeable competitors — trust is built by tone, not by templates.', uk: 'Візуально взаємозамінні конкуренти — довіру будує тон, а не шаблон.' },
    },
    {
      label: { en: 'SIGNAL 02 · PEOPLE', uk: 'СИГНАЛ 02 · ЛЮДИ' },
      text: {
        en: 'Planners avoid the subject because the language is unbearable; the bereaved get one default package. Both want something personal.',
        uk: 'Ті, хто планує, уникають теми, бо мова нестерпна; ті, хто в горі, отримують один стандартний пакет. І ті, й інші хочуть чогось особистого.',
      },
    },
    {
      label: { en: 'SIGNAL 03 · MARKET', uk: 'СИГНАЛ 03 · РИНОК' },
      text: { en: 'Eco and “beyond” send-offs are a real, growing niche — nobody sells them like a product you can compare.', uk: 'Еко- та «нестандартні» проводи — реальна зростаюча ніша, але ніхто не продає їх як продукт, який можна порівняти.' },
    },
  ],
};
