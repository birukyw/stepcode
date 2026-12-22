import b1 from './w3.3.1.md?raw';
import b2 from './w3.3.2.md?raw';
import b3 from './w3.3.3.md?raw';
import b4 from './w3.3.4.md?raw';
import b5 from './w3.3.5.md?raw';
import b6 from './w3.3.6.md?raw';
import projectBody from './project.md?raw';
import { web } from '../webStarter';

export default {
  lessons: {
    'w3.3.1': { body: b1, starter: { web: web('<h1>Buna Corner</h1>', '', '// Write cupsPrice and print two orders below\n') } },
    'w3.3.2': { body: b2, starter: { web: web('<h1>Buna Corner</h1>', '', '// Write your arrow function below\n') } },
    'w3.3.3': { body: b3, starter: { web: web('<h1>Buna Corner</h1>', '', 'let cups = 0;\n\nfunction addCup() {\n  let cups = 0;\n  cups += 1;\n}\n\naddCup();\naddCup();\nconsole.log(cups);\n') } },
    'w3.3.4': { body: b4, starter: { web: web('<h1>Buna Corner</h1>', '', '// Write repeat and call it below\n') } },
    'w3.3.5': { body: b5, starter: { web: web('<h1>Buna Corner</h1>', '', 'function serve(cups) {\n  if (cups === 0) {\n    throw new Error("No cups ordered");\n  }\n}\n\n// Write your code below\n') } },
    'w3.3.6': { body: b6, starter: { web: web('<h1>Buna Corner</h1>', '', '// Write isOpen and print two answers below\n') } },
  },
  quiz: {
    pass: 0.7,
    questions: [
      { q: 'What makes a declared function run?', options: ['Calling it with round brackets', 'Declaring it', 'Saving the file'], answer: 0, explain: '`name()` calls the function.' },
      { q: 'In `function pay(amount)`, what is `amount`?', options: ['An argument', 'A parameter', 'A return value'], answer: 1, explain: 'The name in the declaration is the parameter.' },
      { q: 'What does a function with no `return` give back?', options: ['0', 'An empty string', 'undefined'], answer: 2, explain: 'Without `return` the result is `undefined`.' },
      { q: 'What does `((n) => n * 2)(6)` give?', options: ['12', '6', 'undefined'], answer: 0, explain: 'No braces, so the value is returned.' },
      { q: 'A `const` declared inside a function is visible where?', options: ['Everywhere', 'Only inside that function', 'In the next function'], answer: 1, explain: 'It is local.' },
      { q: '`let x = 5; function f() { let x = 9; } f();` What is `x` now?', options: ['9', 'undefined', '5'], answer: 2, explain: 'The inner `x` is a separate name.' },
      { q: 'What is a callback?', options: ['A function passed to another function', 'A function that calls itself', 'A returned number'], answer: 0, explain: 'The receiver decides when to call it.' },
      { q: 'When is the default in `(qty = 1)` used?', options: ['Always', 'When no argument is given', 'When qty is 0'], answer: 1, explain: '0 is a real argument; the default covers a missing one.' },
      { q: 'What does `throw` do?', options: ['Prints a warning and goes on', 'Deletes the function', 'Stops and raises an error'], answer: 2, explain: 'Code jumps to the nearest `catch`, or the script stops.' },
      { q: 'Which function is easiest to test?', options: ['One that returns a value from its parameters', 'One that only prints', 'One that changes globals'], answer: 0, explain: 'Compare its result with what you expect.' },
    ],
  },
  project: {
    title: 'The Buna Corner Order Desk',
    body: projectBody,
    starter: { web: web('<h1>Buna Corner Order Desk</h1>\n<p>Open the Console to see the orders.</p>', '', 'const shop = "Buna Corner";\nconst price = 25;\nconst cups = 4;\n\n// Build the order desk below\n', 'Order Desk | Buna Corner') },
    checks: `check("1. script.js is linked and the page has no inline script", () => /<script[^>]*src=["']?script\\.js/i.test(files.html) && !/<script(?![^>]*src)[^>]*>\\s*\\S/i.test(files.html), "Keep <script src=\\"script.js\\"></script>; write your code in script.js.")
check("2. formatPrice formats the price", () => logs[0] === "25 birr" && /function\\s+formatPrice\\s*\\(\\s*amount\\s*\\)/.test(files.js), "function formatPrice(amount) { return \`\${amount} birr\`; }")
check("3. lineTotal is an arrow with a default quantity", () => logs[1] === "100 birr" && logs[2] === "40 birr" && /lineTotal\\s*=\\s*\\(\\s*unit\\s*,\\s*qty\\s*=\\s*1\\s*\\)\\s*=>/.test(files.js), "const lineTotal = (unit, qty = 1) => unit * qty;")
check("4. applyRule takes a callback", () => logs[3] === "90 birr" && /applyRule/.test(files.js) && /rule\\s*\\(\\s*total\\s*\\)/.test(files.js), "return rule(total); and pass (total) => total - 10.")
check("5. header builds a local title", () => logs[4] === "Buna Corner Order Desk" && /function\\s+header\\s*\\(\\s*\\)/.test(files.js) && /(const|let)\\s+title\\b/.test(files.js), "Declare const title inside header() and return it.")
check("6. a bad quantity is thrown and caught", () => logs[5] === "Quantity must be 1 or more" && /throw\\s+new\\s+Error/.test(files.js) && /catch\\s*\\(/.test(files.js), "Throw new Error(...) in checkQty; print error.message in catch.")
check("7. two tests pass", () => logs[6] === "PASS lineTotal" && logs[7] === "PASS default" && logs.length === 8 && /function\\s+test\\s*\\(|test\\s*=\\s*\\(/.test(files.js), "test(label, actual, expected) prints PASS or FAIL with the label.")`,
  },
};
