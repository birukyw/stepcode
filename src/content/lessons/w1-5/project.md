# Project: The Finished Home Page

Time to put the café's home page together properly: landmarks a screen reader can jump between, news posts that stand on their own, a small FAQ, and a head that makes good previews in search results and chat apps. This is the kind of page you could publish.

## What to build

1. **A skip link** as the first link in the body: `Skip to main content`, pointing at `#main`.
2. **A header** with the café's name and a `nav` holding a list of at least two links.
3. **One main** with `id="main"`, holding the page's only `h1`.
4. **Two news posts** inside main, each an `article` with its own `h2`.
5. **An FAQ**: at least two `details` elements, each with a `summary`.
6. **A footer** with the copyright line (`&copy;`) and contact details in an `address`.
7. **A complete head:** a title that is not `My page`, a description of at least 50 characters, `og:title`, `og:image` with a full `https://` URL, and a favicon link.
8. **Clean HTML:** unique ids, alt on every image, no skipped heading levels.

Press **Run** to see the page, Tab through it once, then **Run checks**.

+++ Full solution
```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Buna Corner: fresh coffee next to campus</title>
  <meta name="description" content="Buna, macchiato and tea next to the main gate. Order ahead and pick up between classes, every day from 7:00.">
  <meta property="og:title" content="Buna Corner">
  <meta property="og:image" content="https://bunacorner.example/images/cafe.jpg">
  <link rel="icon" href="images/logo.png">
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <a href="#main">Skip to main content</a>
  <header>
    <p>Buna Corner</p>
    <nav>
      <ul>
        <li><a href="index.html">Home</a></li>
        <li><a href="menu.html">Menu</a></li>
      </ul>
    </nav>
  </header>

  <main id="main">
    <h1>Fresh coffee next to campus</h1>
    <img src="images/cafe.jpg" alt="The café's purple sign and brown door" width="768" height="432">

    <article>
      <h2>New: spiced buna</h2>
      <p>From Monday, with cardamom and cinnamon.</p>
    </article>
    <article>
      <h2>Longer hours in exam season</h2>
      <p>Open until 22:00 for two weeks.</p>
    </article>

    <h2>Questions</h2>
    <details>
      <summary>Can I pay with telebirr?</summary>
      <p>Yes, at the counter.</p>
    </details>
    <details>
      <summary>Do you have oat milk?</summary>
      <p>Yes, for every drink.</p>
    </details>
  </main>

  <footer>
    <p>&copy; 2027 Buna Corner</p>
    <address><a href="mailto:hello@example.com">hello@example.com</a></address>
  </footer>

  <script src="script.js"></script>
</body>
</html>
```
+++
