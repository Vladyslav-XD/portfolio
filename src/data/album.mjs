// The photo album of More about me: twelve entries, each with its frames (photos and two videos) and captions.
// English and Ukrainian side by side; the texts are those of the legacy home page.

export const album = {
  name: { en: 'Beyond the desk: photo album', uk: 'Поза роботою: фотоальбом' },
  showing: { en: 'NOW SHOWING', uk: 'ЗАРАЗ ПОКАЗАНО' },
  previous: { en: 'Previous photo', uk: 'Попереднє фото' },
  next: { en: 'Next photo', uk: 'Наступне фото' },
  slots: [
    {
      id: 'amsterdam',
      colour: 'red',
      name: { en: 'Amsterdam Marathon', uk: 'Амстердамський марафон' },
      frames: [
        { key: 'amsterdam-run', video: '/assets/video/home/end-amsterdam-run.mp4', poster: '/assets/images/home/end-amsterdam-run.webp', alt: { en: 'Amsterdam Marathon: running past the I amsterdam letters', uk: 'Амстердамський марафон: біжу повз літери I amsterdam' } },
        { key: 'amsterdam-joy', src: '/assets/images/home/end-amsterdam-joy.webp', alt: { en: 'Amsterdam Marathon: arms wide near the finish', uk: 'Амстердамський марафон: руки вшир перед фінішем' } },
        { key: 'amsterdam-finish', src: '/assets/images/home/end-amsterdam-finish.webp', alt: { en: 'Amsterdam Marathon: 25 metres to the finish in the Olympic Stadium', uk: 'Амстердамський марафон: 25 метрів до фінішу на Олімпійському стадіоні' } },
        { key: 'amsterdam-bell', video: '/assets/video/home/end-amsterdam-bell.mp4', poster: '/assets/images/home/end-amsterdam-bell.webp', alt: { en: 'Ringing the PB bell after the Amsterdam Marathon', uk: 'Дзвоню у дзвін особистого рекорду після Амстердамського марафону' } },
      ],
      captions: [
        { frames: [0, 1, 2], colour: 'red', kicker: { en: 'AMSTERDAM MARATHON · PB · SUB-3', uk: 'АМСТЕРДАМСЬКИЙ МАРАФОН · PB · SUB-3' }, big: '02:52:09', text: { en: '7 min 51 sec under the three-hour wall.', uk: 'На 7 хв 51 с швидше за стіну трьох годин.' } },
        { frames: [3], colour: 'red', kicker: { en: 'AMSTERDAM MARATHON · AFTER THE FINISH', uk: 'АМСТЕРДАМСЬКИЙ МАРАФОН · ПІСЛЯ ФІНІШУ' }, line: { en: 'Personal best? Then you ring the bell.', uk: 'Особистий рекорд? Тоді дзвониш у дзвін.' } },
      ],
    },
    {
      id: 'london',
      colour: 'red',
      name: { en: 'London Marathon', uk: 'Лондонський марафон' },
      frames: [
        { key: 'london', src: '/assets/images/home/end-london.webp', alt: { en: 'London Marathon: with my wife', uk: 'Лондонський марафон: із дружиною' } },
      ],
      captions: [
        { colour: 'red', kicker: { en: 'LONDON MARATHON', uk: 'ЛОНДОНСЬКИЙ МАРАФОН' }, big: '03:04:14', text: { en: '4 min 14 sec from the three-hour wall.', uk: '4 хв 14 с до стіни трьох годин.' } },
      ],
    },
    {
      id: 'chicago',
      colour: 'ink',
      name: { en: 'Chicago Marathon', uk: 'Чиказький марафон' },
      frames: [
        { key: 'chicago', src: '/assets/images/home/end-chicago.webp', alt: { en: 'Chicago Marathon finish', uk: 'Фініш Чиказького марафону' } },
      ],
      captions: [
        { colour: 'yellow', kicker: { en: 'CHICAGO MARATHON', uk: 'ЧИКАЗЬКИЙ МАРАФОН' }, big: '03:24:20', text: { en: 'Retrospective in progress.', uk: 'Ретроспектива ще триває.' } },
      ],
    },
    {
      id: 'dublin',
      colour: 'red',
      name: { en: 'Fastlane 10K, Dublin', uk: 'Fastlane 10K, Дублін' },
      frames: [
        { key: 'dublin', src: '/assets/images/home/end-dublin.webp', alt: { en: 'Fastlane 10K, Dublin: personal best 37:15', uk: 'Fastlane 10K, Дублін: особистий рекорд 37:15' } },
      ],
      captions: [
        { colour: 'red', kicker: { en: 'FASTLANE 10K, DUBLIN · PB', uk: 'FASTLANE 10K, ДУБЛІН · PB' }, big: '37:15', text: { en: 'Personal best. The jump was involuntary.', uk: 'Особистий рекорд. Стрибок вийшов сам собою.' } },
      ],
    },
    {
      id: 'orta',
      colour: 'blue',
      name: { en: 'Lake Orta, Italy', uk: 'Озеро Орта, Італія' },
      frames: [
        { key: 'orta-solo', src: '/assets/images/home/end-orta-solo.webp', alt: { en: 'Oceanman Lago d’Orta', uk: 'Oceanman Lago d’Orta' } },
        { key: 'orta', src: '/assets/images/home/end-orta.webp', alt: { en: 'Lake Orta open water', uk: 'Відкрита вода, озеро Орта' } },
      ],
      captions: [
        { colour: 'blue', kicker: { en: 'LAKE ORTA, ITALY · OPEN WATER', uk: 'ОЗЕРО ОРТА, ІТАЛІЯ · ВІДКРИТА ВОДА' }, big: { en: '14.5 KM', uk: '14,5 КМ' }, time: '04:16:40', text: { en: 'It’s really just for fun.', uk: 'Це справді просто заради фану.' } },
      ],
    },
    {
      id: 'croatia',
      colour: 'yellow',
      name: { en: 'Oceanman Stari Grad, Croatia', uk: 'Oceanman Старі Град, Хорватія' },
      frames: [
        { key: 'croatia-award', src: '/assets/images/home/end-croatia-award.webp', alt: { en: 'Oceanman Stari Grad, Croatia: age-group silver award', uk: 'Oceanman Старі Град, Хорватія: срібло у віковій категорії' } },
        { key: 'croatia-medal', src: '/assets/images/home/end-croatia-medal.webp', alt: { en: 'Oceanman Stari Grad silver medal', uk: 'Срібна медаль Oceanman Старі Град' } },
      ],
      captions: [
        { colour: 'yellow', kicker: { en: 'OCEANMAN STARI GRAD, CROATIA · 2ND IN AGE GROUP', uk: 'OCEANMAN СТАРІ ГРАД, ХОРВАТІЯ · 2-ГЕ У ВІКОВІЙ КАТЕГОРІЇ' }, big: { en: '10 KM', uk: '10 КМ' }, time: '03:03:20', text: { en: 'Silver from the Adriatic.', uk: 'Срібло з Адріатики.' } },
      ],
    },
    {
      id: 'kyiv5k',
      colour: 'blue',
      name: { en: 'Oceanman Kyiv, 5 km', uk: 'Oceanman Київ, 5 км' },
      frames: [
        { key: 'kyiv-5k', src: '/assets/images/home/end-kyiv-5k.webp', alt: { en: 'Oceanman Kyiv 5 km: selfie with the medal', uk: 'Oceanman Київ, 5 км: селфі з медаллю' } },
      ],
      captions: [
        { colour: 'blue', kicker: { en: 'OCEANMAN KYIV, UKRAINE · 5 KM · PB', uk: 'OCEANMAN КИЇВ, УКРАЇНА · 5 КМ · PB' }, big: '01:26:55', text: { en: 'The Dnipro was on my side that day.', uk: 'Того дня Дніпро був на моєму боці.' } },
      ],
    },
    {
      id: 'kyiv',
      colour: 'yellow',
      name: { en: 'Oceanman Kyiv: finish and relay', uk: 'Oceanman Київ: фініш і естафета' },
      frames: [
        { key: 'kyiv-finish', src: '/assets/images/home/end-kyiv-finish.webp', alt: { en: 'Oceanman Kyiv finish: exhausted, medal on', uk: 'Фініш Oceanman Київ: виснажений, з медаллю' } },
        { key: 'kyiv-relay', src: '/assets/images/home/end-kyiv-relay.webp', alt: { en: 'Oceanman Kyiv 2023: relay team on the podium', uk: 'Oceanman Київ 2023: естафетна команда на подіумі' } },
        { key: 'kyiv-medal', src: '/assets/images/home/end-kyiv-medal.webp', alt: { en: 'Oceanman Team medal, Kyiv 2023', uk: 'Командна медаль Oceanman, Київ 2023' } },
      ],
      captions: [
        { frames: [0], colour: 'yellow', kicker: { en: 'OCEANMAN KYIV, UKRAINE', uk: 'OCEANMAN КИЇВ, УКРАЇНА' }, line: { en: 'The price of a medal is written on my face.', uk: 'Ціна медалі написана на обличчі.' } },
        { frames: [1, 2], colour: 'yellow', kicker: { en: 'OCEANMAN KYIV, UKRAINE · TEAM RELAY', uk: 'OCEANMAN КИЇВ, УКРАЇНА · ЕСТАФЕТА' }, line: { en: 'Relays are teamwork with a stopwatch.', uk: 'Естафета — це командна робота із секундоміром.' } },
      ],
    },
    {
      id: 'kropswim',
      colour: 'blue',
      name: { en: 'KropSwim, Kropyvnytskyi', uk: 'KropSwim, Кропивницький' },
      frames: [
        { key: 'kropswim-award', src: '/assets/images/home/end-kropswim-award.webp', alt: { en: 'KropSwim 2023, Kropyvnytskyi: 2nd place award', uk: 'KropSwim 2023, Кропивницький: нагорода за 2-ге місце' } },
        { key: 'kropswim-selfie', src: '/assets/images/home/end-kropswim-selfie.webp', alt: { en: 'KropSwim: selfie with the medal', uk: 'KropSwim: селфі з медаллю' } },
      ],
      captions: [
        { colour: 'blue', kicker: { en: 'KROPSWIM, KROPYVNYTSKYI, UKRAINE · 2ND PLACE', uk: 'KROPSWIM, КРОПИВНИЦЬКИЙ, УКРАЇНА · 2-ГЕ МІСЦЕ' }, line: { en: 'Second place, first-class lake.', uk: 'Друге місце — першокласне озеро.' } },
      ],
    },
    {
      id: 'skadovsk',
      colour: 'yellow',
      name: { en: 'Dzharylhach → Skadovsk', uk: 'Джарилгач → Скадовськ' },
      frames: [
        { key: 'skadovsk-wife', src: '/assets/images/home/end-skadovsk-wife.webp', alt: { en: 'Legendary Swim 2021: with my wife at the finish', uk: 'Legendary Swim 2021: із дружиною на фініші' } },
        { key: 'skadovsk-start', src: '/assets/images/home/end-skadovsk-start.webp', alt: { en: 'Legendary Swim: mass start', uk: 'Legendary Swim: масовий старт' } },
        { key: 'skadovsk-exit', src: '/assets/images/home/end-skadovsk-exit.webp', alt: { en: 'Legendary Swim: leaving the water', uk: 'Legendary Swim: вихід із води' } },
        { key: 'skadovsk-brand', src: '/assets/images/home/end-skadovsk-brand.webp', alt: { en: 'With the Ukrainian flag and the My Eco Pharmacy flag at Legendary Swim, Skadovsk', uk: 'З прапором України і прапором «Моя Еко Аптека» на Legendary Swim, Скадовськ' } },
      ],
      captions: [
        { frames: [0, 1, 2], colour: 'yellow', kicker: { en: 'DZHARYLHACH → SKADOVSK, UKRAINE', uk: 'ДЖАРИЛГАЧ → СКАДОВСЬК, УКРАЇНА' }, big: { en: '8 KM', uk: '8 КМ' }, text: { en: 'From the island to the mainland, with my wife.', uk: 'З острова на материк разом із дружиною.' } },
        {
          frames: [3],
          colour: 'yellow',
          kicker: { en: 'DZHARYLHACH → SKADOVSK, UKRAINE', uk: 'ДЖАРИЛГАЧ → СКАДОВСЬК, УКРАЇНА' },
          line: { en: 'Brand marketing, open-water edition.', uk: 'Бренд-маркетинг: версія для відкритої води.' },
          link: { page: 'my-eco-pharmacy', text: { en: 'Pharmacy Brand System', uk: 'Pharmacy Brand System' } },
        },
      ],
    },
    {
      id: 'romanchuk',
      colour: 'blue',
      name: { en: 'With Mykhailo Romanchuk', uk: 'З Михайлом Романчуком' },
      frames: [
        { key: 'romanchuk', src: '/assets/images/home/end-romanchuk.webp', alt: { en: 'Selfie at the pool with Olympic medallist Mykhailo Romanchuk before training', uk: 'Селфі в басейні з олімпійським призером Михайлом Романчуком перед тренуванням' } },
      ],
      captions: [
        { colour: 'blue', kicker: { en: 'IN THE POOL · WITH MYKHAILO ROMANCHUK', uk: 'У БАСЕЙНІ · З МИХАЙЛОМ РОМАНЧУКОМ' }, line: { en: 'Borrowing some energy from an Olympic medallist.', uk: 'Позичаю трохи енергії в олімпійського призера.' } },
      ],
    },
    {
      id: 'dnipro',
      colour: 'ink',
      name: { en: 'Dnipro, winter 2024', uk: 'Дніпро, зима 2024' },
      frames: [
        { key: 'dnipro-damage', src: '/assets/images/home/end-dnipro-damage.webp', alt: { en: 'Swimming pool in Dnipro after a russian missile strike: destroyed facade and crater', uk: 'Басейн у Дніпрі після російського ракетного удару: зруйнований фасад і вирва' } },
        { key: 'dnipro-pool', src: '/assets/images/home/end-dnipro-pool.webp', alt: { en: 'Swimmers waving in the pool: the session went ahead', uk: 'Плавці махають у басейні: тренування відбулося' } },
      ],
      captions: [
        { colour: 'cream', kicker: { en: 'DNIPRO, UKRAINE · WINTER 2024', uk: 'ДНІПРО, УКРАЇНА · ЗИМА 2024' }, line: { en: 'A russian missile took out the wall and the windows. The swim went ahead on schedule.', uk: 'Російська ракета зруйнувала стіну й вибила вікна. Заплив відбувся за розкладом.' } },
      ],
    },
  ],
};
