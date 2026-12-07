import { Cells } from '../engines/Drive';

// Module 2.1 puzzles: Complexity, dynamic arrays, two pointers, sliding windows, prefix sums.

/* ---------- 2.1.1 growth rates ---------- */
const BIG = ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'];
const WORK_AT_1000 = { 'O(1)': 1, 'O(log n)': 10, 'O(n)': 1000, 'O(n²)': 1000000 };
const GROWTH = [
  { id: 'a', want: 'O(1)', why: 'One index lookup, whatever the size.' },
  { id: 'b', want: 'O(n)', why: 'One pass: each item once.' },
  { id: 'c', want: 'O(n²)', why: 'For each item, a full pass over all items: n × n.' },
  { id: 'd', want: 'O(log n)', why: 'Halving n each time: 1,000 takes about 10 steps.' },
];
function GrowthBars({ ch }) {
  return (
    <div className="work">
      {GROWTH.map((g) => {
        const w = ch[g.id] ? WORK_AT_1000[ch[g.id]] : 0;
        return (
          <div key={g.id} className="work__row work__row--wide">
            <span className="work__label">line {g.id.charCodeAt(0) - 96}</span>
            <span className="work__track"><i style={{ width: w ? `${Math.max(2, (Math.log10(w) / 6) * 100)}%` : 0 }} /></span>
            <span className="work__num">{w ? w.toLocaleString('en-US') : ''}</span>
          </div>
        );
      })}
      <span className="work__note">steps when n = 1,000 (log scale)</span>
    </div>
  );
}

/* ---------- 2.1.3 two pointers ---------- */
const PAIR = [1, 3, 4, 6, 8, 11];
const PAIR_T = 10;

/* ---------- 2.1.4 sliding window ---------- */
const WIN = [2, 3, 1, 2, 4, 3];
const WIN_T = 7;
const winSum = (s) => WIN.slice(s.L, s.R + 1).reduce((a, b) => a + b, 0);

/* ---------- 2.1.5 prefix sums ---------- */
const PRE = [3, 1, 4, 1, 5, 9];
const PREFIX = PRE.reduce((p, x) => [...p, p[p.length - 1] + x], [0]);

