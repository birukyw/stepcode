import b1 from './w2.4.1.md?raw';
import b2 from './w2.4.2.md?raw';
import b3 from './w2.4.3.md?raw';
import b4 from './w2.4.4.md?raw';
import b5 from './w2.4.5.md?raw';
import b6 from './w2.4.6.md?raw';
import projectBody from './project.md?raw';
import { web } from '../webStarter';

// The order page the project styles: complete HTML, an empty style.css.
const order = `<header>
  <strong class="logo">Buna Corner</strong>
  <nav>
    <a href="index.html">Home</a>
    <a href="menu.html">Menu</a>
    <a href="contact.html">Contact</a>
  </nav>
</header>
<main>
  <h1>Order ahead</h1>
  <div class="cards">
    <article class="card">
      <h2>Buna</h2>
      <p>Our house coffee, roasted this morning. 30 birr.</p>
    </article>
    <article class="card">
      <h2>Spiced tea</h2>
      <p>Cardamom, cinnamon and a little honey. 25 birr.</p>
    </article>
    <article class="card">
      <h2>Honey cake</h2>
      <p>A slice, still warm. 40 birr.</p>
    </article>
  </div>
  <h2>Your order</h2>
  <form class="order">
    <label for="name">Your name</label>
    <input id="name" type="text">
    <label for="drink">Drink</label>
    <select id="drink">
      <option>Buna</option>
      <option>Spiced tea</option>
    </select>
    <button type="submit">Place order</button>
  </form>
</main>
<footer>
  <p>&copy; 2027 Buna Corner</p>
</footer>`;

