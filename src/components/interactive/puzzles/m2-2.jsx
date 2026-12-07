import { Cells } from '../engines/Drive';

// Module 2.2 puzzles: Linked lists, fast/slow pointers, stacks, queues, monotonic stacks.

/* ---------- 2.2.6 recursion: play the call stack ---------- */
const REC = [4, 1, 5];
const sliceStr = (k) => `[${REC.slice(k).join(', ')}]`;
const sumFrom = (k) => REC.slice(k).reduce((a, b) => a + b, 0);
function Frames({ s }) {
  return (
    <div className="stack" aria-label="Call stack, newest on top">
      {Array.from({ length: s.depth }, (_, k) => s.depth - 1 - k).map((k) => (
        <div key={k} className={`stack__frame ${k === s.depth - 1 ? 'is-top' : ''}`}>
          <b>total({sliceStr(k)})</b>
          <span>{s.ret[k] !== undefined ? `returns ${s.ret[k]}` : k === s.depth - 1 ? 'running' : 'waiting'}</span>
        </div>
      ))}
    </div>
  );
}

/* ---------- 2.2.1 reverse a linked list ---------- */
const NODES = ['A', 'B', 'C', 'D'];
const REV_ORDER = ['save', 'flip', 'prev', 'curr'];
const REV_LABEL = { save: 'nxt = curr.next', flip: 'curr.next = prev', prev: 'prev = curr', curr: 'curr = nxt' };
const letter = (i) => (i === null || i === undefined ? 'None' : NODES[i]);

function Chain({ s }) {
  const ptrs = {};
  if (s.prev !== null) ptrs.prev = s.prev;
  if (s.curr !== null) ptrs.curr = s.curr;
  if (s.nxt !== null && s.nxt !== undefined && s.nxt !== s.curr) ptrs.nxt = s.nxt;
  return <Cells values={NODES} ptrs={ptrs} labels={NODES.map(() => '')} below={s.next.map((n) => `→ ${letter(n)}`)} marks={Object.fromEntries(s.next.map((n, i) => [i, s.flipped[i] ? 'done' : '']))} />;
}

/* ---------- 2.2.2 Floyd's cycle ---------- */
const RING = 7; // nodes 0..6, and 6 points back to 2
const nextOf = (i) => (i === RING - 1 ? 2 : i + 1);

/* ---------- 2.2.3 bracket matching ---------- */
const BR = '{[()]}(]';
const PAIRS = { ')': '(', ']': '[', '}': '{' };

/* ---------- 2.2.4 queue ---------- */
const EVENTS = ['+A', '+B', 'serve', '+C', 'serve', '+D', 'serve', 'serve'];

/* ---------- 2.2.5 monotonic stack ---------- */
const NGE = [5, 3, 1, 4, 6, 2];

