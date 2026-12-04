// The home page's hero: the name, the four services, the portrait and APPROACH, the hint under the laptop
// composition and the phone bar. All copy is { en, uk }; the name and the title of Mondrian's painting are the same in both.

export const hero = {
  greeting: { en: 'Hi, I’m', uk: 'Привіт, я' },
  name: ['VLAD', 'FILON'],
  role: { en: 'Experience Designer', uk: 'Дизайнер досвіду' },
  line: { en: 'I design products. And I can build them.', uk: 'Я проєктую продукти. І вмію їх створювати.' },
  approachLabel: { en: 'APPROACH', uk: 'ПІДХІД' },
  approach: { en: 'For years, I have been optimising customer and user experiences through three distinct lenses: commercial context (MBA), human-computer interaction (MSc in Computer Science, 2027), and a deep passion for visual design. This helps me connect user needs, business goals, and implementation constraints throughout the product process.', uk: 'Роками я покращую клієнтський і користувацький досвід через три призми: комерційний контекст (MBA), взаємодію людини з комп’ютером (MSc у Computer Science, 2027) і глибоку любов до візуального дизайну. Це допомагає мені поєднувати потреби користувачів, бізнес-цілі та обмеження реалізації впродовж усього продуктового процесу.' },
  services: [
    {
      id: 'red',
      number: '01',
      title: { en: ['Product', 'Design'], uk: ['Продуктовий', 'дизайн'] },
      name: { en: 'Product Design', uk: 'Продуктовий дизайн' },
      description: { en: 'UX/UI for SaaS, CRM, web and mobile products: from research and user flows to polished, testable interfaces.', uk: 'UX/UI для SaaS, CRM, веб- і мобільних продуктів: від дослідження та user flows до відпрацьованих інтерфейсів, готових до тестування.' },
    },
    {
      id: 'blue',
      number: '02',
      title: { en: ['Brand', 'Identity'], uk: ['Бренд-', 'айдентика'] },
      name: { en: 'Brand Identity', uk: 'Бренд-айдентика' },
      description: { en: 'Visual identities, logos and brand systems designed to build recognition, consistency and trust.', uk: 'Візуальні ідентичності, логотипи та бренд-системи, що будують упізнаваність, послідовність і довіру.' },
    },
    {
      id: 'black',
      number: '03',
      title: { en: ['Design', 'Engineering'], uk: ['Дизайн-', 'інженерія'] },
      name: { en: 'Design Engineering', uk: 'Дизайн-інженерія' },
      description: { en: 'Turning design into functional prototypes and responsive interfaces through AI-assisted front-end implementation.', uk: 'Дизайн, доведений до робочих прототипів і адаптивних інтерфейсів через AI-асистований front-end.' },
    },
    {
      id: 'yellow',
      number: '04',
      title: { en: ['Marketing', 'Design'], uk: ['Маркетинговий', 'дизайн'] },
      name: { en: 'Marketing Design', uk: 'Маркетинговий дизайн' },
      description: { en: 'Digital campaigns, advertising and promotional assets designed to support brand and marketing goals.', uk: 'Цифрові кампанії, реклама та промо-матеріали, створені на підтримку бренд- і маркетингових цілей.' },
    },
  ],
  blockNames: {
    name: { en: 'Name block. Arrow keys move, shift plus arrows resize.', uk: 'Блок імені. Стрілки рухають, Shift зі стрілками змінює розмір.' },
    approach: { en: 'Approach block', uk: 'Блок «Підхід»' },
    portrait: { en: 'Portrait of Vlad Filon', uk: 'Портрет Влада Філона' },
    service: { en: 'Service: ', uk: 'Послуга: ' },
  },
  portraitAlt: 'Vlad Filon',
  principles: {
    label: { en: 'PRINCIPLES I WORK BY', uk: 'ПРИНЦИПИ, ЗА ЯКИМИ ПРАЦЮЮ' },
    open: { en: 'Principles I work by', uk: 'Принципи, за якими працюю' },
    next: { en: 'Next principle', uk: 'Наступний принцип' },
    close: { en: 'Close', uk: 'Закрити' },
  },
  sheetNames: { service: { en: 'Service', uk: 'Послуга' }, principles: { en: 'Principles I work by', uk: 'Принципи, за якими працюю' } },
  restore: {
    label: { en: 'Restore balance', uk: 'Повернути баланс' },
    name: { en: 'Restore the hero layout to its balanced default', uk: 'Повернути макет героя до збалансованого стану' },
  },
  hint: {
    lead: { en: 'Try building your own balance in', uk: 'Спробуй побудувати власну рівновагу у' },
    work: 'Composition with Red, Yellow, and Blue',
    keys: { en: 'Drag, resize or arrow-key the blocks', uk: 'Тягни, масштабуй або рухай стрілками' },
    close: { en: 'Hide the hint', uk: 'Сховати підказку' },
  },
  tilt: {
    wait: { en: '↻ Tap, then tilt', uk: '↻ Натисни і нахиляй' },
    on: { en: 'Tilt on ✓', uk: 'Нахил увімкнено ✓' },
    off: { en: 'Tilt is off', uk: 'Нахил вимкнено' },
    unavailable: { en: 'Tilt not available', uk: 'Нахил недоступний' },
    reduced: { en: 'Motion reduced', uk: 'Рух зменшено' },
  },
};

