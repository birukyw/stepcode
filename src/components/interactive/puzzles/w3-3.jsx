// Learn Web, module w3-3: TRY THIS configs (see registry.js).

export default {
  'w3.3.1': {
    engine: 'slots',
    kind: 'Fill the blank',
    title: 'Hand it back',
    goal: 'The console must print 80.',
    prompt: 'The last line needs the value the function worked out.',
    hint: 'One word gives a value to the caller.',
    win: 'return hands the value back, so it can be added to.',
    outLabel: 'Console',
    lines: ['function total() {', '  {a} 75;', '}', 'console.log(total() + 5);'],
    slots: { a: ['return', 'console.log('] },
    solution: { a: 'return' },
    evaluate: (ch) => {
      const solved = ch.a === 'return';
      return { output: { 'return': '80', 'console.log(': 'SyntaxError: missing ) after argument list' }[ch.a], solved, note: solved ? 'The value came back.' : 'The value never left the function properly.', tone: solved ? 'good' : 'mid' };
    },
  },
  'w3.3.2': {
    engine: 'slots',
    kind: 'Fill the blank',
    title: 'Out of the braces',
    goal: 'The console must print 10.',
    prompt: 'The braces are there. What is missing?',
    hint: 'Braces need one word.',
    win: 'With braces, only return sends a value out.',
    outLabel: 'Console',
    lines: ['const double = (n) => { {a} n * 2; };', 'console.log(double(5));'],
    slots: { a: ['', 'return'] },
    solution: { a: 'return' },
    evaluate: (ch) => {
      const solved = ch.a === 'return';
      return { output: { '': 'undefined', 'return': '10' }[ch.a], solved, note: solved ? 'The arrow answered.' : 'Nothing came out.', tone: solved ? 'good' : 'mid' };
    },
  },
  'w3.3.3': {
    engine: 'slots',
    kind: 'Fill the blank',
    title: 'Still visible',
    goal: 'The console must print Buna.',
    prompt: 'The last line is outside the braces.',
    hint: 'Which choice changes the outer name?',
    win: 'Without let, the outer drink is changed.',
    outLabel: 'Console',
    lines: ['let drink = "Tea";', 'if (true) {', '  {a} drink = "Buna";', '}', 'console.log(drink);'],
    slots: { a: ['let', 'const', ''] },
    solution: { a: '' },
    evaluate: (ch) => {
      const solved = ch.a === '';
      return { output: { 'let': 'Tea', 'const': 'Tea', '': 'Buna' }[ch.a], solved, note: solved ? 'The outer name changed.' : 'A second, inner drink was made.', tone: solved ? 'good' : 'mid' };
    },
  },
  'w3.3.4': {
    engine: 'slots',
    kind: 'Fill the blank',
    title: 'Ring it later',
    goal: 'The console must print Ready and then Ding.',
    prompt: 'finish calls the bell after Ready.',
    hint: 'Hand over the bell, do not ring it.',
    win: 'Without brackets the function is passed, and finish calls it.',
    outLabel: 'Console',
    lines: ['const ring = () => console.log("Ding");', 'function finish(done) { console.log("Ready"); done(); }', 'finish({a});'],
    slots: { a: ['ring()', 'ring'] },
    solution: { a: 'ring' },
    evaluate: (ch) => {
      const solved = ch.a === 'ring';
      return { output: { 'ring()': 'Ding\nReady\nTypeError: done is not a function', 'ring': 'Ready\nDing' }[ch.a], solved, note: solved ? 'Right order.' : 'The bell rang too early.', tone: solved ? 'good' : 'mid' };
    },
  },
  'w3.3.5': {
    engine: 'slots',
    kind: 'Fill the blank',
    title: 'The silent order',
    goal: 'order() must print 1 cup(s).',
    prompt: 'Nobody says how many.',
    hint: 'The goal shows the number.',
    win: 'qty = 1 is used when no argument is given.',
    outLabel: 'Console',
    lines: ['function order(qty {a}) {', '  console.log(`${qty} cup(s)`);', '}', 'order();'],
    slots: { a: ['', '= 0', '= 1'] },
    solution: { a: '= 1' },
    evaluate: (ch) => {
      const solved = ch.a === '= 1';
      return { output: { '': 'undefined cup(s)', '= 0': '0 cup(s)', '= 1': '1 cup(s)' }[ch.a], solved, note: solved ? 'A sensible default.' : 'Check what a silent order gets.', tone: solved ? 'good' : 'mid' };
    },
  },
  'w3.3.6': {
    engine: 'slots',
    kind: 'Fill the blank',
    title: 'On the edge',
    goal: 'Exactly 100 birr earns the discount: print true.',
    prompt: 'The test stands right on the edge.',
    hint: '100 must count.',
    win: '>= includes the edge value.',
    outLabel: 'Console',
    lines: ['const earns = (amount) => amount {a} 100;', 'console.log(earns(100));'],
    slots: { a: ['>', '>=', '<'] },
    solution: { a: '>=' },
    evaluate: (ch) => {
      const solved = ch.a === '>=';
      return { output: { '>': 'false', '>=': 'true', '<': 'false' }[ch.a], solved, note: solved ? 'The edge passes.' : 'The edge value failed.', tone: solved ? 'good' : 'mid' };
    },
  },
};
