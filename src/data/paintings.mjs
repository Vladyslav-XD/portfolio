// The paintings, in the order of the wall. The first one is the hero of the Paintings page.
// `viewerTitle` is used in the viewer when it differs from the title on the card.
// `accent` is the colour of the small square next to the title: red, blue, yellow or black.

const oilOnCanvas = { en: 'Oil on canvas', uk: 'Олія, полотно' };

export const paintings = [
  {
    file: 'art-scream.webp',
    title: { en: 'After Munch — The Scream', uk: 'За Мунком — Крик' },
    medium: oilOnCanvas,
  },
  {
    file: 'art-shutters.webp',
    title: { en: 'After Janiaczyk — Blue Shutters', uk: 'За Жаніачиком — Блакитні віконниці' },
    medium: oilOnCanvas,
    accent: 'red',
  },
  {
    file: 'art-river.webp',
    title: { en: 'Mountain River', uk: 'Гірська річка' },
    medium: oilOnCanvas,
    accent: 'blue',
  },
  {
    file: 'art-tree.webp',
    title: { en: 'Gloomy Day', uk: 'Похмурий день' },
    medium: oilOnCanvas,
    accent: 'yellow',
  },
  {
    file: 'art-winter.webp',
    title: { en: 'Winter Pines', uk: 'Зимові сосни' },
    medium: oilOnCanvas,
    accent: 'black',
  },
  {
    file: 'art-swim.webp',
    title: { en: 'Open Water Swimmers', uk: 'Плавці на відкритій воді' },
    viewerTitle: { en: 'Open Water Swimmers — self-portrait', uk: 'Плавці на відкритій воді — автопортрет' },
    medium: oilOnCanvas,
    accent: 'red',
    badge: { en: 'IN THE STUDIO', uk: 'У СТУДІЇ' },
  },
  {
    file: 'art-sculpture.webp',
    title: { en: 'Flamingo in the City', uk: 'Фламінго у місті' },
    medium: oilOnCanvas,
    accent: 'blue',
  },
  {
    file: 'art-autumn.webp',
    title: { en: 'Autumn by the Water', uk: 'Осінь біля води' },
    medium: oilOnCanvas,
    accent: 'yellow',
  },
  {
    file: 'art-coast.webp',
    title: { en: 'Sea Stacks & Gorse', uk: 'Морські скелі та дрік' },
    medium: { en: 'Oil on board', uk: 'Олія, картон' },
    accent: 'black',
  },
  {
    file: 'art-chicago.webp',
    title: { en: 'Chicago, Looking Up', uk: 'Чикаго, дивлячись угору' },
    medium: oilOnCanvas,
    accent: 'yellow',
  },
];

export const paintingsFolder = '/assets/images/art/';
