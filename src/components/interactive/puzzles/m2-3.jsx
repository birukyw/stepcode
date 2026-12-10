import { Cells } from '../engines/Drive';

// Module 2.3 puzzles: Binary search, sorting, hashing, LRU cache, bitmasks.

/* ---------- 2.3.6 be insertion sort ---------- */
const INS = [5, 2, 4, 6, 1, 3];

/* ---------- 2.3.1 binary search ---------- */
const SORTED = [2, 5, 8, 12, 16, 23, 38, 45, 56, 67, 72, 78, 84, 91, 99];
const TARGETS = [67, 40];
const mid = (s) => Math.floor((s.lo + s.hi) / 2);

/* ---------- 2.3.2 merge ---------- */
const LEFT = [3, 8, 12, 20];
const RIGHT = [5, 6, 15];

/* ---------- 2.3.3 open addressing ---------- */
const SLOTS = 7;
const KEYS = [['cat', 3], ['dog', 5], ['owl', 3], ['ant', 6], ['bee', 5]];
const probe = (table, h) => { let k = h; while (table[k] !== null) k = (k + 1) % SLOTS; return k; };

/* ---------- 2.3.4 LRU cache ---------- */
const CAP = 3;
const OPS = [['put', 'A'], ['put', 'B'], ['put', 'C'], ['get', 'A'], ['put', 'D'], ['get', 'C'], ['put', 'E']];

/* ---------- 2.3.5 bit flags ---------- */
const PERMS = [0b000, 0b101, 0b111, 0b010];
const bin3 = (n) => n.toString(2).padStart(3, '0');
const BITOPS = { '|': (p, m) => p | m, '& ~': (p, m) => p & ~m & 7, '^': (p, m) => p ^ m, '&': (p, m) => p & m };


/* ---------- 2.3.7 KMP ---------- */
const KT = 'abababcab';
const KP = 'ababc';
const KFAIL = [0, 0, 1, 2, 0];
const kmpMove = (s) => {
  if (s.k === KP.length) return 'found';
  return KT[s.i] === KP[s.k] ? 'match' : s.k > 0 ? 'fall' : 'skip';
};

