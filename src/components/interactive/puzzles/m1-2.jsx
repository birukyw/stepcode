// Module 1.2 puzzles: Making Decisions.

const py = (v) => (v === true ? 'True' : v === false ? 'False' : String(v));

/* ---------- 1.2.1 Truth, Lies & Comparisons: the guest list ---------- */
const CMP = {
  '>': (a, b) => a > b, '>=': (a, b) => a >= b, '==': (a, b) => a === b, '<=': (a, b) => a <= b, '!=': (a, b) => a !== b,
};

/* ---------- 1.2.3 Multi-Way Decision Trees: order the grade ladder ---------- */
const LADDER = {
  a: { text: 'score >= 90:  grade = "A"', min: 90, grade: 'A' },
  b: { text: 'score >= 80:  grade = "B"', min: 80, grade: 'B' },
  c: { text: 'score >= 70:  grade = "C"', min: 70, grade: 'C' },
  e: { text: 'else:  grade = "F"', min: -Infinity, grade: 'F', isElse: true },
};
const STUDENTS = [95, 85, 72, 40, 90, 80];
const want = (s) => (s >= 90 ? 'A' : s >= 80 ? 'B' : s >= 70 ? 'C' : 'F');

function ladderRun(order) {
  const elseAt = order.indexOf('e');
  if (elseAt !== order.length - 1) {
    return { frames: [{ order, rows: [], error: 'SyntaxError: invalid syntax (else must be the last branch)' }], solved: false, message: 'Python refuses to run it: else catches everything, so it can only come last.' };
  }
  const frames = [{ order, rows: [], now: null }];
  const rows = [];
  STUDENTS.forEach((s) => {
    const hit = order.find((id) => s >= LADDER[id].min);
    const got = LADDER[hit].grade;
    rows.push({ s, got, ok: got === want(s) });
    frames.push({ order, rows: [...rows], now: hit });
  });
  const solved = rows.every((r) => r.ok);
  const bad = rows.find((r) => !r.ok);
  return {
    frames,
    solved,
    message: solved
      ? 'Every student got the right grade. Python takes the first branch that is True, so the strictest test goes first.'
      : `A ${bad.s} got "${bad.got}" instead of "${want(bad.s)}". Python stops at the first True branch: is a looser test sitting above a stricter one?`,
  };
}

function Ladder({ frame }) {
  return (
    <div className="ladder">
      <pre className="ladder__code">
        {frame.order.map((id, k) => {
          const c = LADDER[id];
          const kw = c.isElse ? '' : k === 0 ? 'if ' : 'elif ';
          return <span key={id} className={frame.now === id ? 'is-hit' : ''}>{kw}{c.text}{'\n'}</span>;
        })}
      </pre>
      {frame.error ? <p className="ladder__err">{frame.error}</p> : (
        <table className="stepper__vars ladder__rows">
          <thead><tr><th>score</th><th>got</th><th>want</th></tr></thead>
          <tbody>
            {STUDENTS.map((s, k) => {
              const r = frame.rows[k];
              return <tr key={k} className={r ? (r.ok ? 'is-ok' : 'is-bad') : ''}><td>{s}</td><td>{r ? r.got : ''}</td><td>{want(s)}</td></tr>;
            })}
          </tbody>
        </table>
      )}
    </div>
  );
}

/* ---------- 1.2.4 Combining Logic Gates: the office door ---------- */
const BOOLS = [false, true];
const DOOR_ROWS = BOOLS.flatMap((badge) => BOOLS.flatMap((lockdown) => BOOLS.map((admin) => ({ badge, lockdown, admin }))));
const doorWant = ({ badge, lockdown, admin }) => (badge && !lockdown) || admin;

