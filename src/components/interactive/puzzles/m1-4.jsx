// Module 1.4 puzzles: Sequences (lists, slices, tuples, strings).

// Python-style repr for the small values these puzzles print.
const repr = (v) => (Array.isArray(v) ? `[${v.map(repr).join(', ')}]` : typeof v === 'string' ? `'${v}'` : String(v));
const show = (v) => (typeof v === 'string' ? v : repr(v)); // what print() shows

/* ---------- 1.4.1 indexing: the two trains ---------- */
const TRAINS = [
  ['engine', 'coal', 'mail', 'food', 'caboose'],
  ['engine', 'coal', 'mail', 'food', 'sand', 'oil', 'caboose'],
];
const pyIndex = (list, i) => {
  const k = i < 0 ? list.length + i : i;
  if (k < 0 || k >= list.length) throw new Error('IndexError: list index out of range');
  return k;
};

function Train({ cars, picks }) {
  return (
    <div className="train">
      {cars.map((c, k) => (
        <span key={k} className={`train__car ${picks.includes(k) ? 'is-pick' : ''}`}>
          <b>{c}</b>
          <small>{k} / {k - cars.length}</small>
        </span>
      ))}
    </div>
  );
}

/* ---------- 1.4.2 slicing: cut points ---------- */
const WORD = 'TEMARCODE';
const pySlice = (s, a, b, step = 1) => {
  const n = s.length;
  const norm = (x, dflt) => (x === undefined ? dflt : x < 0 ? Math.max(0, n + x) : Math.min(n, x));
  if (step > 0) {
    let out = '';
    for (let i = norm(a, 0); i < norm(b, n); i += step) out += s[i];
    return out;
  }
  let out = '';
  for (let i = n - 1; i >= 0; i += step) out += s[i];
  return out;
};

function Cuts({ a, b }) {
  const n = WORD.length;
  const from = a === undefined ? null : a < 0 ? n + a : Math.min(n, a);
  const to = b === undefined ? null : b < 0 ? n + b : Math.min(n, b);
  return (
    <div className="cuts" aria-hidden="true">
      {WORD.split('').map((ch, k) => (
        <span key={k} className={`cuts__ch ${from !== null && to !== null && k >= from && k < to ? 'is-in' : ''}`}>
          <i className={k === from || k === to ? 'is-cut' : ''}>{k}</i>{ch}
        </span>
      ))}
      <span className="cuts__ch cuts__end"><i className={to === n ? 'is-cut' : ''}>{n}</i></span>
    </div>
  );
}

/* ---------- 1.4.5 star unpacking ---------- */
function unpack(pattern, values) {
  const names = pattern.split(',').map((x) => x.trim());
  const star = names.findIndex((x) => x.startsWith('*'));
  const env = {};
  if (star < 0) {
    if (names.length !== values.length) throw new Error(`ValueError: too many values to unpack (expected ${names.length})`);
    names.forEach((nm, k) => { env[nm] = values[k]; });
    return env;
  }
  const after = names.length - star - 1;
  names.slice(0, star).forEach((nm, k) => { env[nm] = values[k]; });
  env[names[star].slice(1)] = values.slice(star, values.length - after);
  names.slice(star + 1).forEach((nm, k) => { env[nm] = values[values.length - after + k]; });
  return env;
}

