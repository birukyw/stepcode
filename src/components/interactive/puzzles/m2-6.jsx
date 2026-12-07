import { Cells, Grid } from '../engines/Drive';

// Module 2.6 puzzles: Backtracking, greedy, 1D and 2D dynamic programming.

/* ---------- 2.6.5 subset sum, one row ---------- */
const SUB = [1, 5, 11, 5];
const SUB_T = 11;
const newReach = (s) => {
  const x = SUB[s.k];
  const out = [];
  for (let t = SUB_T; t >= x; t -= 1) if (s.reach.includes(t - x) && !s.reach.includes(t) && !s.added.includes(t)) out.push(t);
  return out;
};

/* ---------- 2.6.6 LCS table ---------- */
const LA = 'BAC';
const LB = 'ABC';
const LCS = (() => {
  const t = Array.from({ length: LA.length + 1 }, () => Array(LB.length + 1).fill(0));
  for (let i = 1; i <= LA.length; i += 1) for (let j = 1; j <= LB.length; j += 1) {
    t[i][j] = LA[i - 1] === LB[j - 1] ? t[i - 1][j - 1] + 1 : Math.max(t[i - 1][j], t[i][j - 1]);
  }
  return t;
})();
const LCELLS = [];
for (let i = 1; i <= LA.length; i += 1) for (let j = 1; j <= LB.length; j += 1) LCELLS.push([i, j]);

/* ---------- 2.6.1 four queens ---------- */
const N = 4;
const safe = (cols, r, c) => cols.every((q, i) => q !== c && Math.abs(q - c) !== Math.abs(i - r));
const firstSafe = (s) => { for (let c = s.start; c < N; c += 1) if (safe(s.cols, s.cols.length, c)) return c; return -1; };

/* ---------- 2.6.2 interval scheduling ---------- */
const TALKS = [[1, 3], [2, 5], [4, 6], [6, 8], [5, 9], [8, 10]]; // already sorted by end time
function Timeline({ s }) {
  return (
    <div className="timeline">
      {TALKS.map(([a, b], i) => (
        <div key={i} className="timeline__row">
          <span className={`timeline__bar ${s.taken.includes(i) ? 'is-on' : i < s.k ? 'is-off' : i === s.k ? 'is-now' : ''}`} style={{ marginLeft: `${(a / 10) * 100}%`, width: `${((b - a) / 10) * 100}%` }}>{a}–{b}</span>
        </div>
      ))}
      <div className="timeline__axis">{Array.from({ length: 11 }, (_, t) => <span key={t}>{t}</span>)}</div>
    </div>
  );
}

/* ---------- 2.6.3 coin change ---------- */
const COINS = [1, 3, 4];
const AMOUNT = 6;
const DP = [0];
const BEST = [null];
for (let i = 1; i <= AMOUNT; i += 1) {
  let best = Infinity; let coin = null;
  COINS.forEach((c) => { if (c <= i && DP[i - c] + 1 < best) { best = DP[i - c] + 1; coin = c; } });
  DP.push(best); BEST.push(coin);
}
const choices = (right, salt) => {
  const set = [right, right + 1, right > 1 ? right - 1 : right + 2].filter((v, i, a) => a.indexOf(v) === i);
  return salt % 2 ? set : [...set].reverse();
};

/* ---------- 2.6.4 grid paths ---------- */
const ROWS = 3; const COLS = 4;
const BLOCK = '1,1';
const PATHS = (() => {
  const t = Array.from({ length: ROWS }, () => Array(COLS).fill(0));
  for (let r = 0; r < ROWS; r += 1) for (let c = 0; c < COLS; c += 1) {
    if (`${r},${c}` === BLOCK) t[r][c] = 0;
    else if (r === 0 || c === 0) t[r][c] = 1;
    else t[r][c] = t[r - 1][c] + t[r][c - 1];
  }
  return t;
})();
const TODO = [];
for (let r = 1; r < ROWS; r += 1) for (let c = 1; c < COLS; c += 1) if (`${r},${c}` !== BLOCK) TODO.push([r, c]);

