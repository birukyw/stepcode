# Project: The Buna Corner Specials Board

The Specials Board has all its content and no layout yet: pictures spill out of their cards, the page runs edge to edge and the notices go on forever. Fix it with **only** `style.css`, using the box model, `display`, centring, overflow, `object-fit` and pseudo-elements from this module. The HTML is ready in the editor; leave it as it is.

## The brief

1. **One stylesheet.** `style.css` is linked; no `style` attributes.
2. **Border-box everywhere.** A universal `*` rule sets `box-sizing: border-box`.
3. **A centred column.** `.page` has a `max-width` and auto side margins, so it sits in the middle of wide screens.
4. **Breathing room.** Every `.card` has padding, and space below it (`margin-bottom`).
5. **Menu links.** Links in the `nav` are `inline-block` with some padding.
6. **Pictures that fit.** Images in `.card` have a width and a height in CSS and use `object-fit: cover`, so the wide photo is cropped, not squashed.
7. **A scrolling notice board.** `.notice` has a `max-height` and `overflow: auto` (or `scroll`).
8. **A label from CSS.** `.special::before` or `.special::after` adds a quoted piece of text with `content`.

> **Tip:** Work down the list and watch the checks. Number 2 first: it makes every size after it easier to predict.

+++ Full solution
The HTML is the starter's, unchanged:

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Specials board | Buna Corner</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <header>
    <h1>Buna Corner</h1>
    <nav>
      <a href="index.html">Home</a>
      <a href="menu.html">Menu</a>
      <a href="contact.html">Contact</a>
    </nav>
  </header>
  <main class="page">
    <h2>This week's specials</h2>
    <article class="card special">
      <img src="images/cafe.jpg" alt="The front of Buna Corner" width="768" height="432">
      <h3>Café breakfast</h3>
      <p>Buna, a warm roll and honey, served until 10 o'clock. 60 birr.</p>
    </article>
    <article class="card">
      <img src="images/beans.png" alt="A handful of roasted beans" width="256" height="256">
      <h3>Beans to take home</h3>
      <p>250 grams of our house roast, ground or whole. 180 birr.</p>
    </article>
    <section class="notice">
      <h3>Notices</h3>
      <p>We close at 8 p.m. on Mondays.</p>
      <p>Bring your own cup and we take 5 birr off.</p>
      <p>The study corner upstairs is for quiet work.</p>
      <p>Ask us about the monthly coffee ceremony.</p>
      <p>Lost something? Check the box by the door.</p>
    </section>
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
}

header {
  padding: 16px 24px;
}

nav a {
  display: inline-block;
  padding: 8px 12px;
}

.page {
  max-width: 600px;
  margin: 0 auto;
  padding: 0 16px;
}

.card {
  padding: 16px;
  margin-bottom: 24px;
  border: 1px solid #e0d6c8;
  border-radius: 12px;
}

.card img {
  width: 100%;
  height: 200px;
  object-fit: cover;
}

.special::before {
  content: "Special: ";
  font-weight: bold;
}

.notice {
  max-height: 140px;
  overflow: auto;
}
```
+++