export default {
  '1.4.1': {
    engine: 'slots',
    kind: 'Fill the blanks',
    title: 'One code, two trains',
    goal: 'The same two lines must print the third car (mail) and the last car (caboose) for both trains, even though the trains have different lengths.',
    prompt: 'Each car shows its index from the front and from the back.',
    hint: 'Counting starts at 0, so the third car is index 2. The last car is always -1, whatever the length.',
    win: 'Both trains work. Index 2 is always the third item, and -1 is always the last, so you never need the length.',
    outLabel: 'Output for each train',
    lines: ['print(train[{a}])', 'print(train[{b}])'],
    slots: { a: ['1', '2', '3', '-3'], b: ['4', '5', '-1', '-0'] },
    solution: { a: '2', b: '-1' },
    visual: (ch) => (
      <div className="trains">
        {TRAINS.map((t, n) => {
          const picks = [];
          [ch.a, ch.b].forEach((x) => { if (x !== undefined) { try { picks.push(pyIndex(t, +x)); } catch { /* out of range */ } } });
          return <Train key={n} cars={t} picks={picks} />;
        })}
      </div>
    ),
    evaluate: (ch) => {
      let pass = 0;
      const rows = TRAINS.map((t, n) => {
        const one = (x, want) => {
          try { const v = t[pyIndex(t, +x)]; if (v === want) pass += 1; return v; } catch (e) { return e.message; }
        };
        return `train ${n + 1}: ${one(ch.a, 'mail')}, ${one(ch.b, 'caboose')}`;
      });
      return { output: rows.join('\n'), solved: pass === 4, tone: 'bad', note: `${pass} of 4 picks right.` };
    },
  },

  '1.4.2': {
    engine: 'slots',
    kind: 'Fill the blanks',
    title: 'Cut out CODE',
    goal: 'Slice "CODE" out of "TEMARCODE", then print the whole word backwards.',
    prompt: 'The numbers are cut points between letters. s[a:b] keeps what sits between cut a and cut b.',
    hint: 'C sits right after cut 5. The word ends at cut 9, and a slice may even run past the end. A step of -1 walks backwards.',
    win: 'Cut cleanly. s[5:9] keeps letters 5 to 8, and s[::-1] walks the whole string backwards.',
    outLabel: 'Output',
    lines: ['s = "TEMARCODE"', 'print(s[{a}:{b}])', 'print(s[::{c}])'],
    slots: { a: ['4', '5', '6', '-4'], b: ['8', '9', '10', '-1'], c: ['1', '-1', '2'] },
    solution: { a: '5', b: '9', c: '-1' },
    visual: (ch) => <Cuts a={ch.a === undefined ? undefined : +ch.a} b={ch.b === undefined ? undefined : +ch.b} />,
    evaluate: (ch) => {
      const one = pySlice(WORD, +ch.a, +ch.b);
      const two = pySlice(WORD, undefined, undefined, +ch.c);
      const solved = one === 'CODE' && two === 'EDOCRAMET';
      return { output: `${one}\n${two}`, solved, tone: 'bad', note: solved ? '' : 'Wanted CODE, then EDOCRAMET.' };
    },
  },

  '1.4.3': {
    engine: 'stepper',
    kind: 'Step through',
    title: 'The waiting line',
    goal: 'Step through a queue being changed in place. Predict the list after each change, and what sort() gives back.',
    prompt: 'These methods change the list itself. Watch the queue row in the table.',
    hint: 'pop() gives back the item it removed. sort() changes the list and gives back None.',
    win: 'Spot on. List methods change the list in place, and sort() returns None, which is why order = queue.sort() is a trap.',
    code: ['queue = ["ann", "bo"]', 'queue.append("cy")', 'queue.insert(0, "dee")', 'first = queue.pop(0)', 'queue.remove("bo")', 'order = queue.sort()', 'print(queue, order)'],
    varOrder: ['queue', 'first', 'order'],
    steps: [
      { line: 0, vars: { queue: "['ann', 'bo']" }, out: '' },
      { line: 1, vars: { queue: "['ann', 'bo', 'cy']" }, out: '' },
      { line: 2, vars: { queue: "['dee', 'ann', 'bo', 'cy']" }, out: '', ask: { q: 'What is queue now?', options: ["['ann', 'bo', 'cy', 'dee']", "['dee', 'ann', 'bo', 'cy']", "['dee', 'bo', 'cy']"], answer: 1, hides: 'queue', explain: 'insert(0, x) puts x in front of index 0 and shifts everyone else right.' } },
      { line: 3, vars: { queue: "['ann', 'bo', 'cy']", first: "'dee'" }, out: '', ask: { q: 'What does first point at?', options: ["'dee'", "'ann'", 'None'], answer: 0, hides: 'first', explain: 'pop(0) removes the front item and gives it back.' } },
      { line: 4, vars: { queue: "['ann', 'cy']", first: "'dee'" }, out: '' },
      { line: 5, vars: { queue: "['ann', 'cy']", first: "'dee'", order: 'None' }, out: '', ask: { q: 'What does order point at?', options: ["['ann', 'cy']", 'None', "'ann'"], answer: 1, hides: 'order', explain: 'sort() sorts the list where it is and returns None. Use sorted(queue) when you want a new list back.' } },
      { line: 6, vars: { queue: "['ann', 'cy']", first: "'dee'", order: 'None' }, out: "['ann', 'cy'] None" },
    ],
  },

  '1.4.4': {
    engine: 'memory',
    kind: 'Memory arrows',
    title: 'Who sees the change?',
    goal: 'After each line, wire every name to the list it points at. Some lines change a list; some make a new one.',
    prompt: 'Click a name, then a list. Then press Check.',
    hint: 'append changes the list that b points at, and a points at that same list. a.copy() and b + [4] both build new lists.',
    win: 'That is aliasing. a and b shared one list, so the append showed up in both. copy() and + made new lists that nobody else sees.',
    code: ['a = [1, 2]', 'b = a', 'b.append(3)', 'c = a.copy()', 'b = b + [4]'],
    names: ['a', 'b', 'c'],
    objects: [
      { id: 'L1', label: '[1, 2]', sub: 'list #1' },
      { id: 'L2', label: '·', sub: 'not made yet' },
      { id: 'L3', label: '·', sub: 'not made yet' },
    ],
    steps: [
      { line: 0, expect: { a: 'L1' }, explain: 'One list is created and a points at it.' },
      { line: 1, expect: { a: 'L1', b: 'L1' }, explain: 'No copy: b is a second name for list #1.' },
      { line: 2, expect: { a: 'L1', b: 'L1' }, labels: { L1: { label: '[1, 2, 3]' } }, explain: 'append changed list #1 itself, so print(a) now shows [1, 2, 3] too.' },
      { line: 3, expect: { a: 'L1', b: 'L1', c: 'L2' }, labels: { L1: { label: '[1, 2, 3]' }, L2: { label: '[1, 2, 3]', sub: 'list #2' } }, explain: 'copy() builds a brand-new list with the same items.' },
      { line: 4, expect: { a: 'L1', b: 'L3', c: 'L2' }, labels: { L1: { label: '[1, 2, 3]' }, L2: { label: '[1, 2, 3]', sub: 'list #2' }, L3: { label: '[1, 2, 3, 4]', sub: 'list #3' } }, explain: 'b + [4] builds a new list, and = moves only the b tag. a still sees [1, 2, 3].' },
    ],
  },

  '1.4.5': {
    engine: 'slots',
    kind: 'Fill the blanks',
    title: 'Unpack the scoreboard',
    goal: 'Unpack the first score, the middle scores and the last score in one line, then swap best and worst so the program prints 60 [72, 85] 90.',
    prompt: 'The starred name collects whatever the other names do not take, as a list.',
    hint: 'Three names cannot take four values unless one of them has a star. To swap, put the values on the right in the opposite order.',
    win: 'Unpacked and swapped. *rest soaked up the middle, and best, worst = worst, best swapped them without a temporary variable.',
    outLabel: 'Output',
    lines: ['scores = (90, 72, 85, 60)', '{a} = scores', 'best, worst = {b}', 'print(best, rest, worst)'],
    slots: { a: ['best, rest, worst', 'best, *rest, worst', '*best, rest, worst', 'best, worst, *rest'], b: ['best, worst', 'worst, best'] },
    solution: { a: 'best, *rest, worst', b: 'worst, best' },
    evaluate: (ch) => {
      try {
        const env = unpack(ch.a, [90, 72, 85, 60]);
        if (ch.b === 'worst, best') [env.best, env.worst] = [env.worst, env.best];
        const out = `${show(env.best)} ${show(env.rest)} ${show(env.worst)}`;
        const solved = out === '60 [72, 85] 90';
        return { output: out, solved, tone: 'bad', note: solved ? '' : 'Wanted 60 [72, 85] 90.' };
      } catch (e) {
        return { output: e.message, solved: false, tone: 'bad', note: 'Four values, three names.' };
      }
    },
  },

  '1.4.6': {
    engine: 'slots',
    kind: 'Fill the blanks',
    title: 'Split and rejoin',
    goal: 'Turn "red,green,blue" into "red | green | blue".',
    prompt: 'split cuts a string into a list of pieces. join glues a list of strings together with a separator.',
    hint: 'join is called on the separator string, not on the list: " | ".join(words).',
    win: 'Clean. You cannot edit a string in place, so you split it into pieces and join a new one.',
    outLabel: 'Output',
    lines: ['csv = "red,green,blue"', 'words = csv.{a}(",")', 'line = {b}.join(words)', 'print(line)'],
    slots: { a: ['split', 'strip', 'join'], b: ['" | "', '"|"', 'words'] },
    solution: { a: 'split', b: '" | "' },
    evaluate: (ch) => {
      const csv = 'red,green,blue';
      // strip(",") only trims commas at the ends; join(",") on a one-character string gives ","
      const words = ch.a === 'split' ? csv.split(',') : ch.a === 'strip' ? csv : ',';
      if (ch.b === 'words') {
        const t = Array.isArray(words) ? 'list' : 'str';
        if (t === 'list') return { output: "AttributeError: 'list' object has no attribute 'join'", solved: false, tone: 'bad', note: 'join belongs to strings.' };
        const out = words.split('').join(words);
        return { output: out, solved: false, tone: 'bad', note: 'Wanted red | green | blue.' };
      }
      const sep = ch.b === '" | "' ? ' | ' : '|';
      const items = Array.isArray(words) ? words : words.split('');
      const out = items.join(sep);
      const solved = out === 'red | green | blue';
      return { output: out, solved, tone: 'bad', note: solved ? '' : Array.isArray(words) ? 'Close. Check the spaces.' : 'join walked the string one character at a time: split it into a list first.' };
    },
  },
};
