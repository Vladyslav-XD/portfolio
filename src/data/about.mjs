// More about me: the introduction, the charts, the habits and the fundraising band of the home page.
// English and Ukrainian side by side; the texts are those of the legacy home page.

export const about = {
  heading: { en: 'More about me', uk: 'Більше про мене' },
  name: {
    label: { en: 'NAME', uk: 'ІМ’Я' },
    value: 'Vladyslav',
    short: { en: '(Vlad, for short)', uk: '(Vlad, скорочено)' },
    hear: { en: 'Hear pronunciation', uk: 'Послухати вимову' },
    sound: '/vlɑːd/',
    say: 'Vlad',
  },
  location: {
    label: { en: 'LOCATION', uk: 'ЛОКАЦІЯ' },
    text: { en: 'I’m based in Dublin, Ireland, and work with clients and teams wherever they are.', uk: 'Я базуюся в Дубліні, Ірландія, і працюю з клієнтами й командами, де б вони не були.' },
    before: { en: 'You’re about ', uk: 'Ти приблизно за ' },
    after: { en: ' from my desk. Far enough to be interesting, close enough to work together.', uk: ' від мого робочого столу. Досить далеко, щоб було цікаво, і досить близько, щоб працювати разом.' },
    note: { en: '* roughly, based on your IP address', uk: '* приблизно, за твоєю IP-адресою' },
    near: { en: 'a few minutes', uk: 'кілька хвилин' },
    unit: { en: 'km', uk: 'км' },
  },
  outside: {
    label: { en: 'OUTSIDE WORK', uk: 'ПОЗА РОБОТОЮ' },
    text: { en: 'Long-distance running and open-water swimming have taught me to stay consistent, manage effort, and keep moving towards long-term goals. After 42 kilometres, most challenges start to look a little more manageable.', uk: 'Біг на довгі дистанції та плавання на відкритій воді навчили мене бути послідовним, розподіляти зусилля й рухатися до довгострокових цілей. Після 42 кілометрів більшість викликів виглядають трохи простішими.' },
  },
  art: {
    label: { en: 'ART', uk: 'АРТ' },
    before: { en: 'I look for inspiration in art and occasionally pick up the brushes myself. I paint mostly for the process, then give the ', uk: 'Я шукаю натхнення в мистецтві й час від часу сам беру до рук пензлі. Малюю переважно заради процесу, а потім дарую ' },
    link: { en: 'results', uk: 'результати' },
    after: { en: ' to friends and family, whether they asked for them or not.', uk: ' друзям і родині, просили вони про це чи ні.' },
  },
  cat: { line: { en: 'I’m a cat person.', uk: 'Я котолюб.' }, caption: { en: 'My cat can smile. Pet him.', uk: 'Мій кіт вміє усміхатися. Погладь його.' } },
};

