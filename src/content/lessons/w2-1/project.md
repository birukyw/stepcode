# Project: Buna Corner Gets a Look

Buna Corner's menu page from Track 1 is correct and accessible, and completely plain. Your job is to give it a look, using **only** `style.css`. The HTML is ready in the editor: do not change it, except to remove any `style` attribute you find.

## The brief

1. **One stylesheet.** All styles live in `style.css`, linked from the head. No `style` attributes, no `!important`.
2. **The page's voice.** One rule on `body` sets the font (`font-family`) and the text `color` for everything.
3. **Headings.** One grouped rule gives `h1` and `h2` the same colour, different from the body text.
4. **Prices.** Every `.price` gets its own colour (different from the body text) with a class selector.
5. **The menu bar.** Links inside the `nav` get a colour with a descendant selector, and a `:hover` state.
6. **Zebra rows.** Even rows of the price table's body get a background colour.
7. **Today's special.** The item with class `special` stands out (bold, or a background), styled by its **class**: no id selectors anywhere.
8. **Footer.** The footer text is a soft colour, and its link uses the same colour with `inherit`.

> **Tip:** Run after every rule. If a rule seems to do nothing, check the selector for a missing dot or an extra space, then ask: which other rule is more specific?

+++ Full solution
The HTML is the starter's, unchanged:

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Menu | Buna Corner</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <header>
    <p>Buna Corner</p>
    <nav>
      <a href="index.html">Home</a>
      <a href="menu.html">Menu</a>
      <a href="contact.html">Contact</a>
    </nav>
  </header>
  <main>
    <h1>Menu</h1>
    <p>Roasted every morning, a minute from campus.</p>
    <h2>Hot drinks</h2>
    <ul>
      <li class="item">Buna <span class="price">25 birr</span></li>
      <li class="item special">Spiced buna <span class="price">30 birr</span></li>
      <li class="item">Tea <span class="price">15 birr</span></li>
    </ul>
    <h2>Prices by size</h2>
    <table>
      <thead>
        <tr><th scope="col">Drink</th><th scope="col">Small</th><th scope="col">Large</th></tr>
      </thead>
      <tbody>
        <tr><td>Buna</td><td>25</td><td>35</td></tr>
        <tr><td>Macchiato</td><td>30</td><td>40</td></tr>
        <tr><td>Tea</td><td>15</td><td>20</td></tr>
        <tr><td>Juice</td><td>40</td><td>55</td></tr>
      </tbody>
    </table>
  </main>
  <footer>
    <p>&copy; 2027 Buna Corner. <a href="mailto:hi@example.com">Email us</a></p>
  </footer>

  <script src="script.js"></script>
</body>
</html>
```

```css
body {
  font-family: Georgia, serif;
  color: #333333;
}

h1, h2 {
  color: saddlebrown;
}

.price {
  color: teal;
}

nav a {
  color: saddlebrown;
}

nav a:hover {
  color: darkorange;
}

tbody tr:nth-child(even) {
  background-color: oldlace;
}

.special {
  font-weight: bold;
  background-color: lightyellow;
}

footer {
  color: gray;
}

footer a {
  color: inherit;
}
```
+++
