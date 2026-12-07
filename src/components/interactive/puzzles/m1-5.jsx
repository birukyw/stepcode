// Module 1.5 puzzles: Functions.

/* ---------- 1.5.1 the black box ---------- */
const BOX_TESTS = [[3, 7], [5, 11], [0, 1]];
const OPS = { '+': (x, y) => x + y, '-': (x, y) => x - y, '*': (x, y) => x * y };
// n {a} 2 {b} 1 with Python precedence (* before + and -)
const boxRun = (a, b, n) => {
  if (a === '*') return OPS[b](n * 2, 1);
  if (b === '*') return OPS[a](n, 2 * 1);
  return OPS[b](OPS[a](n, 2), 1);
};

function Machine({ results }) {
  return (
    <div className="machine">
      {BOX_TESTS.map(([n, want], k) => {
        const got = results ? results[k] : undefined;
        return (
          <div key={n} className={`machine__row ${got === undefined ? '' : got === want ? 'is-ok' : 'is-bad'}`}>
            <span className="machine__in">{n}</span>
            <span className="machine__box">mystery</span>
            <span className="machine__out">{got === undefined ? '?' : got}<small>want {want}</small></span>
          </div>
        );
      })}
    </div>
  );
}

/* ---------- 1.5.3 call stack frames ---------- */
function Stack({ frames }) {
  return (
    <div className="stack" aria-label="Call stack, newest on top">
      {[...frames].reverse().map((f, k) => (
        <div key={`${f.name}-${frames.length - k}`} className={`stack__frame ${k === 0 ? 'is-top' : ''}`}>
          <b>{f.name}</b>
          <span>{Object.entries(f.vars || {}).map(([n, v]) => `${n}=${v}`).join('  ') || ' '}</span>
        </div>
      ))}
    </div>
  );
}
const MOD = { name: '<module>' };

/* ---------- 1.5.5 pure or not ---------- */
const PURITY = {
  a: { pure: true, why: 'total: same input, same answer, and it touches nothing else.' },
  b: { pure: false, why: 'log_total prints. Output to the screen is a side effect.' },
  c: { pure: false, why: 'add_fee changes the list it was given. The caller’s list is different afterwards.' },
  d: { pure: true, why: 'doubled builds a new list and returns it. The original is untouched.' },
};

