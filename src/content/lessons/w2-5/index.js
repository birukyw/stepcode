import b1 from './w2.5.1.md?raw';
import b2 from './w2.5.2.md?raw';
import b3 from './w2.5.3.md?raw';
import b4 from './w2.5.4.md?raw';
import b5 from './w2.5.5.md?raw';
import projectBody from './project.md?raw';
import { web } from '../webStarter';

// The home page the project styles: complete HTML, a stylesheet of empty section comments.
const home = '<div class="page">\n  <header>\n    <strong class="logo">Buna Corner</strong>\n    <nav>\n      <a href="index.html">Home</a>\n      <a href="menu.html">Menu</a>\n      <a href="contact.html">Contact</a>\n    </nav>\n  </header>\n  <aside class="side">\n    <h2>Today</h2>\n    <p>Open 7am to 9pm.</p>\n  </aside>\n  <main>\n    <h1>This week</h1>\n    <div class="specials">\n      <article class="card">\n        <span class="badge">New</span>\n        <h2>Honey cake</h2>\n        <p>A slice, still warm. 40 birr.</p>\n      </article>\n      <article class="card">\n        <h2>Spiced tea</h2>\n        <p>Cardamom, cinnamon and a little honey. 25 birr.</p>\n      </article>\n      <article class="card">\n        <h2>Buna</h2>\n        <p>Our house coffee, roasted this morning. 30 birr.</p>\n      </article>\n      <article class="card">\n        <h2>Sambusa</h2>\n        <p>Crisp, with lentils. 15 birr.</p>\n      </article>\n    </div>\n  </main>\n  <footer>\n    <p>&copy; 2027 Buna Corner</p>\n  </footer>\n</div>\n<a class="top-btn" href="#top">Top</a>';

