// Mocktail Finder case page: sections 05 (the user flow), 06 (the information architecture) and 07 (the key screens of
// version 1.1). The legacy page's texts, word for word, in both languages.

const same = (text) => ({ en: text, uk: text });
// An image description the legacy page had in English only: its Ukrainian is new copy (rebuild step 4),
// approved by Vlad on 8 Dec 2026.
const added = (en, uk) => ({ en, uk });

// A box of a path. `look`: ink, blue, teal, red or yellow ground, `line` (outlined) or `dashed` (outlined in blue);
// `small`: one of a stack of choices.
const box = (look, text, small = false) => ({ look, text, small });

export const flow = {
  kicker: { en: '05 / USER FLOW', uk: '05 / КОРИСТУВАЦЬКИЙ ФЛОУ' },
  title: { en: 'From “I want a drink” to a saved recipe.', uk: 'Від «хочу напій» до збереженого рецепта.' },
  lead: {
    en: 'The main journey is short on purpose. Every entry point leads to the same recipe screen, where the drink can be saved or shared. The second path is for your own drinks.',
    uk: 'Головний шлях навмисно короткий. Кожна точка входу веде до одного екрана рецепта, де напій можна зберегти чи поширити. Другий шлях — для власних напоїв.',
  },
  // Each path is a row of steps; a step is one box or a stack of boxes (the choices at that point).
  paths: [
    {
      label: { en: 'PATH A · DISCOVER', uk: 'ШЛЯХ A · ЗНАЙТИ' },
      steps: [
        box('ink', { en: 'Open app', uk: 'Відкрити застосунок' }),
        [
          box('line', { en: 'Search by name', uk: 'Пошук за назвою' }, true),
          box('line', { en: 'Filter by character or ingredient', uk: 'Фільтр за характером чи інгредієнтом' }, true),
          box('dashed', { en: 'Surprise me', uk: 'Здивуй мене' }, true),
        ],
        box('teal', { en: 'Recipe', uk: 'Рецепт' }),
        [
          box('red', { en: '♥ Save', uk: '♥ Зберегти' }, true),
          box('line', { en: 'Share', uk: 'Поширити' }, true),
        ],
        box('yellow', { en: 'Favourites', uk: 'Обране' }),
      ],
    },
    {
      label: { en: 'PATH B · CREATE', uk: 'ШЛЯХ B · СТВОРИТИ' },
      steps: [
        box('blue', { en: 'Add Recipe tab', uk: 'Вкладка Add Recipe' }),
        box('line', { en: 'Add your own (with a photo)', uk: 'Додати свій (з фото)' }),
        box('teal', { en: 'My Recipes', uk: 'Мої рецепти' }),
        box('line', { en: 'Edit / Delete', uk: 'Редагувати / Видалити' }),
      ],
    },
  ],
};

export const ia = {
  kicker: { en: '06 / INFORMATION ARCHITECTURE', uk: '06 / ІНФОРМАЦІЙНА АРХІТЕКТУРА' },
  title: { en: 'Three tabs. Five screens.', uk: 'Три вкладки. П’ять екранів.' },
  lead: {
    en: 'The tab bar holds the three jobs. Recipe, Surprise and Edit open on top of them and close back to where you were.',
    uk: 'Панель вкладок тримає три задачі. Рецепт, Сюрприз і Редагування відкриваються поверх і повертають туди, де ви були.',
  },
  tabsLabel: { en: 'TABS', uk: 'ВКЛАДКИ' },
  // The app's own tab names, in English on both pages.
  tabs: [
    { tone: 'blue', name: same('Home') },
    { tone: 'red', name: same('Favourites') },
    { tone: 'yellow', name: same('Add Recipe') },
  ],
  screensLabel: { en: 'SCREENS', uk: 'ЕКРАНИ' },
  // `top`: the colour of the screen's top rule, the colour of its tab (dashed: it opens on top of Home).
  screens: [
    { top: 'blue', name: same('Home'), text: { en: 'Search, character and ingredient filters, featured drinks.', uk: 'Пошук, фільтри за характером та інгредієнтами, добірка напоїв.' } },
    { top: 'blue', name: { en: 'Recipe', uk: 'Рецепт' }, text: { en: 'Tags, ingredients, steps; save and share.', uk: 'Теги, інгредієнти, кроки; зберегти й поширити.' } },
    { top: 'blue-dashed', name: { en: 'Surprise', uk: 'Сюрприз' }, text: { en: 'One random drink when you can’t decide.', uk: 'Один випадковий напій, коли не можеш обрати.' } },
    { top: 'red', name: same('Favourites'), text: { en: 'Saved drinks, kept on the phone.', uk: 'Збережені напої, що живуть на телефоні.' } },
    { top: 'yellow', name: { en: 'Add / Edit recipe', uk: 'Додати / Редагувати' }, text: { en: 'Photo, name, character, ingredients, steps.', uk: 'Фото, назва, характер, інгредієнти, кроки.' } },
  ],
};

