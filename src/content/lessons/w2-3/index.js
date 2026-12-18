import b1 from './w2.3.1.md?raw';
import b2 from './w2.3.2.md?raw';
import b3 from './w2.3.3.md?raw';
import b4 from './w2.3.4.md?raw';
import b5 from './w2.3.5.md?raw';
import b6 from './w2.3.6.md?raw';
import projectBody from './project.md?raw';
import { web } from '../webStarter';

// The specials board the project styles: complete HTML, an empty style.css.
const board = `<header>
  <h1>Buna Corner</h1>
  <nav>
    <a href="index.html">Home</a>
    <a href="menu.html">Menu</a>
    <a href="contact.html">Contact</a>
  </nav>
</header>
<main class="page">
  <h2>This week's specials</h2>
  <article class="card special">
    <img src="images/cafe.jpg" alt="The front of Buna Corner" width="768" height="432">
    <h3>Café breakfast</h3>
    <p>Buna, a warm roll and honey, served until 10 o'clock. 60 birr.</p>
  </article>
  <article class="card">
    <img src="images/beans.png" alt="A handful of roasted beans" width="256" height="256">
    <h3>Beans to take home</h3>
    <p>250 grams of our house roast, ground or whole. 180 birr.</p>
  </article>
  <section class="notice">
    <h3>Notices</h3>
    <p>We close at 8 p.m. on Mondays.</p>
    <p>Bring your own cup and we take 5 birr off.</p>
    <p>The study corner upstairs is for quiet work.</p>
    <p>Ask us about the monthly coffee ceremony.</p>
    <p>Lost something? Check the box by the door.</p>
  </section>
</main>
<footer>
  <p>&copy; 2027 Buna Corner</p>
</footer>`;

