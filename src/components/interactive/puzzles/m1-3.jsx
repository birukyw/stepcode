// Module 1.3 puzzles: Loops.

/* ---------- 1.3.2 range: light the right fence posts ---------- */
const pyRange = (a, b, c) => {
  const out = [];
  if (c === 0) return out;
  for (let i = a; c > 0 ? i < b : i > b; i += c) out.push(i);
  return out;
};
const POST_TARGET = [2, 4, 6, 8, 10];

function Posts({ lit }) {
  return (
    <div className="posts" aria-label="Number line from 0 to 12">
      {Array.from({ length: 13 }, (_, n) => (
        <span key={n} className={`posts__post ${lit.includes(n) ? 'is-lit' : ''} ${POST_TARGET.includes(n) ? 'is-target' : ''}`}>
          <i />{n}
        </span>
      ))}
    </div>
  );
}

/* ---------- 1.3.5 nested loops: draw the staircase ---------- */
const STAIRS_TARGET = ['*', '**', '***', '****'];

function stairs(ch) {
  const lines = [];
  for (let row = 1; row < 5; row += 1) {
    let n;
    if (ch.a === 'row') n = row;
    else if (ch.a === 'row + 1') n = row + 1;
    else if (ch.a === '4') n = 4;
    else return { lines, error: "NameError: name 'col' is not defined" };
    let s = '';
    for (let col = 0; col < n; col += 1) s += ch.b === '"*"' ? '*' : ch.b === 'row' ? String(row) : String(col);
    lines.push(s);
  }
  return { lines };
}

function Pixels({ lines }) {
  return (
    <div className="pixgrid" aria-hidden="true">
      {Array.from({ length: 4 }, (_, r) => (
        <div key={r} className="pixgrid__row">
          {Array.from({ length: 5 }, (_, c) => {
            const ch = lines[r]?.[c];
            const want = c < r + 1;
            return <span key={c} className={`pixgrid__cell ${ch ? 'is-on' : ''} ${want ? 'is-want' : ''}`}>{ch && ch !== '*' ? ch : ''}</span>;
          })}
        </div>
      ))}
    </div>
  );
}

