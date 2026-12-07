// Module 1.6 puzzles: Dictionaries & Sets.

const setStr = (s) => (s.size ? `{${[...s].sort().map((x) => (typeof x === 'string' ? `'${x}'` : x)).join(', ')}}` : 'set()');
const SETOPS = {
  '&': (a, b) => new Set([...a].filter((x) => b.has(x))),
  '|': (a, b) => new Set([...a, ...b]),
  '-': (a, b) => new Set([...a].filter((x) => !b.has(x))),
  '^': (a, b) => new Set([...[...a].filter((x) => !b.has(x)), ...[...b].filter((x) => !a.has(x))]),
};

/* ---------- 1.6.1 how much work? ---------- */
const WORK = [
  { id: 'a', want: 'up to 1,000,000', why: 'in on a list checks items one by one until it finds a match.' },
  { id: 'b', want: 'about 1', why: 'A dict jumps straight to the key using its hash.' },
  { id: 'c', want: 'about 1', why: 'An index tells Python exactly where the item sits, so no searching.' },
];
function WorkBars({ ch }) {
  return (
    <div className="work">
      {WORK.map((w) => (
        <div key={w.id} className="work__row">
          <span className="work__label">{w.id === 'a' ? 'in list' : w.id === 'b' ? 'in dict' : 'list[i]'}</span>
          <span className="work__track"><i style={{ width: ch[w.id] === undefined ? 0 : ch[w.id] === 'about 1' ? '2%' : '100%' }} /></span>
        </div>
      ))}
    </div>
  );
}

/* ---------- 1.6.4 Venn regions ---------- */
const PY = new Set(['ana', 'bo', 'cy', 'dee']);
const JAVA = new Set(['cy', 'dee', 'eli']);
function Venn({ op }) {
  const left = op === '|' || op === '-' || op === '^';
  const mid = op === '&' || op === '|';
  const right = op === '|' || op === '^';
  return (
    <svg className="venn" viewBox="0 0 120 70" aria-hidden="true">
      <defs>
        <clipPath id="venn-l"><circle cx="45" cy="35" r="28" /></clipPath>
        <clipPath id="venn-r"><circle cx="75" cy="35" r="28" /></clipPath>
      </defs>
      {left && <circle cx="45" cy="35" r="28" className="venn__fill" />}
      {right && <circle cx="75" cy="35" r="28" className="venn__fill" />}
      {/* the overlap: paint it on or cut it out */}
      <circle cx="75" cy="35" r="28" clipPath="url(#venn-l)" className={mid ? 'venn__fill' : 'venn__hole'} style={{ opacity: mid || left || right ? 1 : 0 }} />
      <circle cx="45" cy="35" r="28" className="venn__line" />
      <circle cx="75" cy="35" r="28" className="venn__line" />
    </svg>
  );
}

/* ---------- 1.6.5 navigating nested data ---------- */
const SCHOOL = { classes: [{ name: 'DSA', students: ['ana', 'bo'] }, { name: 'Web', students: ['cy'] }] };
const pyRepr = (v) => (Array.isArray(v) ? `[${v.map(pyRepr).join(', ')}]` : v && typeof v === 'object' ? `{${Object.entries(v).map(([k, x]) => `'${k}': ${pyRepr(x)}`).join(', ')}}` : typeof v === 'string' ? `'${v}'` : String(v));
function walk(path) {
  let v = SCHOOL;
  for (const raw of path.match(/\[[^\]]+\]/g)) {
    const key = raw.slice(1, -1);
    const isStr = key.startsWith('"');
    const k = isStr ? key.slice(1, -1) : +key;
    if (Array.isArray(v)) {
      if (isStr) throw new Error('TypeError: list indices must be integers or slices, not str');
      if (k >= v.length) throw new Error('IndexError: list index out of range');
      v = v[k];
    } else if (v && typeof v === 'object') {
      if (!(k in v)) throw new Error(`KeyError: ${isStr ? `'${k}'` : k}`);
      v = v[k];
    } else throw new Error(`TypeError: string indices must be integers, not 'str'`);
  }
  return v;
}

/* ---------- 1.6.6 inverted index ---------- */
const DOCS = ['the cat sat', 'the cat in the hat', 'a hat on a mat'];
const INDEX = {};
DOCS.forEach((d, i) => d.split(' ').forEach((w) => { (INDEX[w] = INDEX[w] || new Set()).add(i); }));
const QUERIES = [
  { id: 'a', words: ['cat', 'hat'], label: 'cat AND hat', want: [1] },
  { id: 'b', words: ['cat', 'mat'], label: 'cat OR mat', want: [0, 1, 2] },
  { id: 'c', words: ['hat', 'cat'], label: 'hat but NOT cat', want: [2] },
];