export default {
  '2.2.6': {
    engine: 'drive',
    kind: 'Be the call stack',
    title: 'Down to the base case and back',
    goal: 'Run total([4, 1, 5]) by hand. On the way down, each call either calls itself on a shorter list or hits the base case. On the way back up, each call returns its first item plus what the call below returned.',
    prompt: 'Empty list? That is the base case: return 0. Otherwise call total(items[1:]) and wait.',
    hint: 'A waiting call can only finish once the call above it in the stack has returned. Then it adds its own first item.',
    win: 'Four frames went on, four came off, and the answer 10 was built on the way back up. That waiting is why recursion uses O(depth) memory.',
    init: () => ({ depth: 1, up: false, ret: {} }),
    actions: (s) => {
      if (!s.up) return [{ id: 'call', label: `call total(${sliceStr(s.depth)})` }, { id: 'base', label: 'base case: return 0' }];
      const k = s.depth - 1; const v = sumFrom(k);
      const opts = [v, REC[k], v + REC[k]].filter((x, i, a) => a.indexOf(x) === i);
      return (k % 2 ? opts : [...opts].reverse()).map((x) => ({ id: `r${x}`, label: `return ${x}` }));
    },
    correct: (s) => (!s.up ? (s.depth - 1 === REC.length ? 'base' : 'call') : `r${sumFrom(s.depth - 1)}`),
    apply: (s, id) => {
      if (id === 'call') return { ...s, depth: s.depth + 1 };
      const k = s.depth - 1;
      const ret = { ...s.ret, [k]: id === 'base' ? 0 : sumFrom(k) };
      return { depth: k === 0 ? 1 : s.depth - 1, up: true, ret, done: k === 0, last: `total(${sliceStr(k)}) returned ${ret[k]}` };
    },
    done: (s) => (s.done ? 'total([4, 1, 5]) = 10' : null),
    why: (s, id) => {
      const k = s.depth - 1;
      if (!s.up) return id === 'base' ? `The list ${sliceStr(k)} is not empty yet. Keep calling on the rest.` : 'This list is empty: the base case answers 0 without calling again.';
      return `This call adds its first item, ${REC[k]}, to the ${s.ret[k + 1]} that came back from total(${sliceStr(k + 1)}).`;
    },
    status: (s) => (s.up ? `${s.last} · now total(${sliceStr(s.depth - 1)}) can finish` : `running total(${sliceStr(s.depth - 1)})`),
    render: (s) => <Frames s={s} />,
  },
  '2.2.1': {
    engine: 'drive',
    kind: 'Be the algorithm',
    title: 'Reverse the chain',
    goal: 'Reverse A → B → C → D by rewiring one pointer at a time. Each round is four moves, and the order matters.',
    prompt: 'Save where you are going before you cut the link that leads there.',
    hint: 'If you flip curr.next first, the rest of the list is lost. Save nxt, flip, then step prev and curr forward.',
    win: 'Reversed: D → C → B → A. Three pointers and four moves per node: O(n) time, O(1) extra space.',
    init: () => ({ next: [1, 2, 3, null], prev: null, curr: 0, nxt: null, phase: 0, flipped: [false, false, false, false] }),
    actions: () => REV_ORDER.map((id) => ({ id, label: REV_LABEL[id] })),
    correct: (s) => REV_ORDER[s.phase],
    apply: (s, id) => {
      const t = { ...s, next: [...s.next], flipped: [...s.flipped], phase: (s.phase + 1) % 4 };
      if (id === 'save') t.nxt = s.next[s.curr];
      if (id === 'flip') { t.next[s.curr] = s.prev; t.flipped[s.curr] = true; }
      if (id === 'prev') t.prev = s.curr;
      if (id === 'curr') t.curr = s.nxt;
      return t;
    },
    done: (s) => (s.curr === null ? 'head = prev = D, and D → C → B → A → None' : null),
    why: (s, id) => {
      if (s.phase === 0) return id === 'flip' ? `Flipping now cuts ${letter(s.curr)} off from ${letter(s.next[s.curr])} before you saved it. The rest of the list would be lost.` : 'First save the node after curr, so you can still reach it.';
      if (s.phase === 1) return 'nxt is saved. Now point curr backwards, at prev.';
      if (s.phase === 2) return 'Move prev up to curr before curr moves away.';
      return 'Now step curr forward to the saved nxt.';
    },
    status: (s) => `prev = ${letter(s.prev)}   curr = ${letter(s.curr)}   nxt = ${s.nxt === null && s.phase === 0 ? '–' : letter(s.nxt)}`,
    render: (s) => <Chain s={s} />,
  },

  '2.2.2': {
    engine: 'drive',
    kind: 'Be the algorithm',
    title: 'Tortoise and hare',
    goal: 'The last node points back to node 2, making a loop. Move the tortoise one step and the hare two steps per round, and call it the moment they land on the same node.',
    prompt: 'Each round: tortoise, then hare, then compare.',
    hint: 'Only call "they met" when both are on the same node. Otherwise start the next round with the tortoise.',
    win: 'They met inside the loop. A hare that never reaches the end must be going round in a circle: cycle found with O(1) memory.',
    init: () => ({ slow: 0, fast: 0, phase: 0, met: false }),
    actions: () => [{ id: 'slow', label: 'tortoise +1' }, { id: 'fast', label: 'hare +2' }, { id: 'met', label: 'they met!' }],
    correct: (s) => (s.phase === 0 ? 'slow' : s.phase === 1 ? 'fast' : s.slow === s.fast ? 'met' : 'slow'),
    apply: (s, id) => {
      if (id === 'slow') return { ...s, slow: nextOf(s.slow), phase: 1 };
      if (id === 'fast') return { ...s, fast: nextOf(nextOf(s.fast)), phase: 2 };
      return { ...s, met: true };
    },
    done: (s) => (s.met ? `Both on node ${s.slow}.` : null),
    why: (s, id) => {
      if (id === 'met') return `Tortoise is on ${s.slow}, hare on ${s.fast}. Not the same node.`;
      if (s.phase === 2 && s.slow === s.fast) return 'Look: they are on the same node.';
      return s.phase === 0 || s.phase === 2 ? 'A new round starts with the tortoise.' : 'The hare moves next.';
    },
    status: (s) => `tortoise on ${s.slow} · hare on ${s.fast}`,
    render: (s) => <Cells values={Array.from({ length: RING }, (_, i) => i)} ptrs={{ T: s.slow, H: s.fast }} labels={Array.from({ length: RING }, () => '')} below={Array.from({ length: RING }, (_, i) => (i === RING - 1 ? '↩ to 2' : ''))} marks={s.slow === s.fast && s.phase === 2 ? { [s.slow]: 'pick' } : {}} />,
  },

  '2.2.3': {
    engine: 'drive',
    kind: 'Be the algorithm',
    title: 'Check the brackets',
    goal: `Scan ${BR} left to right with a stack. Push openers; for a closer, pop only if it matches the top. Call it invalid the moment something does not match.`,
    prompt: 'The most recent opener must close first: that is last in, first out.',
    hint: 'Compare the closer with the top of the stack only. ] can close [, nothing else.',
    win: 'Invalid at the last character: ] arrived while ( was on top. A stack checks nesting in one pass.',
    init: () => ({ i: 0, stack: [], verdict: null }),
    actions: () => [{ id: 'push', label: 'push opener' }, { id: 'pop', label: 'pop: it matches' }, { id: 'bad', label: 'invalid!' }, { id: 'ok', label: 'all valid' }],
    correct: (s) => {
      if (s.i === BR.length) return s.stack.length ? 'bad' : 'ok';
      const c = BR[s.i];
      if (!PAIRS[c]) return 'push';
      return s.stack.length && s.stack[s.stack.length - 1] === PAIRS[c] ? 'pop' : 'bad';
    },
    apply: (s, id) => {
      if (id === 'push') return { ...s, stack: [...s.stack, BR[s.i]], i: s.i + 1 };
      if (id === 'pop') return { ...s, stack: s.stack.slice(0, -1), i: s.i + 1 };
      return { ...s, verdict: id };
    },
    done: (s) => (s.verdict ? (s.verdict === 'bad' ? `Invalid at index ${s.i}: ${BR[s.i]} cannot close ${s.stack[s.stack.length - 1] || 'nothing'}.` : 'Valid.') : null),
    why: (s, id) => {
      const c = BR[s.i];
      if (!PAIRS[c]) return `${c} is an opener. Openers always go on the stack.`;
      const top = s.stack[s.stack.length - 1];
      if (id === 'push') return `${c} is a closer. Closers never get pushed.`;
      if (id === 'ok') return 'There are still characters left.';
      return top === PAIRS[c] ? `${c} closes ${top}, the top of the stack. That is a match.` : `${c} cannot close ${top}.`;
    },
    status: (s) => (s.i < BR.length ? `next character: ${BR[s.i]}   stack (top on the right): ${s.stack.join(' ') || 'empty'}` : `end of string · stack: ${s.stack.join(' ') || 'empty'}`),
    render: (s) => (
      <div className="cells-stack">
        <Cells values={BR.split('')} ptrs={s.i < BR.length ? { i: s.i } : {}} marks={Object.fromEntries(BR.split('').map((_, k) => [k, k < s.i ? 'gone' : '']))} />
        <Cells values={s.stack.length ? s.stack : ['']} labels={s.stack.length ? s.stack.map((_, k) => (k === s.stack.length - 1 ? 'top' : '')) : ['empty']} />
      </div>
    ),
  },

  '2.2.4': {
    engine: 'drive',
    kind: 'Be the queue',
    title: 'Run the print queue',
    goal: 'Jobs arrive and the printer serves them. Handle each event the way a queue does: first in, first out.',
    prompt: 'New jobs join the back. The printer always takes the job that has waited longest.',
    hint: 'The front of the queue is the oldest job still waiting.',
    win: 'Served A, B, C, D in arrival order. With collections.deque, append and popleft are both O(1).',
    init: () => ({ k: 0, q: [], served: [] }),
    actions: (s) => {
      if (EVENTS[s.k].startsWith('+')) return [{ id: 'back', label: `add ${EVENTS[s.k][1]} at the back` }, { id: 'front', label: `add ${EVENTS[s.k][1]} at the front` }];
      return s.q.map((j) => ({ id: j, label: `print ${j}` }));
    },
    correct: (s) => (EVENTS[s.k].startsWith('+') ? 'back' : s.q[0]),
    apply: (s, id) => {
      if (id === 'back') return { ...s, q: [...s.q, EVENTS[s.k][1]], k: s.k + 1 };
      return { ...s, q: s.q.slice(1), served: [...s.served, id], k: s.k + 1 };
    },
    done: (s) => (s.k === EVENTS.length ? `Printed in order: ${s.served.join(', ')}` : null),
    why: (s, id) => (EVENTS[s.k].startsWith('+') ? 'A queue is fair: newcomers wait at the back.' : `${id} arrived after ${s.q[0]}. The oldest job goes first.`),
    status: (s) => `event: ${EVENTS[s.k] ? (EVENTS[s.k] === 'serve' ? 'the printer is free' : `job ${EVENTS[s.k][1]} arrives`) : 'done'} · printed: ${s.served.join(', ') || 'nothing yet'}`,
    render: (s) => <Cells values={s.q.length ? s.q : ['']} labels={s.q.length ? s.q.map((_, k) => (k === 0 ? 'front' : k === s.q.length - 1 ? 'back' : '')) : ['empty']} />,
  },

  '2.2.5': {
    engine: 'drive',
    kind: 'Be the algorithm',
    title: 'Next greater element',
    goal: 'For each number, find the first bigger number to its right. Keep a stack of numbers still waiting for an answer; a new number pops every smaller one it beats.',
    prompt: 'Is the current number bigger than the top of the stack? Then the top has found its answer: pop it.',
    hint: 'Keep popping while the top is smaller than the current number. Then push the current number.',
    win: 'Answers 6, 4, 4, 6, -1, -1. Each number is pushed once and popped at most once: O(n), not O(n²).',
    init: () => ({ i: 0, stack: [], ans: NGE.map(() => null) }),
    actions: () => [{ id: 'pop', label: 'pop top: answer is current' }, { id: 'push', label: 'push current' }],
    correct: (s) => (s.stack.length && NGE[s.stack[s.stack.length - 1]] < NGE[s.i] ? 'pop' : 'push'),
    apply: (s, id) => {
      if (id === 'pop') { const top = s.stack[s.stack.length - 1]; const ans = [...s.ans]; ans[top] = NGE[s.i]; return { ...s, stack: s.stack.slice(0, -1), ans }; }
      return { ...s, stack: [...s.stack, s.i], i: s.i + 1 };
    },
    done: (s) => (s.i === NGE.length ? `answers: ${s.ans.map((a) => (a === null ? -1 : a)).join(', ')}  (the ones left on the stack get -1)` : null),
    why: (s, id) => {
      const top = s.stack.length ? NGE[s.stack[s.stack.length - 1]] : null;
      return id === 'pop' ? (top === null ? 'The stack is empty: nothing to pop.' : `${top} is not smaller than ${NGE[s.i]}, so ${NGE[s.i]} is not its answer.`) : `${NGE[s.i]} beats ${top}, the top of the stack. Give it its answer first.`;
    },
    status: (s) => `current: ${NGE[s.i] ?? '–'} · stack (top on the right): ${s.stack.map((k) => NGE[k]).join(' ') || 'empty'}`,
    render: (s) => (
      <div className="cells-stack">
        <Cells values={NGE} ptrs={s.i < NGE.length ? { cur: s.i } : {}} below={s.ans.map((a) => (a === null ? '' : `→${a}`))} marks={Object.fromEntries(s.stack.map((k) => [k, 'pick']))} />
      </div>
    ),
  },
};
