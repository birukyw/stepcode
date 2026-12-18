import b1 from './w2.6.1.md?raw';
import b2 from './w2.6.2.md?raw';
import b3 from './w2.6.3.md?raw';
import b4 from './w2.6.4.md?raw';
import b5 from './w2.6.5.md?raw';
import b6 from './w2.6.6.md?raw';
import b7 from './w2.6.7.md?raw';
import projectBody from './project.md?raw';
import { web } from '../webStarter';

export default {
  lessons: {
    'w2.6.1': { body: b1, starter: { web: web('<div class="wrap">\n  <h1>Buna Corner</h1>\n  <p>Fresh coffee next to campus.</p>\n  <ul class="menu">\n    <li>Buna</li>\n    <li>Spiced tea</li>\n    <li>Honey cake</li>\n  </ul>\n</div>', '.wrap {\n  background: #fff8ee;\n}\n\n.menu {\n  display: flex;\n  gap: 8px;\n  list-style: none;\n  padding: 0;\n}\n') } },
    'w2.6.2': { body: b2, starter: { web: web('<ul class="menu">\n  <li>Buna</li>\n  <li>Spiced tea</li>\n  <li>Honey cake</li>\n</ul>\n<p class="note">Open 7am to 9pm.</p>', 'body {\n  background: #fff8ee;\n  color: #3b2a1a;\n}\n\n.menu {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n  list-style: none;\n  padding: 0;\n}\n') } },
    'w2.6.3': { body: b3, starter: { web: web('<h1>Buna Corner</h1>\n<img class="hero" src="images/cafe.jpg" alt="The front of Buna Corner" width="768" height="432">\n<p>Fresh coffee next to campus.</p>', 'h1 {\n  font-size: 2.5rem;\n}\n') } },
    'w2.6.4': { body: b4, starter: { web: web('<a class="btn" href="menu.html">See the menu</a>\n<article class="card">\n  <h2>Honey cake</h2>\n  <p>A slice, still warm.</p>\n</article>', '.btn {\n  display: inline-block;\n  background: wheat;\n  padding: 8px 16px;\n  color: #3b2a1a;\n}\n\n.btn:hover {\n  background: gold;\n}\n\n.card {\n  width: 240px;\n  margin-top: 16px;\n  padding: 16px;\n  border: 1px solid #e0d6c8;\n}\n') } },
    'w2.6.5': { body: b5, starter: { web: web('<div class="toast">Order received. Your buna is on its way.</div>\n<span class="dot"></span>', '.toast {\n  background: #2e7d32;\n  color: white;\n  padding: 12px 16px;\n}\n\n.dot {\n  display: inline-block;\n  width: 16px;\n  height: 16px;\n  border-radius: 50%;\n  background: gold;\n}\n') } },
    'w2.6.6': { body: b6, starter: { web: web('<div class="app">\n  <h1>Buna Corner</h1>\n  <button class="btn">Order</button>\n  <p class="note">Open 7am to 9pm.</p>\n</div>', '.app {\n  background: #fff8ee;\n  color: #3b2a1a;\n  padding: 16px;\n}\n\n.btn {\n  background: #8b4513;\n  color: white;\n  border: 0;\n  padding: 8px 16px;\n}\n\n.note {\n  border-left: 4px solid #8b4513;\n  padding-left: 8px;\n}\n') } },
    'w2.6.7': { body: b7, starter: { web: web('<div class="card">\n  <h2 class="title">Honey cake</h2>\n  <p class="price">40 birr</p>\n</div>', '.card {\n  backgroud: wheat;\n  padding: 16px;\n}\n\n.titel {\n  color: brown;\n}\n\n.price {\n  color: darkgreen;\n}\n\n.card p {\n  color: gray;\n}\n') } },
  },
  quiz: {
    pass: 0.7,
    questions: [
      { q: "What does the viewport meta tag do on a phone?", options: ["Makes the page use the phone's real width", "Makes the page load faster", "Hides the address bar"], answer: 0, explain: "Without it a phone pretends to be 980px wide and shrinks the page." },
      { q: "Which container rule bends to small screens?", options: ["`max-width: 640px`", "`width: 640px`", "`min-width: 640px`"], answer: 0, explain: "max-width means as wide as you like up to that limit, so it can shrink." },
      { q: "What does mobile first mean?", options: ["Write the small-screen styles first, then add rules for bigger screens", "Only build the page for phones", "Hide the page on desktops"], answer: 0, explain: "The base is the simple phone layout; min-width queries add to it." },
      { q: "What does `@media (min-width: 600px)` match?", options: ["Screens 600px wide or wider", "Screens 600px wide or narrower", "Only screens exactly 600px wide"], answer: 0, explain: "min-width is a lower limit: this wide or wider." },
      { q: "Where should a media query go?", options: ["After the base rules it overrides", "Before everything else", "In the HTML"], answer: 0, explain: "Same specificity: the later rule wins." },
      { q: "Which two lines make an image shrink without squashing?", options: ["`max-width: 100%; height: auto;`", "`width: 100%; height: 432px;`", "`overflow: hidden;`"], answer: 0, explain: "The width is capped and the height follows it." },
      { q: "What is the smallest size `clamp(1rem, 4vw, 2rem)` can give?", options: ["1rem", "4vw", "2rem"], answer: 0, explain: "The first value is the minimum." },
      { q: "Why put `transition` on the base rule, not on `:hover`?", options: ["So it also glides when the mouse leaves", "Because :hover cannot hold it", "To make it run faster"], answer: 0, explain: "On :hover alone the change glides in but snaps back." },
      { q: "Which animation line needs `@keyframes pulse` to exist?", options: ["`animation: pulse 1s infinite;`", "`transition: pulse 1s;`", "`transform: pulse;`"], answer: 0, explain: "The animation name must match a @keyframes name." },
      { q: "How do you use a variable called --brand?", options: ["`var(--brand)`", "`--brand`", "`$brand`"], answer: 0, explain: "Define with two dashes, read with var()." },
    ],
  },
  project: {
    title: 'The Buna Corner Specials Page, on Every Screen',
    body: projectBody,
    starter: { web: web('<header class="top">\n  <h1 class="logo">Buna Corner</h1>\n  <p class="tagline">Fresh coffee, a short walk from campus.</p>\n</header>\n<main>\n  <h2 class="heading">This week\'s specials</h2>\n  <div class="specials">\n    <article class="card">\n      <img src="images/cafe.jpg" alt="The front of Buna Corner" width="768" height="432">\n      <h3>Honey cake</h3>\n      <p>A slice, still warm. 40 birr.</p>\n    </article>\n    <article class="card">\n      <img src="images/beans.png" alt="A handful of roasted beans" width="256" height="256">\n      <h3>Buna</h3>\n      <p>Our house coffee, roasted this morning. 30 birr.</p>\n    </article>\n    <article class="card">\n      <img src="images/cafe.jpg" alt="The front of Buna Corner" width="768" height="432">\n      <h3>Spiced tea</h3>\n      <p>Cardamom, cinnamon and a little honey. 25 birr.</p>\n    </article>\n    <article class="card">\n      <img src="images/beans.png" alt="A handful of roasted beans" width="256" height="256">\n      <h3>Sambusa</h3>\n      <p>Crisp, with lentils. 15 birr.</p>\n    </article>\n  </div>\n</main>', '/* 2. variables and the dark theme */\n\n/* 3. phone layout, then wider */\n\n/* 4. fluid text and images */\n\n/* 5. hover */\n\n/* 6. entrance animation */\n', '', 'Specials | Buna Corner') },
    checks: `check("1. style.css is linked and there are no style attributes", () => /<link[^>]*href=["']?style\\.css/i.test(files.html) && !$$("[style]").length, 'Link style.css; no style="...".')
check("2. variables on :root, used by the body, with a dark override", () => /:root\\s*\\{[^}]*--bg\\s*:[^}]*\\}/.test(files.css) && /:root\\s*\\{[^}]*--text\\s*:/.test(files.css) && /:root\\s*\\{[^}]*--brand\\s*:/.test(files.css) && /body\\s*\\{[^}]*var\\(\\s*--bg\\s*\\)/.test(files.css) && /body\\s*\\{[^}]*var\\(\\s*--text\\s*\\)/.test(files.css) && /@media\\s*\\(\\s*prefers-color-scheme\\s*:\\s*dark\\s*\\)\\s*\\{[^{}]*:root\\s*\\{[^}]*--bg\\s*:/.test(files.css), ":root { --bg; --text; --brand } body { background: var(--bg); color: var(--text); } and @media (prefers-color-scheme: dark) { :root { --bg: ... } }")
check("3. .specials is a one-column grid that becomes two columns from a min-width", () => $(".specials") && style(".specials", "display") === "grid" && /\\.specials\\s*\\{[^}]*(?<![-\\w])gap\\s*:\\s*[1-9]/.test(files.css) && /\\.specials\\s*\\{[^}]*grid-template-columns\\s*:\\s*1fr\\s*;/.test(files.css) && /@media\\s*\\(\\s*min-width\\s*:\\s*\\d+(px|em|rem)\\s*\\)\\s*\\{[^{}]*\\.specials\\s*\\{[^}]*grid-template-columns\\s*:\\s*(repeat\\(\\s*2\\s*,\\s*1fr\\s*\\)|1fr\\s+1fr)/.test(files.css), ".specials { display: grid; gap: 16px; grid-template-columns: 1fr; } @media (min-width: 600px) { .specials { grid-template-columns: repeat(2, 1fr); } }")
check("4. fluid logo text and images that shrink", () => /\\.logo\\s*\\{[^}]*font-size\\s*:\\s*clamp\\(/.test(files.css) && /\\.card\\s+img\\s*\\{[^}]*max-width\\s*:\\s*100%/.test(files.css) && /\\.card\\s+img\\s*\\{[^}]*height\\s*:\\s*auto/.test(files.css), ".logo { font-size: clamp(...); } .card img { max-width: 100%; height: auto; }")
check("5. the card transitions and lifts on hover", () => /\\.card\\s*\\{[^}]*transition\\s*:[^;}]*[\\d.]+m?s/.test(files.css) && /\\.card:hover\\s*\\{[^}]*transform\\s*:/.test(files.css), ".card { transition: transform 0.2s ease; } .card:hover { transform: translateY(-4px); }")
check("6. a keyframes animation is played by the card", () => /@keyframes\\s+[\\w-]+\\s*\\{/.test(files.css) && /\\.card\\s*\\{[^}]*animation\\s*:\\s*[\\w-]+\\s+[\\d.]+m?s/.test(files.css), "@keyframes rise { ... } .card { animation: rise 0.5s ease-out; }")
check("7. reduced motion turns the animation off", () => /@media\\s*\\(\\s*prefers-reduced-motion\\s*:\\s*reduce\\s*\\)\\s*\\{[^{}]*\\.card\\s*\\{[^}]*animation\\s*:\\s*none/.test(files.css), "@media (prefers-reduced-motion: reduce) { .card { animation: none; } }")`,
  },
};