export default {
  '1.5.1': {
    engine: 'slots',
    kind: 'Black box',
    title: 'Crack the mystery machine',
    goal: 'You cannot see inside mystery(), but you can see what it does: 3 becomes 7, 5 becomes 11, 0 becomes 1. Rebuild its body.',
    prompt: 'A function is a black box: inputs go in, one result comes out. Match all three.',
    hint: 'From 3 to 7 and from 5 to 11: every +1 on the input adds 2 to the output. And 0 gives 1.',
    win: 'Cracked: n * 2 + 1. Anyone can now call mystery(n) without caring how it works inside. That is the point of a function.',
    outLabel: 'Calls',
    lines: ['def mystery(n):', '    return n {a} 2 {b} 1'],
    slots: { a: ['+', '-', '*'], b: ['+', '-', '*'] },
    solution: { a: '*', b: '+' },
    visual: (ch) => <Machine results={ch.a && ch.b ? BOX_TESTS.map(([n]) => boxRun(ch.a, ch.b, n)) : null} />,
    evaluate: (ch) => {
      const got = BOX_TESTS.map(([n]) => boxRun(ch.a, ch.b, n));
      const pass = got.filter((g, k) => g === BOX_TESTS[k][1]).length;
      return { output: BOX_TESTS.map(([n], k) => `mystery(${n}) → ${got[k]}`).join('\n'), solved: pass === 3, tone: 'bad', note: `${pass} of 3 match.` };
    },
  },

  '1.5.2': {
    engine: 'stepper',
    kind: 'Step through',
    title: 'The area that vanished',
    goal: 'area() shows 12 on screen, so area(3, 4) + 1 should be 13. Step through and find out what actually comes back.',
    prompt: 'print shows a value to a person. return hands a value back to the code that called the function.',
    hint: 'This function has no return line. What does a function give back when it never says return?',
    win: 'Exactly. print only showed 12; the function gave back None. Use return when the caller needs the value.',
    code: ['def area(w, h):', '    print(w * h)', '', 'total = area(3, 4) + 1', 'print(total)'],
    varOrder: ['w', 'h', 'area(3, 4)'],
    steps: [
      { line: 3, vars: {}, out: '', note: 'Python must call area(3, 4) before it can add 1.' },
      { line: 1, vars: { w: 3, h: 4 }, out: '12', note: 'print shows 12 on the screen.' },
      { line: 3, vars: { 'area(3, 4)': 'None' }, out: '12', ask: { q: 'The function ended. What did area(3, 4) give back?', options: ['12', 'None', '"12"'], answer: 1, hides: 'area(3, 4)', explain: 'No return line means the function returns None. The 12 only went to the screen.' } },
      { line: 3, vars: { 'area(3, 4)': 'None' }, out: "12\nTypeError: unsupported operand type(s) for +: 'NoneType' and 'int'", ask: { q: 'So what does None + 1 do?', options: ['total becomes 13', 'total becomes 1', 'TypeError'], answer: 2, hidesOut: true, explain: 'You cannot add a number to None. The fix: write return w * h instead of print.' } },
    ],
  },

  '1.5.3': {
    engine: 'stepper',
    kind: 'Call stack',
    title: 'Watch the stack grow',
    goal: 'Step through the calls and watch frames go on and come off the stack. Predict which call runs next and what prints.',
    prompt: 'Each call gets its own frame with its own local names. The top frame is the one running.',
    hint: 'sum_sq waits while square runs. Only the top frame is running; the ones underneath are paused.',
    win: 'That is the call stack: a call pushes a frame, return pops it, and the paused caller picks up where it left off.',
    code: ['def square(n):', '    result = n * n', '    return result', '', 'def sum_sq(a, b):', '    return square(a) + square(b)', '', 'print(sum_sq(2, 3))'],
    varOrder: ['n', 'result', 'a', 'b'],
    visual: (step) => <Stack frames={step.frames} />,
    steps: [
      { line: 7, vars: {}, frames: [MOD], out: '', note: 'To print, Python first needs sum_sq(2, 3).' },
      { line: 5, vars: { a: 2, b: 3 }, frames: [MOD, { name: 'sum_sq', vars: { a: 2, b: 3 } }], out: '', ask: { q: 'Which call happens next?', options: ['square(2)', 'square(3)', 'print'], answer: 0, explain: 'Python works left to right: square(a) first, with a = 2.' } },
      { line: 1, vars: { n: 2, result: 4 }, frames: [MOD, { name: 'sum_sq', vars: { a: 2, b: 3 } }, { name: 'square', vars: { n: 2, result: 4 } }], out: '' },
      { line: 2, vars: { n: 2, result: 4 }, frames: [MOD, { name: 'sum_sq', vars: { a: 2, b: 3 } }, { name: 'square', vars: { n: 2, result: 4 } }], out: '', note: 'return 4: this frame is thrown away, and sum_sq continues.' },
      { line: 1, vars: { n: 3, result: 9 }, frames: [MOD, { name: 'sum_sq', vars: { a: 2, b: 3 } }, { name: 'square', vars: { n: 3, result: 9 } }], out: '', ask: { q: 'square(3) is running. How many frames are on the stack?', options: ['2', '3', '4'], answer: 1, explain: '<module>, sum_sq and this new square frame. The first square frame is already gone.' } },
      { line: 5, vars: { a: 2, b: 3 }, frames: [MOD, { name: 'sum_sq', vars: { a: 2, b: 3 } }], out: '', note: 'Both squares returned: 4 + 9.' },
      { line: 7, vars: {}, frames: [MOD], out: '13', ask: { q: 'What prints?', options: ['13', '25', '4 9'], answer: 0, hidesOut: true, explain: '2² + 3² = 13. Every frame was popped on the way back down.' } },
    ],
  },

  '1.5.4': {
    engine: 'stepper',
    kind: 'Step through',
    title: 'The bag that remembers',
    goal: 'Each call to add_item() should start with an empty bag. Step through two calls and predict the second print.',
    prompt: 'The default value is built once, when def runs, not every time the function is called.',
    hint: 'bag=[] makes one list when Python reads the def line. Every call that leaves out bag shares that same list.',
    win: 'Caught the trap. Use bag=None and create the list inside: if bag is None: bag = [].',
    code: ['def add_item(item, bag=[]):', '    bag.append(item)', '    return bag', '', 'print(add_item("apple"))', 'print(add_item("pear"))'],
    varOrder: ['item', 'bag', 'default list'],
    steps: [
      { line: 0, vars: { 'default list': '[]' }, out: '', note: 'def runs once and builds the default list right now.' },
      { line: 1, vars: { item: "'apple'", bag: "['apple']", 'default list': "['apple']" }, out: '' },
      { line: 4, vars: { 'default list': "['apple']" }, out: "['apple']" },
      { line: 1, vars: { item: "'pear'", bag: "['apple', 'pear']", 'default list': "['apple', 'pear']" }, out: "['apple']", ask: { q: 'Second call, no bag given. What is bag after append?', options: ["['pear']", "['apple', 'pear']", "['apple']"], answer: 1, hides: 'bag', explain: 'bag is the same default list as last time, and it still holds apple.' } },
      { line: 5, vars: { 'default list': "['apple', 'pear']" }, out: "['apple']\n['apple', 'pear']", ask: { q: 'Which fix gives every call its own bag?', options: ['bag=[] → bag=list()', 'bag=None, then: if bag is None: bag = []', 'Call bag.clear() at the end'], answer: 1, explain: 'None is a safe default. The new list is then made inside the function, on every call. bag=list() still runs only once.' } },
    ],
  },

  '1.5.5': {
    engine: 'slots',
    kind: 'Sort them',
    title: 'Pure or not?',
    goal: 'Label each function pure (same input always gives the same output, and nothing else changes) or impure (it has a side effect).',
    prompt: 'Ask two questions: does it change anything outside itself, and does it only return?',
    hint: 'Printing counts as a side effect. So does changing a list that was passed in.',
    win: 'All four right. Pure functions are easy to test and safe to reuse; keep the side effects at the edges.',
    outLabel: 'Verdicts',
    lines: ['{a}  def total(prices): return sum(prices)', '{b}  def log_total(prices): print(sum(prices))', '{c}  def add_fee(prices): prices.append(5)', '{d}  def doubled(prices): return prices + prices'],
    slots: { a: ['pure', 'impure'], b: ['pure', 'impure'], c: ['pure', 'impure'], d: ['pure', 'impure'] },
    solution: { a: 'pure', b: 'impure', c: 'impure', d: 'pure' },
    evaluate: (ch) => {
      let pass = 0;
      const rows = Object.entries(PURITY).map(([id, p]) => {
        const ok = (ch[id] === 'pure') === p.pure;
        if (ok) pass += 1;
        return `${ok ? '✓' : '✗'} ${ok ? p.why : `${p.why.split(':')[0].split(' ')[0]}: look again.`}`;
      });
      return { output: rows.join('\n'), solved: pass === 4, tone: 'bad', note: `${pass} of 4 right.` };
    },
  },
};