export const endurance = {
  label: { en: 'BEYOND THE DESK', uk: 'ПОЗА РОБОТОЮ' },
  heading: { en: 'Off the screen, I chase finish lines.', uk: 'Поза екраном я біжу до фінішів.' },
  text: { en: 'Three goals keep me moving: complete all six World Marathon Majors, break three hours in the marathon, and swim the Strait of Gibraltar. Two Majors are done, the three-hour wall came down in Amsterdam (2:52:09), and Gibraltar is still waiting. Pick an event below to see the result and the finish-line photo. The arrows flip through the rest of the album.', uk: 'Три цілі тримають мене в русі: пробігти всі шість World Marathon Majors, вибігти марафон із трьох годин і переплисти Гібралтарську протоку. Два Majors уже є, стіна трьох годин упала в Амстердамі (2:52:09), а Гібралтар ще чекає. Обери подію нижче, щоб побачити результат і фото на фініші. Стрілки гортають решту альбому.' },
  best: 'PB',
  majors: {
    label: { en: 'WORLD MARATHON MAJORS', uk: 'WORLD MARATHON MAJORS' },
    done: { en: '2 / 6 DONE', uk: '2 / 6 ПРОЙДЕНО' },
    notRun: { en: 'not run yet', uk: 'ще не пробіг' },
    cities: [
      { name: { en: 'Tokyo', uk: 'Токіо' } },
      { name: { en: 'Boston', uk: 'Бостон' } },
      { name: { en: 'London', uk: 'Лондон' }, event: 'london', colour: 'red', time: '3:04:14' },
      { name: { en: 'Berlin', uk: 'Берлін' } },
      { name: { en: 'Chicago', uk: 'Чикаго' }, event: 'chicago', colour: 'black', time: '3:24:20' },
      { name: { en: 'New York', uk: 'Нью-Йорк' } },
    ],
  },
  marathon: {
    label: { en: 'THE SUB-3 PROJECT', uk: 'ПРОЄКТ SUB-3' },
    goal: { en: 'GOAL · MARATHON UNDER 3:00:00', uk: 'ЦІЛЬ · МАРАФОН ДО 3:00:00' },
    from: '0:00:00',
    to: '3:00:00',
    note: { en: 'Each bar is my finish time. Sub-3 means stopping before the 3:00:00 line. Amsterdam, my best, stops 7 min 51 sec short of it.', uk: 'Кожна смуга — мій фінішний час. Sub-3 — це зупинитися до лінії 3:00:00. Амстердам, мій найкращий, зупиняється за 7 хв 51 с до неї.' },
    rows: [
      { event: 'amsterdam', place: { en: 'AMSTERDAM', uk: 'АМСТЕРДАМ' }, where: { en: 'NETHERLANDS', uk: 'НІДЕРЛАНДИ' }, best: true, time: '2:52:09' },
      { event: 'london', place: { en: 'LONDON', uk: 'ЛОНДОН' }, where: { en: 'UK', uk: 'ВЕЛИКА БРИТАНІЯ' }, time: '3:04:14' },
      { event: 'chicago', place: { en: 'CHICAGO', uk: 'ЧИКАГО' }, where: { en: 'USA', uk: 'США' }, time: '3:24:20' },
    ],
  },
  water: {
    label: { en: 'SELECTED OPEN WATER', uk: 'ВИБРАНІ ЗАПЛИВИ' },
    goal: { en: 'GOAL · GIBRALTAR 22 KM', uk: 'ЦІЛЬ · ГІБРАЛТАР 22 КМ' },
    from: { en: '0 KM', uk: '0 КМ' },
    to: { en: '22 KM', uk: '22 КМ' },
    note: { en: 'My longest swim so far: 14.5 km on Lake Orta. Gibraltar is 7.5 km further.', uk: 'Найдовший заплив поки що — 14,5 км на озері Орта. До Гібралтару ще 7,5 км.' },
    rows: [
      {
        event: 'orta',
        place: { en: 'GOZZANO', uk: 'ГОЦЦАНО' },
        where: { en: 'LAKE ORTA', uk: 'ОЗЕРО ОРТА' },
        best: true,
        time: '4:16:40',
        km: { en: '14.5', uk: '14,5' },
      },
      {
        event: 'croatia',
        place: { en: 'STARI GRAD', uk: 'СТАРІ ГРАД' },
        where: { en: 'ADRIATIC SEA', uk: 'АДРІАТИЧНЕ МОРЕ' },
        best: true,
        time: '3:03:20',
        km: '10',
      },
      { event: 'skadovsk', place: { en: 'SKADOVSK', uk: 'СКАДОВСЬК' }, where: { en: 'BLACK SEA', uk: 'ЧОРНЕ МОРЕ' }, km: '8' },
      { event: 'kyiv5k', place: { en: 'KYIV', uk: 'КИЇВ' }, where: { en: 'DNIPRO RIVER', uk: 'РІЧКА ДНІПРО' }, best: true, time: '1:26:55', km: '5' },
    ],
  },
};

