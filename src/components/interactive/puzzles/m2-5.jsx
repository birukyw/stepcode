import { Grid } from '../engines/Drive';
import Graph from './Graph';

// Module 2.5 puzzles: Graphs.

const adjOf = (edges, directed = false) => {
  const adj = {};
  edges.forEach(([a, b]) => {
    (adj[a] = adj[a] || []).push(b);
    if (!directed) (adj[b] = adj[b] || []).push(a);
  });
  Object.values(adj).forEach((l) => l.sort());
  return adj;
};

/* ---------- 2.5.1 adjacency list ---------- */
const G1 = { A: [5, 10], B: [40, 0], C: [40, 90], D: [75, 45], E: [100, 45] };
const E1 = [['A', 'B'], ['A', 'C'], ['B', 'D'], ['C', 'D'], ['D', 'E']];

/* ---------- 2.5.2 components by DFS ---------- */
const G2 = { A: [0, 10], B: [30, 0], C: [30, 55], D: [0, 70], E: [60, 15], F: [80, 0], G: [95, 45], H: [70, 90] };
const E2 = [['A', 'B'], ['B', 'C'], ['A', 'D'], ['E', 'F'], ['F', 'G']];
const ADJ2 = adjOf(E2);
function dfsOrder() {
  const seen = new Set(); const order = [];
  const go = (v, comp) => { seen.add(v); order.push([v, comp]); (ADJ2[v] || []).forEach((w) => { if (!seen.has(w)) go(w, comp); }); };
  let comp = 0;
  Object.keys(G2).sort().forEach((v) => { if (!seen.has(v)) { comp += 1; go(v, comp); } });
  return order;
}
const ORDER2 = dfsOrder();

