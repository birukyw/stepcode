// Learn Web, module w3-1: TRY THIS configs (see registry.js).

export default {
  'w3.1.1': {
    engine: 'slots',
    kind: 'Predict the output',
    title: 'Order of operations',
    goal: 'The console must print 14.',
    prompt: 'Multiplication runs before addition. Quotes make text.',
    hint: '2 + 3 * 4 is 2 + 12.',
    win: '2 + 3 * 4 prints 14: the multiplication happens first.',
    outLabel: 'Console',
    lines: ['console.log({v});'],
    slots: { v: ['(2 + 3) * 4', '2 + 3 * 4', '"2 + 3 * 4"', '2 * 3 + 4'] },
    solution: { v: '2 + 3 * 4' },
    evaluate: (ch) => {
      const out = { '(2 + 3) * 4': '20', '2 + 3 * 4': '14', '"2 + 3 * 4"': '2 + 3 * 4', '2 * 3 + 4': '10' }[ch.v];
      const solved = out === '14';
      return { output: out, solved, note: solved ? 'Fourteen.' : 'Not 14.', tone: solved ? 'good' : 'mid' };
    },
  },
  'w3.1.2': {
    engine: 'slots',
    kind: 'Pick the keyword',
    title: 'A jar that changes',
    goal: 'The number of cups goes up by 2, and the console prints 5.',
    prompt: 'One of the two keywords refuses to be changed.',
    hint: 'A value that changes needs let.',
    win: 'let lets the value change. const would stop the script with a TypeError.',
    outLabel: 'Console',
    lines: ['{d} cups = 3;', 'cups = cups + 2;', 'console.log(cups);'],
    slots: { d: ['const', 'let'] },
    solution: { d: 'let' },
    evaluate: (ch) => {
      const solved = ch.d === 'let';
      return { output: solved ? '5' : 'TypeError: Assignment to constant variable.', solved, note: solved ? 'cups went from 3 to 5.' : 'const cannot change.', tone: solved ? 'good' : 'mid' };
    },
  },
  'w3.1.3': {
    engine: 'slots',
    kind: 'Predict the output',
    title: 'Which type is it?',
    goal: 'The console must print number.',
    prompt: 'Quotes turn anything into a string.',
    hint: 'A number has no quotes.',
    win: 'typeof 40 is "number". "40" in quotes is a string.',
    outLabel: 'Console',
    lines: ['console.log(typeof {v});'],
    slots: { v: ['"40"', '40', 'true', 'null'] },
    solution: { v: '40' },
    evaluate: (ch) => {
      const out = { '"40"': 'string', '40': 'number', true: 'boolean', null: 'object' }[ch.v];
      const solved = out === 'number';
      return { output: out, solved, note: solved ? 'A real number.' : 'Not a number.', tone: solved ? 'good' : 'mid' };
    },
  },
  'w3.1.4': {
    engine: 'slots',
    kind: 'Fill the gap',
    title: 'The gap in the sentence',
    goal: 'The template literal must print "Order: 2 x Buna".',
    prompt: 'Which spelling puts the value of qty into the text?',
    hint: 'A dollar sign and curly brackets around the name.',
    win: '${qty} is replaced by the value of qty inside a template literal.',
    outLabel: 'Console',
    lines: ['const qty = 2;', 'console.log(`Order: {p} x Buna`);'],
    slots: { p: ['${qty}', 'qty', '$qty', '{qty}'] },
    solution: { p: '${qty}' },
    evaluate: (ch) => {
      const solved = ch.p === '${qty}';
      return { output: solved ? 'Order: 2 x Buna' : `Order: ${ch.p} x Buna`, solved, note: solved ? 'The gap was filled.' : 'The gap stayed as text.', tone: solved ? 'good' : 'mid' };
    },
  },
  'w3.1.5': {
    engine: 'slots',
    kind: 'Pick the operator',
    title: 'What is left over?',
    goal: 'Print the remainder of 17 divided by 5, which is 2.',
    prompt: 'One operator gives the leftover after dividing.',
    hint: '% is the remainder.',
    win: '17 % 5 is 2: five goes into 17 three times with 2 left.',
    outLabel: 'Console',
    lines: ['console.log(17 {op} 5);'],
    slots: { op: ['+', '-', '*', '/', '%'] },
    solution: { op: '%' },
    evaluate: (ch) => {
      const out = { '+': '22', '-': '12', '*': '85', '/': '3.4', '%': '2' }[ch.op];
      const solved = ch.op === '%';
      return { output: out, solved, note: solved ? 'Two left over.' : 'Not the remainder.', tone: solved ? 'good' : 'mid' };
    },
  },
  'w3.1.6': {
    engine: 'slots',
    kind: 'Fix the bug',
    title: 'Two typos',
    goal: 'The script must print 75 with no error.',
    prompt: 'Read the error, then fix the spelling. There are two typo spots.',
    hint: 'The object is console, and the variable is total.',
    win: 'Spelling the names right clears both errors.',
    outLabel: 'Console',
    lines: ['const total = 75;', '{c}.log({v});'],
    slots: { c: ['consol', 'console', 'Console'], v: ['totl', 'total'] },
    solution: { c: 'console', v: 'total' },
    evaluate: (ch) => {
      let output;
      if (ch.c !== 'console') output = `ReferenceError: ${ch.c} is not defined`;
      else if (ch.v !== 'total') output = `ReferenceError: ${ch.v} is not defined`;
      else output = '75';
      const solved = output === '75';
      return { output, solved, note: solved ? 'No errors.' : 'Read the message, fix the name.', tone: solved ? 'good' : 'mid' };
    },
  },
};
