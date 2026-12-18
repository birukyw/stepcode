// Learn Web, module w2-6: TRY THIS configs (see registry.js).

export default {
  'w2.6.1': {
    engine: 'slots',
    kind: 'Phone check',
    title: 'The viewport tag',
    goal: 'A phone must use its real screen width, not pretend to be a 980px desktop.',
    prompt: 'The meta tag has a name and a content value.',
    hint: 'name="viewport" and content="width=device-width, initial-scale=1".',
    win: 'The viewport tag with width=device-width makes the page use the phone\'s real width.',
    outLabel: 'On a phone',
    lines: ['<meta name="{n}" content="{c}">'],
    slots: { n: ['viewport', 'description'], c: ['width=device-width, initial-scale=1', 'width=980', 'utf-8'] },
    solution: { n: 'viewport', c: 'width=device-width, initial-scale=1' },
    evaluate: (ch) => {
      let output;
      if (ch.n !== 'viewport') output = 'The browser ignores it: the phone shows a tiny 980px page.';
      else if (ch.c === 'width=980') output = 'The page is fixed at 980px: the phone shrinks it, text is tiny.';
      else if (ch.c === 'utf-8') output = 'Not a viewport value: the phone shows a tiny 980px page.';
      else output = 'The page is 360px wide, like the screen. Text is readable.';
      const solved = ch.n === 'viewport' && ch.c === 'width=device-width, initial-scale=1';
      return { output, solved, note: solved ? 'Phone-sized page.' : 'Still a tiny desktop page.', tone: solved ? 'good' : 'mid' };
    },
  },
  'w2.6.2': {
    engine: 'slots',
    kind: 'Pick the condition',
    title: 'A row from 600px up',
    goal: 'The menu is a column on phones and must turn into a row on screens 600px wide and wider.',
    prompt: 'Mobile first: the query says "from this width up".',
    hint: 'min-width means this wide or wider. 600px is the breakpoint.',
    win: '@media (min-width: 600px) adds the row layout from 600px up; phones keep the column.',
    outLabel: 'Menu layout',
    lines: ['@media ({p}: {v}) {', '  .menu { flex-direction: row; }', '}'],
    slots: { p: ['min-width', 'max-width'], v: ['600px', '300px'] },
    solution: { p: 'min-width', v: '600px' },
    evaluate: (ch) => {
      const w = [360, 800];
      const on = (x) => (ch.p === 'min-width' ? x >= parseInt(ch.v, 10) : x <= parseInt(ch.v, 10));
      const out = w.map((x) => `${x}px screen: ${on(x) ? 'row' : 'column'}`).join('\n');
      const solved = ch.p === 'min-width' && ch.v === '600px';
      return { output: out, solved, note: solved ? 'Column on the phone, row on the laptop.' : 'Not column on the phone and row on the laptop.', tone: solved ? 'good' : 'mid' };
    },
  },
  'w2.6.3': {
    engine: 'slots',
    kind: 'Do the sum',
    title: 'A fluid heading',
    goal: 'The heading must never be smaller than 1.5rem or bigger than 2.5rem, and grow with the screen in between.',
    prompt: 'clamp(smallest, grows-with-screen, biggest). 1rem is 16px.',
    hint: 'min 1.5rem, preferred 5vw, max 2.5rem.',
    win: 'clamp(1.5rem, 5vw, 2.5rem): 24px on a phone, 40px on a big screen, smooth in between.',
    outLabel: 'Heading size',
    lines: ['h1 {', '  font-size: clamp({a}, {b}, {c});', '}'],
    slots: { a: ['1rem', '1.5rem', '3rem'], b: ['5vw', '30px'], c: ['1rem', '2.5rem'] },
    solution: { a: '1.5rem', b: '5vw', c: '2.5rem' },
    evaluate: (ch) => {
      const px = (s, w) => (s.endsWith('vw') ? (parseFloat(s) * w) / 100 : s.endsWith('rem') ? parseFloat(s) * 16 : parseFloat(s));
      const size = (w) => Math.max(px(ch.a, w), Math.min(px(ch.b, w), px(ch.c, w)));
      const out = [320, 600, 1200].map((w) => `${w}px screen: ${Math.round(size(w))}px`).join('\n');
      const solved = ch.a === '1.5rem' && ch.b === '5vw' && ch.c === '2.5rem';
      return { output: out, solved, note: solved ? 'Between 24px and 40px, growing with the screen.' : 'Not 24px on phones, 40px on big screens.', tone: solved ? 'good' : 'mid' };
    },
  },
  'w2.6.4': {
    engine: 'slots',
    kind: 'Make it glide',
    title: 'A card that lifts',
    goal: 'On hover the card must rise 4px in a quick, smooth 0.2 seconds.',
    prompt: 'Which property glides, how long, and which way is up (negative Y).',
    hint: 'transition: transform 0.2s; translateY(-4px) moves it up.',
    win: 'transform 0.2s with translateY(-4px): a quick, smooth lift of 4px.',
    outLabel: 'On hover',
    lines: ['.card { transition: {p} {d} ease; }', '.card:hover { transform: {t}; }'],
    slots: { p: ['transform', 'color'], d: ['0.2s', '5s'], t: ['translateY(-4px)', 'translateY(4px)', 'scale(0)'] },
    solution: { p: 'transform', d: '0.2s', t: 'translateY(-4px)' },
    evaluate: (ch) => {
      const lines = [];
      if (ch.t === 'translateY(-4px)') lines.push('The card rises 4px.');
      else if (ch.t === 'translateY(4px)') lines.push('The card sinks 4px: wrong way.');
      else lines.push('The card shrinks to nothing.');
      lines.push(ch.p === 'transform' ? (ch.d === '0.2s' ? 'It glides smoothly in 0.2s.' : 'It glides, but takes 5 seconds: far too slow.') : 'Only colour glides: the movement jumps.');
      const solved = ch.p === 'transform' && ch.d === '0.2s' && ch.t === 'translateY(-4px)';
      return { output: lines.join('\n'), solved, note: solved ? 'A smooth, quick lift.' : 'Not the lift you wanted.', tone: solved ? 'good' : 'mid' };
    },
  },
  'w2.6.5': {
    engine: 'slots',
    kind: 'Play it',
    title: 'A pulsing dot',
    goal: 'The dot must pulse forever, one beat per second. The pulse keyframes exist already.',
    prompt: 'animation: name duration timing count.',
    hint: 'The keyframes are called pulse. 1s per cycle, repeated infinite times.',
    win: 'pulse 1s ease infinite plays the pulse again and again, one beat per second.',
    outLabel: 'What the dot does',
    lines: ['@keyframes pulse { 50% { transform: scale(1.3); } }', '.dot { animation: {n} {d} ease {i}; }'],
    slots: { n: ['pulse', 'spin'], d: ['1s', '0s'], i: ['infinite', '1'] },
    solution: { n: 'pulse', d: '1s', i: 'infinite' },
    evaluate: (ch) => {
      let output;
      if (ch.n !== 'pulse') output = 'No keyframes called ' + ch.n + ': nothing happens.';
      else if (ch.d === '0s') output = 'A duration of 0s: it finishes instantly, nothing to see.';
      else if (ch.i === '1') output = 'The dot pulses once, then stops.';
      else output = 'The dot pulses, again and again, once a second.';
      const solved = ch.n === 'pulse' && ch.d === '1s' && ch.i === 'infinite';
      return { output, solved, note: solved ? 'A steady pulse.' : 'Not a steady pulse yet.', tone: solved ? 'good' : 'mid' };
    },
  },
  'w2.6.6': {
    engine: 'slots',
    kind: 'Name it, use it',
    title: 'Define and use a variable',
    goal: 'The button must take its colour from a variable called --brand.',
    prompt: 'A variable name starts with two dashes, and you read it with var().',
    hint: 'Define --brand. Use var(--brand).',
    win: '--brand defines it, var(--brand) uses it.',
    outLabel: 'The button',
    lines: [':root {', '  {n}: teal;', '}', '.btn { background: {u}; }'],
    slots: { n: ['--brand', 'brand'], u: ['--brand', 'var(--brand)', 'var(brand)'] },
    solution: { n: '--brand', u: 'var(--brand)' },
    evaluate: (ch) => {
      let output;
      if (ch.n !== '--brand') output = 'brand: teal is not a variable (no two dashes): nothing is defined.';
      else if (ch.u === '--brand') output = 'background: --brand is not a colour: without var() the rule is ignored.';
      else if (ch.u === 'var(brand)') output = 'var(brand) looks for a variable named brand, which does not exist.';
      else output = 'The button is teal.';
      const solved = ch.n === '--brand' && ch.u === 'var(--brand)';
      return { output, solved, note: solved ? 'Teal, from the variable.' : 'The button has no colour yet.', tone: solved ? 'good' : 'mid' };
    },
  },
  'w2.6.7': {
    engine: 'slots',
    kind: 'Find the bug',
    title: 'Why does nothing happen?',
    goal: 'The card should be wheat and the heading brown. The HTML is <h2 class="title">. Fix both mistakes.',
    prompt: 'Look for a misspelt property and a selector that matches nothing.',
    hint: 'The property is background. The class in the HTML is title.',
    win: 'background (spelled right) and .title (matching the HTML) both work.',
    outLabel: 'What the browser does',
    lines: ['.card {', '  {p}: wheat;', '}', '{s} { color: brown; }'],
    slots: { p: ['backgroud', 'background'], s: ['.titel', '.title'] },
    solution: { p: 'background', s: '.title' },
    evaluate: (ch) => {
      const a = ch.p === 'background' ? 'The card is wheat.' : 'backgroud is not a property: ignored, the card stays plain.';
      const b = ch.s === '.title' ? 'The heading is brown.' : 'No element has class titel: the rule matches nothing.';
      const solved = ch.p === 'background' && ch.s === '.title';
      return { output: a + '\n' + b, solved, note: solved ? 'Both bugs fixed.' : 'Still a silent bug.', tone: solved ? 'good' : 'mid' };
    },
  },
};
