import b1 from './w1.5.1.md?raw';
import b2 from './w1.5.2.md?raw';
import b3 from './w1.5.3.md?raw';
import b4 from './w1.5.4.md?raw';
import b5 from './w1.5.5.md?raw';
import projectBody from './project.md?raw';
import { web } from '../webStarter';

// Five mistakes on purpose: lesson w1.5.4 finds and fixes them.
const broken = `<h1>Menu</h2>
<p>Our <strong>buna</p></strong> is fresh.
<img src="images/cup.png">
<p id="price">Small: 25 birr</p>
<p id="price">Large: 35 birr</p>
<div>
  <li>Buna</li>
  <li>Tea</li>
</div>`;

export default {
  lessons: {
    'w1.5.1': { body: b1, starter: { web: web('<p>Buna Corner</p>\n<h1>Fresh coffee next to campus</h1>\n<p>Roasted every morning.</p>\n<p>&copy; 2027 Buna Corner</p>') } },
    'w1.5.2': { body: b2, starter: { web: web('<main>\n  <h1>Buna Corner News</h1>\n</main>') } },
    'w1.5.3': { body: b3, starter: { web: web('<h1>Order</h1>\n<div class="button" onclick="alert(\'Ordered!\')">Order now</div>') } },
    'w1.5.4': { body: b4, starter: { web: web(broken, '', '', 'Menu | Buna Corner') } },
    'w1.5.5': { body: b5, starter: { web: web('<h1>Buna Corner</h1>\n<p>Fresh coffee next to campus.</p>') } },
  },
  quiz: {
    pass: 0.7,
    questions: [
      { q: 'How many main elements can a page have?', options: ['One', 'One per section', 'As many as needed'], answer: 0, explain: 'Exactly one: the content that is unique to this page.' },
      { q: 'Which landmark holds the site menu?', options: ['aside', 'nav', 'footer'], answer: 1, explain: '`nav` is for major navigation blocks.' },
      { q: 'A product card that makes sense on its own is...', options: ['an article', 'a section', 'a div'], answer: 0, explain: 'Could it be shared alone? Then `article`.' },
      { q: 'What should every section have?', options: ['An id', 'A heading', 'A class'], answer: 1, explain: 'No heading usually means it is just a `div`.' },
      { q: 'Which shows content behind a clickable heading without JavaScript?', options: ['details and summary', 'section and h2', 'aside'], answer: 0, explain: '`details` opens and closes when its `summary` is clicked.' },
      { q: 'Why is `<div onclick="...">Order</div>` a bad button?', options: ['It is the wrong colour', 'Keyboards and screen readers cannot use it like a button', 'Divs cannot have text'], answer: 1, explain: 'A real `button` works with Tab, Enter and Space, and is announced as a button.' },
      { q: 'An icon-only button needs...', options: ['a title on the img', 'an accessible name, for example aria-label', 'nothing'], answer: 1, explain: 'Otherwise a screen reader just says "button".' },
      { q: 'The validator reports 12 errors. Where do you start?', options: ['The last one', 'The first one', 'The easiest one'], answer: 1, explain: 'One early mistake often causes many later messages.' },
      { q: 'Which tag sets the picture in a Telegram link preview?', options: ['<meta name="image">', '<meta property="og:image">', '<link rel="icon">'], answer: 1, explain: 'Open Graph tags build sharing cards; the image needs a full URL.' },
      { q: 'Which title is best for the menu page?', options: ['Buna Corner', 'Menu | Buna Corner', 'Page 2'], answer: 1, explain: 'The page topic first, then the site name, different on every page.' },
    ],
  },
  project: {
    title: 'The Finished Home Page',
    body: projectBody,
    starter: { web: web('<!-- 1. Skip link -->\n\n<!-- 2. Header with nav -->\n\n<!-- 3-5. Main: h1, two articles, an FAQ -->\n\n<!-- 6. Footer -->\n') },
    checks: `check("the first link skips to #main", () => { const a = $("body a"); return a && a.getAttribute("href") === "#main" && /skip/i.test(a.textContent); }, "<a href=\\"#main\\">Skip to main content</a> first in the body")
check("a header with a nav holding a list of links", () => $$("header nav li a").length >= 2, "<header> ... <nav><ul><li><a ...>")
check("one main with id main and the only h1", () => $$("main").length === 1 && $("main").id === "main" && $$("h1").length === 1 && $("main h1"), "<main id=\\"main\\"><h1>...</h1>")
check("two articles in main, each with an h2", () => $$("main article").filter((a) => a.querySelector("h2")).length >= 2, "<article><h2>...</h2>...</article> twice")
check("an FAQ of two details with summaries", () => $$("details > summary").length >= 2, "<details><summary>Question</summary><p>Answer</p></details>")
check("a footer with © and an address", () => $("footer") && /©/.test($("footer").textContent) && $("footer address"), "<footer><p>&copy; ...</p><address>...</address></footer>")
check("a real title and a description of 50+ characters", () => document.title.trim() && !/^my page$/i.test(document.title.trim()) && $('head meta[name="description"]') && ($('head meta[name="description"]').getAttribute("content") || "").trim().length >= 50, "<title> and <meta name=\\"description\\" content=\\"...\\">")
check("og:title and a full-URL og:image", () => $('head meta[property="og:title"]') && /^https:\\/\\/\\S+$/.test(($('head meta[property="og:image"]') || { getAttribute: () => "" }).getAttribute("content") || ""), "<meta property=\\"og:image\\" content=\\"https://...\\">")
check("a favicon link", () => $('head link[rel~="icon"]'), "<link rel=\\"icon\\" href=\\"images/logo.png\\">")
check("clean HTML: unique ids, alt on images, no skipped headings", () => { const ids = $$("[id]").map((e) => e.id); if (new Set(ids).size !== ids.length) return false; if (!$$("img").every((i) => i.hasAttribute("alt"))) return false; let p = 0; for (const h of $$("h1,h2,h3,h4,h5,h6")) { const n = +h.tagName[1]; if (n > p + 1) return false; p = n; } return true; }, "Check ids, alt attributes and heading levels.")`,
  },
};
