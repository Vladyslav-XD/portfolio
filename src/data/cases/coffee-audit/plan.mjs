// E-commerce UX Audit case page, sections 17 and 18, the call to action and the next project. The legacy page's texts,
// word for word, in both languages.

// The three iterations, each with its time, its goal and five pieces of work.
export const plan = {
  label: { en: '17 / THE PLAN · THREE ITERATIONS', uk: '17 / ПЛАН · ТРИ ІТЕРАЦІЇ' },
  title: { en: 'Three steps. Nothing has to launch at once.', uk: 'Три кроки. Не потрібно запускати все одразу.' },
  lead: { en: 'Three iterations were proposed — each a complete stage with a result ready for implementation, so the owner can start with any one and stop after any one. The order is a recommendation: if wholesale for cafés matters more than the catalogue right now, that goes first.', uk: 'Запропоновано три ітерації — кожна є завершеним етапом із готовим до впровадження результатом, тож власник може почати з будь-якої і зупинитись після будь-якої. Порядок — рекомендація: якщо опт для кав’ярень зараз важливіший за каталог, він іде першим.' },
  iterations: [
    {
      label: { en: 'ITERATION 1', uk: 'ІТЕРАЦІЯ 1' },
      time: { en: 'up to 2 weeks', uk: 'до 2 тижнів' },
      title: { en: 'Stop losing orders', uk: 'Зупинка втрати замовлень' },
      goal: { en: 'Remove the barriers where the buyer has already decided to buy.', uk: 'Прибрати бар’єри там, де покупець уже вирішив купити.' },
      items: [
        {
          name: { en: 'Checkout UX and logic', uk: 'UX і логіка оформлення' },
          text: { en: 'The cart-to-payment path built on usability and error-prevention principles: city and branch, delivery cost, sane defaults.', uk: 'Шлях від кошика до оплати за принципами usability й запобігання помилкам: місто й відділення, вартість доставки, розумні значення за замовчуванням.' },
        },
        {
          name: { en: 'Visual hierarchy and typography', uk: 'Візуальна ієрархія й типографіка' },
          text: { en: 'Readability, contrast and states — the interface itself shows what to do next.', uk: 'Читабельність, контраст і стани: інтерфейс сам показує, що робити далі.' },
        },
        {
          name: { en: 'Accessibility', uk: 'Доступність' },
          text: { en: 'Key screens against WCAG 2.2 AA: contrast, keyboard, field labels, tap targets.', uk: 'Ключові екрани за критеріями WCAG 2.2 AA: контраст, клавіатура, підписи полів, зони натискання.' },
        },
        {
          name: { en: 'Responsive consistency', uk: 'Адаптивність і консистентність' },
          text: { en: 'The same behaviour on the phone and on the desktop.', uk: 'Однакова поведінка інтерфейсу на телефоні й десктопі.' },
        },
        {
          name: { en: 'Measurability', uk: 'Вимірюваність результату' },
          text: { en: 'An analytics event structure that shows exactly where people leave the checkout.', uk: 'Структура подій аналітики, щоб бачити, де саме люди залишають оформлення.' },
        },
      ],
    },
    {
      label: { en: 'ITERATION 2', uk: 'ІТЕРАЦІЯ 2' },
      time: { en: '3–4 weeks', uk: '3–4 тижні' },
      title: { en: 'Optimise the coffee choice', uk: 'Оптимізація вибору кави' },
      goal: { en: 'Help the buyer pick their lot with confidence — in ten seconds.', uk: 'Допомогти покупцеві впевнено обрати свій сорт — за десять секунд.' },
      items: [
        {
          name: { en: 'Information architecture', uk: 'Інформаційна архітектура' },
          text: { en: 'The difference between lots is visible already in the catalogue, without page changes.', uk: 'Різницю між сортами видно вже в каталозі, без переходів між сторінками.' },
        },
        {
          name: { en: 'Search and navigation', uk: 'Пошук і навігація' },
          text: { en: 'Paths for the expert and for the newcomer who doesn’t know coffee.', uk: 'Сценарії і для знавця, і для новачка, який у каві не розбирається.' },
        },
        {
          name: { en: 'Behavioural psychology of choice', uk: 'Поведінкова психологія вибору' },
          text: { en: 'Less cognitive load and less fear of “picking the wrong one”.', uk: 'Менше когнітивного навантаження й страху «обрати не те».' },
        },
        {
          name: { en: 'Product visual system', uk: 'Візуальна система продукту' },
          text: { en: 'One hierarchy for specs, price and the primary action — built for fast scanning.', uk: 'Єдина ієрархія характеристик, ціни й основної дії — під швидке сканування.' },
        },
        {
          name: { en: 'Mobile-first UX', uk: 'Адаптивний UX' },
          text: { en: 'Key scenarios designed for the phone first, fully adapted for the desktop.', uk: 'Ключові сценарії насамперед для телефона, з повною адаптацією для десктопа.' },
        },
      ],
    },
    {
      label: { en: 'ITERATION 3', uk: 'ІТЕРАЦІЯ 3' },
      time: { en: '3–4 weeks', uk: '3–4 тижні' },
      title: { en: 'Repeat purchases and new revenue', uk: 'Повторні покупки й новий дохід' },
      goal: { en: 'Turn the site into a system that brings the customer back.', uk: 'Перетворити сайт у систему, яка повертає клієнта.' },
      items: [
        {
          name: { en: 'Retention and reorder', uk: 'Утримання й повторна покупка' },
          text: { en: 'Return scenarios, one-tap reorder, a future subscription.', uk: 'Сценарії повернення, повторного замовлення й майбутньої підписки.' },
        },
        {
          name: { en: 'Order value', uk: 'Збільшення цінності замовлення' },
          text: { en: 'Relevant recommendations without aggressive selling or an overloaded path.', uk: 'Релевантні рекомендації без агресивного продажу й перевантаження шляху.' },
        },
        {
          name: { en: 'New user scenarios', uk: 'Нові користувацькі сценарії' },
          text: { en: 'Separate paths for cafés, gifts and the Barista School.', uk: 'Окремі шляхи для кав’ярень, подарунків і Школи бариста.' },
        },
        {
          name: { en: 'Behavioural design', uk: 'Поведінковий дизайн' },
          text: { en: 'Trust, social proof and lower risk of the first purchase.', uk: 'Довіра, соціальне підтвердження й зниження ризику першої покупки.' },
        },
        {
          name: { en: 'Systemness', uk: 'Системність' },
          text: { en: 'Shared components and rules so the site doesn’t fall apart into different logics.', uk: 'Спільні компоненти й правила, щоб сайт не розпадався на різні логіки.' },
        },
      ],
    },
  ],
  why: {
    label: { en: 'WHY NOT A FULL REDESIGN', uk: 'ЧОМУ НЕ ПОВНИЙ РЕДИЗАЙН' },
    text: { en: 'By the site’s current state I don’t recommend it. It makes sense only if the brand separately decides to change its positioning, packaging or the whole visual system — then one coherent project beats redoing the same thing three times. The iterations aren’t lost in that case: the work carries over into the new project.', uk: 'За поточним станом сайту я цей сценарій не рекомендую. Він має сенс лише якщо бренд окремо вирішить змінювати позиціювання, упаковку чи всю візуальну систему — тоді один цілісний проєкт дешевший, ніж тричі переробляти те саме. Ітерації при цьому не пропадають — зроблене входить у новий проєкт.' },
  },
};

