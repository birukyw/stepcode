# Project: The Buna Corner Order Page

The Order Page has its content and no layout: the menu links are stacked, the cards run down the page, the footer floats and the form is the browser's grey default. Style it with **only** `style.css`, using flexbox and what you know from this track. The HTML is ready in the editor; leave it as it is.

## The brief

1. **One stylesheet.** `style.css` is linked; no `style` attributes.
2. **A header bar.** `header` is a flex row: logo and menu at opposite ends (`space-between`), centred vertically (`align-items: center`).
3. **A menu row.** `nav` is a flex row with a `gap` between the links.
4. **Cards in a wrapping row.** `.cards` is a flex row that wraps (`flex-wrap`), with a `gap`.
5. **Responsive cards.** Each `.card` starts at a `flex-basis` of about 220px and grows to fill the row (`flex: 1 1 220px`).
6. **A sticky footer.** `body` is a flex column at least `100vh` tall, and `main` grows (`flex: 1`).
7. **A tidy form.** `.order` is a flex column with a `gap`; every input and select has padding and a border.
8. **A real button, with focus.** `button` has a background colour, padding and a pointer cursor, and inputs have a visible `:focus` outline.

> **Tip:** Work down the list and watch the checks. Number 6 only shows on a short page, so look at the preview at a big window height.

+++ Full solution
The HTML is the starter's, unchanged:

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Order | Buna Corner</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <header>
    <strong class="logo">Buna Corner</strong>
    <nav>
      <a href="index.html">Home</a>
      <a href="menu.html">Menu</a>
      <a href="contact.html">Contact</a>
    </nav>
  </header>
  <main>
    <h1>Order ahead</h1>
    <div class="cards">
      <article class="card">
        <h2>Buna</h2>
        <p>Our house coffee, roasted this morning. 30 birr.</p>
      </article>
      <article class="card">
        <h2>Spiced tea</h2>
        <p>Cardamom, cinnamon and a little honey. 25 birr.</p>
      </article>
      <article class="card">
        <h2>Honey cake</h2>
        <p>A slice, still warm. 40 birr.</p>
      </article>
    </div>
    <h2>Your order</h2>
    <form class="order">
      <label for="name">Your name</label>
      <input id="name" type="text">
      <label for="drink">Drink</label>
      <select id="drink">
        <option>Buna</option>
        <option>Spiced tea</option>
      </select>
      <button type="submit">Place order</button>
    </form>
  </main>
  <footer>
    <p>&copy; 2027 Buna Corner</p>
  </footer>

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
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 24px;
}

nav {
  display: flex;
  gap: 16px;
}

main {
  flex: 1;
  padding: 0 24px;
}

.cards {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
}

.card {
  flex: 1 1 220px;
  padding: 16px;
  border: 1px solid #e0d6c8;
  border-radius: 12px;
}

.order {
  display: flex;
  flex-direction: column;
  gap: 8px;
  max-width: 360px;
}

input,
select {
  padding: 10px 12px;
  border: 1px solid #b9a893;
  border-radius: 8px;
  font: inherit;
}

input:focus,
select:focus {
  outline: 3px solid #1d6fa5;
  outline-offset: 2px;
}

button {
  padding: 10px 20px;
  border: 0;
  border-radius: 8px;
  background: #5b3a29;
  color: white;
  font: inherit;
  cursor: pointer;
}

footer {
  padding: 16px 24px;
}
```
+++