export const habits = {
  label: { en: 'WHAT THE SPORT TAUGHT ME', uk: 'ЧОГО НАВЧИВ СПОРТ' },
  heading: { en: 'The hard part was never the training. It’s fitting it around everything else.', uk: 'Найважче було не тренуватися, а вписати тренування в усе інше.' },
  text: { en: 'Marathon blocks and open-water seasons have always run alongside full-time work, never instead of it. Doing both for years built five habits I now rely on at the desk far more than on the track.', uk: 'Марафонські блоки й сезони на відкритій воді завжди йшли паралельно з повною зайнятістю, ніколи замість неї. Роки такого поєднання виробили п’ять звичок, якими за робочим столом я користуюся частіше, ніж на доріжці.' },
  sport: { en: 'IN SPORT', uk: 'У СПОРТІ' },
  work: { en: 'AT WORK', uk: 'У РОБОТІ' },
  items: [
    {
      colour: 'red',
      accent: 'red',
      title: { en: 'Planning', uk: 'Планування' },
      sport: { en: 'A 16-week block is written before the first run: peak weeks, recovery weeks, the taper.', uk: '16-тижневий блок розписаний до першого пробіжку: пікові тижні, відновлення, підводка.' },
      work: { en: 'A project gets the same treatment: milestones first, then the work. Scope and deadlines are decided before pixels.', uk: 'Проєкт отримує те саме: спершу віхи, потім робота. Обсяг і дедлайни визначаю до перших пікселів.' },
    },
    {
      colour: 'blue',
      accent: 'blue',
      title: { en: 'Priorities', uk: 'Пріоритети' },
      sport: { en: 'Two worlds don’t fit in one day. Every week something is cut, on purpose, not by accident.', uk: 'Два світи не вміщаються в один день. Щотижня щось відрізається, навмисно, а не випадково.' },
      work: { en: 'The same knife in design: the one flow that moves the metric ships first; the nice-to-haves wait their turn.', uk: 'Той самий ніж у дизайні: спершу той потік, що рухає метрику; приємні дрібниці чекають своєї черги.' },
    },
    {
      colour: 'yellow',
      accent: 'muted',
      title: { en: 'Adaptability', uk: 'Адаптивність' },
      sport: { en: 'Race day rarely matches the plan: heat, wind, a bad night. You adjust pace, not the goal.', uk: 'День забігу рідко збігається з планом: спека, вітер, погана ніч. Змінюєш темп, а не ціль.' },
      work: { en: 'A brief changes mid-sprint, data contradicts the hypothesis. The direction stays, and the route is redrawn without drama.', uk: 'Бриф змінюється посеред спринту, дані спростовують гіпотезу. Напрям лишається, а маршрут перемальовується без драми.' },
    },
    {
      colour: 'ink',
      accent: 'ink',
      title: { en: 'Support', uk: 'Підтримка' },
      sport: { en: 'Nobody finishes a marathon alone: a coach, a training group, a partner at the fence at km 35.', uk: 'Ніхто не фінішує марафон сам: тренер, група, партнерка біля огорожі на 35-му кілометрі.' },
      work: { en: 'I ask developers early, show work before it’s pretty, and give the same kind of support back: reviews, not verdicts.', uk: 'Я рано питаю розробників, показую роботу до того, як вона гарна, і повертаю таку ж підтримку: рев’ю, а не вироки.' },
    },
    {
      colour: 'red',
      accent: 'red',
      title: { en: 'Flexibility', uk: 'Гнучкість' },
      sport: { en: 'A 6 a.m. swim, a lunchtime run, a rest day moved. The routine bends so the season doesn’t break.', uk: 'Заплив о 6 ранку, пробіжка в обід, перенесений день відпочинку. Рутина гнеться, щоб сезон не зламався.' },
      work: { en: 'Time zones, changing teams, tools that come and go: I move between them without needing the perfect setup to start.', uk: 'Я рухаюся між часовими поясами, змінними командами й інструментами, що приходять і йдуть, і не чекаю ідеальних умов, щоб почати.' },
    },
  ],
};

export const fund = {
  label: { en: 'VOLUNTEERING & FUNDRAISING', uk: 'ВОЛОНТЕРСТВО ТА ЗБІР' },
  heading: { en: 'I run for more than a finish line.', uk: 'Я біжу не лише заради фінішу.' },
  text: { en: 'Alongside design, I volunteer and use some of my races to raise funds for causes I care about. My current fundraising page is open below, and you can also support Ukraine directly through UNITED24.', uk: 'Окрім дизайну, я волонтерю та частину своїх забігів присвячую збору коштів на важливі для мене цілі. Моя поточна сторінка збору відкрита нижче, а ще ти можеш підтримати Україну напряму через UNITED24.' },
  links: [
    { href: 'https://eventmaster.ie/fundraising/pages/VF09077710', text: { en: 'My fundraising page', uk: 'Моя сторінка збору' } },
    { href: { en: 'https://u24.gov.ua/', uk: 'https://u24.gov.ua/uk' }, text: { en: 'Support UNITED24', uk: 'Підтримати UNITED24' } },
  ],
};