export const learnings = {
  label: { en: '18 / DELIVERABLE & LEARNINGS', uk: '18 / РЕЗУЛЬТАТ І ВИСНОВКИ' },
  title: { en: 'A report the owner can act on one step at a time.', uk: 'Звіт, з яким власник може працювати покроково.' },
  items: [
    {
      label: { en: 'LEARNED · 01', uk: 'ВИСНОВОК · 01' },
      text: { en: 'An audit that gets acted on is an audit that prioritises. The critical / important / minor tag turned out to be the most useful thing on every page — the owner reads the red first and knows where the money leaks.', uk: 'Аудит, за яким діють, — це аудит, який пріоритезує. Позначки критично / важливо / дрібне виявились найкориснішим елементом кожної сторінки: власник спершу читає червоне і знає, де витікають гроші.' },
    },
    {
      label: { en: 'LEARNED · 02', uk: 'ВИСНОВОК · 02' },
      text: { en: 'Cheap fixes first. A wrong country in a caption and a missing address field cost more than any redesign — and are fixed in days. Leading with them made the plan credible.', uk: 'Спершу дешеві виправлення. Невірна країна в описі й відсутнє поле адреси коштують більше за будь-який редизайн — і виправляються за дні. Саме з них починається довіра до плану.' },
    },
    {
      label: { en: 'LEARNED · 03', uk: 'ВИСНОВОК · 03' },
      text: { en: 'Measure before promising. I named no conversion figure anywhere and made analytics the first work item — the only honest way to show the effect of a change to a small business.', uk: 'Вимірювати, перш ніж обіцяти. Я ніде не назвав відсоток конверсії й поставив аналітику першим пунктом роботи — єдиний чесний спосіб показати малому бізнесу ефект від змін.' },
    },
  ],
};

export const cta = {
  kicker: { en: 'SELLING ONLINE?', uk: 'ПРОДАЄТЕ ОНЛАЙН?' },
  title: { en: 'Let’s find where your buyers leave.', uk: 'Знайдімо, де йдуть ваші покупці.' },
  start: { en: 'Start a project →', uk: 'Почати проєкт →' },
};

// The next case study.
export const next = { label: { en: 'NEXT PROJECT', uk: 'НАСТУПНИЙ ПРОЄКТ' }, page: 'smart-school', name: 'IT Smart School' };
