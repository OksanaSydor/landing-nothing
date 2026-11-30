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

### Blocks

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

| Utility             | Purpose                                              |
| ------------------- | ---------------------------------------------------- |
| `u-visually-hidden` | Візуально прихований, але доступний допоміжний текст |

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
