# Project: The Buna Corner Menu Card

The Buna Corner menu card has the right content and no look at all. Give it one with **only** `style.css`: colour, type, units, backgrounds, borders and shadows, everything from this module. The HTML is ready in the editor; leave it as it is.

## The brief

1. **One stylesheet.** `style.css` is linked; no `style` attributes.
2. **The page's type.** `body` gets a font stack that ends in a generic family (`sans-serif`, `serif` or `monospace`).
3. **Text colour.** `body` sets the text colour as a hex value, such as `#333333`.
4. **Comfortable lines.** A line height without a unit (between 1.4 and 1.7 reads well) on `body` or `p`.
5. **The heading.** The `h1` size is set in `rem`.
6. **The header photo.** The `header` shows `images/cafe.jpg` as a background that covers it.
7. **The cards.** Every `.card` has a border, rounded corners and a soft shadow.
8. **Menu links.** Links in the `nav` lose their underline.
9. **Pictures.** Images never grow wider than their container (`max-width: 100%`).
10. **The label.** `.label` is uppercase through CSS, with some letter spacing.

> **Tip:** White text on a photo needs help. Try a dark overlay on the header photo: a `linear-gradient` of half-transparent black stacked above the `url(...)`.

+++ Full solution
The HTML is the starter's, unchanged:

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Menu card | Buna Corner</title>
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
  <main>
    <p class="label">Today's special</p>
    <article class="card">
      <img src="images/cup.png" alt="A cup of spiced buna" width="128" height="128">
      <h2>Spiced buna</h2>
      <p>Coffee with cardamom and cinnamon, roasted this morning. 30 birr.</p>
    </article>
    <article class="card">
      <img src="images/beans.png" alt="A handful of roasted beans" width="128" height="128">
      <h2>Beans to take home</h2>
      <p>250 grams of our house roast, ground or whole. 180 birr.</p>
    </article>
  </main>
  <footer>
    <p>&copy; 2027 Buna Corner</p>
  </footer>

  <script src="script.js"></script>
</body>
</html>
```

```css
body {
  font-family: Inter, Roboto, Arial, sans-serif;
  color: #333333;
  line-height: 1.6;
  background-color: oldlace;
}

h1 {
  font-size: 2.5rem;
  color: #ffffff;
}

header {
  background-image: linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url("images/cafe.jpg");
  background-size: cover;
  background-position: center;
}

nav a {
  color: #ffffff;
  text-decoration: none;
}

img {
  max-width: 100%;
  height: auto;
}

.card {
  background-color: #ffffff;
  border: 1px solid #e0d6c8;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

.label {
  text-transform: uppercase;
  letter-spacing: 2px;
  color: #8b4513;
}
```
+++
