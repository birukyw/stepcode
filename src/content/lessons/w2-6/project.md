# Project: The Buna Corner Specials Page, on Every Screen

The Specials page has its content and no responsive design: it is a plain stack, it ignores dark mode, nothing moves. Make it work on every screen and give it a little life with **only** `style.css`. The HTML is ready in the editor; leave it as it is.

## The brief

1. **One stylesheet.** `style.css` is linked; no `style` attributes.
2. **Variables and dark mode.** `:root` defines `--bg`, `--text` and `--brand`; the `body` uses `var(--bg)` and `var(--text)`. A `prefers-color-scheme: dark` query overrides the variables.
3. **Mobile first.** `.specials` is a grid with a `gap` and one column by default. From a `min-width` breakpoint it gets two columns.
4. **Fluid text and images.** `.logo` uses `clamp()` for its `font-size`; `.card img` has `max-width: 100%` and `height: auto`.
5. **A hover lift.** `.card` has a `transition`; `.card:hover` has a `transform`.
6. **An entrance.** A `@keyframes` rule exists and `.card` plays it with `animation`.
7. **Kind to everyone.** A `prefers-reduced-motion: reduce` query turns the animation off.

> **Tip:** Dark mode and reduced motion are settings in your computer, so test them in DevTools (the Rendering panel can emulate both) or just trust the checks.

+++ Full solution
The HTML is the starter's, unchanged:

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Specials | Buna Corner</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <header class="top">
    <h1 class="logo">Buna Corner</h1>
    <p class="tagline">Fresh coffee, a short walk from campus.</p>
  </header>
  <main>
    <h2 class="heading">This week's specials</h2>
    <div class="specials">
      <article class="card">
        <img src="images/cafe.jpg" alt="The front of Buna Corner" width="768" height="432">
        <h3>Honey cake</h3>
        <p>A slice, still warm. 40 birr.</p>
      </article>
      <article class="card">
        <img src="images/beans.png" alt="A handful of roasted beans" width="256" height="256">
        <h3>Buna</h3>
        <p>Our house coffee, roasted this morning. 30 birr.</p>
      </article>
      <article class="card">
        <img src="images/cafe.jpg" alt="The front of Buna Corner" width="768" height="432">
        <h3>Spiced tea</h3>
        <p>Cardamom, cinnamon and a little honey. 25 birr.</p>
      </article>
      <article class="card">
        <img src="images/beans.png" alt="A handful of roasted beans" width="256" height="256">
        <h3>Sambusa</h3>
        <p>Crisp, with lentils. 15 birr.</p>
      </article>
    </div>
  </main>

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
  --brand: #8b4513;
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

.top {
  padding: 24px 16px;
  background: var(--brand);
  color: white;
}

.logo {
  margin: 0;
  font-size: clamp(1.75rem, 6vw, 3rem);
}

main {
  max-width: 1000px;
  margin: 0 auto;
  padding: 16px;
}

.specials {
  display: grid;
  gap: 16px;
  grid-template-columns: 1fr;
}

@media (min-width: 600px) {
  .specials {
    grid-template-columns: repeat(2, 1fr);
  }
}

.card {
  background: var(--card);
  padding: 16px;
  border-radius: 8px;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
  animation: rise 0.5s ease-out;
}

.card img {
  max-width: 100%;
  height: auto;
}

.card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 16px rgba(0, 0, 0, 0.2);
}

@keyframes rise {
  from {
    opacity: 0;
    transform: translateY(16px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@media (prefers-reduced-motion: reduce) {
  .card {
    animation: none;
    transition: none;
  }
}
```
+++