export default {
  lessons: {
    'w2.4.1': { body: b1, starter: { web: web('<nav>\n  <a href="index.html">Home</a>\n  <a href="menu.html">Menu</a>\n  <a href="contact.html">Contact</a>\n</nav>', 'a {\n  padding: 8px;\n}\n') } },
    'w2.4.2': { body: b2, starter: { web: web('<header>\n  <strong>Buna Corner</strong>\n  <nav>Menu | Contact</nav>\n</header>\n<div class="hero">\n  <span class="badge">Open today</span>\n</div>', '.hero {\n  min-height: 200px;\n}\n') } },
    'w2.4.3': { body: b3, starter: { web: web('<div class="cards">\n  <div class="card">Buna</div>\n  <div class="card">Tea</div>\n  <div class="card">Honey cake</div>\n</div>\n<div class="stack">\n  <p>Order</p>\n  <p>Pay</p>\n  <p>Pick up</p>\n</div>', '.card {\n  background: wheat;\n}\n') } },
    'w2.4.4': { body: b4, starter: { web: web('<div class="page">\n  <aside class="sidebar">Menu</aside>\n  <main class="content">Today\'s specials</main>\n</div>\n<div class="cards">\n  <div class="card">Buna</div>\n  <div class="card">Tea</div>\n  <div class="card">Honey cake</div>\n</div>', '.page,\n.cards {\n  display: flex;\n}\n') } },
    'w2.4.5': { body: b5, starter: { web: web('<header>\n  <strong>Buna Corner</strong>\n  <nav>\n    <a href="menu.html">Menu</a>\n    <a href="contact.html">Contact</a>\n  </nav>\n</header>\n<main>Fresh coffee next to campus.</main>\n<footer>Open every day</footer>', 'body {\n  margin: 0;\n}\n') } },
    'w2.4.6': { body: b6, starter: { web: web('<form>\n  <label for="name">Your name</label>\n  <input id="name" type="text">\n</form>\n<form class="search">\n  <input type="search" aria-label="Search the menu">\n  <button type="submit">Search</button>\n</form>', 'label {\n  display: block;\n}\n') } },
  },
  quiz: {
    pass: 0.7,
    questions: [
      { q: "Where do you write `display: flex` to line up a menu's links?", options: ["On each link", "On the parent that holds them", "On the body only"], answer: 1, explain: "The parent becomes the flex container; its direct children become the items." },
      { q: "What is the default main axis of a flex container?", options: ["Top to bottom", "Left to right", "Diagonal"], answer: 1, explain: "A row: left to right. flex-direction: column turns it vertical." },
      { q: "Which property spreads items along the main axis?", options: ["align-items", "justify-content", "flex-grow"], answer: 1, explain: "justify-content works along the main axis; align-items across it." },
      { q: "Which value puts a logo at one end and the menu at the other?", options: ["center", "space-between", "flex-start"], answer: 1, explain: "space-between sends the first and last items to opposite ends." },
      { q: "Why does `align-items: center` seem to do nothing in a container as tall as its content?", options: ["It needs a height with spare room", "It only works on columns", "The property is misspelled"], answer: 0, explain: "With no extra height there is nothing to centre in; add min-height." },
      { q: "What does `gap: 16px` do?", options: ["16px of space between items, none at the edges", "16px of padding around the container", "16px margin on every item"], answer: 0, explain: "gap spaces items from each other and not from the container's edges." },
      { q: "Which makes items drop to a new line when the row is full?", options: ["flex-wrap: wrap", "flex-direction: column", "gap: 0"], answer: 0, explain: "By default flex items stay on one line and shrink." },
      { q: "Three items each have `flex: 1`. How wide is each in a 600px row?", options: ["200px", "100px", "600px"], answer: 0, explain: "flex: 1 shares the space in equal parts." },
      { q: "What does `flex: 1 1 220px` on a card ask for?", options: ["Exactly 220px", "Start near 220px, grow and shrink as needed", "Never shrink"], answer: 1, explain: "grow 1, shrink 1, basis 220px: the recipe for responsive cards." },
      { q: "Why should you never use `outline: none` on form fields with nothing in its place?", options: ["It breaks flexbox", "Keyboard users lose sight of where they are", "It makes borders disappear"], answer: 1, explain: "The focus outline is how keyboard users see the selected field; replace it, do not remove it." },
    ],
  },
  project: {
    title: 'The Buna Corner Order Page',
    body: projectBody,
    starter: { web: web(order, '/* 2. header bar */\n\n/* 3. menu row */\n\n/* 4. cards row */\n\n/* 5. responsive cards */\n\n/* 6. sticky footer */\n\n/* 7. the form */\n\n/* 8. button and focus */\n', '', 'Order | Buna Corner') },
    checks: `check("1. style.css is linked and there are no style attributes", () => /<link[^>]*href=["']?style\\.css/i.test(files.html) && !$$("[style]").length, "Link style.css; no style=\\"...\\".")
check("2. the header is a flex bar with logo and menu apart, centred", () => $("header") && style("header", "display") === "flex" && style("header", "justify-content") === "space-between" && style("header", "align-items") === "center", "header { display: flex; justify-content: space-between; align-items: center; }")
check("3. the menu is a flex row with a gap", () => $("nav") && style("nav", "display") === "flex" && /nav\\s*\\{[^}]*(?<![-\\w])gap\\s*:\\s*[1-9]/.test(files.css), "nav { display: flex; gap: 16px; }")
check("4. the cards are a wrapping flex row with a gap", () => $(".cards") && style(".cards", "display") === "flex" && style(".cards", "flex-wrap") === "wrap" && /\\.cards\\s*\\{[^}]*(?<![-\\w])gap\\s*:\\s*[1-9]/.test(files.css), ".cards { display: flex; flex-wrap: wrap; gap: 16px; }")
check("5. each card starts near 220px and grows", () => /\\.card\\s*\\{[^}]*\\bflex\\s*:\\s*1\\s+1\\s+2[0-9]{2}px/.test(files.css) || ($$(".card").length >= 3 && $$(".card").every((c) => style(c, "flex-grow") === "1" && /^2[0-9]{2}px$/.test(style(c, "flex-basis")))), ".card { flex: 1 1 220px; }")
check("6. a sticky footer: column body, min-height 100vh, main grows", () => style("body", "display") === "flex" && style("body", "flex-direction") === "column" && /body\\s*\\{[^}]*min-height\\s*:\\s*100vh/.test(files.css) && (style("main", "flex-grow") === "1" || /main\\s*\\{[^}]*\\bflex\\s*:\\s*1\\b/.test(files.css)), "body { display: flex; flex-direction: column; min-height: 100vh; } main { flex: 1; }")
check("7. the form is a flex column with a gap and padded fields", () => $(".order") && style(".order", "display") === "flex" && style(".order", "flex-direction") === "column" && /\\.order\\s*\\{[^}]*(?<![-\\w])gap\\s*:\\s*[1-9]/.test(files.css) && $$("input, select").length >= 2 && $$("input, select").every((f) => !["", "0", "0px"].includes(style(f, "padding-top")) && !["", "0px"].includes(style(f, "border-top-width"))), ".order { display: flex; flex-direction: column; gap: 8px; } input, select { padding: 10px 12px; border: 1px solid #b9a893; }")
check("8. the button is styled and inputs have a focus outline", () => $("button") && !["", "none", "rgba(0, 0, 0, 0)", "transparent"].includes(style("button", "background-color")) && !["", "0", "0px"].includes(style("button", "padding-top")) && style("button", "cursor") === "pointer" && /(input|select)[^{}]*:focus[^{}]*\\{[^}]*outline\\s*:\\s*[1-9]/.test(files.css), "button { background: #5b3a29; padding: 10px 20px; cursor: pointer; } input:focus { outline: 3px solid #1d6fa5; }")`,
  },
};
