# Project: Buna Corner's First Page

Buna Corner is a small coffee shop near campus, and it has no website yet. The owner wants one page that tells students what the café is, when it is open and what it serves. You will build it with all three languages from this module: HTML for the content, CSS for a little colour, and one line of JavaScript.

## What to build

1. **The frame.** Keep the page's frame from the starter (`<!DOCTYPE html>`, `<html lang="en">`, `<head>`, `<body>`). Put the café's name in the `<title>` too, so it shows on the browser tab.
2. **The heading.** One `h1` with the café's name: `Buna Corner`.
3. **An introduction.** A paragraph right under the heading saying what the café is, in your own words.
4. **Two sections.** An `h2` called `Opening hours` with a paragraph under it, and an `h2` called `Menu` with a paragraph under it.
5. **Colour.** In style.css: a rule that gives the `h1` a colour, and a rule that gives the `h2` headings a colour.
6. **A sign of life.** In script.js, log exactly `Buna Corner is open` to the console.

Press **Run** to see the page, and **Run checks** when you think it is done.

> **Tip:** Build it one step at a time and Run after each step. If something looks wrong, use the routine from the last lesson: read, shrink, check.

## Checks

The checks look at the page the browser builds, not at your exact spacing. Your words can be your own, except for the café name, the two section titles and the console message.

+++ Full solution
```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Buna Corner</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <h1>Buna Corner</h1>
  <p>A small coffee shop next to campus, with fresh buna roasted every morning.</p>

  <h2>Opening hours</h2>
  <p>Every day from 7:00 to 20:00.</p>

  <h2>Menu</h2>
  <p>Buna, macchiato, tea and fresh juice.</p>

  <script src="script.js"></script>
</body>
</html>
```

```css
h1 {
  color: saddlebrown;
}

h2 {
  color: darkgreen;
}
```

```js
console.log("Buna Corner is open");
```
+++
