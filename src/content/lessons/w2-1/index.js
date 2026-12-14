import b1 from './w2.1.1.md?raw';
import b2 from './w2.1.2.md?raw';
import b3 from './w2.1.3.md?raw';
import b4 from './w2.1.4.md?raw';
import b5 from './w2.1.5.md?raw';
import projectBody from './project.md?raw';
import { web } from '../webStarter';

// The menu page the project styles: complete HTML, an empty style.css.
const menu = `<header>
  <p>Buna Corner</p>
  <nav>
    <a href="index.html">Home</a>
    <a href="menu.html">Menu</a>
    <a href="contact.html">Contact</a>
  </nav>
</header>
<main>
  <h1>Menu</h1>
  <p>Roasted every morning, a minute from campus.</p>
  <h2>Hot drinks</h2>
  <ul>
    <li class="item">Buna <span class="price">25 birr</span></li>
    <li class="item special">Spiced buna <span class="price">30 birr</span></li>
    <li class="item">Tea <span class="price">15 birr</span></li>
  </ul>
  <h2>Prices by size</h2>
  <table>
    <thead>
      <tr><th scope="col">Drink</th><th scope="col">Small</th><th scope="col">Large</th></tr>
    </thead>
    <tbody>
      <tr><td>Buna</td><td>25</td><td>35</td></tr>
      <tr><td>Macchiato</td><td>30</td><td>40</td></tr>
      <tr><td>Tea</td><td>15</td><td>20</td></tr>
      <tr><td>Juice</td><td>40</td><td>55</td></tr>
    </tbody>
  </table>
</main>
<footer>
  <p>&copy; 2027 Buna Corner. <a href="mailto:hi@example.com">Email us</a></p>
</footer>`;