export default {
  '2.1.1': {
    engine: 'slots',
    kind: 'Estimate the growth',
    title: 'How does each line scale?',
    goal: 'nums holds n numbers. Give each line its Big-O: how its work grows as n grows.',
    prompt: 'Ignore the exact count. Ask: if n doubles, what happens to the work?',
    hint: 'A loop inside a loop over the same list multiplies. Halving each time is the opposite of doubling: log n.',
    win: 'All four. At n = 1,000 these are 1, 10, 1,000 and 1,000,000 steps, and the gap only widens.',
    outLabel: 'Verdicts',
    lines: ['{a}  first = nums[0]', '{b}  for x in nums: total += x', '{c}  for x in nums:', '         for y in nums: pairs += 1', '{d}  while n > 1: n //= 2'],
    slots: { a: BIG, b: BIG, c: BIG, d: BIG },
    solution: { a: 'O(1)', b: 'O(n)', c: 'O(n²)', d: 'O(log n)' },
    visual: (ch) => <GrowthBars ch={ch} />,
    evaluate: (ch) => {
      let pass = 0;
      const rows = GROWTH.map((g, k) => { const ok = ch[g.id] === g.want; if (ok) pass += 1; return `${ok ? '✓' : '✗'} line ${k + 1}: ${ok ? g.why : 'how does the work change when n doubles?'}`; });
      return { output: rows.join('\n'), solved: pass === 4, tone: 'bad', note: `${pass} of 4 right.` };
    },
  },

  '2.1.2': {
    engine: 'drive',
    kind: 'Be the list',
    title: 'Grow the array',
    goal: 'You are a Python list that starts with room for 1 item. Append 9 items. When there is no free slot, you must copy everything into a block twice as big first.',
    prompt: 'Free slot? Just fill it. Full? Resize first.',
    hint: 'Compare size with capacity. Only a full block needs a resize.',
    win: 'Nine appends cost 15 copies in total: fewer than 2 per append. That is amortized O(1).',
    init: () => ({ size: 0, cap: 1, copies: 0, flash: false }),
    actions: () => [{ id: 'add', label: 'append into free slot' }, { id: 'grow', label: 'resize: copy all, double' }],
    correct: (s) => (s.size === s.cap ? 'grow' : 'add'),
    apply: (s, id) => (id === 'grow' ? { ...s, copies: s.copies + s.size, cap: s.cap * 2, flash: true } : { ...s, size: s.size + 1, flash: false }),
    done: (s) => (s.size === 9 ? `9 appends, ${s.copies} copies, capacity ${s.cap}.` : null),
    why: (s, id) => (id === 'grow' ? `There is still a free slot (${s.size} of ${s.cap} used). Resizing now wastes work.` : `The block is full (${s.size} of ${s.cap}). There is nowhere to put the item.`),
    status: (s) => `size ${s.size} · capacity ${s.cap} · copies so far ${s.copies}`,
    render: (s) => <Cells values={Array.from({ length: s.cap }, (_, i) => (i < s.size ? i + 1 : ''))} marks={Object.fromEntries(Array.from({ length: s.cap }, (_, i) => [i, i < s.size ? (s.flash ? 'moved' : 'fill') : 'free']))} />,
  },

  '2.1.3': {
    engine: 'drive',
    kind: 'Be the algorithm',
    title: 'Two fingers, one target',
    goal: `The list is sorted. Find two numbers that add up to ${PAIR_T} by moving the pointers L and R. Every move must be the one the algorithm makes.`,
    prompt: 'Too small? The only way to grow the sum is to move L right. Too big? Move R left.',
    hint: 'Look at L + R. Moving L right can only make it bigger; moving R left can only make it smaller.',
    win: 'Found in 5 checks instead of trying all 15 pairs. Each move throws away a number that cannot be part of the answer.',
    init: () => ({ L: 0, R: PAIR.length - 1, found: false }),
    actions: () => [{ id: 'L', label: 'move L →' }, { id: 'R', label: '← move R' }, { id: 'found', label: 'found it' }],
    correct: (s) => { const t = PAIR[s.L] + PAIR[s.R]; return t === PAIR_T ? 'found' : t < PAIR_T ? 'L' : 'R'; },
    apply: (s, id) => (id === 'L' ? { ...s, L: s.L + 1 } : id === 'R' ? { ...s, R: s.R - 1 } : { ...s, found: true }),
    done: (s) => (s.found ? `${PAIR[s.L]} + ${PAIR[s.R]} = ${PAIR_T}` : null),
    why: (s, id) => {
      const t = PAIR[s.L] + PAIR[s.R];
      if (id === 'found') return `${PAIR[s.L]} + ${PAIR[s.R]} is ${t}, not ${PAIR_T}.`;
      return t < PAIR_T ? `${t} is too small. Moving R left would make it even smaller.` : `${t} is too big. Moving L right would make it even bigger.`;
    },
    status: (s) => `L + R = ${PAIR[s.L]} + ${PAIR[s.R]} = ${PAIR[s.L] + PAIR[s.R]}   (target ${PAIR_T})`,
    render: (s) => <Cells values={PAIR} ptrs={{ L: s.L, R: s.R }} range={[s.L, s.R]} />,
  },

  '2.1.4': {
    engine: 'drive',
    kind: 'Be the algorithm',
    title: 'Shortest stretch to 7',
    goal: `Find the shortest run of neighbours that adds up to at least ${WIN_T}. Grow the window on the right; shrink it from the left whenever it is big enough.`,
    prompt: 'Below the target: grow. At or above: record the length, then shrink to look for something shorter.',
    hint: 'Only the sum matters for the decision: is it at least 7 yet?',
    win: 'Shortest length is 2 ([4, 3]). Each number entered and left the window once, so this is O(n), not O(n²).',
    init: () => ({ L: 0, R: -1, best: Infinity }),
    actions: () => [{ id: 'grow', label: 'grow: R →' }, { id: 'shrink', label: 'shrink: L →' }],
    correct: (s) => (winSum(s) >= WIN_T ? 'shrink' : 'grow'),
    apply: (s, id) => (id === 'grow' ? { ...s, R: s.R + 1 } : { ...s, best: Math.min(s.best, s.R - s.L + 1), L: s.L + 1 }),
    done: (s) => (s.R === WIN.length - 1 && winSum(s) < WIN_T ? `Best length: ${s.best}` : null),
    why: (s) => (winSum(s) >= WIN_T ? `The window sums to ${winSum(s)}, already at least ${WIN_T}. Record it and try a shorter one.` : `The window sums to ${winSum(s)}, below ${WIN_T}. It needs another number.`),
    status: (s) => `window sum ${winSum(s)} · target ${WIN_T} · best so far ${s.best === Infinity ? '–' : s.best}`,
    render: (s) => <Cells values={WIN} ptrs={{ L: s.L, ...(s.R >= 0 ? { R: s.R } : {}) }} range={s.R >= s.L ? [s.L, s.R] : undefined} />,
  },

  '2.1.5': {
    engine: 'drive',
    kind: 'Be the algorithm',
    title: 'Build the prefix row',
    goal: 'Fill in the prefix sums one cell at a time (P[i] is the total of everything before index i), then use them to answer a range sum in one subtraction.',
    prompt: 'Each prefix is the previous prefix plus one more number.',
    hint: 'P[i + 1] = P[i] + nums[i]. For a range, subtract the prefix that ends just before it starts.',
    win: 'sum(nums[2:5]) = P[5] - P[2] = 14 - 4 = 10. Once the row is built, any range sum is one subtraction: O(1).',
    init: () => ({ k: 1, query: false, answered: false }),
    actions: (s) => {
      if (s.query) return [{ id: 'P[5] - P[2]', label: 'P[5] - P[2]' }, { id: 'P[4] - P[2]', label: 'P[4] - P[2]' }, { id: 'P[5] - P[1]', label: 'P[5] - P[1]' }];
      const right = PREFIX[s.k];
      const opts = [right, PRE[s.k - 1], right + PRE[s.k - 1]].filter((v, i, a) => a.indexOf(v) === i);
      const order = s.k % 2 ? opts : [...opts].reverse();
      return order.map((v) => ({ id: String(v), label: `P[${s.k}] = ${v}` }));
    },
    correct: (s) => (s.query ? 'P[5] - P[2]' : String(PREFIX[s.k])),
    apply: (s) => (s.query ? { ...s, answered: true } : s.k === PRE.length ? { ...s, query: true } : { ...s, k: s.k + 1 }),
    done: (s) => (s.answered ? 'P[5] - P[2] = 14 - 4 = 10' : null),
    why: (s) => (s.query ? 'nums[2:5] is indexes 2, 3 and 4. Take everything before index 5 and remove everything before index 2.' : `P[${s.k}] = P[${s.k - 1}] + nums[${s.k - 1}] = ${PREFIX[s.k - 1]} + ${PRE[s.k - 1]}.`),
    status: (s) => (s.query ? 'Question: what is sum(nums[2:5]), that is 4 + 1 + 5?' : `Next: P[${s.k}]`),
    render: (s) => (
      <div className="cells-stack">
        <Cells values={PRE} range={s.query ? [2, 4] : [s.k - 1, s.k - 1]} />
        <Cells values={PREFIX.map((v, i) => (i < s.k || s.query ? v : '?'))} labels={PREFIX.map((_, i) => `P${i}`)} marks={s.query ? { 2: 'pick', 5: 'pick' } : {}} />
      </div>
    ),
  },
};