export default {
  lessons: {
    'w2.5.1': { body: b1, starter: { web: web('<div class="gallery">\n  <div class="tile">Buna</div>\n  <div class="tile">Tea</div>\n  <div class="tile">Honey cake</div>\n  <div class="tile">Sambusa</div>\n  <div class="tile">Juice</div>\n  <div class="tile">Water</div>\n</div>', '.tile {\n  background: wheat;\n  padding: 16px;\n}\n') } },
    'w2.5.2': { body: b2, starter: { web: web('<div class="menu-grid">\n  <article class="item">Buna</article>\n  <article class="item">Spiced tea</article>\n  <article class="item">Honey cake</article>\n  <article class="item">Sambusa</article>\n  <article class="item">Juice</article>\n  <article class="item">Macchiato</article>\n  <article class="item">Toast</article>\n  <article class="item">Water</article>\n</div>', '.menu-grid {\n  display: grid;\n  gap: 12px;\n}\n\n.item {\n  background: wheat;\n  padding: 16px;\n}\n') } },
    'w2.5.3': { body: b3, starter: { web: web('<header>Buna Corner</header>\n<aside class="side">Today: open 7am to 9pm</aside>\n<main>This week\'s specials</main>\n<footer>&copy; 2027 Buna Corner</footer>', 'body {\n  margin: 0;\n}\n\nheader,\naside,\nmain,\nfooter {\n  padding: 16px;\n  background: wheat;\n}\n') } },
    'w2.5.4': { body: b4, starter: { web: web('<header>\n  <strong>Buna Corner</strong>\n  <nav>Menu | Contact</nav>\n</header>\n<article class="card">\n  <span class="badge">New</span>\n  <h2>Honey cake</h2>\n  <p>A slice, still warm.</p>\n</article>', '.card {\n  width: 260px;\n  padding: 16px;\n  border: 1px solid #e0d6c8;\n}\n\n.badge {\n  background: gold;\n  padding: 2px 8px;\n}\n') } },
    'w2.5.5': { body: b5, starter: { web: web('<nav class="bar">\n  <button class="more">More</button>\n  <ul class="dropdown">\n    <li>Menu</li>\n    <li>Contact</li>\n  </ul>\n</nav>\n<section class="hero">Fresh coffee next to campus.</section>\n<a class="top-btn" href="#top">Top</a>', '.bar {\n  position: relative;\n}\n\n.dropdown {\n  position: absolute;\n  background: white;\n  margin: 0;\n}\n\n.hero {\n  position: relative;\n  z-index: 5;\n  height: 160px;\n  background: wheat;\n}\n') } },
  },
  quiz: {
    pass: 0.7,
    questions: [
      { q: "Where do you write `display: grid`?", options: ["On the parent of the items", "On each item", "On the body only"], answer: 0, explain: "The parent becomes the grid container and its children the items." },
      { q: "What does `grid-template-columns: 1fr 2fr` create?", options: ["Two columns, the second twice as wide", "Two rows", "One column of 3 parts"], answer: 0, explain: "Each value is one column; fr shares the leftover space." },
      { q: "What does `repeat(3, 1fr)` stand for?", options: ["`1fr 1fr 1fr`", "`3fr`", "Three rows"], answer: 0, explain: "repeat avoids typing the same track again and again." },
      { q: "What does `minmax(200px, 1fr)` mean?", options: ["At least 200px, growing to share free space", "Exactly 200px", "At most 200px"], answer: 0, explain: "A track that grows but never gets narrower than its minimum." },
      { q: "Which line gives a card grid that needs no media query?", options: ["`repeat(auto-fit, minmax(200px, 1fr))`", "`repeat(4, 1fr)`", "`200px 200px`"], answer: 0, explain: "auto-fit works out how many 200px-minimum columns fit." },
      { q: "In `grid-template-areas`, what is one quoted string?", options: ["One row", "One column", "One area"], answer: 0, explain: "Each string is a row; each word in it is a cell." },
      { q: "What does `grid-area: main` do?", options: ["Puts the element in the area named main", "Names the element main", "Makes it the main axis"], answer: 0, explain: "It places the element in the named area of the container." },
      { q: "When is `top: 10px` ignored?", options: ["On a `position: static` element", "On a fixed element", "On a sticky element"], answer: 0, explain: "Offsets only apply to positioned elements." },
      { q: "A badge is `position: absolute`. What should its card have?", options: ["`position: relative`", "`display: flex`", "`z-index: -1`"], answer: 0, explain: "The card becomes the reference the badge is placed against." },
      { q: "A child has `z-index: 999` but is hidden by a neighbour of its parent. Why?", options: ["The parent's stacking context is lower", "999 is too small", "z-index does not work on children"], answer: 0, explain: "Numbers are only compared inside the same stacking context." },
    ],
  },
  project: {
    title: 'The Buna Corner Home Page',
    body: projectBody,
    starter: { web: web(home, '/* 2. the page grid */\n\n/* 3. place the four parts */\n\n/* 4. the specials grid */\n\n/* 5. sticky header */\n\n/* 6. badge */\n\n/* 7. back to top */\n', '', 'Home | Buna Corner') },
    checks: `check("1. style.css is linked and there are no style attributes", () => /<link[^>]*href=["']?style\\.css/i.test(files.html) && !$$("[style]").length, "Link style.css; no style=\\"...\\".")
check("2. .page is a grid with a 200px 1fr layout and named areas", () => $(".page") && style(".page", "display") === "grid" && /\\.page\\s*\\{[^}]*grid-template-columns\\s*:\\s*\\d+px\\s+1fr/.test(files.css) && /\\.page\\s*\\{[^}]*grid-template-areas\\s*:\\s*["']\\s*header\\s+header\\s*["']\\s*["']\\s*side\\s+main\\s*["']\\s*["']\\s*footer\\s+footer\\s*["']/.test(files.css), '.page { display: grid; grid-template-columns: 200px 1fr; grid-template-areas: "header header" "side main" "footer footer"; }')
check("3. the four parts have their grid-area", () => /(^|[\\s,}])header\\s*\\{[^}]*grid-area\\s*:\\s*header/.test(files.css) && /\\.side\\s*\\{[^}]*grid-area\\s*:\\s*side/.test(files.css) && /(^|[\\s,}])main\\s*\\{[^}]*grid-area\\s*:\\s*main/.test(files.css) && /(^|[\\s,}])footer\\s*\\{[^}]*grid-area\\s*:\\s*footer/.test(files.css), "header { grid-area: header; } .side { grid-area: side; } main { grid-area: main; } footer { grid-area: footer; }")
check("4. .specials is a responsive grid with a gap", () => $(".specials") && style(".specials", "display") === "grid" && /\\.specials\\s*\\{[^}]*grid-template-columns\\s*:\\s*repeat\\(\\s*auto-(fit|fill)\\s*,\\s*minmax\\(\\s*\\d+px\\s*,\\s*1fr\\s*\\)\\s*\\)/.test(files.css) && /\\.specials\\s*\\{[^}]*(?<![-\\w])gap\\s*:\\s*[1-9]/.test(files.css), ".specials { display: grid; gap: 16px; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); }")
check("5. the header is sticky at the top, with a z-index", () => /(^|[\\s,}])header\\s*\\{[^}]*position\\s*:\\s*sticky/.test(files.css) && /(^|[\\s,}])header\\s*\\{[^}]*\\btop\\s*:\\s*0/.test(files.css) && /(^|[\\s,}])header\\s*\\{[^}]*z-index\\s*:\\s*[1-9]/.test(files.css), "header { position: sticky; top: 0; z-index: 20; }")
check("6. the badge is pinned to its card's corner", () => /\\.card\\s*\\{[^}]*position\\s*:\\s*relative/.test(files.css) && /\\.badge\\s*\\{[^}]*position\\s*:\\s*absolute/.test(files.css) && /\\.badge\\s*\\{[^}]*\\btop\\s*:\\s*\\d+px/.test(files.css) && /\\.badge\\s*\\{[^}]*\\bright\\s*:\\s*\\d+px/.test(files.css), ".card { position: relative; } .badge { position: absolute; top: 8px; right: 8px; }")
check("7. the back-to-top button is fixed in the corner, on top", () => /\\.top-btn\\s*\\{[^}]*position\\s*:\\s*fixed/.test(files.css) && /\\.top-btn\\s*\\{[^}]*\\bbottom\\s*:\\s*\\d+px/.test(files.css) && /\\.top-btn\\s*\\{[^}]*\\bright\\s*:\\s*\\d+px/.test(files.css) && (() => { const m = files.css.match(/\\.top-btn\\s*\\{[^}]*z-index\\s*:\\s*(\\d+)/); return !!m && Number(m[1]) >= 100; })(), ".top-btn { position: fixed; bottom: 16px; right: 16px; z-index: 100; }")`,
  },
};
