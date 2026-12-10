import { Cells } from '../engines/Drive';
import Tree from './Tree';

// Module 2.4 puzzles: Trees, BFS, BSTs, heaps, tries.

const kids = (i) => [2 * i + 1, 2 * i + 2];
const has = (t, i) => i < t.length && t[i] !== null && t[i] !== undefined;
function preorder(t, i = 0, out = []) { if (!has(t, i)) return out; out.push(i); kids(i).forEach((k) => preorder(t, k, out)); return out; }
function bfs(t) { const out = []; const q = [0]; while (q.length) { const i = q.shift(); if (!has(t, i)) continue; out.push(i); q.push(...kids(i)); } return out; }

/* ---------- 2.4.1 / 2.4.2 one tree, two orders ---------- */
const T = ['F', 'B', 'G', 'A', 'D', null, 'I', null, null, 'C', 'E', null, null, 'H', null];
const PRE = preorder(T);
const LEVEL = bfs(T);

function visitPuzzle(order, extra) {
  return {
    engine: 'drive',
    init: () => ({ k: 0 }),
    actions: () => T.map((v, i) => (has(T, i) ? { id: String(i), label: v } : null)).filter(Boolean),
    correct: (s) => String(order[s.k]),
    apply: (s) => ({ k: s.k + 1 }),
    done: (s) => (s.k === order.length ? order.map((i) => T[i]).join(' → ') : null),
    render: (s) => (
      <div className="cells-stack">
        <Tree nodes={T} marks={Object.fromEntries(order.map((i, n) => [i, n < s.k ? 'done' : '']))} tags={Object.fromEntries(order.slice(0, s.k).map((i, n) => [i, n + 1]))} />
        {extra && extra(s)}
      </div>
    ),
  };
}

/* ---------- 2.4.3 BST insertion ---------- */
const BST = [20, 10, 30, 5, 15, 25, 40, null, null, null, null, null, null, null, null];
const INSERTS = [13, 27];

/* ---------- 2.4.4 heap ---------- */
const HEAP0 = [2, 5, 3, 9, 6, 8];
const parent = (i) => Math.floor((i - 1) / 2);

/* ---------- 2.4.5 trie ---------- */
const WORDS = ['car', 'cat', 'cart', 'dog'];
const hasPath = (trie, prefix) => trie.includes(prefix);
function TrieView({ trie, at }) {
  const top = trie.filter((p) => p.length === 1);
  const branch = (p) => (
    <li key={p} className={p === at ? 'is-pick' : ''}>
      <span>{p[p.length - 1]}</span>
      {trie.some((q) => q.length === p.length + 1 && q.startsWith(p)) && <ul>{trie.filter((q) => q.length === p.length + 1 && q.startsWith(p)).map(branch)}</ul>}
    </li>
  );
  return <ul className="trie"><li className="trie__root"><span>·</span>{top.length > 0 && <ul>{top.map(branch)}</ul>}</li></ul>;
}


/* ---------- 2.4.6 segment tree query ---------- */
const SEG_VALUES = [1, 3, 5, 5, 2, 8, 9, 3];
const SEG = [];
(function build(i, lo, hi) {
  if (lo === hi) { SEG[i] = { lo, hi, sum: SEG_VALUES[lo] }; return; }
  const m = Math.floor((lo + hi) / 2);
  build(2 * i + 1, lo, m); build(2 * i + 2, m + 1, hi);
  SEG[i] = { lo, hi, sum: SEG[2 * i + 1].sum + SEG[2 * i + 2].sum };
}(0, 0, SEG_VALUES.length - 1));
const QL = 2;
const QR = 6;
const segKind = (i) => {
  const { lo, hi } = SEG[i];
  if (hi < QL || QR < lo) return 'skip';
  return QL <= lo && hi <= QR ? 'take' : 'split';
};
const segLabel = (i) => (SEG[i].lo === SEG[i].hi ? `${SEG[i].lo}` : `${SEG[i].lo}-${SEG[i].hi}`);

