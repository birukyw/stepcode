# Final Project: Your Styled Portfolio

The Pages track gave you a profile page with the right content and no style. This final project is the **second half** of the story: the page is ready in the editor, and you dress it using **only** `style.css`. Leave the HTML as it is (write your own name in it if you like).

It uses everything from the Style track: selectors and the cascade, colour and type, the box model, Flexbox, Grid, media queries, variables and motion.

## The brief

1. **One stylesheet.** `style.css` is linked; no `style` attributes.
2. **Variables.** `:root` defines `--bg`, `--text` and `--accent`; the `body` uses `var(--bg)` and `var(--text)`; `var(--accent)` is used in at least two other rules.
3. **Dark mode.** A `prefers-color-scheme: dark` query overrides the variables.
4. **A Flexbox nav.** `header nav ul` is `display: flex` with a `gap`, and its list bullets are gone.
5. **Grid project cards.** `.projects` is a grid with a `gap`. It is **one column by default**.
6. **Mobile first.** From a `min-width` breakpoint, `.projects` gets more columns (try `repeat(auto-fit, minmax(220px, 1fr))`).
7. **The header adapts.** Inside a media query the `.top` header changes layout (for example `flex-direction: row`).
8. **Hover effects.** `.card` has a `transition` and `.card:hover` has a `transform`; `nav a:hover` changes the link's `background` or `color`.
9. **Fluid and tidy.** `img` has `max-width: 100%` and `height: auto`; `main` has a `max-width` and is centred with `margin: 0 auto`; `box-sizing: border-box` is set.
10. **The page is intact.** All four sections, the skip link, the three cards and the form are still in the HTML.

> **Tip:** Build it in order: variables first, then the nav, the cards, and the media queries last. Run after each step and watch the checks turn green.

+++ Full solution
The HTML is the starter's, unchanged:

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Sara Tesfaye | Styled Portfolio</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <a href="#main">Skip to main content</a>
  <header class="top">
    <p class="brand">Sara Tesfaye</p>
    <nav>
      <ul>
        <li><a href="#about">About</a></li>
        <li><a href="#learning">Learning</a></li>
        <li><a href="#projects">Projects</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>
    </nav>
  </header>

  <main id="main">
    <h1>Sara Tesfaye</h1>

    <section id="about">
      <h2>About me</h2>
      <img src="images/cup.png" alt="A cup of buna, my study fuel" width="256" height="256">
      <p>I study computer science and I am <strong>learning to build websites</strong>, one page at a time.</p>
    </section>

    <section id="learning">
      <h2>What I am learning</h2>
      <ul>
        <li>HTML</li>
        <li>CSS</li>
        <li>JavaScript</li>
      </ul>
    </section>

    <section id="projects">
      <h2>Projects</h2>
      <div class="projects">
        <article class="card">
          <h3>Buna Corner's First Page</h3>
          <p>Three files, one page.</p>
        </article>
        <article class="card">
          <h3>The Order Form</h3>
          <p>Labels and validation.</p>
        </article>
        <article class="card">
          <h3>The Specials Page</h3>
          <p>Grid, media queries and motion.</p>
        </article>
      </div>
    </section>

    <section id="contact">
      <h2>Contact me</h2>
      <form action="/contact" method="post">
        <label for="name">Name</label>
        <input type="text" id="name" name="name" autocomplete="name" required>
        <label for="email">Email</label>
        <input type="email" id="email" name="email" autocomplete="email" required>
        <label for="message">Message</label>
        <textarea id="message" name="message" rows="4"></textarea>
        <button type="submit">Send message</button>
      </form>
    </section>
  </main>

  <footer>
    <p>&copy; 2027 Sara Tesfaye</p>
    <address><a href="mailto:sara@example.com">sara@example.com</a></address>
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

:root {
  --bg: #fff8ee;
  --text: #3b2a1a;
  --accent: #8b4513;
  --card: #ffffff;
}

@media (prefers-color-scheme: dark) {
  :root {
    --bg: #1e1a16;
    --text: #f5ecdc;
    --card: #2b241d;
  }
}

body {
  margin: 0;
  background: var(--bg);
  color: var(--text);
  font-family: Inter, Roboto, Arial, sans-serif;
  line-height: 1.6;
}

img {
  max-width: 100%;
  height: auto;
}

.top {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 16px;
  background: var(--accent);
  color: white;
}

.brand {
  margin: 0;
  font-weight: bold;
}

nav ul {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  margin: 0;
  padding: 0;
  list-style: none;
}

nav a {
  color: white;
  text-decoration: none;
  padding: 4px 8px;
  border-radius: 4px;
}

nav a:hover {
  background: rgba(255, 255, 255, 0.25);
}

main {
  max-width: 960px;
  margin: 0 auto;
  padding: 16px;
}

h1,
h2 {
  color: var(--accent);
}

.projects {
  display: grid;
  gap: 16px;
  grid-template-columns: 1fr;
}

.card {
  background: var(--card);
  padding: 16px;
  border-radius: 8px;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 16px rgba(0, 0, 0, 0.2);
}

form {
  display: grid;
  gap: 8px;
  max-width: 480px;
}

button {
  padding: 8px 16px;
  background: var(--accent);
  color: white;
  border: 0;
  border-radius: 4px;
}

footer {
  padding: 16px;
  text-align: center;
}

@media (min-width: 600px) {
  .top {
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
  }

  .projects {
    grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  }
}
```
+++