export default {
  '2.3.6': {
    engine: 'drive',
    kind: 'Be the algorithm',
    title: 'Slide each card into place',
    goal: 'Sort the list with insertion sort. The highlighted card is in your hand: shift it left past a bigger neighbour, or drop it when its left neighbour is not bigger.',
    prompt: 'Only look at the card immediately to the left. Bigger? Shift past it. Not bigger, or no card left? Drop here.',
    hint: 'Equal cards stay where they are: dropping next to an equal card keeps the sort stable.',
    win: 'Sorted with 9 shifts, exactly the number of out-of-order pairs in the list. That is why insertion sort loves nearly sorted data.',
    init: () => ({ a: [...INS], i: 1, j: 1, shifts: 0 }),
    actions: () => [{ id: 'shift', label: '← shift left' }, { id: 'drop', label: 'drop here' }],
    correct: (s) => (s.j > 0 && s.a[s.j - 1] > s.a[s.j] ? 'shift' : 'drop'),
    apply: (s, id) => {
      if (id === 'shift') { const a = [...s.a]; [a[s.j - 1], a[s.j]] = [a[s.j], a[s.j - 1]]; return { ...s, a, j: s.j - 1, shifts: s.shifts + 1 }; }
      return { ...s, i: s.i + 1, j: s.i + 1 };
    },
    done: (s) => (s.i >= INS.length ? `[${s.a.join(', ')}] after ${s.shifts} shifts` : null),
    why: (s, id) => (id === 'shift'
      ? (s.j === 0 ? 'The card is already at the front.' : `${s.a[s.j - 1]} is not bigger than ${s.a[s.j]}, so the card has found its spot.`)
      : `${s.a[s.j - 1]} is bigger than ${s.a[s.j]}, so the card must slide past it.`),
    status: (s) => (s.i < INS.length ? `card in hand: ${s.a[s.j]} · sorted part: first ${s.i} cards · shifts ${s.shifts}` : ''),
    render: (s) => <Cells values={s.a} ptrs={s.i < INS.length ? { '✋': s.j } : {}} range={[0, Math.min(s.i, INS.length) - 1]} marks={s.i < INS.length ? { [s.j]: 'pick' } : {}} />,
  },
  '2.3.1': {
    engine: 'drive',
    kind: 'Be the algorithm',
    title: 'Halve it',
    goal: 'Search the sorted list twice: first for 67, then for 40. Look at the middle item and throw away the half that cannot hold the target.',
    prompt: 'mid is the middle of what is still possible. Compare it with the target.',
    hint: 'Middle too small? The target can only be to the right: lo = mid + 1. Too big? hi = mid - 1. When lo passes hi, nothing is left.',
    win: '67 in 3 looks, and 40 ruled out in 4. Fifteen items never need more than 4 looks: that is O(log n).',
    init: () => ({ t: 0, lo: 0, hi: SORTED.length - 1, results: [] }),
    actions: () => [{ id: 'right', label: 'go right: lo = mid + 1' }, { id: 'left', label: 'go left: hi = mid - 1' }, { id: 'found', label: 'found it' }, { id: 'none', label: 'not in the list' }],
    correct: (s) => {
      if (s.lo > s.hi) return 'none';
      const v = SORTED[mid(s)]; const t = TARGETS[s.t];
      return v === t ? 'found' : v < t ? 'right' : 'left';
    },
    apply: (s, id) => {
      if (id === 'right') return { ...s, lo: mid(s) + 1 };
      if (id === 'left') return { ...s, hi: mid(s) - 1 };
      const results = [...s.results, id === 'found' ? `${TARGETS[s.t]} at index ${mid(s)}` : `${TARGETS[s.t]} is not there`];
      return { t: s.t + 1, lo: 0, hi: SORTED.length - 1, results };
    },
    done: (s) => (s.t === TARGETS.length ? s.results.join(' · ') : null),
    why: (s, id) => {
      if (s.lo > s.hi) return 'lo has passed hi: there is nothing left to search.';
      const v = SORTED[mid(s)]; const t = TARGETS[s.t];
      if (id === 'found') return `The middle is ${v}, not ${t}.`;
      if (id === 'none') return 'There is still a range left to search.';
      return v < t ? `${v} is smaller than ${t}, so everything left of it is smaller too.` : `${v} is bigger than ${t}, so everything right of it is bigger too.`;
    },
    status: (s) => (s.t < TARGETS.length ? `target ${TARGETS[s.t]} · lo ${s.lo} · hi ${s.hi}${s.lo <= s.hi ? ` · mid ${mid(s)} → ${SORTED[mid(s)]}` : ' · lo > hi'}` : ''),
    render: (s) => {
      const live = s.t < TARGETS.length;
      const ptrs = live && s.lo <= s.hi ? { lo: s.lo, hi: s.hi, mid: mid(s) } : {};
      return <Cells values={SORTED} ptrs={ptrs} marks={Object.fromEntries(SORTED.map((_, i) => [i, !live || i < s.lo || i > s.hi ? 'gone' : i === mid(s) ? 'pick' : '']))} />;
    },
  },

  '2.3.2': {
    engine: 'drive',
    kind: 'Be the algorithm',
    title: 'Merge two sorted piles',
    goal: 'Both piles are already sorted. Build one sorted list by always taking the smaller of the two front items.',
    prompt: 'You only ever compare the two front items. Everything behind them is bigger.',
    hint: 'Take the smaller front item. When one pile runs out, the rest of the other pile follows.',
    win: 'Merged in 7 moves for 7 items: O(n). Merge sort splits down to single items and merges back up like this.',
    init: () => ({ i: 0, j: 0, out: [] }),
    actions: (s) => [
      ...(s.i < LEFT.length ? [{ id: 'L', label: `take ${LEFT[s.i]} (left)` }] : []),
      ...(s.j < RIGHT.length ? [{ id: 'R', label: `take ${RIGHT[s.j]} (right)` }] : []),
    ],
    correct: (s) => (s.j >= RIGHT.length || (s.i < LEFT.length && LEFT[s.i] <= RIGHT[s.j]) ? 'L' : 'R'),
    apply: (s, id) => (id === 'L' ? { ...s, i: s.i + 1, out: [...s.out, LEFT[s.i]] } : { ...s, j: s.j + 1, out: [...s.out, RIGHT[s.j]] }),
    done: (s) => (s.out.length === LEFT.length + RIGHT.length ? `[${s.out.join(', ')}]` : null),
    why: (s, id) => (id === 'L' ? `${LEFT[s.i]} is bigger than ${RIGHT[s.j]}.` : `${RIGHT[s.j]} is bigger than ${LEFT[s.i]}.`),
    status: (s) => `merged: [${s.out.join(', ')}]`,
    render: (s) => (
      <div className="cells-stack">
        <Cells values={LEFT} ptrs={s.i < LEFT.length ? { i: s.i } : {}} marks={Object.fromEntries(LEFT.map((_, k) => [k, k < s.i ? 'gone' : '']))} labels={LEFT.map(() => '')} />
        <Cells values={RIGHT} ptrs={s.j < RIGHT.length ? { j: s.j } : {}} marks={Object.fromEntries(RIGHT.map((_, k) => [k, k < s.j ? 'gone' : '']))} labels={RIGHT.map(() => '')} />
        <Cells values={s.out.length ? s.out : ['']} marks={Object.fromEntries(s.out.map((_, k) => [k, 'done']))} labels={(s.out.length ? s.out : ['']).map(() => '')} />
      </div>
    ),
  },

  '2.3.3': {
    engine: 'drive',
    kind: 'Be the hash table',
    title: 'Park the keys',
    goal: 'A table with 7 slots uses open addressing. Each key comes with its hash (already reduced to a slot). Put it there, or if the slot is taken, try the next one, wrapping around at the end.',
    prompt: 'Start at the hash slot. Taken? Step right by one. Past slot 6, wrap to 0.',
    hint: 'bee hashes to 5. Slots 5 and 6 are taken, and after 6 comes 0.',
    win: 'All parked. Lookups follow the same probe path, which stays short while the table is not too full.',
    init: () => ({ k: 0, table: Array(SLOTS).fill(null) }),
    actions: () => Array.from({ length: SLOTS }, (_, i) => ({ id: String(i), label: `slot ${i}` })),
    correct: (s) => String(probe(s.table, KEYS[s.k][1])),
    apply: (s, id) => { const table = [...s.table]; table[+id] = KEYS[s.k][0]; return { k: s.k + 1, table }; },
    done: (s) => (s.k === KEYS.length ? s.table.map((x, i) => `${i}:${x || '·'}`).join('  ') : null),
    why: (s, id) => {
      const [, h] = KEYS[s.k];
      if (s.table[+id] !== null) return `Slot ${id} already holds ${s.table[+id]}.`;
      return `Probing starts at slot ${h} and moves right one slot at a time. Slot ${id} is not the first free slot on that path.`;
    },
    status: (s) => (s.k < KEYS.length ? `insert "${KEYS[s.k][0]}" · hash → slot ${KEYS[s.k][1]}` : 'table full enough'),
    render: (s) => <Cells values={s.table.map((x) => x || '')} ptrs={s.k < KEYS.length ? { h: KEYS[s.k][1] } : {}} />,
  },

  '2.3.4': {
    engine: 'drive',
    kind: 'Be the cache',
    title: 'Who gets evicted?',
    goal: 'An LRU cache holds 3 items. For each operation, do what the cache does. When it is full, the least recently used item must go.',
    prompt: 'Every get or put makes that key the most recently used. The other end of the line is the next to go.',
    hint: 'Line them up from least recent (left) to most recent (right). Reading A moves A to the right end.',
    win: 'Correct evictions: B, then A. A dict finds keys in O(1); the linked order tells you who is oldest in O(1).',
    init: () => ({ k: 0, order: [], evicted: [] }),
    actions: (s) => {
      const [op, key] = OPS[s.k];
      if (op === 'get') return [{ id: 'hit', label: `hit: move ${key} to most recent` }, { id: 'miss', label: 'miss' }];
      if (s.order.length < CAP) return [{ id: 'add', label: `add ${key}` }, ...s.order.map((x) => ({ id: `evict ${x}`, label: `evict ${x}` }))];
      return s.order.map((x) => ({ id: `evict ${x}`, label: `evict ${x}, add ${key}` }));
    },
    correct: (s) => {
      const [op, key] = OPS[s.k];
      if (op === 'get') return s.order.includes(key) ? 'hit' : 'miss';
      return s.order.length < CAP ? 'add' : `evict ${s.order[0]}`;
    },
    apply: (s, id) => {
      const [, key] = OPS[s.k];
      if (id === 'hit') return { ...s, k: s.k + 1, order: [...s.order.filter((x) => x !== key), key] };
      if (id === 'add') return { ...s, k: s.k + 1, order: [...s.order, key] };
      return { k: s.k + 1, order: [...s.order.slice(1), key], evicted: [...s.evicted, s.order[0]] };
    },
    done: (s) => (s.k === OPS.length ? `evicted ${s.evicted.join(', then ')} · cache now ${s.order.join(', ')}` : null),
    why: (s, id) => {
      if (id === 'miss') return `${OPS[s.k][1]} is in the cache.`;
      if (id.startsWith('evict')) return s.order.length < CAP ? 'There is still room. Nothing has to go.' : `${id.slice(6)} was used more recently than ${s.order[0]}.`;
      return 'Look at what is in the cache right now.';
    },
    status: (s) => (s.k < OPS.length ? `next: ${OPS[s.k][0]}(${OPS[s.k][1]})` : ''),
    render: (s) => <Cells values={s.order.length ? s.order : ['']} labels={s.order.length ? s.order.map((_, i) => (i === 0 ? 'oldest' : i === s.order.length - 1 ? 'newest' : '')) : ['empty']} />,
  },

  '2.3.5': {
    engine: 'slots',
    kind: 'Fill the blanks',
    title: 'Permission switches',
    goal: 'READ = 1, WRITE = 2 and EXEC = 4 are bits in one number. Complete the three helpers so they work for every permission number in the table.',
    prompt: '| turns a bit on, & ~ turns it off, ^ flips it, & tests it.',
    hint: 'Flipping is not the same as turning on: it turns the bit off again if it was already on. Testing needs &.',
    win: 'Bit flags: | sets, & ~ clears, & tests, and one integer holds a whole set of switches.',
    outLabel: 'p → grant(p) revoke(p) has(p)',
    lines: ['def grant(p):  return p {a} WRITE      # turn WRITE on', 'def revoke(p): return p {b} READ       # turn READ off', 'def has(p):    return p {c} EXEC != 0  # is EXEC on?'],
    slots: { a: ['|', '^', '&'], b: ['& ~', '^', '|'], c: ['&', '|', '^'] },
    solution: { a: '|', b: '& ~', c: '&' },
    visual: (ch) => (
      <div className="bits">
        {PERMS.map((p) => (
          <div key={p} className="bits__row">
            {bin3(p).split('').map((b, k) => <span key={k} className={`bits__bit ${b === '1' ? 'is-on' : ''}`}>{['X', 'W', 'R'][k]}</span>)}
            <span className="bits__arrow">→</span>
            {ch.a ? bin3(BITOPS[ch.a](p, 2) & 7).split('').map((b, k) => <span key={k} className={`bits__bit ${b === '1' ? 'is-on' : ''}`}>{['X', 'W', 'R'][k]}</span>) : <span className="bits__arrow">grant?</span>}
          </div>
        ))}
      </div>
    ),
    evaluate: (ch) => {
      let pass = 0;
      const rows = PERMS.map((p) => {
        const g = BITOPS[ch.a](p, 2) & 7; const r = BITOPS[ch.b](p, 1) & 7; const h = (BITOPS[ch.c](p, 4) & 7) !== 0;
        const ok = g === (p | 2) && r === (p & ~1 & 7) && h === ((p & 4) !== 0);
        if (ok) pass += 1;
        return `${ok ? '✓' : '✗'} 0b${bin3(p)} → 0b${bin3(g)}  0b${bin3(r)}  ${h ? 'True' : 'False'}`;
      });
      return { output: rows.join('\n'), solved: pass === 4, tone: 'bad', note: `${pass} of 4 permission numbers right.` };
    },
  },

  '2.3.7': {
    engine: 'drive',
    kind: 'Be the algorithm',
    title: 'Never step back',
    goal: 'Find "ababc" in "abababcab" the KMP way. The text pointer i only moves forward. On a mismatch, fall back inside the pattern using the fail table (the small numbers under the pattern).',
    prompt: 'Compare text[i] with pattern[k]. Equal: match. Different with k > 0: fall back to k = fail[k - 1]. Different with k = 0: move on.',
    hint: 'When text[4] = a meets pattern[4] = c, the "ab" just read is still the start of the pattern: fail[3] = 2, so keep 2 letters matched.',
    win: 'Found at index 2, and i never went back: the text was scanned once. That is O(n + m).',
    init: () => ({ i: 0, k: 0, found: [] }),
    actions: () => [
      { id: 'match', label: 'match: i + 1, k + 1' },
      { id: 'fall', label: 'mismatch: k = fail[k - 1]' },
      { id: 'skip', label: 'mismatch at k = 0: i + 1' },
      { id: 'found', label: 'whole pattern matched' },
    ],
    correct: kmpMove,
    apply: (s, id) => {
      if (id === 'match') return { ...s, i: s.i + 1, k: s.k + 1 };
      if (id === 'fall') return { ...s, k: KFAIL[s.k - 1] };
      if (id === 'skip') return { ...s, i: s.i + 1 };
      return { ...s, k: KFAIL[s.k - 1], found: [...s.found, s.i - KP.length] };
    },
    done: (s) => (s.i >= KT.length && s.k < KP.length ? `found at index ${s.found.join(', ')}` : null),
    why: (s) => {
      if (s.k === KP.length) return 'All 5 letters of the pattern have matched.';
      if (KT[s.i] === KP[s.k]) return `text[${s.i}] and pattern[${s.k}] are both "${KT[s.i]}".`;
      return s.k > 0 ? `"${KT[s.i]}" is not "${KP[s.k]}", and ${s.k} letters were matched: fall back, do not move i.` : `"${KT[s.i]}" is not "${KP[s.k]}", and nothing is matched yet: move i on.`;
    },
    status: (s) => (s.k === KP.length ? `i ${s.i} · k ${s.k}: complete` : s.i < KT.length ? `i ${s.i} → "${KT[s.i]}" · k ${s.k} → "${KP[s.k]}"` : ''),
    render: (s) => (
      <div className="cells-stack">
        <Cells values={[...KT]} ptrs={s.i < KT.length ? { i: s.i } : {}} marks={Object.fromEntries([...KT].map((_, n) => [n, n >= s.i - s.k && n < s.i ? 'done' : n === s.i ? 'pick' : '']))} />
        <Cells values={[...KP]} ptrs={s.k < KP.length ? { k: s.k } : {}} marks={Object.fromEntries([...KP].map((_, n) => [n, n < s.k ? 'done' : '']))} below={KFAIL} />
      </div>
    ),
  },
};
