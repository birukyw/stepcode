# Project: Buna Corner's Menu Page

The café's first page is up, and now it needs a proper menu page: one that people can skim on a phone, that a screen reader can read table by table, and that is easy to get around. Use what you built in this module: links, an image, lists and a table.

## What to build

1. **One h1**, for example `Our Menu`.
2. **A small table of contents** near the top: a list (`ul` or `ol`) of at least three links that jump to sections further down the same page (`href="#..."`). Every link must point to an `id` that exists.
3. **A picture** from the example files (`images/cup.png`, `images/beans.png`, `images/logo.png` or `images/cafe.jpg`) with useful alt text, `width` and `height`.
4. **A list** of at least three items, for example the café's specialities.
5. **A price table** with a `caption`, a `thead` with `th` header cells using `scope`, and a `tbody` with at least two rows.
6. **A contact link** at the bottom that opens an email: `mailto:`.

Press **Run** to see the page, and **Run checks** when you think it is done.

> **Tip:** Click each table-of-contents link in the preview. If the page does not move, the `href` and the `id` do not match.

+++ Full solution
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
  <h1>Our Menu</h1>
  <ul>
    <li><a href="#specials">Specialities</a></li>
    <li><a href="#prices">Prices</a></li>
    <li><a href="#contact">Contact</a></li>
  </ul>

  <img src="images/cup.png" alt="A cup of buna on a saucer" width="256" height="256">

  <h2 id="specials">Specialities</h2>
  <ul>
    <li>Buna from a clay jebena</li>
    <li>Spiced tea</li>
    <li>Fresh mango juice</li>
  </ul>

  <h2 id="prices">Prices</h2>
  <table>
    <caption>Today's prices</caption>
    <thead>
      <tr><th scope="col">Drink</th><th scope="col">Price</th></tr>
    </thead>
    <tbody>
      <tr><td>Buna</td><td>25 birr</td></tr>
      <tr><td>Tea</td><td>15 birr</td></tr>
    </tbody>
  </table>

  <h2 id="contact">Contact</h2>
  <p><a href="mailto:hello@example.com">Email the café</a></p>

  <script src="script.js"></script>
</body>
</html>
```
+++