export default {
  '2.4.1': {
    ...visitPuzzle(PRE),
    kind: 'Be the traversal',
    title: 'Preorder by hand',
    goal: 'Visit the nodes in preorder: the node itself first, then its whole left subtree, then its whole right subtree. Click each node in the order you visit it.',
    prompt: 'Node, left, right, and the same rule again inside each subtree.',
    hint: 'After F comes the whole left side, starting with B. You only come back to G after every node under B is done.',
    win: 'F B A D C E G I H. Recursion does exactly this: finish a subtree completely before moving on.',
    why: (s) => {
      const want = PRE[s.k];
      const p = parent(want);
      return s.k === 0 ? 'Preorder starts at the root.' : want === 2 * p + 1 ? `Visit ${T[p]}’s left child next.` : `The left side of ${T[p]} is finished. Now its right child.`;
    },
    status: (s) => `visited: ${PRE.slice(0, s.k).map((i) => T[i]).join(' ') || 'nothing yet'}`,
  },

  '2.4.2': {
    ...visitPuzzle(LEVEL, (s) => {
      const visited = new Set(LEVEL.slice(0, s.k));
      const q = LEVEL.filter((i) => !visited.has(i) && (i === 0 || visited.has(parent(i))));
      return <Cells values={q.length ? q.map((i) => T[i]) : ['']} labels={q.length ? q.map((_, k) => (k === 0 ? 'front' : '')) : ['empty']} />;
    }),
    kind: 'Be the traversal',
    title: 'Floor by floor',
    goal: 'Visit the nodes in level order: the root, then every node one floor down from left to right, and so on. The queue below shows who is waiting.',
    prompt: 'Visit the front of the queue. Its children join the back.',
    hint: 'Finish a whole floor before going down. A, D and I are all on the third floor.',
    win: 'F, B G, A D I, C E H: floor by floor. A queue makes the tree come out in order of distance from the root.',
    why: (s) => `The front of the queue is ${T[LEVEL[s.k]]}. A queue serves the one that has waited longest.`,
    status: (s) => `visited: ${LEVEL.slice(0, s.k).map((i) => T[i]).join(' ') || 'nothing yet'}`,
  },

  '2.4.3': {
    engine: 'drive',
    kind: 'Be the BST',
    title: 'Find the spot',
    goal: 'Insert 13 and then 27. At every node, go left if the new key is smaller and right if it is bigger, until you fall off the tree. That empty spot is where it goes.',
    prompt: 'Compare with the current node only. Everything you skip is on the wrong side.',
    hint: '13 is smaller than 20, bigger than 10, smaller than 15.',
    win: 'Each insert looked at one node per floor: O(height). In a balanced tree that is O(log n).',
    init: () => ({ t: [...BST], k: 0, at: 0 }),
    actions: () => [{ id: 'left', label: 'go left (smaller)' }, { id: 'right', label: 'go right (bigger)' }],
    correct: (s) => (INSERTS[s.k] < s.t[s.at] ? 'left' : 'right'),
    apply: (s, id) => {
      const next = id === 'left' ? 2 * s.at + 1 : 2 * s.at + 2;
      if (has(s.t, next)) return { ...s, at: next };
      const t = [...s.t]; t[next] = INSERTS[s.k];
      return { t, k: s.k + 1, at: 0, placed: next };
    },
    done: (s) => (s.k === INSERTS.length ? '13 is the left child of 15; 27 is the right child of 25.' : null),
    why: (s) => `${INSERTS[s.k]} is ${INSERTS[s.k] < s.t[s.at] ? 'smaller' : 'bigger'} than ${s.t[s.at]}.`,
    status: (s) => (s.k < INSERTS.length ? `inserting ${INSERTS[s.k]} · at node ${s.t[s.at]}` : ''),
    render: (s) => <Tree nodes={s.t} marks={{ ...(s.k < INSERTS.length ? { [s.at]: 'pick' } : {}), ...(s.placed !== undefined ? { [s.placed]: 'new' } : {}) }} />,
  },

  '2.4.4': {
    engine: 'drive',
    kind: 'Be the heap',
    title: 'Sift up, sift down',
    goal: 'In a min-heap every parent is smaller than its children. Push 1, then pop the minimum, restoring the rule by swapping one step at a time.',
    prompt: 'Push: the new item climbs while it is smaller than its parent. Pop: the item moved to the root sinks towards its smaller child.',
    hint: 'When sinking, compare with both children and swap with the smaller one, or stop if both are bigger.',
    win: 'Each fix-up walked one path from root to leaf: O(log n) per push or pop, and the minimum is always at index 0.',
    init: () => ({ h: [...HEAP0, 1], at: HEAP0.length, phase: 'up', popped: null }),
    actions: (s) => (s.phase === 'up'
      ? [{ id: 'up', label: 'swap with parent' }, { id: 'stop', label: 'stop: rule holds' }]
      : s.phase === 'pop'
        ? [{ id: 'pop', label: 'pop: move last item to the root' }]
        : [{ id: 'L', label: 'swap with left child' }, { id: 'R', label: 'swap with right child' }, { id: 'stop', label: 'stop: rule holds' }]),
    correct: (s) => {
      if (s.phase === 'up') return s.at > 0 && s.h[s.at] < s.h[parent(s.at)] ? 'up' : 'stop';
      if (s.phase === 'pop') return 'pop';
      const [l, r] = kids(s.at);
      let m = s.at;
      if (l < s.h.length && s.h[l] < s.h[m]) m = l;
      if (r < s.h.length && s.h[r] < s.h[m]) m = r;
      return m === s.at ? 'stop' : m === l ? 'L' : 'R';
    },
    apply: (s, id) => {
      const h = [...s.h];
      const swap = (a, b) => { [h[a], h[b]] = [h[b], h[a]]; };
      if (id === 'up') { swap(s.at, parent(s.at)); return { ...s, h, at: parent(s.at) }; }
      if (id === 'stop') return s.phase === 'up' ? { ...s, phase: 'pop' } : { ...s, phase: 'end' };
      if (id === 'pop') { const top = h[0]; h[0] = h.pop(); return { ...s, h, at: 0, phase: 'down', popped: top }; }
      const c = kids(s.at)[id === 'L' ? 0 : 1];
      swap(s.at, c);
      return { ...s, h, at: c };
    },
    done: (s) => (s.phase === 'end' ? `popped ${s.popped}; heap is [${s.h.join(', ')}]` : null),
    why: (s, id) => {
      if (s.phase === 'up') return id === 'up' ? `${s.h[s.at]} is not smaller than its parent ${s.h[parent(s.at)]}.` : `${s.h[s.at]} is smaller than its parent ${s.h[parent(s.at)]}: the rule is broken.`;
      const [l, r] = kids(s.at);
      const lv = s.h[l]; const rv = s.h[r];
      if (id === 'stop') return `${s.h[s.at]} is bigger than a child. Keep sinking.`;
      return `Swap with the smaller child${lv !== undefined && rv !== undefined ? ` (${Math.min(lv, rv)})` : ''}, or stop if ${s.h[s.at]} is smaller than both.`;
    },
    status: (s) => (s.phase === 'up' ? `push 1 · it sits at index ${s.at}` : s.phase === 'pop' ? 'now pop the minimum' : s.phase === 'down' ? `sinking ${s.h[s.at]} from index ${s.at}` : ''),
    render: (s) => (
      <div className="cells-stack">
        <Tree nodes={s.h} marks={s.phase === 'end' ? {} : { [s.at]: 'pick' }} width={300} />
        <Cells values={s.h} ptrs={s.phase === 'end' || s.phase === 'pop' ? {} : { '•': s.at }} />
      </div>
    ),
  },

  '2.4.5': {
    engine: 'drive',
    kind: 'Be the trie',
    title: 'Share the prefixes',
    goal: 'Insert car, cat, cart and dog into a trie, one letter at a time. Follow a branch that already exists; create a new one only when you must.',
    prompt: 'Words that start the same share the same path.',
    hint: 'cat starts with c → a, which car already made. Only the t is new.',
    win: '13 letters stored in just 8 nodes. Every word with a given prefix sits under one node, which is why autocomplete is fast.',
    init: () => ({ trie: [], w: 0, i: 0 }),
    actions: (s) => [{ id: 'follow', label: `follow "${WORDS[s.w][s.i]}"` }, { id: 'create', label: `create "${WORDS[s.w][s.i]}"` }],
    correct: (s) => (hasPath(s.trie, WORDS[s.w].slice(0, s.i + 1)) ? 'follow' : 'create'),
    apply: (s, id) => {
      const trie = id === 'create' ? [...s.trie, WORDS[s.w].slice(0, s.i + 1)] : s.trie;
      return s.i + 1 === WORDS[s.w].length ? { trie, w: s.w + 1, i: 0 } : { trie, w: s.w, i: s.i + 1 };
    },
    done: (s) => (s.w === WORDS.length ? `${s.trie.length} nodes for ${WORDS.join('').length} letters` : null),
    why: (s, id) => (id === 'create' ? `"${WORDS[s.w].slice(0, s.i + 1)}" already exists in the trie. Reuse it.` : `There is no "${WORDS[s.w][s.i]}" under "${WORDS[s.w].slice(0, s.i) || 'the root'}" yet.`),
    status: (s) => (s.w < WORDS.length ? `word "${WORDS[s.w]}" · letter ${s.i + 1}: ${WORDS[s.w][s.i]} · nodes so far ${s.trie.length}` : ''),
    render: (s) => <TrieView trie={s.trie} at={s.w < WORDS.length ? WORDS[s.w].slice(0, s.i) : ''} />,
  },

  '2.4.6': {
    engine: 'drive',
    kind: 'Be the segment tree',
    title: 'Answer a range with a few nodes',
    goal: 'Each box covers a range of [1, 3, 5, 5, 2, 8, 9, 3] and stores its sum (under the box). Find the sum of indexes 2 to 6 by visiting nodes from the root.',
    prompt: 'For the highlighted node: is its range outside 2..6, fully inside it, or partly inside?',
    hint: 'Outside: skip it. Fully inside: take its stored sum and do not look below. Partly inside: split into its two children.',
    win: 'Sum 29 from just three stored sums (2-3, 4-5 and 6), with only the edge nodes split. That is why a query is O(log n).',
    init: () => ({ stack: [0], seen: {}, total: 0 }),
    actions: () => [
      { id: 'skip', label: 'outside: skip' },
      { id: 'take', label: 'inside: take its sum' },
      { id: 'split', label: 'partly: split in two' },
    ],
    correct: (s) => segKind(s.stack[0]),
    apply: (s, id) => {
      const [i, ...rest] = s.stack;
      const seen = { ...s.seen, [i]: id };
      if (id === 'split') return { ...s, seen, stack: [2 * i + 1, 2 * i + 2, ...rest] };
      return { ...s, seen, stack: rest, total: s.total + (id === 'take' ? SEG[i].sum : 0) };
    },
    done: (s) => (s.stack.length === 0 ? `sum of [${QL}..${QR}] = ${s.total}` : null),
    why: (s, id) => {
      const i = s.stack[0]; const { lo, hi } = SEG[i];
      const right = segKind(i);
      if (right === 'skip') return `${lo}..${hi} does not touch ${QL}..${QR}.`;
      if (right === 'take') return `${lo}..${hi} lies completely inside ${QL}..${QR}: its sum is ready to use.`;
      return id === 'take' ? `Only part of ${lo}..${hi} is inside ${QL}..${QR}; its sum would include extra values.` : `Part of ${lo}..${hi} is inside ${QL}..${QR}, so it cannot be skipped.`;
    },
    status: (s) => (s.stack.length ? `node ${segLabel(s.stack[0])} · sum so far ${s.total}` : ''),
    render: (s) => (
      <div className="cells-stack">
        <Tree
          nodes={SEG.map((_, i) => segLabel(i))}
          width={360}
          marks={Object.fromEntries(SEG.map((_, i) => [i, i === s.stack[0] ? 'pick' : s.seen[i] === 'take' ? 'done' : s.seen[i] === 'skip' ? 'gone' : '']))}
          tags={Object.fromEntries(SEG.map((n, i) => [i, n.sum]))}
        />
        <Cells values={SEG_VALUES} range={[QL, QR]} />
      </div>
    ),
  },
};
