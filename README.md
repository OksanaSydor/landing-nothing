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

| Інструмент     | Призначення                                |
| -------------- | ------------------------------------------ |
| Vite           | Локальна розробка та production-збірка     |
| Pug            | Шаблонізація та генерація HTML             |
| SCSS / Sass    | Модульна організація стилів                |
| BEM            | Методологія іменування CSS-класів          |
| ITCSS          | Багаторівнева архітектура стилів           |
| PostCSS        | Постобробка CSS                            |
| Autoprefixer   | Автоматичне додавання браузерних префіксів |
| Browserslist   | Визначення цільових браузерів              |
| Sharp          | Оптимізація та конвертація зображень       |
| Prettier       | Автоматичне форматування коду              |
| Stylelint      | Перевірка якості SCSS                      |
| Husky          | Запуск Git hooks                           |
| lint-staged    | Перевірка змінених файлів перед комітом    |
| GitHub Actions | Автоматична збірка та публікація сайту     |
| PerfectPixel   | Порівняння верстки з макетами Figma        |
| W3C Validator  | Перевірка валідності HTML                  |
| Lighthouse     | Аналіз продуктивності, доступності та SEO  |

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

Pug використовується для створення HTML-розмітки сторінки.

Основні принципи організації:

- Розмітка поділена на окремі компоненти.
- Повторювані елементи винесені в окремі блоки.
- Шаблони підключаються через механізми Pug.
- Для повторюваного вмісту використовуються цикли та дані.
- Семантичні HTML-елементи застосовуються для правильної структури документа.

Меню реалізоване без JavaScript за допомогою `checkbox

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