export default {
  '1.2.1': {
    engine: 'slots',
    kind: 'Fill the blanks',
    title: 'The guest list',
    goal: 'The door app should mark adults (18 or older) and check whether the guest is Ada. Pick the operators so all three guests get the right answer.',
    prompt: 'Each comparison asks a yes/no question and gives back True or False.',
    hint: '18 is old enough, so the check must include 18 itself. And one = stores a value; two == ask a question.',
    win: 'Right on every guest. >= includes the boundary, and == compares while = assigns.',
    outLabel: 'print(adult, on_list) for each guest',
    lines: ['age = int(input("Age: "))', 'name = input("Name: ")', 'adult = age {a} 18', 'on_list = name {b} "Ada"', 'print(adult, on_list)'],
    slots: { a: ['>', '>=', '==', '<='], b: ['==', '=', '!='] },
    solution: { a: '>=', b: '==' },
    evaluate: (ch) => {
      const guests = [[17, 'Ada', 'False True'], [18, 'Bob', 'True False'], [30, 'Ada', 'True True']];
      let pass = 0;
      const rows = guests.map(([age, name, wanted]) => {
        const adult = CMP[ch.a](age, 18);
        // `on_list = name = "Ada"` is legal Python: a chained assignment that stores "Ada" in both names.
        const onList = ch.b === '=' ? 'Ada' : CMP[ch.b](name, 'Ada');
        const got = `${py(adult)} ${py(onList)}`;
        const ok = got === wanted;
        if (ok) pass += 1;
        return `${ok ? '✓' : '✗'} ${age}, ${name} → ${got}${ok ? '' : `   (want ${wanted})`}`;
      });
      const note = ch.b === '='
        ? 'With one =, the line becomes on_list = name = "Ada": it stores "Ada" instead of asking a question.'
        : `${pass} of 3 guests correct.`;
      return { output: rows.join('\n'), solved: pass === 3, tone: pass === 3 ? 'good' : 'bad', note };
    },
  },

  '1.2.2': {
    engine: 'stepper',
    kind: 'Step through',
    title: 'Which road does Python take?',
    goal: 'Step through the thermostat program. Before each marked step, predict what Python does next.',
    prompt: 'Only one of the two blocks runs. Python checks the condition once and picks a road.',
    hint: 'When the if block finishes, Python jumps over the whole else block.',
    win: 'Exactly. One condition, one road, and the line after the if/else always runs.',
    code: ['temp = 31', 'if temp > 30:', '    print("Fan on")', 'else:', '    print("Fan off")', 'print("Check done")'],
    varOrder: ['temp', 'temp > 30'],
    steps: [
      { line: 0, vars: { temp: 31 }, out: '', note: 'temp now points at 31.' },
      { line: 1, vars: { temp: 31, 'temp > 30': true }, out: '', ask: { q: 'What is temp > 30 right now?', options: ['True', 'False'], answer: 0, hides: 'temp > 30', explain: '31 > 30 is True, so Python enters the if block.' } },
      { line: 2, vars: { temp: 31, 'temp > 30': true }, out: 'Fan on' },
      { line: 5, vars: { temp: 31, 'temp > 30': true }, out: 'Fan on\nCheck done', ask: { q: 'The if block is done. Which line runs next?', options: ['line 4: else:', 'line 5: print("Fan off")', 'line 6: print("Check done")'], answer: 2, hidesOut: true, explain: 'The else block is skipped completely. Python continues with the first line after the if/else.' } },
    ],
  },

  '1.2.3': {
    engine: 'reorder',
    kind: 'Reorder the branches',
    title: 'Fix the grade ladder',
    goal: 'Put the branches in an order that gives all six students the right grade. The first card becomes if, the rest become elif.',
    prompt: 'Run it and watch which branch each score lands in.',
    hint: 'A 95 is also >= 70. If the 70 test comes first, it wins. Put the strictest test on top.',
    win: 'Sorted! In an if/elif chain only the first True branch runs, so order is part of the logic.',
    runLabel: '▶ Grade them',
    frameMs: 520,
    cards: Object.entries(LADDER).map(([id, c]) => ({ id, text: c.text })),
    order: ['c', 'a', 'b', 'e'],
    solution: ['a', 'b', 'c', 'e'],
    simulate: ladderRun,
    render: (frame) => <Ladder frame={frame} />,
  },

  '1.2.4': {
    engine: 'slots',
    kind: 'Logic gates',
    title: 'Wire the office door',
    goal: 'The door should open for anyone with a badge when there is no lockdown, and for an admin at any time. Fill the blanks so all 8 rows of the truth table match.',
    prompt: 'and needs both sides True. or needs at least one. not flips a value.',
    hint: 'Badge holders need two things at once (badge and no lockdown). Admins skip all of that, so they join with or.',
    win: 'All 8 rows match. (badge and not lockdown) or admin is the rule, written as code.',
    outLabel: 'Truth table: badge lockdown admin → opens',
    lines: ['opens = (badge {a} {n}(lockdown)) {b} admin'],
    slots: { a: ['and', 'or'], n: ['not', 'bool'], b: ['and', 'or'] },
    solution: { a: 'and', n: 'not', b: 'or' },
    evaluate: (ch) => {
      const op = (x, o, y) => (o === 'and' ? x && y : x || y);
      let pass = 0;
      const rows = DOOR_ROWS.map((r) => {
        const inner = ch.n === 'not' ? !r.lockdown : r.lockdown;
        const got = op(op(r.badge, ch.a, inner), ch.b, r.admin);
        const ok = got === doorWant(r);
        if (ok) pass += 1;
        const cell = (v) => py(v).padEnd(6);
        return `${ok ? '✓' : '✗'} ${cell(r.badge)} ${cell(r.lockdown)} ${cell(r.admin)}→ ${py(got)}${ok ? '' : ` (want ${py(doorWant(r))})`}`;
      });
      return { output: rows.join('\n'), solved: pass === 8, tone: pass === 8 ? 'good' : pass >= 6 ? 'warn' : 'bad', note: `${pass} of 8 rows match.` };
    },
  },

  '1.2.5': {
    engine: 'stepper',
    kind: 'Step through',
    title: 'Lazy and, generous or',
    goal: 'Step through the program and predict each result. Watch for where Python stops early.',
    prompt: 'and stops at the first falsy value. or stops at the first truthy value.',
    hint: 'Empty lists, empty strings and 0 are all falsy.',
    win: 'Nice. Short-circuiting protects items[0] from crashing, and or hands back an operand, not True or False.',
    code: [
      'items = []',
      'if len(items) > 0 and items[0] == "key":',
      '    print("first item is the key")',
      'name = "" or "Guest"',
      'print(name)',
      'count = 0',
      'print(count or "none")',
    ],
    varOrder: ['items', 'name', 'count'],
    steps: [
      { line: 0, vars: { items: '[]' }, out: '' },
      { line: 1, vars: { items: '[]' }, out: '', ask: { q: 'len(items) > 0 is False. Does Python evaluate items[0] == "key"?', options: ['Yes, and it crashes with IndexError', 'No, and stops at the first False'], answer: 1, explain: 'False and anything is False, so Python never looks at the right side. That is why the length check goes first.' } },
      { line: 3, vars: { items: '[]', name: "'Guest'" }, out: '', ask: { q: 'What does name point at?', options: ["''", "'Guest'", 'True'], answer: 1, hides: 'name', explain: "'' is falsy, so or moves on and returns its right side, 'Guest'." } },
      { line: 4, vars: { items: '[]', name: "'Guest'" }, out: 'Guest' },
      { line: 5, vars: { items: '[]', name: "'Guest'", count: 0 }, out: 'Guest' },
      { line: 6, vars: { items: '[]', name: "'Guest'", count: 0 }, out: 'Guest\nnone', ask: { q: 'What does the last line print?', options: ['0', 'none', 'False'], answer: 1, hidesOut: true, explain: '0 is falsy, so or returns "none". Careful: when 0 is a real answer, use count if count is not None else "none".' } },
    ],
  },
};
