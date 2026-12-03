# Nothing — Technology Landing Page

Адаптивний односторінковий лендінг бренду **Nothing**, створений у межах лабораторної роботи №10.

**[Переглянути сайт на GitHub Pages](https://oksanasydor.github.io/landing-nothing/)**

- **Макет Figma:** [BOSE New Version (Copy)](https://www.figma.com/design/385wwLLoKgtSqiNeyrypH9/BOSE-New-Version--Copy-?node-id=6802-139&p=f&t=Thc66G0HlBc3h281-0)

## Інформація про проєкт

- **Лабораторна робота:** №10
- **Варіант:** 2
- **Бренд:** Nothing
- **Стек:** Vite, Pug, SCSS
- **CSS-архітектура:** BEM + ITCSS
- **Адаптивні макети:** 320px, 744px, 1260px
- **JavaScript:** не використовується для реалізації інтерфейсу
- **Репозиторій:** [OksanaSydor/landing-nothing](https://github.com/OksanaSydor/landing-nothing)

## Технології та інструменти

| Інструмент         | Призначення                                |
| ------------------ | ------------------------------------------ |
| Vite               | Локальна розробка та production-збірка     |
| Pug                | Шаблонізація та генерація HTML             |
| SCSS / Sass        | Модульна організація стилів                |
| BEM                | Методологія іменування CSS-класів          |
| ITCSS              | Багаторівнева архітектура стилів           |
| PostCSS            | Постобробка CSS                            |
| Autoprefixer       | Автоматичне додавання браузерних префіксів |
| Browserslist       | Визначення цільових браузерів              |
| Sharp              | Оптимізація та конвертація зображень       |
| Prettier           | Автоматичне форматування коду              |
| Stylelint          | Перевірка якості SCSS                      |
| Husky              | Запуск Git hooks                           |
| lint-staged        | Перевірка змінених файлів перед комітом    |
| GitHub Actions     | Автоматична збірка та публікація сайту     |
| PerfectPixel       | Порівняння верстки з макетами Figma        |
| W3C Validator      | Перевірка валідності HTML                  |
| Lighthouse         | Аналіз продуктивності, доступності та SEO  |
| PageSpeed Insights | Перевірка продуктивності Mobile і Desktop  |

## Встановлення та запуск

### Вимоги

- Node.js 20 або новіша LTS-версія.
- npm.
- Git.
- Сучасний браузер.

### Встановлення залежностей

```bash
npm install
```

### Запуск локального сервера

```bash
npm run dev
```

### Production-збірка

```bash
npm run build
```

Результат збірки зберігається в папці `dist/`.

### Перегляд production-версії

```bash
npm run preview
```

### Перевірка форматування та якості коду

```bash
npm run lint
```

Окрема перевірка SCSS:

```bash
npm run lint:styles
```

Перевірка форматування:

```bash
npm run lint:format
```

Форматування файлів:

```bash
npm run format
```

### Оптимізація зображень

```bash
npm run images
```

Скрипт `scripts/optimize-images.js` використовує Sharp для генерації адаптивних зображень із `src/assets/images/original/` у `public/assets/images/nothing/`.

**Примітка:** запуск `npm run images` повністю перегенеровує вихідну папку оптимізованих зображень.

## Структура проєкту

```text
landing-nothing/
├── .github/
│   └── workflows/
│       └── deploy.yml
├── public/
│   └── assets/
│       └── images/
│           └── nothing/
├── scripts/
│   └── optimize-images.js
├── src/
│   ├── assets/
│   │   └── images/
│   │       └── original/
│   ├── components/
│   │   ├── header.pug
│   │   ├── hero.pug
│   │   └── ...
│   └── styles/
│       ├── 1-settings/
│       ├── 2-tools/
│       ├── 3-generic/
│       ├── 4-elements/
│       ├── 5-objects/
│       ├── 6-components/
│       ├── 7-utilities/
│       └── main.scss
├── .browserslistrc
├── .gitignore
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

## Архітектура Pug

Pug використовується для створення HTML-розмітки сторінки. Код організований за принципом поділу сторінки на окремі компоненти.

- `src/layouts/main.pug` — базовий HTML-шаблон сторінки.
- `src/pages/index.pug` — головна сторінка, яка успадковує базовий шаблон через `extends`.
- `src/components/` — окремі файли компонентів, які підключаються за допомогою `include`.

Основні компоненти сторінки:

| Pug-файл               | Призначення          |
| ---------------------- | -------------------- |
| `header.pug`           | Шапка та навігація   |
| `hero.pug`             | Головний банер       |
| `recommended.pug`      | Рекомендовані товари |
| `category-gallery.pug` | Галерея категорій    |
| `texture-banner.pug`   | Декоративний банер   |
| `about-us.pug`         | Інформаційна секція  |
| `contact-us.pug`       | Контактна форма      |

Меню реалізоване без JavaScript за допомогою HTML checkbox, label та CSS-псевдокласу `:checked`.

## BEM — методологія іменування

Для іменування CSS-класів використовується методологія BEM (Block, Element, Modifier).

- **Block** — самостійний компонент.
- **Element** — частина блока, позначається двома підкресленнями `__`.
- **Modifier** — варіант або стан блока чи елемента, позначається двома дефісами `--`.

У проєкті використовуються такі основні блоки:

| BEM-блок             | Призначення          |
| -------------------- | -------------------- |
| `c-header`           | Шапка та навігація   |
| `c-hero`             | Головний екран       |
| `c-recommended`      | Рекомендовані товари |
| `c-category-gallery` | Галерея категорій    |
| `c-texture-banner`   | Декоративний банер   |
| `c-about-us`         | Інформаційна секція  |
| `c-contact-us`       | Контактна форма      |

Приклади:

- `.c-header` — блок;
- `.c-header__logo` — елемент;
- `.c-header__menu-icon--close` — модифікатор.

Префікс `c-` позначає компонент.

## Архітектура стилів — ITCSS

Для організації SCSS використовується методологія ITCSS. Стилі поділені на сім шарів, які підключаються в порядку від загальних налаштувань до конкретних компонентів.

| Шар            | Призначення                   | Вміст проєкту                                                           |
| -------------- | ----------------------------- | ----------------------------------------------------------------------- |
| `1-settings`   | Налаштування та дизайн-токени | Змінні кольорів, шрифтів, відступів і брейкпоїнтів                      |
| `2-tools`      | Інструменти                   | SCSS-функція `rem()` та міксини `mq()`, `flex-center()`, `focus-ring()` |
| `3-generic`    | Загальні стилі                | CSS Reset і глобальні Custom Properties                                 |
| `4-elements`   | Базові HTML-елементи          | Стилі типографіки, посилань та елементів                                |
| `5-objects`    | Об'єкти компонування          | Контейнер і модульна CSS Grid-сітка                                     |
| `6-components` | Компоненти сторінки           | Header, Hero, Recommended та інші секції                                |
| `7-utilities`  | Допоміжні класи               | Класи для доступності, зокрема `u-sr-only`                              |

Головний файл стилів — `src/styles/main.scss`. Він підключає всі сім шарів у визначеній послідовності. Кожен шар має власний `index.scss`, який передає стилі через `@forward`.

## Модульна сітка

Для адаптивного компонування використовується CSS Grid. Кількість колонок, відступи між ними та бічні поля змінюються залежно від ширини екрана.

| Параметр              | Mobile | Tablet | Desktop |
| --------------------- | -----: | -----: | ------: |
| Ширина макета         | 320 px | 744 px | 1260 px |
| Кількість колонок     |      2 |      6 |      12 |
| Ширина колонки        | 130 px |  80 px |   63 px |
| Відступ між колонками |  20 px |  24 px |   24 px |
| Бічні поля            |  20 px |  72 px |  120 px |

Сітка реалізована в `src/styles/5-objects/_grid.scss` за допомогою:

- `display: grid`;
- `grid-template-columns`;
- `repeat()` та `minmax()`;
- `grid-column: span`.

Класи `o-grid__item--span-*`, `o-grid__item--md-span-*` та `o-grid__item--lg-span-*` дозволяють задавати кількість колонок, які займає елемент на різних екранах.

Для категорій також використовується асиметрична сітка `.o-grid--asymmetric`, яка змінює ширину елементів залежно від їхнього порядкового номера.

### Скріншоти перевірки

#### PerfectPixel

**320 px**

![PerfectPixel 320](docs/screenshots/perfectpixel-320.png)

**744 px**

![PerfectPixel 744](docs/screenshots/perfectpixel-744.png)

**1260 px**

![PerfectPixel 1260](docs/screenshots/perfectpixel-1260.png)

#### W3C Validator

![W3C Validator](docs/screenshots/W3C-Validator.png)

#### PageSpeed Insights

**Mobile**

![PageSpeed Insights Mobile](docs/screenshots/pagespeed-mobile.png)

**Desktop**

![PageSpeed Insights Desktop](docs/screenshots/pagespeed-desktop.png)
