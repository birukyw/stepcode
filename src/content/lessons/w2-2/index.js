import b1 from './w2.2.1.md?raw';
import b2 from './w2.2.2.md?raw';
import b3 from './w2.2.3.md?raw';
import b4 from './w2.2.4.md?raw';
import b5 from './w2.2.5.md?raw';
import b6 from './w2.2.6.md?raw';
import projectBody from './project.md?raw';
import { web } from '../webStarter';

// The menu card the project styles: complete HTML, an empty style.css.
const card = `<header>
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
</footer>`;

export default {
  lessons: {
    'w2.2.1': { body: b1, starter: { web: web('<h1>Buna Corner</h1>\n<div class="overlay">\n  <p>Fresh every morning</p>\n</div>') } },
    'w2.2.2': { body: b2, starter: { web: web('<h1>Buna Corner</h1>\n<h2>Hot drinks</h2>\n<p>Fresh coffee next to campus.</p>') } },
    'w2.2.3': { body: b3, starter: { web: web('<nav>\n  <a href="index.html">Home</a>\n  <a href="menu.html">Menu</a>\n</nav>\n<p class="label">Today\'s special</p>\n<p>Buna Corner roasts its beans every morning, a minute from campus. See the <a href="menu.html">full menu</a>.</p>') } },
    'w2.2.4': { body: b4, starter: { web: web('<h1>Buna Corner</h1>\n<div class="card">\n  <img src="images/cafe.jpg" alt="The front of Buna Corner" width="768" height="432">\n  <p>Fresh coffee next to campus.</p>\n</div>') } },
    'w2.2.5': { body: b5, starter: { web: web('<header>\n  <h1>Buna Corner</h1>\n</header>\n<div class="banner">\n  <p>Fresh every morning</p>\n</div>') } },
    'w2.2.6': { body: b6, starter: { web: web('<img class="avatar" src="images/cup.png" alt="Our mascot, a cup of buna" width="128" height="128">\n<div class="card">\n  <h2>Spiced buna</h2>\n  <p>30 birr</p>\n</div>') } },
  },
  quiz: {
    pass: 0.7,
    questions: [
      { q: 'Which of these is the same colour as `#ffffff`?', options: ['rgb(0, 0, 0)', '#fff', 'rgb(255, 0, 0)'], answer: 1, explain: '#fff is the short form of #ffffff: white.' },
      { q: 'What does the 0.5 in `rgba(0, 0, 0, 0.5)` do?', options: ['Makes the colour half-transparent', 'Makes it half as bright', 'Sets the border width'], answer: 0, explain: 'The fourth number is the alpha: 0 invisible, 1 solid.' },
      { q: 'What contrast ratio does normal body text need at least?', options: ['2:1', '4.5:1', '21:1'], answer: 1, explain: '4.5:1 for normal text, 3:1 for large text.' },
      { q: 'Why end a font stack with `sans-serif`?', options: ['It is the fastest font', 'It always exists, so there is always a sensible fallback', 'Browsers require it'], answer: 1, explain: 'Generic families always resolve to some installed font.' },
      { q: 'Which `font-weight` is bold?', options: ['400', '700', '100'], answer: 1, explain: '400 is normal, 700 is bold.' },
      { q: 'Why write `line-height: 1.6` without a unit?', options: ['Units are not allowed', 'It stays proportional to the font size', 'It is shorter'], answer: 1, explain: 'A unitless line height scales with each element\'s own font size.' },
      { q: 'The root font size is 16px. How big is `1.5rem`?', options: ['15px', '24px', '1.5px'], answer: 1, explain: '1.5 × 16 = 24.' },
      { q: 'What does `background-size: cover` do?', options: ['Shows the whole picture with empty space around it', 'Fills the box, cropping what does not fit', 'Tiles the picture'], answer: 1, explain: 'cover fills; contain shows the whole picture.' },
      { q: 'Why does `border: 2px brown;` show nothing?', options: ['brown is not a CSS colour', 'The border style (like solid) is missing', 'Borders need rem'], answer: 1, explain: 'Width, style and colour: the style is required.' },
      { q: 'Which makes a square picture round?', options: ['border-radius: 50%', 'border: round', 'box-shadow: 50%'], answer: 0, explain: 'A 50% radius on every corner of a square makes a circle.' },
    ],
  },
  project: {
    title: 'The Buna Corner Menu Card',
    body: projectBody,
    starter: { web: web(card, '/* 2-4. body: font stack, hex colour, line height */\n\n/* 5. h1 size in rem */\n\n/* 6. header photo */\n\n/* 7. cards */\n\n/* 8. nav links */\n\n/* 9. images */\n\n/* 10. label */\n', '', 'Menu card | Buna Corner') },
    checks: `check("1. style.css is linked and there are no style attributes", () => /<link[^>]*href=["']?style\\.css/i.test(files.html) && !$$("[style]").length, "Link style.css; no style=\\"...\\".")
check("2. body has a font stack ending in a generic family", () => /\\bbody\\s*\\{[^}]*font-family\\s*:[^;}]*,\\s*(sans-serif|serif|monospace|system-ui)\\s*[;}]/.test(files.css), "body { font-family: Inter, Roboto, sans-serif; }")
check("3. body text colour is a hex value", () => /\\bbody\\s*\\{[^}]*[^-]color\\s*:\\s*#[0-9a-fA-F]{3,8}\\s*[;}]/.test(files.css), "body { color: #333333; }")
check("4. a unitless line height on body or p", () => /(\\bbody|(^|[\\s,}])p)\\s*\\{[^}]*line-height\\s*:\\s*\\d+(\\.\\d+)?\\s*[;}]/.test(files.css), "line-height: 1.6;")
check("5. the h1 size is in rem", () => /\\bh1\\s*\\{[^}]*font-size\\s*:\\s*[\\d.]+rem/.test(files.css), "h1 { font-size: 2.5rem; }")
check("6. the header photo covers the header", () => /header\\s*\\{[^}]*background(-image)?\\s*:[^;}]*url\\(\\s*["']?images\\/cafe\\.jpg/.test(files.css) && style("header", "background-size").split(",").every((v) => v.trim() === "cover"), "background-image: url(\\"images/cafe.jpg\\"); background-size: cover;")
check("7. cards have a border, rounded corners and a soft shadow", () => $$(".card").length >= 2 && $$(".card").every((c) => !["", "none"].includes(style(c, "border-top-style")) && !["", "0", "0px"].includes(style(c, "border-radius")) && /rgba\\(/.test(style(c, "box-shadow"))), ".card { border: ...; border-radius: 12px; box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15); }")
check("8. nav links have no underline", () => /nav\\s+a\\s*\\{[^}]*text-decoration(-line)?\\s*:\\s*none/.test(files.css), "nav a { text-decoration: none; }")
check("9. images never overflow", () => /\\bimg\\s*\\{[^}]*max-width\\s*:\\s*100%/.test(files.css), "img { max-width: 100%; }")
check("10. the label is uppercase with letter spacing", () => $(".label") && $(".label").textContent.trim() === "Today's special" && style(".label", "text-transform") === "uppercase" && !["", "normal", "0px"].includes(style(".label", "letter-spacing")), ".label { text-transform: uppercase; letter-spacing: 2px; }")`,
  },
};