/* ---------- 2.5.3 BFS on a grid ---------- */
const MAZE = [
  'S..#.',
  '.#...',
  '.#.#.',
  '...#T',
];
const RC = (id) => id.split(',').map(Number);
function mazeDist() {
  const d = {}; const q = [[0, 0]]; d['0,0'] = 0;
  while (q.length) {
    const [r, c] = q.shift();
    [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(([dr, dc]) => {
      const nr = r + dr; const nc = c + dc; const k = `${nr},${nc}`;
      if (nr < 0 || nc < 0 || nr >= MAZE.length || nc >= MAZE[0].length || MAZE[nr][nc] === '#' || k in d) return;
      d[k] = d[`${r},${c}`] + 1; q.push([nr, nc]);
    });
  }
  return d;
}
const DIST = mazeDist();
const TARGET = `${MAZE.findIndex((row) => row.includes('T'))},${MAZE.find((row) => row.includes('T')).indexOf('T')}`;

/* ---------- 2.5.4 topological order ---------- */
const G4 = { intro: [0, 45], data: [30, 10], web: [30, 85], algo: [62, 0], ml: [62, 50], proj: [100, 45] };
const E4 = [['intro', 'data'], ['intro', 'web'], ['data', 'algo'], ['data', 'ml'], ['algo', 'proj'], ['web', 'proj'], ['ml', 'proj']];
const indeg = (done) => Object.fromEntries(Object.keys(G4).filter((v) => !done.includes(v)).map((v) => [v, E4.filter(([a, b]) => b === v && !done.includes(a)).length]));

/* ---------- 2.5.5 Dijkstra ---------- */
const G5 = { S: [0, 45], A: [40, 0], B: [40, 90], C: [75, 20], D: [100, 80] };
const E5 = [['S', 'A', 4], ['S', 'B', 1], ['B', 'A', 2], ['A', 'C', 1], ['B', 'C', 5], ['C', 'D', 3], ['B', 'D', 8]];
const relax = (dist, done, u) => {
  const d = { ...dist };
  E5.forEach(([a, b, w]) => {
    [[a, b], [b, a]].forEach(([x, y]) => { if (x === u && !done.includes(y) && d[u] + w < d[y]) d[y] = d[u] + w; });
  });
  return d;
};
const fmt = (n) => (n === Infinity ? '∞' : n);

/* ---------- 2.5.7 Bellman-Ford rounds ---------- */
const G7 = { S: [0, 50], A: [45, 0], B: [45, 100], C: [100, 50] };
const E7 = [['S', 'A', 2], ['S', 'B', 5], ['B', 'A', -4], ['A', 'C', 3]];

/* ---------- 2.5.6 Kruskal with union-find ---------- */
const G6 = { A: [0, 20], B: [35, 0], C: [40, 70], D: [80, 40], E: [100, 95] };
const E6 = [['A', 'B', 1], ['B', 'C', 2], ['A', 'C', 3], ['C', 'D', 4], ['B', 'D', 5], ['D', 'E', 6], ['C', 'E', 7]];
const find = (par, x) => (par[x] === x ? x : find(par, par[x]));

export default {
  '2.5.7': {
    engine: 'drive',
    kind: 'Be the algorithm',
    title: 'Relax every road, round after round',
    goal: 'Run Bellman-Ford from S. Go through the roads in the listed order and decide for each one: does going through its start town improve the distance at its end? Keep doing rounds until a full round changes nothing.',
    prompt: 'Relax a road a → b with weight w: if dist[a] + w is smaller than dist[b], update dist[b].',
    hint: 'Infinity plus anything is still infinity. A negative road can lower a town that already has a distance.',
    win: 'A ends at 1 (S → B → A), even though the direct road gave 2 first. Round 2 changed nothing, so every distance is final. Dijkstra would have stopped at 2.',
    init: () => ({ dist: { S: 0, A: Infinity, B: Infinity, C: Infinity }, e: 0, round: 1, changed: false, finished: false }),
    actions: (s) => {
      const [a, b, w] = E7[s.e];
      const nd = s.dist[a] + w;
      return [{ id: 'improve', label: `improve ${b} to ${nd === Infinity ? '∞' : nd}` }, { id: 'keep', label: `keep ${b} at ${s.dist[b] === Infinity ? '∞' : s.dist[b]}` }];
    },
    correct: (s) => { const [a, b, w] = E7[s.e]; return s.dist[a] + w < s.dist[b] ? 'improve' : 'keep'; },
    apply: (s, id) => {
      const [a, b, w] = E7[s.e];
      const dist = id === 'improve' ? { ...s.dist, [b]: s.dist[a] + w } : s.dist;
      const changed = s.changed || id === 'improve';
      if (s.e < E7.length - 1) return { ...s, dist, e: s.e + 1, changed };
      return changed ? { dist, e: 0, round: s.round + 1, changed: false, finished: false } : { ...s, dist, finished: true };
    },
    done: (s) => (s.finished ? `final after round ${s.round}: S 0 · A ${s.dist.A} · B ${s.dist.B} · C ${s.dist.C}` : null),
    why: (s) => {
      const [a, b, w] = E7[s.e];
      const nd = s.dist[a] + w; const fmt = (x) => (x === Infinity ? '∞' : x);
      return nd < s.dist[b] ? `${fmt(s.dist[a])} + (${w}) = ${fmt(nd)} is smaller than ${fmt(s.dist[b])}.` : `${fmt(s.dist[a])} + (${w}) = ${fmt(nd)} is not smaller than ${fmt(s.dist[b])}.`;
    },
    status: (s) => `round ${s.round} · road ${s.e + 1} of ${E7.length}: ${E7[s.e][0]} → ${E7[s.e][1]} (${E7[s.e][2]})${s.changed ? ' · something changed this round' : ''}`,
    render: (s) => (
      <Graph nodes={G7} edges={E7} directed
        tags={Object.fromEntries(Object.entries(s.dist).map(([k, v]) => [k, v === Infinity ? '∞' : v]))}
        edgeMarks={s.finished ? {} : { [`${E7[s.e][0]}-${E7[s.e][1]}`]: 'next' }} />
    ),
  },
  '2.5.1': {
    engine: 'slots',
    kind: 'Fill the blanks',
    title: 'Write down the neighbours',
    goal: 'Complete the adjacency list for the drawn graph. Each key lists every node it shares a line with.',
    prompt: 'The lines have no arrows, so every edge appears in two lists.',
    hint: 'D touches three lines. E touches only one.',
    win: 'Adjacency list done. Finding a node’s neighbours is now one dict lookup, and the whole structure takes O(V + E) space.',
    outLabel: 'Check against the drawing',
    lines: ['adj = {', '    "A": [{a}],', '    "B": ["A", "D"],', '    "C": ["A", "D"],', '    "D": [{d}],', '    "E": [{e}],', '}'],
    slots: { a: ['"B"', '"B", "C"', '"B", "C", "D"'], d: ['"B", "C"', '"B", "C", "E"', '"E"'], e: ['"D"', '"D", "E"', '"A", "D"'] },
    solution: { a: '"B", "C"', d: '"B", "C", "E"', e: '"D"' },
    visual: () => <Graph nodes={G1} edges={E1} />,
    evaluate: (ch) => {
      const adj = adjOf(E1);
      let pass = 0;
      const rows = [['A', 'a'], ['D', 'd'], ['E', 'e']].map(([n, k]) => {
        const got = ch[k].replaceAll('"', '').split(', ').sort().join(',');
        const ok = got === adj[n].join(',');
        if (ok) pass += 1;
        return `${ok ? '✓' : '✗'} ${n}: ${ok ? `touches ${adj[n].join(', ')}` : 'count the lines touching it'}`;
      });
      return { output: rows.join('\n'), solved: pass === 3, tone: 'bad', note: `${pass} of 3 right.` };
    },
  },

  '2.5.2': {
    engine: 'drive',
    kind: 'Be the algorithm',
    title: 'Count the islands',
    goal: 'Run DFS to count connected groups. Click nodes in the order DFS visits them: neighbours alphabetically, as deep as possible. When a group is used up, start the next group at the first unvisited letter.',
    prompt: 'From the current node, go to its first unvisited neighbour. Stuck? Back up and try the next one.',
    hint: 'After C there is nowhere new to go, so DFS backs up to B, then to A, and takes A’s next neighbour, D.',
    win: 'Three groups: {A, B, C, D}, {E, F, G} and {H}. Each DFS start is a new component, and every node is visited once: O(V + E).',
    clickOnly: true,
    init: () => ({ k: 0 }),
    actions: () => [],
    correct: (s) => ORDER2[s.k][0],
    apply: (s) => ({ k: s.k + 1 }),
    done: (s) => (s.k === ORDER2.length ? `${ORDER2[ORDER2.length - 1][1]} components` : null),
    why: (s) => (ORDER2[s.k][1] !== (ORDER2[s.k - 1] || [])[1] ? 'This group is finished. Start a new one at the first unvisited letter.' : 'DFS goes to the first unvisited neighbour of the deepest node that still has one.'),
    status: (s) => `visited: ${ORDER2.slice(0, s.k).map(([v]) => v).join(' ') || 'nothing yet'} · groups started: ${s.k ? ORDER2[s.k - 1][1] : 0}`,
    render: (s, act) => <Graph nodes={G2} edges={E2} onPick={act} marks={Object.fromEntries(ORDER2.slice(0, s.k).map(([v]) => [v, 'done']))} tags={Object.fromEntries(ORDER2.slice(0, s.k).map(([v, c]) => [v, `#${c}`]))} />,
  },

  '2.5.3': {
    engine: 'drive',
    kind: 'Be the algorithm',
    title: 'Ripples through the maze',
    goal: 'BFS spreads out one step at a time from S. Click the cells in BFS order: every cell at distance 1, then every cell at distance 2, and so on, until the ripple reaches T.',
    prompt: 'Only cells next to the cells you already reached can be next. Finish a whole ring before starting the next.',
    hint: 'Count steps from S without walking through walls. Any cell with the smallest step count that is not lit yet is a good next click.',
    win: 'T is 7 steps from S, and BFS proved it: the first time the ripple touches a cell is along a shortest path.',
    clickOnly: true,
    init: () => ({ lit: ['0,0'] }),
    actions: () => [],
    correct: (s) => {
      const left = Object.keys(DIST).filter((k) => !s.lit.includes(k));
      const m = Math.min(...left.map((k) => DIST[k]));
      return left.filter((k) => DIST[k] === m);
    },
    apply: (s, id) => ({ lit: [...s.lit, id] }),
    done: (s) => (s.lit.includes(TARGET) ? `T reached at distance ${DIST[TARGET]}` : null),
    why: (s, id) => {
      if (s.lit.includes(id)) return 'Already reached.';
      if (!(id in DIST)) return 'That is a wall.';
      const left = Object.keys(DIST).filter((k) => !s.lit.includes(k));
      const m = Math.min(...left.map((k) => DIST[k]));
      return `That cell is ${DIST[id]} steps away. Finish all the cells at distance ${m} first.`;
    },
    status: (s) => `ring being explored: distance ${Math.max(...s.lit.map((k) => DIST[k]))}`,
    render: (s, act) => (
      <Grid onPick={act} cells={MAZE.map((row, r) => row.split('').map((ch, c) => {
        const k = `${r},${c}`;
        if (ch === '#') return { text: '', cls: 'is-wall' };
        const lit = s.lit.includes(k);
        return { id: k, text: ch === 'S' ? 'S' : ch === 'T' ? (lit ? DIST[k] : 'T') : lit ? DIST[k] : '', cls: lit ? 'is-lit' : ch === 'T' ? 'is-goal' : '' };
      }))} />
    ),
  },

  '2.5.4': {
    engine: 'drive',
    kind: 'Be the algorithm',
    title: 'Plan the semester',
    goal: 'An arrow means "take this first". Build a valid study order with Kahn’s algorithm: always pick a course whose prerequisites are all done (in-degree 0).',
    prompt: 'The number under each course counts the arrows still pointing at it. Only 0s are free to take.',
    hint: 'At the start only intro is free. After it, data and web both are, and either one is fine.',
    win: 'A valid order. Several orders can be right; Kahn’s algorithm finds one in O(V + E), and if it gets stuck, the graph has a cycle.',
    clickOnly: true,
    init: () => ({ done: [] }),
    actions: () => [],
    correct: (s) => Object.entries(indeg(s.done)).filter(([, d]) => d === 0).map(([v]) => v),
    apply: (s, id) => ({ done: [...s.done, id] }),
    done: (s) => (s.done.length === Object.keys(G4).length ? s.done.join(' → ') : null),
    why: (s, id) => (s.done.includes(id) ? 'Already taken.' : `${id} still has ${indeg(s.done)[id]} unfinished prerequisite${indeg(s.done)[id] === 1 ? '' : 's'}.`),
    status: (s) => `order so far: ${s.done.join(' → ') || 'nothing yet'}`,
    render: (s, act) => {
      const d = indeg(s.done);
      return <Graph nodes={G4} edges={E4} directed onPick={act} marks={Object.fromEntries(Object.keys(G4).map((v) => [v, s.done.includes(v) ? 'done' : d[v] === 0 ? 'pick' : '']))} tags={Object.fromEntries(Object.keys(d).map((v) => [v, `in ${d[v]}`]))} edgeMarks={Object.fromEntries(E4.filter(([a]) => s.done.includes(a)).map(([a, b]) => [`${a}-${b}`, 'off']))} />;
    },
  },

  '2.5.5': {
    engine: 'drive',
    kind: 'Be the algorithm',
    title: 'Shortest roads from S',
    goal: 'Run Dijkstra by hand. Each move, lock in the unvisited town with the smallest known distance; the roads out of it are relaxed for you.',
    prompt: 'The number under each town is the best distance found so far. The smallest unlocked one can never improve.',
    hint: 'A looks like 4 at first, but after locking B (1), the road B → A costs 1 + 2 = 3.',
    win: 'Distances S 0, B 1, A 3, C 4, D 7. Locking the closest town first is safe because all roads are non-negative.',
    clickOnly: true,
    init: () => ({ dist: { S: 0, A: Infinity, B: Infinity, C: Infinity, D: Infinity }, done: [] }),
    actions: () => [],
    correct: (s) => {
      const open = Object.keys(G5).filter((v) => !s.done.includes(v));
      const m = Math.min(...open.map((v) => s.dist[v]));
      return open.filter((v) => s.dist[v] === m);
    },
    apply: (s, id) => { const done = [...s.done, id]; return { done, dist: relax(s.dist, done, id) }; },
    done: (s) => (s.done.length === 5 ? Object.keys(G5).map((v) => `${v} ${s.dist[v]}`).join(' · ') : null),
    why: (s, id) => (s.done.includes(id) ? 'Already locked.' : `${id} is at ${fmt(s.dist[id])}, but another unlocked town is closer.`),
    status: (s) => `locked: ${s.done.join(', ') || 'none'}`,
    render: (s, act) => <Graph nodes={G5} edges={E5} onPick={act} marks={Object.fromEntries(Object.keys(G5).map((v) => [v, s.done.includes(v) ? 'done' : '']))} tags={Object.fromEntries(Object.keys(G5).map((v) => [v, fmt(s.dist[v])]))} />,
  },

  '2.5.6': {
    engine: 'drive',
    kind: 'Be the algorithm',
    title: 'Cheapest network',
    goal: 'Kruskal’s algorithm: go through the roads from cheapest to most expensive. Keep a road if it joins two separate groups; skip it if both ends are already connected.',
    prompt: 'Union-find answers "already connected?" by comparing the two ends’ group leaders.',
    hint: 'A–C costs 3, but A and C are already joined through B. That road would make a loop.',
    win: 'Total cost 1 + 2 + 4 + 6 = 13 with 4 roads for 5 towns. Skipping every loop-making road gives a minimum spanning tree.',
    init: () => ({ k: 0, par: { A: 'A', B: 'B', C: 'C', D: 'D', E: 'E' }, kept: [] }),
    actions: (s) => [{ id: 'keep', label: `keep ${E6[s.k][0]}–${E6[s.k][1]} (${E6[s.k][2]})` }, { id: 'skip', label: 'skip: makes a loop' }],
    correct: (s) => (find(s.par, E6[s.k][0]) === find(s.par, E6[s.k][1]) ? 'skip' : 'keep'),
    apply: (s, id) => {
      if (id === 'skip') return { ...s, k: s.k + 1 };
      const par = { ...s.par }; par[find(par, E6[s.k][1])] = find(par, E6[s.k][0]);
      return { k: s.k + 1, par, kept: [...s.kept, s.k] };
    },
    done: (s) => (s.k === E6.length ? `kept ${s.kept.length} roads, total ${s.kept.reduce((t, i) => t + E6[i][2], 0)}` : null),
    why: (s, id) => (id === 'keep' ? `${E6[s.k][0]} and ${E6[s.k][1]} are already in the same group. This road adds a loop.` : `${E6[s.k][0]} and ${E6[s.k][1]} are in different groups. This road joins them.`),
    status: (s) => (s.k < E6.length ? `next road ${E6[s.k][0]}–${E6[s.k][1]}, cost ${E6[s.k][2]}` : ''),
    render: (s) => <Graph nodes={G6} edges={E6} tags={Object.fromEntries(Object.keys(G6).map((v) => [v, `grp ${find(s.par, v)}`]))} edgeMarks={Object.fromEntries(E6.map(([a, b], i) => [`${a}-${b}`, s.kept.includes(i) ? 'on' : i < s.k ? 'off' : i === s.k ? 'next' : '']))} />,
  },
};
