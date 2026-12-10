# Project: The Specials Board

Buna Corner changes its specials every week, and the owner wants a page for them that works well on phones, reads well with a screen reader, and shows up properly in search results. Everything you need is from this module: the boilerplate, a clean heading outline, and text elements chosen for their meaning.

## What to build

1. **A complete frame.** The doctype, `html` with a `lang`, and a head with `<meta charset="UTF-8">`, the viewport meta, and a `title` that says what the page is (not `My page`).
2. **One h1** with the page's title, for example `This Week's Specials`.
3. **At least two sections**, each starting with an `h2` (for example `Hot drinks` and `Pastries`). Inside a section you may use `h3` for single items. Never skip a level going down.
4. **A date.** Say when the specials start, inside a `time` element whose `datetime` is written `YYYY-MM-DD`.
5. **A price change.** One price that went down: the old price in `del`, the new one in `ins`.
6. **Something important.** One short warning or key fact in `strong` (for example `Hot!` or `Only on Friday`).
7. **A footer line.** A last paragraph with the © sign written as `&copy;`, followed by the year and the café's name.

Press **Run** to see the page, and **Run checks** when you think it is done.

> **Tip:** Write the headings first and read them alone: they should look like the page's table of contents. Then fill in the paragraphs.

+++ Full solution
```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>This Week's Specials | Buna Corner</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <h1>This Week's Specials</h1>
  <p>Specials start on <time datetime="2027-01-11">Monday, 11 January</time>.</p>

  <h2>Hot drinks</h2>
  <h3>Spiced buna</h3>
  <p>Buna with cardamom and cinnamon. <strong>Hot!</strong></p>
  <h3>Macchiato</h3>
  <p>Now <del>30 birr</del> <ins>25 birr</ins>.</p>

  <h2>Pastries</h2>
  <p>Fresh <em>dabo</em> from the bakery next door, every morning.</p>

  <p><small>&copy; 2027 Buna Corner</small></p>

  <script src="script.js"></script>
</body>
</html>
```
+++
