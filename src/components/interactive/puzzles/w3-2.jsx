// Learn Web, module w3-2: TRY THIS configs (see registry.js).

export default {
  'w3.2.1': {
    engine: 'slots',
    kind: 'Pick the operator',
    title: 'Open at 22:00?',
    goal: 'At 22:00 the console must print false: the café is closed.',
    prompt: 'The hour is 22. One joiner needs both sides true, the other needs only one.',
    hint: 'At 22 the first test is true and the second is false.',
    win: '&& needs both tests true. At 22 the second test fails, so the answer is false.',
    outLabel: 'Console',
    lines: ['const hour = 22;', 'console.log(hour >= 7 {op} hour < 21);'],
    slots: { op: ['&&', '||'] },
    solution: { op: '&&' },
    evaluate: (ch) => {
      const solved = ch.op === '&&';
      return { output: solved ? 'false' : 'true', solved, note: solved ? 'Closed, as it should be.' : 'One true side was enough.', tone: solved ? 'good' : 'mid' };
    },
  },
  'w3.2.2': {
    engine: 'slots',
    kind: 'Pick the keyword',
    title: 'Ask or skip?',
    goal: 'With 12 cups only 20% off must print.',
    prompt: 'The second test must only be asked if the first one said no.',
    hint: 'Two separate ifs both run. Chain them.',
    win: 'else if only runs when the first condition was false.',
    outLabel: 'Console',
    lines: ['const cups = 12;', 'if (cups >= 10) { console.log("20% off"); }', '{k} (cups >= 5) { console.log("10% off"); }'],
    slots: { k: ['if', 'else if'] },
    solution: { k: 'else if' },
    evaluate: (ch) => {
      const solved = ch.k === 'else if';
      return { output: solved ? '20% off' : '20% off\n10% off', solved, note: solved ? 'Only the first true block ran.' : 'Two separate questions, two answers.', tone: solved ? 'good' : 'mid' };
    },
  },
  'w3.2.3': {
    engine: 'slots',
    kind: 'Fix the bug',
    title: 'Stop at Saturday',
    goal: 'On "Sat" the console must print only Weekend.',
    prompt: 'The next case also prints a line. How do you stop before it?',
    hint: 'One keyword leaves the switch.',
    win: 'break leaves the switch, so the next case is never reached.',
    outLabel: 'Console',
    lines: ['const day = "Sat";', 'switch (day) {', '  case "Sat": console.log("Weekend"); {b}', '  case "Sun": console.log("Sunday only"); break;', '}'],
    slots: { b: ['break;', 'continue;', ''] },
    solution: { b: 'break;' },
    evaluate: (ch) => {
      const solved = ch.b === 'break;';
      const output = ch.b === 'continue;' ? 'SyntaxError: Illegal continue statement' : solved ? 'Weekend' : 'Weekend\nSunday only';
      return { output, solved, note: solved ? 'The switch stopped.' : 'Not the right way out.', tone: solved ? 'good' : 'mid' };
    },
  },
  'w3.2.4': {
    engine: 'slots',
    kind: 'Pick the operator',
    title: 'How many rounds?',
    goal: 'The loop must print 1, 2 and 3.',
    prompt: 'The test is checked before every round, including n = 3.',
    hint: 'Round 3 needs the test to be true when n is 3.',
    win: 'n <= 3 is still true when n is 3, so round three runs.',
    outLabel: 'Console',
    lines: ['let n = 1;', 'while (n {c} 3) { console.log(n); n++; }'],
    slots: { c: ['<', '<=', '>', '>='] },
    solution: { c: '<=' },
    evaluate: (ch) => {
      const out = { '<': '1\n2', '<=': '1\n2\n3', '>': '(nothing)', '>=': '(nothing)' }[ch.c];
      const solved = ch.c === '<=';
      return { output: out, solved, note: solved ? 'Three rounds.' : 'Count the rounds again.', tone: solved ? 'good' : 'mid' };
    },
  },
  'w3.2.5': {
    engine: 'slots',
    kind: 'Pick the operator',
    title: 'Skip the pricey one',
    goal: 'The total must be 65: skip the 60.',
    prompt: 'continue runs for the prices you want to skip.',
    hint: 'Skip when the price is above 50.',
    win: 'p > 50 is true only for 60, which is skipped. 25 + 40 = 65.',
    outLabel: 'Console',
    lines: ['const prices = [25, 60, 40];', 'let total = 0;', 'for (const p of prices) {', '  if (p {c} 50) { continue; }', '  total += p;', '}', 'console.log(total);'],
    slots: { c: ['>', '<', '==='] },
    solution: { c: '>' },
    evaluate: (ch) => {
      const out = { '>': '65', '<': '60', '===': '125' }[ch.c];
      const solved = ch.c === '>';
      return { output: out, solved, note: solved ? 'The 60 was skipped.' : 'Wrong prices were skipped.', tone: solved ? 'good' : 'mid' };
    },
  },
};
