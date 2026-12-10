import b1 from './w1.4.1.md?raw';
import b2 from './w1.4.2.md?raw';
import b3 from './w1.4.3.md?raw';
import b4 from './w1.4.4.md?raw';
import projectBody from './project.md?raw';
import { web } from '../webStarter';

export default {
  lessons: {
    'w1.4.1': { body: b1, starter: { web: web('<h1>Order ahead</h1>\n<p>Tell us what you would like.</p>') } },
    'w1.4.2': { body: b2, starter: { web: web('<h1>Input types</h1>\n<p>One element, many kinds of field.</p>') } },
    'w1.4.3': { body: b3, starter: { web: web('<h1>Choosing and writing</h1>\n<p>Drop-downs, long text and buttons.</p>') } },
    'w1.4.4': { body: b4, starter: { web: web('<h1>Validation</h1>\n<p>Catch mistakes before anything is sent.</p>') } },
  },
  quiz: {
    pass: 0.7,
    questions: [
      { q: 'A field is missing from the submitted data. Most likely cause?', options: ['It has no id', 'It has no name', 'It has no label'], answer: 1, explain: 'Only fields with a `name` are sent.' },
      { q: 'How does a label connect to `<input id="email">`?', options: ['<label name="email">', '<label for="email">', '<label id="email">'], answer: 1, explain: '`for` on the label equals `id` on the field (or the field sits inside the label).' },
      { q: 'Why is a placeholder not enough as a label?', options: ['It is too small', 'It disappears when typing starts', 'It is not sent'], answer: 1, explain: 'And many screen readers skip it.' },
      { q: 'A search form should use...', options: ['method="get"', 'method="post"'], answer: 0, explain: 'The search lands in the URL, so results can be bookmarked and shared.' },
      { q: 'Which type gives phones a keyboard with @?', options: ['text', 'email', 'tel'], answer: 1, explain: '`type="email"` also checks the address before sending.' },
      { q: 'What makes radio buttons one group?', options: ['The same id', 'The same name', 'The same value'], answer: 1, explain: 'Same `name`, different `value`s.' },
      { q: 'In `<option value="tea">Black tea</option>`, what is sent?', options: ['tea', 'Black tea'], answer: 0, explain: 'The value is sent; the text is what visitors see.' },
      { q: 'What does `<button>Preview</button>` do inside a form?', options: ['Nothing', 'Submits the form', 'Resets the form'], answer: 1, explain: 'A button with no type submits. Use `type="button"` for script buttons.' },
      { q: 'Which pattern accepts exactly 4 digits?', options: ['[0-9]', '[0-9]{4}', '[0-9]+4'], answer: 1, explain: '`{4}` repeats the thing before it exactly four times.' },
      { q: 'Browser validation is...', options: ['Enough to protect the server', 'Friendly for visitors, but the server must check again'], answer: 1, explain: 'Anyone can remove the attributes or skip the page.' },
    ],
  },
  project: {
    title: 'The Order Form',
    body: projectBody,
    starter: { web: web('<h1>Order ahead</h1>\n<!-- Build the order form here. -->\n', '', '', 'Order ahead | Buna Corner') },
    checks: `const f = $("form");
const field = (n) => f && f.querySelector('[name="' + n + '"]');
check("the form posts to /order", () => f && f.getAttribute("action") === "/order" && (f.getAttribute("method") || "").toLowerCase() === "post", "<form action=\\"/order\\" method=\\"post\\">")
check("name: required text with autocomplete=name", () => field("name") && field("name").type === "text" && field("name").required && field("name").getAttribute("autocomplete") === "name", "<input type=\\"text\\" name=\\"name\\" autocomplete=\\"name\\" required>")
check("phone: tel, 10 digits starting with 09", () => { const i = field("phone"); if (!i || i.type !== "tel" || !i.pattern) return false; const re = new RegExp("^(?:" + i.pattern + ")$"); return re.test("0911223344") && !re.test("911223344") && !re.test("09112233") && !re.test("0711223344"); }, "type=\\"tel\\" pattern=\\"09[0-9]{8}\\"")
check("drink: required select starting with an empty choice", () => { const s = field("drink"); return s && s.tagName === "SELECT" && s.required && s.options.length >= 4 && s.options[0].value === "" && [...s.options].slice(1).every((o) => o.value); }, "<select name=\\"drink\\" required><option value=\\"\\">Choose a drink</option>...")
check("size: two or more radios in a fieldset with a legend", () => { const r = f ? [...f.querySelectorAll('input[type="radio"][name="size"]')] : []; return r.length >= 2 && new Set(r.map((x) => x.value)).size === r.length && r.every((x) => x.value && x.value !== "on" && x.closest("fieldset") && x.closest("fieldset").querySelector("legend")); }, "<fieldset><legend>Size</legend> radios with name=\\"size\\" and their own values")
check("cups: required number from 1 to 10", () => { const i = field("cups"); return i && i.type === "number" && i.required && i.min === "1" && i.max === "10"; }, "<input type=\\"number\\" name=\\"cups\\" min=\\"1\\" max=\\"10\\" required>")
check("note: a textarea", () => field("note") && field("note").tagName === "TEXTAREA", "<textarea name=\\"note\\"></textarea>")
check("a submit button that says what happens", () => f && [...f.querySelectorAll("button")].some((b) => b.type === "submit" && b.textContent.trim() && !/^submit$/i.test(b.textContent.trim())), "<button type=\\"submit\\">Place order</button>")
check("every field has a connected label", () => f && [...f.querySelectorAll("input, select, textarea")].filter((i) => i.type !== "hidden").every((i) => i.labels && i.labels.length > 0), "Give each field a <label for> matching its id.")`,
  },
};