export default {
  '1.6.1': {
    engine: 'slots',
    kind: 'Estimate the work',
    title: 'One million names',
    goal: 'You have one million names, stored once as a list and once as a dict. For each line, estimate how many items Python has to look at in the worst case.',
    prompt: 'Think about how Python finds the answer, not how long the line is.',
    hint: 'A list has to be scanned from the front. A dict and an index both go straight to the right spot.',
    win: 'Right. Searching a list grows with its size; dict lookups and list indexing stay about the same speed at any size.',
    outLabel: 'Verdicts',
    lines: ['{a}  "zed" in names      # list of 1,000,000', '{b}  "zed" in phone      # dict with 1,000,000 keys', '{c}  names[999_999]'],
    slots: { a: ['about 1', 'up to 1,000,000'], b: ['about 1', 'up to 1,000,000'], c: ['about 1', 'up to 1,000,000'] },
    solution: { a: 'up to 1,000,000', b: 'about 1', c: 'about 1' },
    visual: (ch) => <WorkBars ch={ch} />,
    evaluate: (ch) => {
      let pass = 0;
      const rows = WORK.map((w) => { const ok = ch[w.id] === w.want; if (ok) pass += 1; return `${ok ? '✓' : '✗'} ${ok ? w.why : 'Look again at how Python finds this one.'}`; });
      return { output: rows.join('\n'), solved: pass === 3, tone: 'bad', note: `${pass} of 3 right.` };
    },
  },

  '1.6.2': {
    engine: 'stepper',
    kind: 'Step through',
    title: 'Counting with get',
    goal: 'Step through a letter counter and predict the dictionary as it fills up.',
    prompt: 'counts.get(ch, 0) gives the current count, or 0 for a letter it has not seen yet.',
    hint: 'Each pass reads the old count, adds 1, and stores it back under the same key.',
    win: 'That is the counting pattern: get with a default of 0, add 1, store it back.',
    code: ['counts = {}', 'for ch in "abba":', '    counts[ch] = counts.get(ch, 0) + 1', 'print(counts)'],
    varOrder: ['ch', 'counts.get(ch, 0)', 'counts'],
    steps: [
      { line: 0, vars: { counts: '{}' }, out: '' },
      { line: 1, vars: { ch: "'a'", counts: '{}' }, out: '' },
      { line: 2, vars: { ch: "'a'", 'counts.get(ch, 0)': 0, counts: "{'a': 1}" }, out: '', ask: { q: "'a' is not a key yet. What does counts.get('a', 0) give?", options: ['KeyError', '0', 'None'], answer: 1, hides: 'counts.get(ch, 0)', explain: 'get never crashes. It returns the default you gave it, 0.' } },
      { line: 2, vars: { ch: "'b'", 'counts.get(ch, 0)': 0, counts: "{'a': 1, 'b': 1}" }, out: '' },
      { line: 2, vars: { ch: "'b'", 'counts.get(ch, 0)': 1, counts: "{'a': 1, 'b': 2}" }, out: '', ask: { q: 'Third letter, the second b. What is counts after this line?', options: ["{'a': 1, 'b': 1}", "{'a': 1, 'b': 2}", "{'a': 2, 'b': 1}"], answer: 1, hides: 'counts', explain: "get('b', 0) is 1 now, plus 1 makes 2." } },
      { line: 2, vars: { ch: "'a'", 'counts.get(ch, 0)': 1, counts: "{'a': 2, 'b': 2}" }, out: '' },
      { line: 3, vars: { ch: "'a'", counts: "{'a': 2, 'b': 2}" }, out: "{'a': 2, 'b': 2}", ask: { q: 'If line 3 used counts[ch] + 1 instead of get, what happens on the first pass?', options: ['Same result', "KeyError: 'a'", 'counts stays empty'], answer: 1, explain: 'Reading a missing key with [] raises KeyError. get with a default avoids that.' } },
    ],
  },

  '1.6.3': {
    engine: 'slots',
    kind: 'Fill the blank',
    title: 'Who is top of the class?',
    goal: 'Print the name of the top scorer and their score: bo 95.',
    prompt: 'max() on a dict looks at the keys. key= tells max what to compare instead.',
    hint: 'You want the key (a name) whose value is biggest. scores.get turns a name into its score.',
    win: 'max(scores, key=scores.get) compares the scores but hands back the name, so you can still look up the score.',
    outLabel: 'Output',
    lines: ['scores = {"ana": 72, "bo": 95, "cy": 88}', 'best = max({a})', 'print(best, scores[best])'],
    slots: { a: ['scores', 'scores.values()', 'scores, key=scores.get', 'scores.items()'] },
    solution: { a: 'scores, key=scores.get' },
    evaluate: (ch) => {
      const out = {
        scores: 'cy 88',
        'scores.values()': 'KeyError: 95',
        'scores, key=scores.get': 'bo 95',
        'scores.items()': "KeyError: ('cy', 88)",
      }[ch.a];
      const note = {
        scores: 'max over the keys compares names alphabetically: cy wins.',
        'scores.values()': 'best is the number 95, which is not a key.',
        'scores.items()': 'Tuples compare by their first item, the name, so ("cy", 88) wins.',
      }[ch.a] || '';
      return { output: out, solved: out === 'bo 95', tone: 'bad', note };
    },
  },

  '1.6.4': {
    engine: 'slots',
    kind: 'Venn algebra',
    title: 'Who takes what?',
    goal: 'Students in the Python and Java courses. Fill in the operators so line 1 prints who takes both, line 2 who takes only Python, and line 3 who takes exactly one.',
    prompt: '& keeps the overlap, | keeps everything, - takes away, ^ keeps what is in one but not both.',
    hint: '"Exactly one" is everyone except the overlap.',
    win: 'Venn algebra in three symbols: & both, - only the left, ^ exactly one.',
    outLabel: 'Output (sets have no order; shown sorted)',
    lines: ['python = {"ana", "bo", "cy", "dee"}', 'java = {"cy", "dee", "eli"}', 'print(python {a} java)   # both', 'print(python {b} java)   # only python', 'print(python {c} java)   # exactly one'],
    slots: { a: ['&', '|', '-', '^'], b: ['&', '|', '-', '^'], c: ['&', '|', '-', '^'] },
    solution: { a: '&', b: '-', c: '^' },
    visual: (ch) => <div className="vennrow">{['a', 'b', 'c'].map((k) => <Venn key={k} op={ch[k]} />)}</div>,
    evaluate: (ch) => {
      const got = ['a', 'b', 'c'].map((k) => setStr(SETOPS[ch[k]](PY, JAVA)));
      const want = ["{'cy', 'dee'}", "{'ana', 'bo'}", "{'ana', 'bo', 'eli'}"];
      const pass = got.filter((g, k) => g === want[k]).length;
      return { output: got.join('\n'), solved: pass === 3, tone: 'bad', note: `${pass} of 3 lines right.` };
    },
  },

  '1.6.5': {
    engine: 'slots',
    kind: 'Fill the blanks',
    title: 'Dig out bo',
    goal: 'Chain the lookups so the last line prints bo, the second student in the DSA class.',
    prompt: 'Read the data from the outside in. Each [ ] goes one level deeper: a dict wants a key, a list wants a position.',
    hint: 'school["classes"] is a list of classes. DSA is the first one. Inside it, "students" is a list, and bo is at index 1.',
    win: 'school["classes"][0]["students"][1]: one step per level, keys for dicts and positions for lists.',
    outLabel: 'Output',
    lines: ['school = {"classes": [{"name": "DSA", "students": ["ana", "bo"]},', '                      {"name": "Web", "students": ["cy"]}]}', 'print(school{a}{b}{c})'],
    slots: { a: ['["classes"]', '[0]', '["students"]'], b: ['[0]', '[1]', '["students"]'], c: ['["students"][1]', '[1]', '["name"]'] },
    solution: { a: '["classes"]', b: '[0]', c: '["students"][1]' },
    evaluate: (ch) => {
      try {
        const v = walk(`${ch.a}${ch.b}${ch.c}`);
        return { output: typeof v === 'string' ? v : pyRepr(v), solved: v === 'bo', tone: 'bad', note: v === 'bo' ? '' : 'Valid path, wrong place.' };
      } catch (e) { return { output: e.message, solved: false, tone: 'bad', note: 'Check what kind of value you are standing on at each step.' }; }
    },
  },

  '1.6.6': {
    engine: 'slots',
    kind: 'Search engine',
    title: 'Run three searches',
    goal: 'index maps each word to the set of documents that contain it. Combine the sets to answer each query.',
    prompt: 'A search is set algebra on the index: no document has to be read again.',
    hint: 'AND is the overlap, OR is everything, NOT takes away.',
    win: 'That is how a search box answers instantly: look up each word once, then combine small sets.',
    outLabel: 'Matching documents',
    lines: ['# 0: "the cat sat"   1: "the cat in the hat"   2: "a hat on a mat"', 'print(index["cat"] {a} index["hat"])   # cat AND hat', 'print(index["cat"] {b} index["mat"])   # cat OR mat', 'print(index["hat"] {c} index["cat"])   # hat but NOT cat'],
    slots: { a: ['&', '|', '-'], b: ['&', '|', '-'], c: ['&', '|', '-'] },
    solution: { a: '&', b: '|', c: '-' },
    evaluate: (ch) => {
      let pass = 0;
      const rows = QUERIES.map((q) => {
        const got = SETOPS[ch[q.id]](INDEX[q.words[0]], INDEX[q.words[1]]);
        const ok = setStr(got) === setStr(new Set(q.want));
        if (ok) pass += 1;
        return `${ok ? '✓' : '✗'} ${q.label}: ${setStr(got)}${got.size ? `  → ${[...got].sort().map((d) => `"${DOCS[d]}"`).join(', ')}` : ''}`;
      });
      return { output: rows.join('\n'), solved: pass === 3, tone: 'bad', note: `${pass} of 3 searches right.` };
    },
  },
};