export const screens = {
  kicker: { en: '07 / KEY SCREENS · VERSION 1.1', uk: '07 / КЛЮЧОВІ ЕКРАНИ · ВЕРСІЯ 1.1' },
  title: { en: 'The product, screen by screen.', uk: 'Продукт, екран за екраном.' },
  lead: { en: 'Captured on my iPhone from the 1.1 build, in light and dark.', uk: 'Зняті на моєму iPhone зі збірки 1.1, у світлій і темній темах.' },
  shots: [
    { file: 'mf11-home.webp', caption: { en: '01 · HOME', uk: '01 · ГОЛОВНА' }, alt: added('Home screen, light theme: search, category chips, ingredient filters and a featured drink', 'Головний екран, світла тема: пошук, кнопки категорій, фільтри за інгредієнтами й напій із добірки') },
    { file: 'mf11-home-dark.webp', caption: { en: '02 · HOME · DARK', uk: '02 · ГОЛОВНА · ТЕМНА' }, alt: added('Home screen, dark theme', 'Головний екран, темна тема') },
    { file: 'mf11-warm-dark.webp', caption: { en: '03 · FEATURED · DARK', uk: '03 · ДОБІРКА · ТЕМНА' }, alt: added('Featured hot chocolates in the dark theme, one saved as a favourite', 'Добірка гарячого шоколаду в темній темі, один напій збережено в обране') },
    { file: 'mf11-recipe.webp', caption: { en: '04 · RECIPE', uk: '04 · РЕЦЕПТ' }, alt: added('Apple Berry Smoothie recipe: Berry and Fruity tags, ingredients and a preparation step', 'Рецепт Apple Berry Smoothie: теги Berry і Fruity, інгредієнти й крок приготування') },
    { file: 'mf11-recipe-dark.webp', caption: { en: '05 · RECIPE · DARK', uk: '05 · РЕЦЕПТ · ТЕМНА' }, alt: added('Chocolate Beverage recipe in the dark theme with Hot, Chocolate, Spiced and Creamy tags', 'Рецепт Chocolate Beverage у темній темі з тегами Hot, Chocolate, Spiced і Creamy') },
    { file: 'mf11-recipe-actions.webp', caption: { en: '06 · SAVE & SHARE', uk: '06 · ЗБЕРЕГТИ Й ПОШИРИТИ' }, alt: added('Recipe screen with Add to Favourites and Share Recipe buttons', 'Екран рецепта з кнопками Add to Favourites і Share Recipe') },
    { file: 'mf11-favourites.webp', caption: { en: '07 · FAVOURITES', uk: '07 · ОБРАНЕ' }, alt: added('Favourites tab with two saved drinks', 'Вкладка Favourites із двома збереженими напоями') },
    { file: 'mf11-add.webp', caption: { en: '08 · ADD RECIPE', uk: '08 · ДОДАТИ РЕЦЕПТ' }, alt: added('Add Recipe form: optional photo, name, description and up to three character tags', 'Форма Add Recipe: необов’язкове фото, назва, опис і до трьох тегів характеру') },
    { file: 'mf11-add-steps.webp', caption: { en: '09 · ADD · INGREDIENTS & STEPS', uk: '09 · ДОДАТИ · ІНГРЕДІЄНТИ Й КРОКИ' }, alt: added('Add Recipe form: ingredients with amounts, preparation steps and Save Recipe', 'Форма Add Recipe: інгредієнти з кількістю, кроки приготування й кнопка Save Recipe') },
  ],
};
