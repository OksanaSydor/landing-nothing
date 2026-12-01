# Nothing — Technology Landing Page

Адаптивний односторінковий сайт бренду Nothing.

**Лабораторна робота №10**

- Варіант: 2
- Бренд: Nothing
- CSS-архітектура: BEM + ITCSS
- Макети: 320px, 744px, 1260px

## Технології

- **Vite** — інструмент розробки та production-збірки.
- **Pug** — шаблонізація HTML.
- **SCSS (Sass)** — стилізація та модульна структура стилів.
- **PostCSS + Autoprefixer** — автоматичне додавання браузерних префіксів.
- **Sharp** — оптимізація зображень.
- **Stylelint** — перевірка SCSS.
- **Prettier** — форматування коду.
- **Husky + lint-staged** — перевірка файлів перед комітом.
- **GitHub Actions** — автоматичне розгортання на GitHub Pages.

## Дизайн

Дизайн реалізується за макетами Figma для трьох ширин екрана:

- Mobile — 320px.
- Tablet — 744px.
- Desktop — 1260px.

Використані шрифти:

- Space Grotesk.
- Space Mono.
- Inter.

## BEM-декомпозиція сторінки

### Planned BEM blocks

| Block             | Purpose                         |
| ----------------- | ------------------------------- |
| `c-header`        | Шапка сайту                     |
| `c-navigation`    | Навігація та меню               |
| `c-hero`          | Головне зображення та заголовок |
| `c-product-card`  | Картка рекомендованого товару   |
| `c-category-card` | Картка категорії товарів        |
| `c-button`        | Кнопки та інтерактивні елементи |
| `c-about`         | Інформація про компанію         |
| `c-image-banner`  | Широкий графічний банер         |
| `c-contact-form`  | Форма зворотного зв'язку        |
| `c-contact-info`  | Контактна інформація            |
| `c-footer`        | Нижня частина сторінки          |

### Objects

| Object         | Purpose                   |
| -------------- | ------------------------- |
| `o-container`  | Обмеження ширини контенту |
| `o-grid`       | Сітка сторінки            |
| `o-grid__item` | Елемент сітки             |

### Utilities

| Utility     | Purpose                                              |
| ----------- | ---------------------------------------------------- |
| `u-sr-only` | Візуально прихований, але доступний допоміжний текст |

### BEM naming convention

Використовується така структура назв класів:

- `block` — незалежний компонент.
- `block__element` — елемент усередині блоку.
- `block--modifier` — модифікатор блоку.
- `block__element--modifier` — модифікатор елемента.

Приклад:

```html
<article class="c-product-card">
  <img class="c-product-card__image" src="..." alt="Product" />
  <h3 class="c-product-card__title">Phone (1)</h3>
  <p class="c-product-card__price">$499.00</p>
</article>
```

## Архітектура ITCSS

SCSS організовано за семи шарами. Підключення відбувається
у визначеному порядку через `src/styles/main.scss`.

| Шар           | Папка          | Призначення                                                           |
| ------------- | -------------- | --------------------------------------------------------------------- |
| 1. Settings   | `1-settings`   | Дизайн-токени: кольори, шрифти, відступи, розміри та контрольні точки |
| 2. Tools      | `2-tools`      | Sass-міксіни та функції                                               |
| 3. Generic    | `3-generic`    | CSS Reset та глобальні CSS-змінні                                     |
| 4. Elements   | `4-elements`   | Базові стилі HTML-елементів і типографіка                             |
| 5. Objects    | `5-objects`    | Багаторазові структури макета: контейнери та сітки                    |
| 6. Components | `6-components` | Незалежні BEM-компоненти                                              |
| 7. Utilities  | `7-utilities`  | Допоміжні класи                                                       |

Кожен шар має власний `index.scss`, який підключає його SCSS-файли
через `@forward`. Головний файл `main.scss` використовує всі сім шарів
у правильному порядку.

### Правила BEM

Для найменування класів використовуються такі конструкції:

- `c-block` — незалежний компонент.
- `c-block__element` — елемент компонента.
- `c-block--modifier` — модифікатор компонента.
- `c-block__element--modifier` — модифікатор елемента.
- `o-layout` — об'єкт макета.
- `u-helper` — допоміжний клас.

Префікси визначають призначення класу:

- `c-` — компоненти.
- `o-` — об'єкти.
- `u-` — допоміжні класи.

Стилі кожного компонента зберігатимуться в окремому SCSS partial.
Компоненти Nothing із таблиці вище є запланованою декомпозицією:
їх реалізація відбуватиметься під час верстки сторінки.

### Адаптивна сітка

Сітка відповідає параметрам макетів Figma:

| Ширина екрана    | Колонки | Проміжок | Бічні поля |
| ---------------- | ------: | -------: | ---------: |
| Mobile — 320px   |       2 |     20px |       20px |
| Tablet — 744px   |       6 |     24px |       72px |
| Desktop — 1260px |      12 |     24px |      120px |

Параметри сітки задаються через CSS custom properties у шарі
`3-generic`. Об'єкти `o-container` та `o-grid` забезпечують
повторне використання структур макета.

### Grid spans and asymmetric gallery

Grid items can span different numbers of columns at each breakpoint:

- Mobile: one column per item in the two-column grid.
- Tablet: responsive spans from 1 to 6 columns.
- Desktop: responsive spans from 1 to 12 columns.

The `o-grid--asymmetric` modifier arranges category cards in an alternating pattern:

| Viewport         | First pair | Second pair |
| ---------------- | ---------- | ----------- |
| Mobile — 320px   | 1 + 1      | 1 + 1       |
| Tablet — 744px   | 4 + 2      | 2 + 4       |
| Desktop — 1260px | 8 + 4      | 4 + 8       |

Responsive span classes use the `o-grid__item` element:
`o-grid__item--span-*`, `o-grid__item--md-span-*` and
`o-grid__item--lg-span-*`.