export default {
  '2.6.6': {
    engine: 'drive',
    kind: 'Be the table',
    title: 'Fill the LCS grid',
    goal: 'Fill the longest-common-subsequence table for BAC (rows) and ABC (columns), one cell at a time. The corner holds the answer.',
    prompt: 'Same letters? Take the diagonal (up-left) and add 1. Different letters? Take the bigger of up and left.',
    hint: 'Row 0 and column 0 are the empty prefix: always 0.',
    win: 'The corner says 2: BAC and ABC share a subsequence of length 2 (AC, or BC). Each cell took one look at its neighbours: O(n · m).',
    init: () => ({ k: 0 }),
    actions: (s) => {
      const [i, j] = LCELLS[s.k]; const v = LCS[i][j];
      const opts = [v, v + 1, Math.max(0, v - 1)].filter((x, n, a) => a.indexOf(x) === n);
      return ((i + j) % 2 ? opts : [...opts].reverse()).map((x) => ({ id: String(x), label: String(x) }));
    },
    correct: (s) => { const [i, j] = LCELLS[s.k]; return String(LCS[i][j]); },
    apply: (s) => ({ k: s.k + 1 }),
    done: (s) => (s.k === LCELLS.length ? `LCS length ${LCS[LA.length][LB.length]}` : null),
    why: (s) => {
      const [i, j] = LCELLS[s.k];
      return LA[i - 1] === LB[j - 1]
        ? `${LA[i - 1]} = ${LB[j - 1]}: diagonal ${LCS[i - 1][j - 1]} + 1.`
        : `${LA[i - 1]} ≠ ${LB[j - 1]}: the bigger of up (${LCS[i - 1][j]}) and left (${LCS[i][j - 1]}).`;
    },
    status: (s) => (s.k < LCELLS.length ? `cell: ${LA.slice(0, LCELLS[s.k][0])} vs ${LB.slice(0, LCELLS[s.k][1])}` : ''),
    render: (s) => {
      const filled = new Set(LCELLS.slice(0, s.k).map(([i, j]) => `${i},${j}`));
      const now = s.k < LCELLS.length ? LCELLS[s.k].join(',') : null;
      const head = [{ text: '' }, { text: '·', cls: 'is-given' }, ...LB.split('').map((c) => ({ text: c, cls: 'is-given' }))];
      const rows = Array.from({ length: LA.length + 1 }, (_, i) => [
        { text: i ? LA[i - 1] : '·', cls: 'is-given' },
        ...Array.from({ length: LB.length + 1 }, (_, j) => {
          if (i === 0 || j === 0) return { text: 0, cls: 'is-block' };
          const key = `${i},${j}`;
          if (key === now) return { text: '?', cls: 'is-now' };
          return filled.has(key) ? { text: LCS[i][j], cls: 'is-lit' } : { text: '' };
        }),
      ]);
      return <Grid cells={[head, ...rows]} />;
    },
  },
  '2.6.5': {
    engine: 'drive',
    kind: 'Be the table',
    title: 'Can it split in half?',
    goal: 'The numbers 1, 5, 11, 5 add up to 22. Can some of them make exactly 11? Lit cells are totals you can already make. For each number, click every new total it makes reachable, then move on to the next number.',
    prompt: 'A total t becomes reachable with x if t - x was reachable before this number. Each number may be used only once.',
    hint: 'Only use totals that were lit before this number arrived. That is why the code loops downwards.',
    win: '11 is reachable (1 + 5 + 5), so the list splits into [1, 5, 5] and [11]. One row of 12 cells did the work of trying all 16 subsets.',
    clickOnly: true,
    init: () => ({ k: 0, reach: [0], added: [] }),
    actions: () => [{ id: 'next', label: 'done with this number' }],
    correct: (s) => { const n = newReach(s); return n.length ? n.map((t) => `t${t}`) : 'next'; },
    apply: (s, id) => (id === 'next'
      ? { k: s.k + 1, reach: [...s.reach, ...s.added], added: [] }
      : { ...s, added: [...s.added, Number(id.slice(1))] }),
    done: (s) => (s.k === SUB.length ? (s.reach.includes(SUB_T) ? 'reach[11] is True' : 'reach[11] is False') : null),
    why: (s, id) => {
      if (id === 'next') return `Not yet: ${newReach(s).join(', ')} can still be made with ${SUB[s.k]}.`;
      const t = Number(id.slice(1)); const x = SUB[s.k];
      if (s.reach.includes(t) || s.added.includes(t)) return `${t} is already lit.`;
      return `${t} needs ${t - x} to have been reachable before this ${x}. It was not.`;
    },
    status: (s) => (s.k < SUB.length ? `number ${s.k + 1} of 4: x = ${SUB[s.k]} · new this round: ${s.added.join(', ') || 'none yet'}` : ''),
    render: (s, act) => (
      <Grid onPick={act} cells={[Array.from({ length: SUB_T + 1 }, (_, t) => ({
        id: `t${t}`, text: t,
        cls: s.reach.includes(t) ? 'is-lit' : s.added.includes(t) ? 'is-queen' : t === SUB_T ? 'is-goal' : '',
      }))]} />
    ),
  },
  '2.6.1': {
    engine: 'drive',
    kind: 'Be the algorithm',
    title: 'Four queens',
    goal: 'Place 4 queens so none share a row, column or diagonal. Fill one row at a time, trying columns left to right. When a row has no safe square, backtrack: lift the previous queen and try her next column.',
    prompt: 'Shaded squares in the current row are attacked. Take the leftmost safe square you have not tried yet.',
    hint: 'Stuck with no safe square? Press backtrack. The queen above moves one column right (or backtracks too).',
    win: 'Solved: columns 1, 3, 0, 2. Backtracking tried a choice, saw it was doomed, undid it and tried the next, without ever checking a full board that broke a rule early.',
    clickOnly: true,
    init: () => ({ cols: [], start: 0, backs: 0 }),
    actions: () => [{ id: 'back', label: '↩ backtrack' }],
    correct: (s) => { const c = firstSafe(s); return c < 0 ? 'back' : `q${c}`; },
    apply: (s, id) => {
      if (id === 'back') { const cols = s.cols.slice(0, -1); return { cols, start: s.cols[s.cols.length - 1] + 1, backs: s.backs + 1 }; }
      return { ...s, cols: [...s.cols, +id.slice(1)], start: 0 };
    },
    done: (s) => (s.cols.length === N ? `queens in columns ${s.cols.join(', ')} after ${s.backs} backtracks` : null),
    why: (s, id) => {
      const c = firstSafe(s);
      if (id === 'back') return `There is still a safe square in this row: column ${c}.`;
      const k = +id.slice(1);
      if (!safe(s.cols, s.cols.length, k)) return 'That square is attacked.';
      if (k < s.start) return `Column ${k} was already tried in this row. Keep going right.`;
      return c < 0 ? 'No square in this row works. Backtrack.' : `Try columns left to right: column ${c} comes first.`;
    },
    status: (s) => `row ${s.cols.length} · trying from column ${s.start} · backtracks ${s.backs}`,
    render: (s, act) => {
      const r = s.cols.length;
      return (
        <Grid onPick={act} cells={Array.from({ length: N }, (_, row) => Array.from({ length: N }, (_, c) => {
          if (s.cols[row] === c) return { text: '♛', cls: 'is-queen' };
          if (row !== r) return { text: '' };
          const ok = safe(s.cols, r, c);
          return { id: `q${c}`, text: '', cls: `is-now ${ok ? '' : 'is-hit'} ${c < s.start ? 'is-block' : ''}` };
        }))} />
      );
    },
  },

  '2.6.2': {
    engine: 'drive',
    kind: 'Be the algorithm',
    title: 'Fit the most talks',
    goal: 'One room, many talks. The talks are sorted by end time. Go down the list and take each talk that starts after the last one you took ends.',
    prompt: 'The earliest-ending talk leaves the most room for everything after it.',
    hint: 'A talk can start at the very moment the previous one ends (6–8 after 4–6 is fine).',
    win: 'Four talks: 1–3, 4–6, 6–8, 8–10. Picking the earliest finish never hurts, so the greedy choice is also the best one.',
    init: () => ({ k: 0, taken: [], end: -Infinity }),
    actions: (s) => [{ id: 'take', label: `take ${TALKS[s.k][0]}–${TALKS[s.k][1]}` }, { id: 'skip', label: 'skip: overlaps' }],
    correct: (s) => (TALKS[s.k][0] >= s.end ? 'take' : 'skip'),
    apply: (s, id) => (id === 'take' ? { k: s.k + 1, taken: [...s.taken, s.k], end: TALKS[s.k][1] } : { ...s, k: s.k + 1 }),
    done: (s) => (s.k === TALKS.length ? `${s.taken.length} talks: ${s.taken.map((i) => TALKS[i].join('–')).join(', ')}` : null),
    why: (s, id) => (id === 'take' ? `It starts at ${TALKS[s.k][0]}, before the last talk you took ends at ${s.end}.` : `It starts at ${TALKS[s.k][0]}, after ${s.end === -Infinity ? 'nothing' : s.end}. It fits.`),
    status: (s) => `room free from ${s.end === -Infinity ? 'the start' : s.end}`,
    render: (s) => <Timeline s={s} />,
  },

  '2.6.3': {
    engine: 'drive',
    kind: 'Be the table',
    title: 'Fewest coins for 6',
    goal: 'Coins are 1, 3 and 4. Fill dp[i] = the fewest coins that make i, from 1 up to 6. Each cell uses cells you already filled.',
    prompt: 'dp[i] = 1 + the smallest of dp[i - 1], dp[i - 3], dp[i - 4] (where those exist).',
    hint: 'For 6: dp[5] + 1 = 3, dp[3] + 1 = 2, dp[2] + 1 = 3. Take the smallest.',
    win: 'dp[6] = 2 (3 + 3). Greedy grabs the 4 first and needs 4 + 1 + 1 = 3 coins. The table checked every option once and kept the best.',
    init: () => ({ i: 1 }),
    actions: (s) => choices(DP[s.i], s.i).map((v) => ({ id: String(v), label: `dp[${s.i}] = ${v}` })),
    correct: (s) => String(DP[s.i]),
    apply: (s) => ({ i: s.i + 1 }),
    done: (s) => (s.i > AMOUNT ? `dp = [${DP.join(', ')}]` : null),
    why: (s) => `Check each coin: ${COINS.filter((c) => c <= s.i).map((c) => `dp[${s.i - c}] + 1 = ${DP[s.i - c] + 1}`).join(', ')}. Take the smallest.`,
    status: (s) => (s.i <= AMOUNT ? `filling dp[${s.i}]` : ''),
    render: (s) => <Cells values={DP.map((v, i) => (i < s.i ? v : '?'))} ptrs={s.i <= AMOUNT ? { i: s.i } : {}} below={BEST.map((c, i) => (i && i < s.i ? `+${c}` : ''))} labels={DP.map((_, i) => `${i}`)} />,
  },

  '2.6.4': {
    engine: 'drive',
    kind: 'Be the table',
    title: 'Count the routes',
    goal: 'A robot moves only right or down from the top-left corner and cannot enter the dark square. Fill in how many routes reach each square; the bottom-right number is the answer.',
    prompt: 'Every route into a square comes from above or from the left, so add those two numbers.',
    hint: 'The blocked square counts as 0 routes. The first row and column are all 1: there is only one way to go straight.',
    win: '4 routes. Each square was computed once from two neighbours: O(rows × cols) instead of listing every route.',
    init: () => ({ k: 0 }),
    actions: (s) => { const [r, c] = TODO[s.k]; return choices(PATHS[r][c], r + c).map((v) => ({ id: String(v), label: String(v) })); },
    correct: (s) => { const [r, c] = TODO[s.k]; return String(PATHS[r][c]); },
    apply: (s) => ({ k: s.k + 1 }),
    done: (s) => (s.k === TODO.length ? `${PATHS[ROWS - 1][COLS - 1]} routes to the corner` : null),
    why: (s) => { const [r, c] = TODO[s.k]; return `From above: ${PATHS[r - 1][c]}. From the left: ${PATHS[r][c - 1]}. Add them.`; },
    status: (s) => (s.k < TODO.length ? `square (row ${TODO[s.k][0]}, column ${TODO[s.k][1]})` : ''),
    render: (s) => {
      const filled = new Set(TODO.slice(0, s.k).map(([r, c]) => `${r},${c}`));
      const now = s.k < TODO.length ? TODO[s.k].join(',') : null;
      return (
        <Grid cells={PATHS.map((row, r) => row.map((v, c) => {
          const key = `${r},${c}`;
          if (key === BLOCK) return { text: '', cls: 'is-block' };
          if (r === 0 || c === 0) return { text: v, cls: 'is-given' };
          if (key === now) return { text: '?', cls: 'is-now' };
          return filled.has(key) ? { text: v, cls: 'is-lit' } : { text: '' };
        }))} />
      );
    },
  },
};
