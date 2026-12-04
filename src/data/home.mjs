// The home page: what search engines and link previews show. The copy of its sections is in hero.mjs, work.mjs,
// about.mjs, faq.mjs, recommendations.mjs and talk.mjs. Titles and descriptions approved by Vlad on 4 Dec 2026.

export const home = {
  title: { en: 'Vlad Filon · Experience Designer', uk: 'Влад Філон · Дизайнер досвіду' },
  description: {
    en: 'Vlad Filon is a UX/UI and product designer and design engineer based in Dublin, Ireland. He designs SaaS, web and mobile products, brand identities and websites, and builds them too. Open to projects and to full-time or contract roles: remote, hybrid or on-site.',
    uk: 'Влад Філон, UX/UI та продуктовий дизайнер і дизайн-інженер із Дубліна, Ірландія. Проєктує SaaS, веб- і мобільні продукти, бренд-айдентику та сайти і сам їх створює. Відкритий до проєктів, повної зайнятості й контрактів: віддалено, гібридно або в офісі.',
  },
  // Shorter texts for link previews: Open Graph (messengers, LinkedIn) and X.
  shareDescription: {
    en: 'UX/UI and product designer and design engineer in Dublin, Ireland. SaaS, web and mobile products, brand identities and websites, designed and built. Open to projects and to full-time or contract roles.',
    uk: 'UX/UI та продуктовий дизайнер і дизайн-інженер із Дубліна, Ірландія. SaaS, веб- і мобільні продукти, бренд-айдентика та сайти: від дизайну до запуску. Відкритий до проєктів, повної зайнятості й контрактів.',
  },
  cardDescription: {
    en: 'UX/UI and product designer and design engineer in Dublin, Ireland. Open to projects and roles.',
    uk: 'UX/UI та продуктовий дизайнер і дизайн-інженер із Дубліна, Ірландія. Відкритий до проєктів і вакансій.',
  },
  // Facts for the structured data (JSON-LD). Each of them is also on the page or in the description above.
  person: {
    name: { en: 'Vlad Filon', uk: 'Влад Філон' },
    knows: { en: 'UX/UI design', uk: 'UX/UI дизайн' },
    city: { en: 'Dublin', uk: 'Дублін' },
    country: { en: 'Ireland', uk: 'Ірландія' },
    portrait: '/assets/images/home/portrait-yellow-neutral.png',
  },
};
