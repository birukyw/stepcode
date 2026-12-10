import b1 from './w1.1.1.md?raw';
import b2 from './w1.1.2.md?raw';
import b3 from './w1.1.3.md?raw';
import b4 from './w1.1.4.md?raw';
import b5 from './w1.1.5.md?raw';
import projectBody from './project.md?raw';
import { joinWeb } from '../../../utils/webFiles';

// A whole page around some body lines, linked to style.css and script.js.
const page = (body, title = 'My page') => `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>${title}</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
${body.split('\n').map((l) => (l ? `  ${l}` : l)).join('\n')}

  <script src="script.js"></script>
</body>
</html>
`;
const web = (body, css = '', js = '', title) => joinWeb({ html: page(body, title), css, js });

export default {
  lessons: {
    'w1.1.1': {
      body: b1,
      starter: { web: web('<h1>How the web works</h1>\n<p>Every page arrives through a request and a response.</p>') },
    },
    'w1.1.2': {
      body: b2,
      starter: { web: web('<h1>Three languages</h1>\n<p>HTML, CSS and JavaScript.</p>', '/* CSS rules go here */\n', '// JavaScript goes here\n') },
    },
    'w1.1.3': {
      body: b3,
      starter: { web: web('<h1>Hello, web!</h1>\n<p>This page lives in my browser.</p>', '/* Rules for how the page looks go here. */\n', '', 'My first page') },
    },
    'w1.1.4': {
      body: b4,
      starter: { web: web('<h1>Paths</h1>\n<p>Every file finds the others through its path.</p>') },
    },
    'w1.1.5': {
      body: b5,
      // Broken on purpose: the lesson fixes both bugs.
      starter: { web: web('<h1>Menu\n<p>Buna, macchiato and fresh juice.</p>', 'p {\n  color: dimgray;\n}\n', 'consol.log("ready");\n', 'Menu') },
    },
  },
  quiz: {
    pass: 0.7,
    questions: [
      {
        q: 'Which side sends a request?',
        options: ['The client (your browser)', 'The server', 'DNS'],
        answer: 0,
        explain: 'The browser asks (request); the server answers (response).',
      },
      {
        q: 'In `https://news.example.com/sport/today.html`, what is the path?',
        options: ['https://', 'news.example.com', '/sport/today.html'],
        answer: 2,
        explain: 'The path comes after the domain and names the file on that server.',
      },
      {
        q: 'What does DNS do?',
        options: ['Encrypts the page', 'Turns a domain name into an IP address', 'Draws the page'],
        answer: 1,
        explain: 'DNS is the phone book: name in, number out.',
      },
      {
        q: 'A picture on your page shows a broken icon. Which status code did its request most likely get?',
        options: ['200', '404', '500'],
        answer: 1,
        explain: '404 Not Found: the path points to a file that is not there.',
      },
      {
        q: 'Which language decides how things look?',
        options: ['HTML', 'CSS', 'JavaScript'],
        answer: 1,
        explain: 'HTML is structure, CSS is the look, JavaScript is behaviour.',
      },
      {
        q: 'What does the browser show for this?',
        code: '<h1>Menu</h1>',
        options: ['<h1>Menu</h1>', 'Menu, as a big heading', 'h1 Menu'],
        answer: 1,
        explain: 'Tags are labels. The browser shows the text, styled as a heading.',
      },
      {
        q: 'You forgot `</h1>` after your heading. What happens?',
        options: ['The browser shows an error', 'Everything after it is drawn as part of the heading', 'Nothing changes'],
        answer: 1,
        explain: 'The browser never shows HTML errors; it keeps treating the rest as heading text.',
      },
      {
        q: 'From `css/style.css`, which path reaches `images/logo.png` (both folders are in the root)?',
        options: ['images/logo.png', '../images/logo.png', '/css/images/logo.png'],
        answer: 1,
        explain: '`..` goes up out of `css` to the root, then into `images`.',
      },
      {
        q: 'Which is the safest file name?',
        options: ['Team Photo.JPG', 'team-photo.jpg', 'team photo!.jpg'],
        answer: 1,
        explain: 'Lowercase, hyphens instead of spaces, no special characters.',
      },
      {
        q: 'The terminal says `ReferenceError: totl is not defined`. What is the most likely fix?',
        options: ['Add a closing tag', 'Fix the spelling of a name, probably `total`', 'Link style.css'],
        answer: 1,
        explain: 'A ReferenceError means JavaScript does not know that name: usually a typo.',
      },
    ],
  },
  project: {
    title: "Buna Corner's First Page",
    body: projectBody,
    starter: {
      web: web('<!-- 2. The heading -->\n\n<!-- 3. An introduction -->\n\n<!-- 4. Two sections: Opening hours and Menu -->\n', '/* 5. Colour the h1 and the h2 headings */\n', '// 6. Log "Buna Corner is open"\n', 'My page'),
    },
    checks: `check("the page keeps lang=\\"en\\"", () => document.documentElement.getAttribute("lang") === "en", "Keep <html lang=\\"en\\">")
check("the tab title mentions Buna Corner", () => /Buna Corner/.test(document.title), "<title>Buna Corner</title>")
check("one h1 says Buna Corner", () => $$("h1").length === 1 && $("h1").textContent.trim() === "Buna Corner", "<h1>Buna Corner</h1>")
check("a paragraph comes right after the h1", () => { const n = $("h1") && $("h1").nextElementSibling; return n && n.tagName === "P" && n.textContent.trim().length > 0; }, "Put a <p> with your introduction just below the h1.")
check("an h2 says Opening hours", () => $$("h2").some((h) => h.textContent.trim() === "Opening hours"), "<h2>Opening hours</h2>")
check("an h2 says Menu", () => $$("h2").some((h) => h.textContent.trim() === "Menu"), "<h2>Menu</h2>")
check("each h2 has a paragraph under it", () => $$("h2").length >= 2 && $$("h2").every((h) => h.nextElementSibling && h.nextElementSibling.tagName === "P" && h.nextElementSibling.textContent.trim()), "Follow each h2 with a <p>.")
check("style.css is linked", () => /<link[^>]*href=["']?style\\.css/i.test(files.html), "Keep the <link> to style.css in the head.")
check("style.css colours the h1", () => /(^|[\\s,}])h1\\s*\\{[^}]*\\bcolor\\s*:/.test(files.css), "h1 { color: ...; }")
check("style.css colours the h2 headings", () => /(^|[\\s,}])h2\\s*\\{[^}]*\\bcolor\\s*:/.test(files.css), "h2 { color: ...; }")
check("the console says Buna Corner is open", () => logs.includes("Buna Corner is open"), "console.log(\\"Buna Corner is open\\");")`,
  },
};
