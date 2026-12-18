import b1 from './w3.1.1.md?raw';
import b2 from './w3.1.2.md?raw';
import b3 from './w3.1.3.md?raw';
import b4 from './w3.1.4.md?raw';
import b5 from './w3.1.5.md?raw';
import b6 from './w3.1.6.md?raw';
import projectBody from './project.md?raw';
import { web } from '../webStarter';

export default {
  lessons: {
    'w3.1.1': { body: b1, starter: { web: web('<h1>Buna Corner</h1>', '', '// Write your code below\n') } },
    'w3.1.2': { body: b2, starter: { web: web('<h1>Buna Corner</h1>', '', '// Declare your variables below\n') } },
    'w3.1.3': { body: b3, starter: { web: web('<h1>Buna Corner</h1>', '', 'const price = 40;\nconst isOpen = true;\n\n// Print their types below\n') } },
    'w3.1.4': { body: b4, starter: { web: web('<h1>Buna Corner</h1>', '', 'const item = "Buna";\nconst qty = 2;\n\n// Print the order below\n') } },
    'w3.1.5': { body: b5, starter: { web: web('<h1>Buna Corner</h1>', '', 'const price = 40;\nconst qty = 3;\n\n// Print the total below\n') } },
    'w3.1.6': { body: b6, starter: { web: web('<h1>Buna Corner</h1>', '', 'const price = 25;\nconst qty = 3;\nconst total = price * qty;\n\nconsol.log("Receipt");\nconsole.log(`Total: ${totl} birr`);\n') } },
  },
  quiz: {
    pass: 0.7,
    questions: [
      { q: "What does `console.log(\"2 + 3\")` print?", options: ["2 + 3", "5", "An error"], answer: 0, explain: "Inside quotes it is text, printed as typed." },
      { q: "Which statement starts a comment?", options: ["`// note`", "`# note`", "`<!-- note -->`"], answer: 0, explain: "JavaScript comments start with two slashes." },
      { q: "Which keyword declares a value that will change?", options: ["`let`", "`const`", "`print`"], answer: 0, explain: "let can be given a new value later; const cannot." },
      { q: "What happens if you change a `const`?", options: ["TypeError: Assignment to constant variable", "Nothing, it just changes", "It becomes a let"], answer: 0, explain: "A const cannot be reassigned." },
      { q: "What does `typeof \"40\"` give?", options: ["string", "number", "boolean"], answer: 0, explain: "Quotes make it text." },
      { q: "What does `5 === \"5\"` give?", options: ["false", "true", "5"], answer: 0, explain: "=== compares the type too, and a number is not a string." },
      { q: "Which line prints `Hi Abel` when `name` is `\"Abel\"`?", options: ["`console.log(`Hi ${name}`);` with backticks", "`console.log(\"Hi ${name}\");` with quotes", "`console.log(Hi name);`"], answer: 0, explain: "Only backticks fill the gap; normal quotes print the characters." },
      { q: "What does `\"Buna\"[0]` give?", options: ["B", "u", "4"], answer: 0, explain: "Counting starts at 0." },
      { q: "What does `17 % 5` give?", options: ["2", "3", "3.4"], answer: 0, explain: "% is the remainder." },
      { q: "What should you read first in an error message?", options: ["The error type and the line number", "The last word", "Nothing, just retry"], answer: 0, explain: "The type says what kind of problem; the line says where." },
    ],
  },
  project: {
    title: 'The Buna Corner Till',
    body: projectBody,
    starter: { web: web('<h1>Buna Corner Till</h1>\n<p>Open the Console to see the receipt.</p>', '', 'const bunaPrice = 25;\nconst cakePrice = 40;\nconst bunaCount = 3;\nconst cakeCount = 2;\n\n// Work out the bill and print the receipt below\n', 'Till | Buna Corner') },
    checks: `check("1. script.js is linked and the page has no inline script", () => /<script[^>]*src=["']?script\\.js/i.test(files.html) && !/<script(?![^>]*src)[^>]*>\\s*\\S/i.test(files.html), "Keep <script src=\\"script.js\\"></script>; write your code in script.js.")
check("2. subtotal is a const worked out from the prices and counts", () => /const\\s+subtotal\\s*=[^;]*bunaPrice[^;]*bunaCount[^;]*cakePrice[^;]*cakeCount/.test(files.js), "const subtotal = bunaPrice * bunaCount + cakePrice * cakeCount;")
check("3. tax is 15% of the subtotal and total adds them", () => /const\\s+tax\\s*=[^;]*subtotal/.test(files.js) && /const\\s+total\\s*=[^;]*subtotal[^;]*tax/.test(files.js), "const tax = subtotal * 0.15; const total = subtotal + tax;")
check("4. the two item lines use template literals and the counts", () => logs[0] === "Buna x 3 = 75 birr" && logs[1] === "Honey cake x 2 = 80 birr" && /\\$\\{\\s*bunaCount\\s*\\}/.test(files.js) && /\\$\\{\\s*cakeCount\\s*\\}/.test(files.js), "\`Buna x \${bunaCount} = \${bunaPrice * bunaCount} birr\`")
check("5. the subtotal and tax lines", () => logs[2] === "Subtotal: 155 birr" && logs[3] === "Tax: 23.25 birr", "Tax needs two decimals: tax.toFixed(2)")
check("6. the total line with two decimals", () => logs[4] === "Total: 178.25 birr", "\`Total: \${total.toFixed(2)} birr\`")
check("7. the last line rounds up with Math.ceil", () => logs[5] === "Pay: 179 birr" && /Math\\.ceil\\(/.test(files.js), "\`Pay: \${Math.ceil(total)} birr\`")`,
  },
};
