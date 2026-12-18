// Learn Web, module w2-5: TRY THIS configs (see registry.js).

export default {
  'w2.5.1': {
    engine: 'slots',
    kind: 'Switch it on',
    title: 'Three equal columns',
    goal: 'Six tiles must sit in three equal columns, two rows of three. Switch on the right layout and describe the columns.',
    prompt: 'Grid is switched on at the parent; fr shares the leftover space.',
    hint: 'display: grid, and three 1fr values give three equal columns.',
    win: 'display: grid makes the container; 1fr 1fr 1fr gives three equal columns, and the rows appear by themselves.',
    outLabel: 'What you see',
    lines: ['.gallery {', '  display: {d};', '  grid-template-columns: {c};', '}'],
    slots: { d: ['block', 'flex', 'grid'], c: ['1fr', '1fr 1fr 1fr', '100px'] },
    solution: { d: 'grid', c: '1fr 1fr 1fr' },
    evaluate: (ch) => {
      const solved = ch.d === 'grid' && ch.c === '1fr 1fr 1fr';
      let output;
      if (ch.d !== 'grid') output = 'No grid: grid-template-columns is ignored and the tiles do not form columns.';
      else if (ch.c === '1fr') output = 'One column: the six tiles stack.';
      else if (ch.c === '100px') output = 'One narrow column of 100px: the six tiles stack.';
      else output = 'Row 1: Buna | Tea | Honey cake\nRow 2: Sambusa | Juice | Water';
      return { output, solved, note: solved ? 'Three equal columns, two rows.' : 'Not three columns yet.', tone: solved ? 'good' : 'mid' };
    },
  },
  'w2.5.2': {
    engine: 'slots',
    kind: 'Do the sum',
    title: 'Four columns that share the width',
    goal: 'A 800px grid needs four equal columns that share all the width, with no repeated typing.',
    prompt: 'repeat(count, size): how many columns, and how wide?',
    hint: 'Four columns, each 1fr, so repeat(4, 1fr).',
    win: 'repeat(4, 1fr) is 1fr 1fr 1fr 1fr: four columns of 200px in 800px.',
    outLabel: 'Column widths',
    lines: ['.menu-grid {', '  display: grid;', '  grid-template-columns: repeat({n}, {s});', '}'],
    slots: { n: ['3', '4', '5'], s: ['1fr', '100px', 'auto'] },
    solution: { n: '4', s: '1fr' },
    evaluate: (ch) => {
      const n = Number(ch.n);
      let output;
      if (ch.s === '1fr') output = `${n} columns of ${800 / n}px`;
      else if (ch.s === '100px') output = `${n} columns of 100px, ${800 - n * 100}px left over`;
      else output = `${n} columns as wide as their content (not equal)`;
      const solved = ch.n === '4' && ch.s === '1fr';
      return { output, solved, note: solved ? 'Four equal columns.' : 'Need four columns sharing all the width.', tone: solved ? 'good' : 'mid' };
    },
  },
  'w2.5.3': {
    engine: 'slots',
    kind: 'Draw the page',
    title: 'Draw the layout',
    goal: 'Header across the top; a side bar and the main part under it; the footer across the bottom.',
    prompt: 'Each quoted string is a row. A repeated name spans cells.',
    hint: 'The header spans both cells of row 1. Side bar left, main right in row 2.',
    win: '"header header" spans the top; "side main" puts the side bar left and main right.',
    outLabel: 'The page',
    lines: ['grid-template-areas:', '  "{r1}"', '  "{r2}"', '  "footer footer";'],
    slots: { r1: ['header header', 'header side'], r2: ['side main', 'main side'] },
    solution: { r1: 'header header', r2: 'side main' },
    evaluate: (ch) => {
      const top = ch.r1 === 'header header' ? 'Header spans the full width.' : 'The header only covers the left half and the side bar is above the content.';
      const mid = ch.r2 === 'side main' ? 'Side bar left, main right.' : 'Main is on the left and the side bar on the right.';
      const solved = ch.r1 === 'header header' && ch.r2 === 'side main';
      return { output: `${top}\n${mid}\nFooter spans the full width.`, solved, note: solved ? 'The floor plan is right.' : 'Not the page you wanted.', tone: solved ? 'good' : 'mid' };
    },
  },
  'w2.5.4': {
    engine: 'slots',
    kind: 'Pin it',
    title: 'A badge in the corner',
    goal: 'A "New" badge must sit in the top right corner of its card, not of the whole page.',
    prompt: 'The badge leaves the flow and is placed against its nearest positioned ancestor.',
    hint: 'The card is the reference: relative. The badge is placed against it: absolute.',
    win: 'The card (position: relative) is the reference; the absolute badge is placed against it.',
    outLabel: 'Where the badge goes',
    lines: ['.card { position: {a}; }', '.badge { position: {b}; top: 8px; right: 8px; }'],
    slots: { a: ['static', 'relative'], b: ['relative', 'absolute', 'fixed'] },
    solution: { a: 'relative', b: 'absolute' },
    evaluate: (ch) => {
      let output;
      if (ch.b === 'relative') output = 'The badge stays in the text flow, just nudged: it is not in the corner.';
      else if (ch.b === 'fixed') output = 'The badge sits in the corner of the window and follows you as you scroll.';
      else if (ch.a === 'static') output = 'The badge flies to the top right corner of the whole page.';
      else output = 'The badge sits 8px from the top and right edges of its card.';
      const solved = ch.a === 'relative' && ch.b === 'absolute';
      return { output, solved, note: solved ? 'Pinned to the card.' : 'Not the card yet.', tone: solved ? 'good' : 'mid' };
    },
  },
  'w2.5.5': {
    engine: 'slots',
    kind: 'Layers',
    title: 'Open the dropdown above the hero',
    goal: 'The hero has z-index 5. The dropdown opens underneath it. Bring the dropdown in front.',
    prompt: 'z-index needs a positioned element, and the bigger number wins.',
    hint: 'absolute makes it positioned; it needs a z-index above 5.',
    win: 'A positioned dropdown with z-index 10 sits above the hero (5).',
    outLabel: 'Front to back',
    lines: ['.hero { position: relative; z-index: 5; }', '.menu { position: {p}; z-index: {z}; }'],
    slots: { p: ['static', 'absolute'], z: ['2', '10', '-1'] },
    solution: { p: 'absolute', z: '10' },
    evaluate: (ch) => {
      const z = Number(ch.z);
      let output;
      if (ch.p === 'static') output = 'z-index is ignored on a static element: the menu is hidden under the hero.';
      else if (z > 5) output = 'menu (' + z + ')\nhero (5)';
      else output = 'hero (5)\nmenu (' + z + '): still hidden.';
      const solved = ch.p === 'absolute' && z > 5;
      return { output, solved, note: solved ? 'The dropdown is on top.' : 'Still behind the hero.', tone: solved ? 'good' : 'mid' };
    },
  },
};
