// Structured data (JSON-LD) of the home page, for search engines and AI agents: who the page is about, the site
// and the questions with their answers, in the page's language. Every value comes from src/data and is on the page
// or in its description (tests/static/structured-data.test.mjs).

import { site } from '../../data/site.mjs';
import { home } from '../../data/home.mjs';
import { hero } from '../../data/hero.mjs';
import { faq } from '../../data/faq.mjs';
import { contact } from '../../data/contact.mjs';

function person(ctx, id) {
  const { t } = ctx;
  return {
    '@type': 'Person',
    '@id': id,
    name: t(home.person.name),
    jobTitle: t(hero.role),
    description: t(home.description),
    knowsAbout: [...hero.services.map((service) => t(service.name)), t(home.person.knows)],
    image: ctx.absolute(home.person.portrait),
    address: { '@type': 'PostalAddress', addressLocality: t(home.person.city), addressCountry: t(home.person.country) },
    url: ctx.absolute(ctx.path),
    sameAs: [contact.linkedin, contact.github],
  };
}

function questions(ctx) {
  return faq.items.map((item) => ({
    '@type': 'Question',
    name: ctx.t(item.question),
    acceptedAnswer: { '@type': 'Answer', text: item.answer.map((paragraph) => ctx.t(paragraph)).join(' ') },
  }));
}

export function homeStructuredData(ctx) {
  const url = ctx.absolute(ctx.path);
  const root = `${site.origin}/`;
  const ids = { site: `${root}#website`, person: `${root}#person` };
  return {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'WebSite', '@id': ids.site, url: root, name: site.author, inLanguage: ctx.alternates.filter((alt) => alt.lang !== 'x-default').map((alt) => alt.lang) },
      { '@type': 'ProfilePage', '@id': `${url}#profile`, url, name: ctx.t(home.title), description: ctx.t(home.description), inLanguage: ctx.lang, isPartOf: { '@id': ids.site }, mainEntity: { '@id': ids.person } },
      person(ctx, ids.person),
      { '@type': 'FAQPage', '@id': `${url}#faq`, url, inLanguage: ctx.lang, isPartOf: { '@id': ids.site }, mainEntity: questions(ctx) },
    ],
  };
}
