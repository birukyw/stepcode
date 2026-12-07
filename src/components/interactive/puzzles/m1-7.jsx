// Module 1.7 puzzles: Errors, Files & Tools.

/* ---------- 1.7.1 name that error ---------- */
const ERRS = [
  { id: 'a', want: 'IndexError', msg: 'IndexError: list index out of range' },
  { id: 'b', want: 'ValueError', msg: "ValueError: invalid literal for int() with base 10: 'ten'" },
  { id: 'c', want: 'TypeError', msg: 'TypeError: can only concatenate str (not "int") to str' },
  { id: 'd', want: 'NameError', msg: "NameError: name 'totl' is not defined" },
];
const ERR_OPTS = ['IndexError', 'ValueError', 'TypeError', 'NameError', 'KeyError'];

/* ---------- 1.7.3 file modes ---------- */
function fileRun(modes) {
  let file = null; // null = the file does not exist yet
  const out = [];
  const writes = ['A\n', 'B\n'];
  for (let k = 0; k < 3; k += 1) {
    const m = modes[k];
    if (m === 'r' && file === null) return { out, error: "FileNotFoundError: [Errno 2] No such file or directory: 'log.txt'" };
    if (m === 'w') file = '';
    if (m === 'a' && file === null) file = '';
    if (k < 2) {
      if (m === 'r') return { out, error: 'io.UnsupportedOperation: not writable' };
      file += writes[k];
    } else {
      if (m !== 'r') return { out, error: 'io.UnsupportedOperation: not readable' };
      out.push(file);
    }
  }
  return { out };
}

/* ---------- 1.7.4 which module? ---------- */
const MODS = [
  { id: 'a', want: 'collections', task: 'Counter counts things' },
  { id: 'b', want: 'random', task: 'randint picks a random whole number' },
  { id: 'c', want: 'datetime', task: 'date knows about calendar dates' },
  { id: 'd', want: 'json', task: 'json reads and writes data other programs understand' },
];

/* ---------- 1.7.5 comprehension ---------- */
const NUMS = [1, 2, 3, 4, 5, 6];
const EXPR = { n: (n) => n, 'n * n': (n) => n * n, 'n * 2': (n) => n * 2 };
const COND = { 'if n % 2 == 0': (n) => n % 2 === 0, 'if n % 2': (n) => n % 2 !== 0, 'if n > 2': (n) => n > 2 };

