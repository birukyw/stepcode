import b1 from './w1.2.1.md?raw';
import b2 from './w1.2.2.md?raw';
import b3 from './w1.2.3.md?raw';
import b4 from './w1.2.4.md?raw';
import b5 from './w1.2.5.md?raw';
import projectBody from './project.md?raw';
import { web } from '../webStarter';

export default {
  lessons: {
    'w1.2.1': { body: b1, starter: { web: web('<h1>Anatomy of an element</h1>\n<p>Every element has tags and content.</p>') } },
    'w1.2.2': { body: b2, starter: { web: web('<h1>The boilerplate</h1>\n<p>Every page starts with the same frame.</p>', '', '', 'The boilerplate') } },
    'w1.2.3': { body: b3, starter: { web: web('<h1>Headings</h1>\n<p>Six levels, one outline.</p>') } },
    'w1.2.4': { body: b4, starter: { web: web('<h1>Text with meaning</h1>\n<p>Some words are special.</p>') } },
    'w1.2.5': { body: b5, starter: { web: web('<h2>Characters</h2>\n<p>Some characters are special.</p>') } },
  },
  quiz: {
    pass: 0.7,
    questions: [
      { q: 'In `<p class="price">35 birr</p>`, what is `class`?', options: ['A tag', 'An attribute', 'The content'], answer: 1, explain: '`class` is an attribute name; `"price"` is its value.' },
      { q: 'Which line nests correctly?', options: ['<p><em>hi</p></em>', '<p><em>hi</em></p>', '<em><p>hi</em></p>'], answer: 1, explain: 'Close the inner element before the outer one.' },
      { q: 'Which of these is a void element (no closing tag)?', options: ['p', 'strong', 'br'], answer: 2, explain: '`br`, `hr`, `img`, `input`, `meta` and `link` have no content and no closing tag.' },
      { q: 'What does `<meta name="viewport" content="width=device-width, initial-scale=1">` do?', options: ['Sets the page title', 'Makes phones use their real width', 'Loads the CSS'], answer: 1, explain: 'Without it, phones shrink the page as if it were a desktop screen.' },
      { q: 'Where does the text of `<title>` show up?', options: ['As the biggest heading on the page', 'On the browser tab and in search results', 'Nowhere'], answer: 1, explain: 'The title lives in the head; it is never drawn on the page itself.' },
      { q: 'What is wrong with this outline?', code: '<h1>Shop</h1>\n<h2>Shoes</h2>\n<h4>Sandals</h4>', options: ['Nothing', 'It skips from h2 to h4', 'h1 must come last'], answer: 1, explain: 'Going down, the next level after h2 is h3.' },
      { q: 'Your HTML has three line breaks between two words in one paragraph. What does the page show?', options: ['Three empty lines', 'One space', 'An error'], answer: 1, explain: 'Whitespace collapses: any run of spaces and line breaks becomes one space.' },
      { q: 'Which element marks a key warning as important?', options: ['strong', 'b', 'span'], answer: 0, explain: '`strong` means importance. `b` only draws attention, `span` means nothing.' },
      { q: 'How do you show the text `<br>` on the page?', options: ['<br>', '&lt;br&gt;', '"<br>"'], answer: 1, explain: 'A raw `<` starts a tag; `&lt;` shows the character instead.' },
      { q: 'Which keeps `25 birr` from breaking across two lines?', options: ['25&nbsp;birr', '25<br>birr', '25  birr'], answer: 0, explain: 'The non-breaking space never becomes a line break.' },
    ],
  },
  project: {
    title: 'The Specials Board',
    body: projectBody,
    starter: {
      web: web("<!-- 2. One h1 -->\n\n<!-- 4. When do the specials start? -->\n\n<!-- 3. Two or more sections, each with an h2 -->\n\n<!-- 7. The footer line with &copy; -->\n"),
    },
    checks: `check("the page starts with the doctype", () => /^\\s*<!DOCTYPE html>/i.test(files.html), "First line: <!DOCTYPE html>")
check("html has a lang", () => (document.documentElement.getAttribute("lang") || "").trim().length > 0, "<html lang=\\"en\\">")
check("the head declares UTF-8", () => !!$('head meta[charset]') && /utf-8/i.test($('head meta[charset]').getAttribute("charset")), "<meta charset=\\"UTF-8\\">")
check("the head has the viewport meta", () => !!$('head meta[name="viewport"]'), "<meta name=\\"viewport\\" content=\\"width=device-width, initial-scale=1\\">")
check("the title says what the page is", () => document.title.trim().length > 0 && !/^my page$/i.test(document.title.trim()), "Change <title>My page</title> to something like This Week's Specials | Buna Corner.")
check("exactly one h1", () => $$("h1").length === 1 && $("h1").textContent.trim().length > 0, "One <h1> with the page's title.")
check("at least two h2 sections", () => $$("h2").length >= 2, "Start each section with an <h2>.")
check("no heading level is skipped", () => { let prev = 0; for (const h of $$("h1, h2, h3, h4, h5, h6")) { const n = +h.tagName[1]; if (n > prev + 1) return false; prev = n; } return true; }, "Going down, use the next level: h1, then h2, then h3.")
check("a time element with a YYYY-MM-DD datetime", () => $$("time").some((t) => /^\\d{4}-\\d{2}-\\d{2}$/.test(t.getAttribute("datetime") || "")), "<time datetime=\\"2027-01-11\\">Monday</time>")
check("an old price in del and a new one in ins", () => !!$("del") && !!$("ins") && $("del").textContent.trim() && $("ins").textContent.trim(), "<del>30 birr</del> <ins>25 birr</ins>")
check("something important in strong", () => !!$("strong") && $("strong").textContent.trim().length > 0, "<strong>Hot!</strong>")
check("the footer line uses &copy;", () => /&copy;/.test(files.html) && $$("p").some((p) => p.textContent.includes("©")), "<p>&copy; 2027 Buna Corner</p>")`,
  },
};
