// Learn Web, module w2-3: TRY THIS configs (see registry.js).

const JOBS = {
  inline: 'sits in the line of text; width and height are ignored',
  block: 'takes the whole row, starts on a new line',
  'inline-block': 'sits in the line, but accepts width, height and padding',
  none: 'removed from the page',
};

const FITS = {
  fill: 'stretched to the box: the picture is squashed',
  cover: 'fills the box, edges cropped, never stretched',
  contain: 'the whole picture, with empty space around it',
};
const OVERFLOWS = {
  visible: 'the extra messages spill out over the page below',
  hidden: 'the extra messages are cut off and cannot be reached',
  auto: 'a scrollbar appears so every message can be read',
};

export default {
  'w2.3.1': {
    engine: 'slots',
    kind: 'Do the sum',
    title: 'Make the card exactly 300px wide',
    goal: 'By default a box\'s width is only its content. Pick values so the card takes up exactly 300px on screen.',
    prompt: 'Total width = width + padding on both sides + border on both sides.',
    hint: 'Try width 250px and work out how much padding and border are left over.',
    win: '250 + 20 + 20 + 5 + 5 = 300. Padding and border are added outside the width.',
    outLabel: 'On screen',
    lines: ['.card {', '  width: {w};', '  padding: {p};', '  border: {b} solid brown;', '}'],
    slots: { w: ['200px', '250px', '300px'], p: ['10px', '20px', '25px'], b: ['0', '5px'] },
    solution: { w: '250px', p: '20px', b: '5px' },
    evaluate: (ch) => {
      const n = (v) => parseInt(v, 10) || 0;
      const total = n(ch.w) + 2 * n(ch.p) + 2 * n(ch.b);
      const solved = total === 300;
      return {
        output: `${n(ch.w)} + ${n(ch.p)} + ${n(ch.p)} + ${n(ch.b)} + ${n(ch.b)} = ${total}px wide`,
        solved,
        note: solved ? 'Exactly 300px.' : total > 300 ? 'Too wide: the card would stick out of its 300px slot.' : 'Too narrow: there is a gap left in the 300px slot.',
        tone: solved ? 'good' : 'mid',
      };
    },
  },
  'w2.3.2': {
    engine: 'stepper',
    kind: 'Step through',
    title: 'content-box or border-box?',
    goal: 'The same card, two box-sizing values. Predict how wide it is on screen, and how much room the content gets.',
    prompt: 'content-box: width is the content only. border-box: width includes padding and border.',
    hint: 'content-box adds 2 × padding and 2 × border to the width. border-box takes them out of it.',
    win: 'content-box: 244px wide. border-box: 200px wide, and the content shrinks to 156px.',
    code: ['.card { width: 200px; padding: 20px; border: 2px solid brown; }', '/* default: box-sizing: content-box */', '.card { box-sizing: border-box; }'],
    varOrder: ['box-sizing', 'on screen', 'content'],
    steps: [
      { line: 0, vars: { 'box-sizing': 'content-box', 'on screen': '?', content: '200px' }, out: '', note: 'Width 200px, padding 20px, border 2px.' },
      { line: 1, vars: { 'box-sizing': 'content-box', 'on screen': '244px', content: '200px' }, out: '', ask: { q: 'With content-box, how wide is the card on screen?', options: ['200px', '244px', '156px'], answer: 1, hides: 'on screen', explain: '2 + 20 + 200 + 20 + 2 = 244.' } },
      { line: 2, vars: { 'box-sizing': 'border-box', 'on screen': '200px', content: '156px' }, out: '', ask: { q: 'Now with border-box, how much room is left for the content?', options: ['200px', '244px', '156px'], answer: 2, hides: 'content', explain: '200 - 40 (padding) - 4 (border) = 156.' } },
    ],
  },
  'w2.3.3': {
    engine: 'slots',
    kind: 'Right box, right job',
    title: 'Choose the display for each job',
    goal: 'Three jobs, three display values. Give each element the one that does the job.',
    prompt: 'Think about which boxes share a row, which take the whole row, and which disappear.',
    hint: 'Links that sit in a row but need padding are inline-block. A heading on its own line is block.',
    win: 'Links in a row with padding: inline-block. Heading on its own line: block. Menu hidden: none.',
    outLabel: 'What each does',
    lines: ['nav a { display: {a}; }  /* links in a row, with padding */', 'h1 { display: {b}; }  /* a heading on its own line */', '.menu { display: {c}; }  /* hidden until tapped */'],
    slots: { a: ['block', 'inline', 'inline-block', 'none'], b: ['block', 'inline', 'inline-block', 'none'], c: ['block', 'inline', 'inline-block', 'none'] },
    solution: { a: 'inline-block', b: 'block', c: 'none' },
    evaluate: (ch) => {
      const rows = [
        ['nav a', ch.a, ch.a === 'inline-block'],
        ['h1', ch.b, ch.b === 'block'],
        ['.menu', ch.c, ch.c === 'none'],
      ];
      const solved = rows.every((r) => r[2]);
      return {
        output: rows.map(([n, v, ok]) => `${n}: ${v} ${JOBS[v]}${ok ? '' : '  ?'}`).join('\n'),
        solved,
        note: solved ? 'Each box behaves the way its job needs.' : 'Lines with ? do not do their job yet.',
        tone: solved ? 'good' : 'mid',
      };
    },
  },
  'w2.3.4': {
    engine: 'slots',
    kind: 'Phone and laptop',
    title: 'A centred column that shrinks',
    goal: 'The page column should sit in the middle of a wide laptop screen, and still fit a narrow phone.',
    prompt: 'The laptop is 1200px wide; the phone is 360px wide.',
    hint: 'max-width caps the width without forcing it. Auto side margins share the leftover space equally.',
    win: 'On the laptop the 600px column is centred; on the phone it shrinks to fit.',
    outLabel: 'On each screen',
    lines: ['.page {', '  max-width: {mw};', '  margin: {m};', '}'],
    slots: { mw: ['none', '600px'], m: ['0', '0 auto', 'auto 0'] },
    solution: { mw: '600px', m: '0 auto' },
    evaluate: (ch) => {
      const capped = ch.mw === '600px';
      const centred = ch.m === '0 auto';
      const laptop = !capped ? 'Laptop: the text runs the full 1200px, far too wide to read.' : centred ? 'Laptop: a 600px column in the middle.' : 'Laptop: a 600px column stuck to the left edge.';
      const phone = capped ? 'Phone: the column shrinks to 360px and fits.' : 'Phone: fills the 360px screen.';
      const solved = capped && centred;
      return { output: `${laptop}\n${phone}`, solved, note: solved ? 'Centred on big screens, flexible on small ones.' : 'The laptop view is not right yet.', tone: solved ? 'good' : 'mid' };
    },
  },
  'w2.3.5': {
    engine: 'slots',
    kind: 'Make it fit',
    title: 'Pictures and long content',
    goal: 'A wide photo into a square thumbnail, a logo that must not be cut, and a chat log longer than its box.',
    prompt: 'Choose how each one should behave when it does not fit.',
    hint: 'Thumbnails fill the box and crop. Logos must stay whole. Chat logs should scroll when needed.',
    win: 'The thumbnail is cropped, the logo is whole, and the chat scrolls.',
    outLabel: 'What you see',
    lines: ['.thumb { object-fit: {t}; }  /* square thumbnail of a wide photo */', '.logo { object-fit: {l}; }  /* must show whole */', '.chat { overflow: {o}; }  /* longer than its box */'],
    slots: { t: ['fill', 'cover', 'contain'], l: ['fill', 'cover', 'contain'], o: ['visible', 'hidden', 'auto'] },
    solution: { t: 'cover', l: 'contain', o: 'auto' },
    evaluate: (ch) => {
      const rows = [
        ['.thumb', FITS[ch.t], ch.t === 'cover'],
        ['.logo', FITS[ch.l], ch.l === 'contain'],
        ['.chat', OVERFLOWS[ch.o], ch.o === 'auto'],
      ];
      const solved = rows.every((r) => r[2]);
      return { output: rows.map(([n, s, ok]) => `${n}: ${s}${ok ? '' : '  ?'}`).join('\n'), solved, note: solved ? 'Nothing squashed, nothing lost.' : 'Lines with ? are not what you want.', tone: solved ? 'good' : 'mid' };
    },
  },
  'w2.3.6': {
    engine: 'slots',
    kind: 'Add it with CSS',
    title: 'Put "birr" after every price',
    goal: 'Prices in the HTML are just numbers, like 25. Use a pseudo-element to show 25 birr without touching the HTML.',
    prompt: 'The content value must be a quoted string, and it must come after the number.',
    hint: 'before puts it ahead of the element\'s content, after puts it behind. Strings need quotes.',
    win: '.price::after with content: " birr" shows 25 birr.',
    outLabel: 'The price shows',
    lines: ['.price::{pos} {', '  content: {c};', '}'],
    slots: { pos: ['before', 'after', 'first-letter'], c: ['" birr"', 'birr', 'none'] },
    solution: { pos: 'after', c: '" birr"' },
    evaluate: (ch) => {
      let out;
      let solved = false;
      if (ch.c === 'birr') out = '25   (birr without quotes is not a valid value: the rule is ignored)';
      else if (ch.c === 'none') out = '25   (content: none creates nothing)';
      else if (ch.pos === 'first-letter') out = '25   (content does not work on ::first-letter)';
      else if (ch.pos === 'before') out = ' birr25';
      else { out = '25 birr'; solved = true; }
      return { output: out, solved, note: solved ? 'Generated text, exactly where you want it.' : 'Not yet 25 birr.', tone: solved ? 'good' : 'mid' };
    },
  },
};
