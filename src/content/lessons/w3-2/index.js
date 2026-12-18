import b1 from './w3.2.1.md?raw';
import b2 from './w3.2.2.md?raw';
import b3 from './w3.2.3.md?raw';
import b4 from './w3.2.4.md?raw';
import b5 from './w3.2.5.md?raw';
import projectBody from './project.md?raw';
import { web } from '../webStarter';

export default {
  lessons: {
    'w3.2.1': { body: b1, starter: { web: web('<h1>Buna Corner</h1>', '', 'const hour = 14;\nconst isMember = false;\n\n// Print the two answers below\n') } },
    'w3.2.2': { body: b2, starter: { web: web('<h1>Buna Corner</h1>', '', 'const hour = 15;\n\n// Print the part of the day below\n') } },
    'w3.2.3': { body: b3, starter: { web: web('<h1>Buna Corner</h1>', '', 'const size = "M";\n\n// Print the size name below\n') } },
    'w3.2.4': { body: b4, starter: { web: web('<h1>Buna Corner</h1>', '', 'let total = 0;\n\n// Add 1 to 5 into total, then print it\n') } },
    'w3.2.5': { body: b5, starter: { web: web('<h1>Buna Corner</h1>', '', 'const prices = [25, 40, 15, 60];\nlet total = 0;\n\n// Add the prices of 50 or less, then print total\n') } },
  },
  quiz: {
    pass: 0.7,
    questions: [
      { q: "What does `10 >= 10` give?", options: ["true", "false", "10"], answer: 0, explain: "`>=` means greater than or equal, and 10 equals 10." },
      { q: "When is `a && b` true?", options: ["Only when both are true", "When one is true", "Always"], answer: 0, explain: "`&&` needs both sides." },
      { q: "What does `!false` give?", options: ["true", "false", "undefined"], answer: 0, explain: "`!` flips a boolean." },
      { q: "In an `if / else if / else` chain, how many blocks run?", options: ["At most one", "All that are true", "Always two"], answer: 0, explain: "The first true condition wins; the rest are skipped." },
      { q: "With `n = 12`, which is the right order to give 20% from 10 and 10% from 5?", options: ["Test `n >= 10` first", "Test `n >= 5` first", "Order does not matter"], answer: 0, explain: "The strictest test goes first, or the looser one catches it." },
      { q: "What happens if a `case` has no `break`?", options: ["The next case runs too", "An error", "Nothing"], answer: 0, explain: "Execution falls through into the next case." },
      { q: "What does `4 > 9 ? \"a\" : \"b\"` give?", options: ["b", "a", "false"], answer: 0, explain: "The condition is false, so the ternary gives the second value." },
      { q: "How many times does `for (let i = 1; i <= 4; i++)` run its body?", options: ["4", "3", "5"], answer: 0, explain: "i is 1, 2, 3 and 4." },
      { q: "What does `continue` do in a loop?", options: ["Skips to the next round", "Ends the loop", "Restarts the page"], answer: 0, explain: "`break` ends the loop; `continue` skips one round." },
      { q: "Which loop walks through every item of a list?", options: ["`for (const x of list)`", "`for (const x in list)`", "`while (list)`"], answer: 0, explain: "`for...of` gives the items." },
    ],
  },
  project: {
    title: 'The Buna Corner Daily Board',
    body: projectBody,
    starter: { web: web('<h1>Buna Corner Daily Board</h1>\n<p>Open the Console to see the board.</p>', '', 'const hour = 14;\nconst cups = 12;\nconst day = "Sat";\nconst isMember = true;\nconst menu = ["Buna", "Tea", "Honey cake"];\n\n// Print the board below\n', 'Daily Board | Buna Corner') },
    checks: `check("1. script.js is linked and the page has no inline script", () => /<script[^>]*src=["']?script\\.js/i.test(files.html) && !/<script(?![^>]*src)[^>]*>\\s*\\S/i.test(files.html), "Keep <script src=\\"script.js\\"></script>; write your code in script.js.")
check("2. Open now, decided with &&", () => logs[0] === "Open now" && /&&/.test(files.js), "if (hour >= 7 && hour < 21) { console.log(\\"Open now\\"); }")
check("3. the discount comes from an if / else if / else chain", () => logs[1] === "Discount: 20%" && /if\\s*\\(/.test(files.js) && /else\\s+if\\s*\\(/.test(files.js) && /else\\s*\\{/.test(files.js), "Test cups >= 10 first, then cups >= 5, then else.")
check("4. the day special uses a switch", () => logs[2] === "Weekend special: honey cake" && /switch\\s*\\(\\s*day\\s*\\)/.test(files.js) && /default\\s*:/.test(files.js), "switch (day) { case \\"Sat\\": case \\"Sun\\": ... break; default: ... }")
check("5. the member line uses a ternary", () => logs[3] === "Member: yes" && /isMember\\s*\\?/.test(files.js), "console.log(isMember ? \\"Member: yes\\" : \\"Member: no\\");")
check("6. the menu is printed with for...of", () => logs[4] === "- Buna" && logs[5] === "- Tea" && logs[6] === "- Honey cake" && /for\\s*\\(\\s*(const|let)\\s+\\w+\\s+of\\s+menu/.test(files.js), "for (const item of menu) { console.log(\`- \\\${item}\`); }")
check("7. the countdown uses while and ends at 1", () => logs[7] === "Closing in 3" && logs[8] === "Closing in 2" && logs[9] === "Closing in 1" && logs.length === 10 && /while\\s*\\(/.test(files.js), "Count left down with left-- inside a while loop, and stop before 0.")`,
  },
};