export default {
  lessons: {
    'w2.1.1': { body: b1, starter: { web: web('<h1>Buna Corner</h1>\n<p class="hours" style="color: brown">Open every day, 7:00 to 20:00.</p>') } },
    'w2.1.2': { body: b2, starter: { web: web('<nav>\n  <a href="index.html">Home</a>\n  <a href="menu.html">Menu</a>\n</nav>\n<main>\n  <h1>Menu</h1>\n  <p>Fresh every morning.</p>\n  <h2>Hot drinks</h2>\n  <p class="price">Buna: 25 birr</p>\n  <p class="price">Tea: 15 birr</p>\n</main>\n<footer>\n  <a href="mailto:hi@example.com">Email us</a>\n</footer>') } },
    'w2.1.3': { body: b3, starter: { web: web('<button>Order now</button>\n<ul>\n  <li>Buna</li>\n  <li>Tea</li>\n  <li>Juice</li>\n</ul>\n<table>\n  <tbody>\n    <tr><td>Buna</td><td>25</td></tr>\n    <tr><td>Macchiato</td><td>30</td></tr>\n    <tr><td>Tea</td><td>15</td></tr>\n    <tr><td>Juice</td><td>40</td></tr>\n  </tbody>\n</table>') } },
    'w2.1.4': { body: b4, starter: { web: web('<div id="intro">\n  <p>Fresh coffee next to campus.</p>\n  <p class="note">Closed on Sunday.</p>\n</div>', '#intro p {\n  color: gray;\n}\n') } },
    'w2.1.5': { body: b5, starter: { web: web('<main>\n  <h1>Buna Corner</h1>\n  <p>Fresh coffee next to campus.</p>\n</main>\n<footer>\n  <p>Questions? <a href="mailto:hi@example.com">Email us</a></p>\n</footer>', 'footer {\n  color: gray;\n}\n') } },
  },
  quiz: {
    pass: 0.7,
    questions: [
      { q: 'Where should the CSS for a whole website live?', options: ['In style attributes', 'In a style element on each page', 'In one external stylesheet every page links to'], answer: 2, explain: 'One file, linked from every page: one change restyles them all.' },
      { q: 'Which line links a stylesheet?', options: ['<link rel="stylesheet" href="style.css">', '<style src="style.css">', '<css href="style.css">'], answer: 0, explain: 'A link element with rel="stylesheet", in the head.' },
      { q: 'What does `.price` select?', options: ['The element with id price', 'Every element with class price', 'Every <price> element'], answer: 1, explain: 'A dot means class.' },
      { q: 'What does `nav a` select?', options: ['Links directly inside nav only', 'Every link anywhere inside a nav', 'The nav and every link'], answer: 1, explain: 'A space means "inside, at any depth". Direct children only would be `nav > a`.' },
      { q: 'Which rows does `tr:nth-child(even)` match?', options: ['0, 2, 4...', '2, 4, 6...', '1, 3, 5...'], answer: 1, explain: 'nth-child counts from 1, and even means 2n.' },
      { q: 'Why keep focus outlines visible?', options: ['They look nice', 'Keyboard users need to see where they are', 'Browsers require it'], answer: 1, explain: 'Without them, Tab users lose their place. Restyle with :focus-visible instead of removing.' },
      { q: 'Which is most specific?', options: ['.menu .item a', '#nav a', 'ul li a'], answer: 1, explain: 'Any id beats any number of classes: (1,0,1) vs (0,2,1).' },
      { q: 'Two rules with equal specificity set the colour. Which wins?', options: ['The first', 'The later one', 'The darker colour'], answer: 1, explain: 'Order is the last tie-break.' },
      { q: 'Which property is inherited by children?', options: ['border', 'padding', 'color'], answer: 2, explain: 'Text properties like color and font inherit; box properties do not.' },
      { q: 'Footer text is gray, its link is blue. How do you make the link match?', options: ['footer a { color: inherit; }', 'footer { color: gray !important; }', 'a { border: inherit; }'], answer: 0, explain: '`inherit` takes the parent\'s value; the link needs a rule of its own because the browser styles links directly.' },
    ],
  },
  project: {
    title: 'Buna Corner Gets a Look',
    body: projectBody,
    starter: { web: web(menu, '/* 2. body: font and colour */\n\n/* 3. h1 and h2 */\n\n/* 4. .price */\n\n/* 5. nav links and hover */\n\n/* 6. zebra rows */\n\n/* 7. .special */\n\n/* 8. footer */\n', '', 'Menu | Buna Corner') },
    checks: `const rule = (sel, prop) => new RegExp(sel + "\\\\s*\\\\{[^}]*\\\\b" + prop + "\\\\s*:\\\\s*[^;}\\\\s]+").test(files.css);
check("1. style.css is linked; no style attributes, no !important", () => /<link[^>]*href=["']?style\\.css/i.test(files.html) && !$$("[style]").length && !/!\\s*important/i.test(files.css), "Link style.css; remove style=\\"...\\"; no !important.")
check("2. body sets font-family and color", () => rule("\\\\bbody", "font-family") && rule("\\\\bbody", "color") && style("main p", "color") === style("body", "color"), "body { font-family: ...; color: ...; }")
check("3. h1 and h2 share one grouped rule and a colour of their own", () => /\\bh1\\s*,\\s*h2\\b|\\bh2\\s*,\\s*h1\\b/.test(files.css) && style("h1", "color") === style("h2", "color") && style("h1", "color") !== style("body", "color"), "h1, h2 { color: ...; }")
check("4. prices have their own colour from .price", () => /\\.price\\s*[{,]/.test(files.css) && $$(".price").every((e) => style(e, "color") !== style("body", "color")), ".price { color: ...; }")
check("5. nav links get a colour with a descendant selector", () => /\\bnav\\s+a\\s*[{,]/.test(files.css) && style("nav a", "color") === style($$("nav a")[2], "color"), "nav a { color: ...; }")
check("5. nav links have a :hover state", () => /a:hover\\s*[{,]/.test(files.css), "nav a:hover { ... }")
check("6. even table rows have a background", () => { const r = $$("tbody tr"); const bg = (e) => style(e, "background-color"); return /:nth-child\\(\\s*(even|2n)\\s*\\)/.test(files.css) && bg(r[1]) !== bg(r[0]) && bg(r[1]) === bg(r[3]); }, "tbody tr:nth-child(even) { background-color: ...; }")
check("7. the special item stands out, styled by its class", () => { const s = $(".special"), o = $$(".item").find((e) => !e.classList.contains("special")); return /\\.special\\s*[{,]/.test(files.css) && (style(s, "font-weight") !== style(o, "font-weight") || style(s, "background-color") !== style(o, "background-color")); }, ".special { font-weight: bold; }")
check("7. no id selectors in style.css", () => !/#[a-zA-Z][\\w-]*\\s*[{,.:\\s>]/.test(files.css.replace(/:\\s*#[0-9a-fA-F]{3,8}/g, ":")), "Style with classes, not ids.")
check("8. the footer link uses the footer colour with inherit", () => /footer\\s+a\\s*\\{[^}]*color\\s*:\\s*inherit/.test(files.css) && [style("footer", "color"), "inherit"].includes(style("footer a", "color")) && style("footer", "color") !== style("body", "color"), "footer { color: gray; } footer a { color: inherit; }")`,
  },
};
