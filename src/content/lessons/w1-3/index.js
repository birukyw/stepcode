import b1 from './w1.3.1.md?raw';
import b2 from './w1.3.2.md?raw';
import b3 from './w1.3.3.md?raw';
import b4 from './w1.3.4.md?raw';
import b5 from './w1.3.5.md?raw';
import projectBody from './project.md?raw';
import { web } from '../webStarter';

const priceTable = `<h1>Tables</h1>
<table>
  <tr><th>Drink</th><th>Price</th></tr>
  <tr><td>Buna</td><td>25 birr</td></tr>
  <tr><td>Macchiato</td><td>30 birr</td></tr>
</table>`;

export default {
  lessons: {
    'w1.3.1': { body: b1, starter: { web: web('<h1>Links</h1>\n<p>Every page can point to any other.</p>') } },
    'w1.3.2': { body: b2, starter: { web: web('<h1>Images</h1>\n<p>Pictures need words too.</p>') } },
    'w1.3.3': { body: b3, starter: { web: web('<h1>Lists</h1>\n<p>Menus, steps and navigation bars are lists.</p>') } },
    'w1.3.4': { body: b4, starter: { web: web(priceTable) } },
    'w1.3.5': { body: b5, starter: { web: web('<h1>Audio &amp; video</h1>\n<p>One element each, no plug-ins.</p>') } },
  },
  quiz: {
    pass: 0.7,
    questions: [
      { q: 'Which link opens the visitor\'s email app?', options: ['<a href="email:hi@example.com">', '<a href="mailto:hi@example.com">', '<a href="hi@example.com">'], answer: 1, explain: '`mailto:` starts an email; `tel:` starts a call.' },
      { q: 'A link has `href="#hours"`. Which element does it jump to?', options: ['<h2 class="hours">', '<h2 id="hours">', '<h2 id="#hours">'], answer: 1, explain: 'The `#` is only in the href; the target has `id="hours"`.' },
      { q: 'Which link text is best?', options: ['Click here', 'https://example.com/menu.html', 'Full menu'], answer: 2, explain: 'Link text should say where it goes, even when read alone.' },
      { q: 'A decorative divider picture should have...', options: ['no alt attribute', 'alt=""', 'alt="decorative image"'], answer: 1, explain: 'An empty alt tells screen readers to skip it. A missing alt may make them read the file name.' },
      { q: 'Why give an image `width` and `height`?', options: ['To make it load faster', 'So the page does not jump when it arrives', 'They are required for alt text'], answer: 1, explain: 'The browser reserves the space before the file arrives.' },
      { q: 'Steps of a recipe belong in...', options: ['ul', 'ol', 'dl'], answer: 1, explain: 'Shuffle the steps and the meaning changes, so the order matters: `ol`.' },
      { q: 'Where does a nested list go?', options: ['Between two li elements', 'Inside an li, before its </li>', 'After the outer </ul>'], answer: 1, explain: 'Lists hold only `li`; the inner list lives inside one item.' },
      { q: 'What does `scope="col"` on a `th` do?', options: ['Makes the column wider', 'Tells screen readers the header labels its column', 'Sorts the column'], answer: 1, explain: 'Screen readers then announce the header with every cell below it.' },
      { q: 'A page layout with a sidebar: table or CSS?', options: ['Table', 'CSS'], answer: 1, explain: 'Tables are for data. Layout is CSS.' },
      { q: 'What does `<audio src="bell.wav" controls="false">` do?', options: ['Hides the controls', 'Shows the controls', 'Shows an error'], answer: 1, explain: 'Boolean attributes are on whenever they are written, whatever their value.' },
    ],
  },
  project: {
    title: "Buna Corner's Menu Page",
    body: projectBody,
    starter: { web: web('<!-- 1. One h1 -->\n\n<!-- 2. A list of links to the sections below -->\n\n<!-- 3. A picture -->\n\n<!-- 4. A list of specialities -->\n\n<!-- 5. A price table -->\n\n<!-- 6. A contact link -->\n', '', '', 'Menu | Buna Corner') },
    checks: `check("exactly one h1", () => $$("h1").length === 1 && $("h1").textContent.trim().length > 0, "One <h1>, for example Our Menu.")
check("a list of at least three #links", () => $$("ul, ol").some((l) => l.querySelectorAll('li > a[href^="#"]').length >= 3), "A ul with three <li><a href=\\"#...\\">...</a></li>")
check("every #link points to an id that exists", () => { const ls = $$('a[href^="#"]').filter((a) => a.getAttribute("href").length > 1); return ls.length >= 3 && ls.every((a) => document.getElementById(a.getAttribute("href").slice(1))); }, "Each href=\\"#name\\" needs an element with id=\\"name\\".")
check("a picture from the example files with alt text", () => $$("img").some((i) => /^images\\/(cup|beans|logo)\\.png$|^images\\/cafe\\.jpg$/.test(i.getAttribute("src") || "") && (i.getAttribute("alt") || "").trim().length > 0), "<img src=\\"images/cup.png\\" alt=\\"...\\">")
check("the picture has width and height", () => $$("img").some((i) => /^\\d+$/.test(i.getAttribute("width") || "") && /^\\d+$/.test(i.getAttribute("height") || "")), "width=\\"256\\" height=\\"256\\"")
check("a list of at least three items", () => $$("ul, ol").some((l) => l.querySelectorAll(":scope > li").length >= 3 && !l.querySelector('a[href^="#"]')), "A second ul or ol, with your own items.")
check("a table with a caption", () => $("table > caption") && $("table > caption").textContent.trim().length > 0, "<caption>Today's prices</caption>")
check("header cells in a thead, with scope", () => $$("thead th[scope]").length >= 2, "<thead><tr><th scope=\\"col\\">Drink</th>...")
check("at least two rows in the tbody", () => /<tbody/i.test(files.html) && $$("tbody tr").length >= 2, "<tbody> with two or more <tr>")
check("an email link", () => $$('a[href^="mailto:"]').some((a) => a.getAttribute("href").length > 8 && a.textContent.trim()), "<a href=\\"mailto:hello@example.com\\">Email the café</a>")`,
  },
};
