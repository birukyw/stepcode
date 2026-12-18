# Project: The Buna Corner Home Page

The Home Page has its content and no layout: everything is stacked, the header scrolls away and the "New" label sits inside the card text. Build the whole-page layout with **only** `style.css`, using grid and positioning. The HTML is ready in the editor; leave it as it is.

## The brief

1. **One stylesheet.** `style.css` is linked; no `style` attributes.
2. **A page grid.** `.page` is a grid with a `200px 1fr` column setup and a `grid-template-areas` picture: header across the top, `side` and `main` in the middle, footer across the bottom.
3. **Four areas.** `header`, `.side`, `main` and `footer` each get their `grid-area`.
4. **Responsive specials.** `.specials` is a grid with a `gap` and `repeat(auto-fit, minmax(200px, 1fr))` columns.
5. **A sticky header.** `header` is `position: sticky` at `top: 0`, with a `z-index`.
6. **A badge.** `.card` is `position: relative`; `.badge` is `position: absolute` with `top` and `right` offsets.
7. **Back to top.** `.top-btn` is `position: fixed` with `bottom` and `right` offsets and a `z-index` of at least 100.

> **Tip:** Work down the list and watch the checks. Sticky and fixed only show with a short window or a long page, so shrink the preview to see them.

+++ Full solution
The HTML is the starter's, unchanged:

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Home | Buna Corner</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <div class="page">
    <header>
      <strong class="logo">Buna Corner</strong>
      <nav>
        <a href="index.html">Home</a>
        <a href="menu.html">Menu</a>
        <a href="contact.html">Contact</a>
      </nav>
    </header>
    <aside class="side">
      <h2>Today</h2>
      <p>Open 7am to 9pm.</p>
    </aside>
    <main>
      <h1>This week</h1>
      <div class="specials">
        <article class="card">
          <span class="badge">New</span>
          <h2>Honey cake</h2>
          <p>A slice, still warm. 40 birr.</p>
        </article>
        <article class="card">
          <h2>Spiced tea</h2>
          <p>Cardamom, cinnamon and a little honey. 25 birr.</p>
        </article>
        <article class="card">
          <h2>Buna</h2>
          <p>Our house coffee, roasted this morning. 30 birr.</p>
        </article>
        <article class="card">
          <h2>Sambusa</h2>
          <p>Crisp, with lentils. 15 birr.</p>
        </article>
      </div>
    </main>
    <footer>
      <p>&copy; 2027 Buna Corner</p>
    </footer>
  </div>
  <a class="top-btn" href="#top">Top</a>

  <script src="script.js"></script>
</body>
</html>
```

```css
*,
*::before,
*::after {
  box-sizing: border-box;
}

body {
  font-family: Inter, Roboto, Arial, sans-serif;
  line-height: 1.6;
  margin: 0;
}

.page {
  display: grid;
  grid-template-columns: 200px 1fr;
  grid-template-areas:
    "header header"
    "side main"
    "footer footer";
}

header {
  grid-area: header;
  position: sticky;
  top: 0;
  z-index: 20;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 24px;
  background: white;
}

nav {
  display: flex;
  gap: 16px;
}

.side {
  grid-area: side;
  padding: 16px;
}

main {
  grid-area: main;
  padding: 0 24px;
}

footer {
  grid-area: footer;
  padding: 16px 24px;
}

.specials {
  display: grid;
  gap: 16px;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
}

.card {
  position: relative;
  padding: 16px;
  border: 1px solid #e0d6c8;
  border-radius: 12px;
}

.badge {
  position: absolute;
  top: 8px;
  right: 8px;
  padding: 2px 8px;
  background: gold;
  border-radius: 8px;
}

.top-btn {
  position: fixed;
  bottom: 16px;
  right: 16px;
  z-index: 100;
  padding: 10px 16px;
  background: #5b3a29;
  color: white;
  border-radius: 8px;
}
```
+++