export default {
  '1.3.1': {
    engine: 'stepper',
    kind: 'Step through',
    title: 'The landing burn',
    goal: 'The lander burns 4 units of fuel per loop until the tank is empty. Step through and predict when the loop stops and what fuel ends at.',
    prompt: 'A while loop checks its condition before every pass, never in the middle of one.',
    hint: 'The check fuel > 0 only happens at the top. Inside the body, fuel can drop below zero.',
    win: 'Right. The condition is checked at the top of each pass, so the last pass can overshoot to -2.',
    code: ['fuel = 10', 'while fuel > 0:', '    fuel = fuel - 4', '    print("burn", fuel)', 'print("landed with", fuel)'],
    varOrder: ['fuel', 'fuel > 0'],
    steps: [
      { line: 0, vars: { fuel: 10 }, out: '' },
      { line: 1, vars: { fuel: 10, 'fuel > 0': true }, out: '', note: '10 > 0 is True: enter the loop.' },
      { line: 2, vars: { fuel: 6, 'fuel > 0': true }, out: '' },
      { line: 3, vars: { fuel: 6, 'fuel > 0': true }, out: 'burn 6' },
      { line: 1, vars: { fuel: 6, 'fuel > 0': true }, out: 'burn 6', note: 'Back to the top. 6 > 0, so go again.' },
      { line: 2, vars: { fuel: 2, 'fuel > 0': true }, out: 'burn 6', ask: { q: 'What is fuel after this line?', options: ['2', '4', '6'], answer: 0, hides: 'fuel', explain: '6 - 4 is 2.' } },
      { line: 3, vars: { fuel: 2, 'fuel > 0': true }, out: 'burn 6\nburn 2' },
      { line: 1, vars: { fuel: 2, 'fuel > 0': true }, out: 'burn 6\nburn 2', ask: { q: 'fuel is 2. Does the loop run again?', options: ['Yes, 2 > 0 is True', 'No, there is not enough fuel for a full burn'], answer: 0, hides: 'fuel > 0', explain: 'Python only checks fuel > 0. It does not know a burn needs 4.' } },
      { line: 2, vars: { fuel: -2, 'fuel > 0': true }, out: 'burn 6\nburn 2' },
      { line: 3, vars: { fuel: -2, 'fuel > 0': true }, out: 'burn 6\nburn 2\nburn -2' },
      { line: 1, vars: { fuel: -2, 'fuel > 0': false }, out: 'burn 6\nburn 2\nburn -2', note: '-2 > 0 is False: the loop ends.' },
      { line: 4, vars: { fuel: -2, 'fuel > 0': false }, out: 'burn 6\nburn 2\nburn -2\nlanded with -2', ask: { q: 'What does the last line print?', options: ['landed with 0', 'landed with 2', 'landed with -2'], answer: 2, hidesOut: true, explain: 'The body finished its last pass at -2 before the check failed.' } },
    ],
  },

  '1.3.2': {
    engine: 'slots',
    kind: 'Fill the blanks',
    title: 'Light the fence posts',
    goal: 'Light exactly the posts 2, 4, 6, 8 and 10 on the number line. Choose start, stop and step for range().',
    prompt: 'range(start, stop, step) starts at start, jumps by step, and stops before it reaches stop.',
    hint: 'stop is never included. To include 10, stop has to be bigger than 10.',
    win: 'Lit! The stop value is a fence the loop never reaches, so range(2, 11, 2) ends at 10.',
    outLabel: 'Output',
    lines: ['for i in range({a}, {b}, {c}):', '    print(i, end=" ")'],
    slots: { a: ['0', '1', '2'], b: ['10', '11', '12'], c: ['1', '2', '3'] },
    solution: { a: '2', b: '11', c: '2' },
    visual: (ch) => <Posts lit={ch.a && ch.b && ch.c ? pyRange(+ch.a, +ch.b, +ch.c) : []} />,
    evaluate: (ch) => {
      const got = pyRange(+ch.a, +ch.b, +ch.c);
      const solved = got.join() === POST_TARGET.join();
      const missing = POST_TARGET.filter((n) => !got.includes(n));
      const extra = got.filter((n) => !POST_TARGET.includes(n));
      const note = solved ? '' : [missing.length && `missing ${missing.join(', ')}`, extra.length && `extra ${extra.join(', ')}`].filter(Boolean).join('; ');
      return { output: got.join(' '), solved, tone: 'bad', note };
    },
  },

  '1.3.3': {
    engine: 'stepper',
    kind: 'Spot the bug',
    title: 'The shrinking receipt',
    goal: 'This program should add up three prices and print 20, but it prints 9. Step through, watch total, and find the line that ruins it.',
    prompt: 'Keep an eye on total at the start of every pass.',
    hint: 'Look at what happens to total at the top of every pass.',
    win: 'Found it. An accumulator starts once, before the loop. Inside the loop it gets reset on every pass.',
    code: ['prices = [4, 7, 9]', 'for p in prices:', '    total = 0', '    total = total + p', 'print(total)'],
    varOrder: ['p', 'total'],
    steps: [
      { line: 0, vars: {}, out: '' },
      { line: 1, vars: { p: 4 }, out: '' },
      { line: 2, vars: { p: 4, total: 0 }, out: '' },
      { line: 3, vars: { p: 4, total: 4 }, out: '' },
      { line: 1, vars: { p: 7, total: 4 }, out: '' },
      { line: 2, vars: { p: 7, total: 0 }, out: '', ask: { q: 'Line 3 runs again. What is total now?', options: ['4', '0', '11'], answer: 1, hides: 'total', explain: 'total = 0 is inside the loop, so it wipes the running total on every pass.' } },
      { line: 3, vars: { p: 7, total: 7 }, out: '' },
      { line: 1, vars: { p: 9, total: 7 }, out: '' },
      { line: 2, vars: { p: 9, total: 0 }, out: '' },
      { line: 3, vars: { p: 9, total: 9 }, out: '' },
      { line: 4, vars: { p: 9, total: 9 }, out: '9', ask: { q: 'How do you fix it?', options: ['Move total = 0 above the for line', 'Change total + p to p + total', 'Print inside the loop'], answer: 0, explain: 'Start the total once, before the loop. Then each pass adds to it: 4, 11, 20.' } },
    ],
  },

  '1.3.4': {
    engine: 'slots',
    kind: 'Fill the blanks',
    title: 'The sensor log',
    goal: 'Print the readings in order, but skip any 0 (a glitch), and stop completely at the first negative number (the sensor broke).',
    prompt: 'continue skips the rest of this pass. break leaves the loop for good. pass does nothing at all.',
    hint: 'After a glitch, the loop should keep going with the next reading. After a broken reading, nothing else should print.',
    win: 'Clean log: 3, 5. continue skipped the 0 and break stopped at -1, so 8 never printed.',
    outLabel: 'Output',
    lines: ['readings = [3, 0, 5, -1, 8]', 'for r in readings:', '    if r == 0:', '        {a}', '    if r < 0:', '        {b}', '    print(r)'],
    slots: { a: ['break', 'continue', 'pass'], b: ['break', 'continue', 'pass'] },
    solution: { a: 'continue', b: 'break' },
    evaluate: (ch) => {
      const out = [];
      for (const r of [3, 0, 5, -1, 8]) {
        if (r === 0) { if (ch.a === 'break') break; if (ch.a === 'continue') continue; }
        if (r < 0) { if (ch.b === 'break') break; if (ch.b === 'continue') continue; }
        out.push(r);
      }
      const solved = out.join() === '3,5';
      return { output: out.join('\n') || '(nothing)', solved, tone: 'bad', note: solved ? '' : 'Wanted 3 and 5 only.' };
    },
  },

  '1.3.5': {
    engine: 'slots',
    kind: 'Fill the blanks',
    title: 'Draw the staircase',
    goal: 'Draw a staircase of stars: 1 star on the first row, 2 on the next, up to 4.',
    prompt: 'The outer loop picks the row. The inner loop draws that row, so its length can depend on row.',
    hint: 'Row 1 needs 1 star, row 4 needs 4. Which value already counts 1, 2, 3, 4?',
    win: 'A staircase. The inner loop ran row times, so each row is one longer than the last.',
    outLabel: 'Output',
    lines: ['for row in range(1, 5):', '    for col in range({a}):', '        print({b}, end="")', '    print()'],
    slots: { a: ['4', 'row', 'row + 1', 'col'], b: ['"*"', 'row', 'col'] },
    solution: { a: 'row', b: '"*"' },
    visual: (ch) => <Pixels lines={ch.a && ch.b ? stairs(ch).lines : []} />,
    evaluate: (ch) => {
      const { lines, error } = stairs(ch);
      if (error) return { output: error, solved: false, tone: 'bad', note: 'col does not exist yet when range() is first called.' };
      const solved = lines.join('\n') === STAIRS_TARGET.join('\n');
      return { output: lines.join('\n'), solved, tone: 'bad', note: solved ? '' : 'Compare each row with the outline.' };
    },
  },
};