export default {
  '1.7.1': {
    engine: 'slots',
    kind: 'Name the error',
    title: 'Four crashes',
    goal: 'Each line crashes. Before you see the messages, name the error each one raises.',
    prompt: 'The error name tells you the kind of problem: a bad position, a bad value, a bad type, or an unknown name.',
    hint: 'Position past the end: IndexError. Right type, wrong content: ValueError. Mixing types: TypeError. A typo in a name: NameError.',
    win: 'All four. The last line of a traceback names the problem; read it first.',
    outLabel: 'What Python actually says',
    lines: ['{a}  nums = [1, 2]; print(nums[5])', '{b}  print(int("ten"))', '{c}  print("age: " + 7)', '{d}  total = 3; print(totl)'],
    slots: { a: ERR_OPTS, b: ERR_OPTS, c: ERR_OPTS, d: ERR_OPTS },
    solution: { a: 'IndexError', b: 'ValueError', c: 'TypeError', d: 'NameError' },
    evaluate: (ch) => {
      let pass = 0;
      const rows = ERRS.map((e) => { const ok = ch[e.id] === e.want; if (ok) pass += 1; return `${ok ? '✓' : '✗'} ${e.msg}`; });
      return { output: rows.join('\n'), solved: pass === 4, tone: 'bad', note: `${pass} of 4 named right.` };
    },
  },

  '1.7.2': {
    engine: 'stepper',
    kind: 'Step through',
    title: 'Which blocks run?',
    goal: 'Dividing by zero raises an error inside try. Step through and predict which of except, else and finally run.',
    prompt: 'except runs only on a matching error, else only when there was no error, finally always.',
    hint: 'An error jumps straight from the failing line to the matching except. finally runs on the way out no matter what.',
    win: 'Exactly. Error: try stops, except runs, else is skipped, finally runs anyway.',
    code: ['def safe_div(a, b):', '    try:', '        result = a / b', '    except ZeroDivisionError:', '        print("cannot divide by zero")', '        result = None', '    else:', '        print("ok")', '    finally:', '        print("done")', '    return result', '', 'print(safe_div(6, 0))'],
    varOrder: ['a', 'b', 'result'],
    steps: [
      { line: 12, vars: {}, out: '' },
      { line: 2, vars: { a: 6, b: 0 }, out: '', note: '6 / 0 raises ZeroDivisionError. result is never set.' },
      { line: 4, vars: { a: 6, b: 0 }, out: 'cannot divide by zero', ask: { q: 'The error happened. Where does Python go next?', options: ['line 4: except ZeroDivisionError', 'line 7: else', 'Python crashes'], answer: 0, hidesOut: true, explain: 'The except clause matches the error type, so it catches it and its block runs.' } },
      { line: 5, vars: { a: 6, b: 0, result: 'None' }, out: 'cannot divide by zero' },
      { line: 9, vars: { a: 6, b: 0, result: 'None' }, out: 'cannot divide by zero\ndone', ask: { q: 'Does print("ok") in else run?', options: ['Yes', 'No, else only runs when try had no error'], answer: 1, explain: 'else is for the success path. Python skips straight to finally.' } },
      { line: 12, vars: { result: 'None' }, out: 'cannot divide by zero\ndone\nNone', ask: { q: 'What does the last line print?', options: ['0', 'None', 'ZeroDivisionError'], answer: 1, hidesOut: true, explain: 'safe_div returned result, which except set to None.' } },
    ],
  },

  '1.7.3': {
    engine: 'slots',
    kind: 'Fill the blanks',
    title: 'Keep the log',
    goal: 'log.txt does not exist yet. Pick a mode for each open() so the last line prints both entries, A then B.',
    prompt: '"w" starts the file fresh, "a" adds to the end, "r" only reads.',
    hint: 'The second open must not wipe out A. The last open only needs to read.',
    win: 'The log survives. "w" creates or wipes, "a" appends, and "r" reads a file that must already exist.',
    outLabel: 'Output',
    lines: ['with open("log.txt", "{a}") as f: f.write("A\\n")', 'with open("log.txt", "{b}") as f: f.write("B\\n")', 'with open("log.txt", "{c}") as f: print(f.read())'],
    slots: { a: ['w', 'a', 'r'], b: ['w', 'a', 'r'], c: ['w', 'a', 'r'] },
    solution: { a: 'w', b: 'a', c: 'r' },
    evaluate: (ch) => {
      const { out, error } = fileRun([ch.a, ch.b, ch.c]);
      if (error) return { output: error, solved: false, tone: 'bad', note: '' };
      const text = out.join('');
      return { output: text.trimEnd() || '(empty)', solved: text === 'A\nB\n', tone: 'bad', note: text === 'A\nB\n' ? '' : 'Something wiped the file.' };
    },
  },

  '1.7.4': {
    engine: 'slots',
    kind: 'Match them',
    title: 'Borrow the right tool',
    goal: 'Each import needs the module from the standard library that provides it.',
    prompt: 'Modules group related tools: containers, chance, dates, data formats.',
    hint: 'Counter is a container, so it lives with the other special containers.',
    win: 'All four imported. The standard library already has most everyday tools; check it before writing your own.',
    outLabel: 'Imports',
    lines: ['from {a} import Counter', 'from {b} import randint', 'from {c} import date', 'import {d}   # save data for another program'],
    slots: { a: ['collections', 'random', 'datetime', 'json', 'math'], b: ['collections', 'random', 'datetime', 'json', 'math'], c: ['collections', 'random', 'datetime', 'json', 'math'], d: ['collections', 'random', 'datetime', 'json', 'math'] },
    solution: { a: 'collections', b: 'random', c: 'datetime', d: 'json' },
    evaluate: (ch) => {
      let pass = 0;
      const rows = MODS.map((m, k) => {
        const ok = ch[m.id] === m.want;
        if (ok) pass += 1;
        const name = ['Counter', 'randint', 'date', ''][k];
        if (ok) return `✓ ${m.task}.`;
        return k === 3 ? `✗ ${ch.d} is a real module, but it does not save data as text for other programs.` : `✗ ImportError: cannot import name '${name}' from '${ch[m.id]}'`;
      });
      return { output: rows.join('\n'), solved: pass === 4, tone: 'bad', note: `${pass} of 4 right.` };
    },
  },

  '1.7.5': {
    engine: 'slots',
    kind: 'Fill the blanks',
    title: 'One-line squares',
    goal: 'Build a list of the squares of the even numbers only: [4, 16, 36].',
    prompt: 'Read it as: [what to keep  for each item  if it passes].',
    hint: 'The value part comes first and the filter goes last. Even means n % 2 == 0.',
    win: '[n * n for n in nums if n % 2 == 0]: the loop, the filter and the result in one line.',
    outLabel: 'Output',
    lines: ['nums = [1, 2, 3, 4, 5, 6]', 'print([{a} for n in nums {b}])'],
    slots: { a: Object.keys(EXPR), b: Object.keys(COND) },
    solution: { a: 'n * n', b: 'if n % 2 == 0' },
    evaluate: (ch) => {
      const got = NUMS.filter(COND[ch.b]).map(EXPR[ch.a]);
      const out = `[${got.join(', ')}]`;
      return { output: out, solved: out === '[4, 16, 36]', tone: 'bad', note: out === '[4, 16, 36]' ? '' : 'Wanted [4, 16, 36].' };
    },
  },

  '1.7.6': {
    engine: 'stepper',
    kind: 'Step through',
    title: 'Two accounts, one blueprint',
    goal: 'Two objects are made from one class. Step through and predict what self means and whose balance changes.',
    prompt: 'self is the object the method was called on. a.deposit(50) runs deposit with self = a.',
    hint: 'Each object keeps its own balance. Changing self.balance only touches the object that self is.',
    win: 'Right. One class, separate objects, each with its own state; self says which one a method is working on.',
    code: ['class Account:', '    def __init__(self, owner):', '        self.owner = owner', '        self.balance = 0', '    def deposit(self, amount):', '        self.balance += amount', '', 'a = Account("ana")', 'b = Account("bo")', 'a.deposit(50)', 'print(a.balance, b.balance)'],
    varOrder: ['self', 'a.balance', 'b.balance'],
    steps: [
      { line: 7, vars: { 'a.balance': 0 }, out: '', note: 'A new Account object; __init__ ran with self = that new object.' },
      { line: 8, vars: { 'a.balance': 0, 'b.balance': 0 }, out: '', note: 'A second, separate object with its own balance.' },
      { line: 5, vars: { self: 'a', 'a.balance': 50, 'b.balance': 0 }, out: '', ask: { q: 'a.deposit(50) is running. Who is self?', options: ['a', 'b', 'the Account class'], answer: 0, hides: 'self', explain: 'The object before the dot becomes self.' } },
      { line: 10, vars: { 'a.balance': 50, 'b.balance': 0 }, out: '50 0', ask: { q: 'What prints?', options: ['50 50', '50 0', '0 0'], answer: 1, hidesOut: true, explain: 'Only a’s balance changed. b is a different object.' } },
    ],
  },
};