export default {
  lessons: {
    'w2.3.1': { body: b1, starter: { web: web('<div class="card"><h2>Buna</h2><p>25 birr</p></div>\n<div class="card"><h2>Tea</h2><p>15 birr</p></div>', '.card {\n  border: 2px solid brown;\n}\n') } },
    'w2.3.2': { body: b2, starter: { web: web('<div class="card"><h2>Buna</h2><p>25 birr</p></div>', '.card {\n  width: 200px;\n  padding: 20px;\n  border: 2px solid brown;\n}\n') } },
    'w2.3.3': { body: b3, starter: { web: web('<nav>\n  <a href="index.html">Home</a>\n  <a href="menu.html">Menu</a>\n  <a href="contact.html">Contact</a>\n</nav>\n<p>Fresh coffee next to campus.</p>\n<p class="draft">Opening hours: to be confirmed.</p>') } },
    'w2.3.4': { body: b4, starter: { web: web('<div class="page">\n  <h1>Buna Corner</h1>\n  <p>Fresh coffee next to campus, roasted every morning.</p>\n</div>\n<div class="hero">\n  <h2>Try our spiced buna</h2>\n  <button>See the menu</button>\n</div>', '.page {\n  background: oldlace;\n}\n\n.hero {\n  background: wheat;\n  padding: 16px;\n}\n') } },
    'w2.3.5': { body: b5, starter: { web: web('<div class="messages">\n  <p>Is the café open?</p>\n  <p>Yes, until 8 p.m.</p>\n  <p>Do you have spiced buna?</p>\n  <p>Always. 30 birr.</p>\n  <p>Great, see you soon.</p>\n  <p>We will keep a table.</p>\n</div>\n<img class="thumb" src="images/cafe.jpg" alt="The front of Buna Corner" width="768" height="432">') } },
    'w2.3.6': { body: b6, starter: { web: web('<ul>\n  <li class="new">Honey cake</li>\n  <li>Spiced buna</li>\n  <li class="new">Cardamom tea</li>\n</ul>\n<p class="intro">Welcome to Buna Corner, where every cup is roasted this morning.</p>') } },
  },
  quiz: {
    pass: 0.7,
    questions: [
      { q: "What is the box model's order, from the inside out?", options: ["margin, border, padding, content", "content, padding, border, margin", "content, margin, padding, border"], answer: 1, explain: "Content, then padding, then border, then margin outside it all." },
      { q: "`.box { width: 300px; padding: 10px; border: 5px solid teal; }` with the default box-sizing. How wide is the box on screen?", options: ["300px", "315px", "330px"], answer: 2, explain: "300 + 10 + 10 + 5 + 5 = 330px." },
      { q: "What does `box-sizing: border-box` change?", options: ["Width includes padding and border", "Margins collapse", "The border becomes round"], answer: 0, explain: "With border-box the width you set is the width you get." },
      { q: "Which `display` value lets a link sit in a row AND take padding and a width?", options: ["block", "inline", "inline-block"], answer: 2, explain: "inline-block sits in the line like text but behaves like a box." },
      { q: "What does `display: none` do?", options: ["Hides the element but keeps its space", "Removes the element from the page layout", "Makes the element transparent"], answer: 1, explain: "The element is not drawn and takes no space at all." },
      { q: "Which centres a block horizontally?", options: ["text-align: center", "margin: 0 auto with a width or max-width", "padding: auto"], answer: 1, explain: "Auto side margins share the leftover space, but the block needs a width to leave some over." },
      { q: "An `h2` has `margin-bottom: 20px` and the `p` below has `margin-top: 30px`. What is the gap?", options: ["50px", "30px", "20px"], answer: 1, explain: "Vertical margins collapse to the larger one." },
      { q: "Why is `max-width` better than `width` for a page column?", options: ["It can shrink on small screens", "It is faster", "It adds padding"], answer: 0, explain: "width is fixed; max-width is only a ceiling, so the column can be narrower on a phone." },
      { q: "A wide photo goes into a square box. Which value crops it instead of squashing it?", options: ["object-fit: fill", "object-fit: cover", "overflow: hidden"], answer: 1, explain: "cover fills the box and crops what does not fit, keeping the proportions." },
      { q: "A rule `.tag::before { color: red; }` shows nothing. Why?", options: ["Red is not allowed", "It has no content property", "::before only works on links"], answer: 1, explain: "A pseudo-element is only created when content is set, even to an empty string." },
    ],
  },
  project: {
    title: 'The Buna Corner Specials Board',
    body: projectBody,
    starter: { web: web(board, '/* 2. border-box for everything */\n\n/* 3. the page column */\n\n/* 4. cards */\n\n/* 5. nav links */\n\n/* 6. card pictures */\n\n/* 7. notices */\n\n/* 8. special label */\n', '', 'Specials board | Buna Corner') },
    checks: `check("1. style.css is linked and there are no style attributes", () => /<link[^>]*href=["']?style\\.css/i.test(files.html) && !$$("[style]").length, "Link style.css; no style=\\"...\\".")
check("2. a universal border-box rule", () => /(^|[\\s,}])\\*\\s*(,[^{]*)?\\{[^}]*box-sizing\\s*:\\s*border-box/.test(files.css) && $(".card") && style(".card", "box-sizing") === "border-box", "*, *::before, *::after { box-sizing: border-box; }")
check("3. the page column is centred with a max-width", () => $(".page") && !["", "none"].includes(style(".page", "max-width")) && /\\.page\\s*\\{[^}]*margin(-left|-right)?\\s*:[^;}]*\\bauto\\b/.test(files.css), ".page { max-width: 600px; margin: 0 auto; }")
check("4. cards have padding and space below", () => $$(".card").length >= 2 && $$(".card").every((c) => !["", "0", "0px"].includes(style(c, "padding-top")) && !["", "0", "0px"].includes(style(c, "margin-bottom"))), ".card { padding: 16px; margin-bottom: 24px; }")
check("5. nav links are inline-block with padding", () => $$("nav a").length >= 3 && $$("nav a").every((a) => style(a, "display") === "inline-block" && !["", "0", "0px"].includes(style(a, "padding-top"))), "nav a { display: inline-block; padding: 8px 12px; }")
check("6. card pictures are sized in CSS and cropped with cover", () => /\\.card\\s+img\\s*\\{[^}]*\\bwidth\\s*:/.test(files.css) && /\\.card\\s+img\\s*\\{[^}]*\\bheight\\s*:/.test(files.css) && $$(".card img").length >= 2 && $$(".card img").every((i) => style(i, "object-fit") === "cover"), ".card img { width: 100%; height: 200px; object-fit: cover; }")
check("7. the notices scroll inside a limited box", () => $(".notice") && !["", "none"].includes(style(".notice", "max-height")) && ["auto", "scroll"].includes(style(".notice", "overflow") || style(".notice", "overflow-y")), ".notice { max-height: 140px; overflow: auto; }")
check("8. .special has a ::before or ::after with quoted content", () => /\\.special::?(before|after)\\s*\\{[^}]*content\\s*:\\s*["'][^"']+["']/.test(files.css), ".special::before { content: \\"Special: \\"; }")`,
  },
};
