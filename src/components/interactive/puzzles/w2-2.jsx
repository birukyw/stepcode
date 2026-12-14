// Learn Web, module w2-2: TRY THIS configs (see registry.js).

// WCAG contrast ratio between two hex colours.
const lum = (hex) => {
  const h = hex.replace('#', '');
  const full = h.length === 3 ? h.split('').map((c) => c + c).join('') : h;
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(full.slice(i, i + 2), 16) / 255)
    .map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
const HEX = { white: '#ffffff', navy: '#000080', gold: '#ffd700', black: '#000000', yellow: '#ffff00' };
const hex = (c) => HEX[c] || c;
const CARDS = {
  a: { bg: 'white', opts: ['#999999', '#595959', 'yellow'] },
  b: { bg: 'navy', opts: ['navy', 'white', '#333333'] },
  c: { bg: 'gold', opts: ['white', 'black', 'yellow'] },
};

// Which fonts each visitor's device has.
const DEVICES = [
  { who: 'Windows laptop', has: ['"Segoe UI"', 'Arial'], want: '"Segoe UI"' },
  { who: 'Android phone', has: ['Roboto'], want: 'Roboto' },
  { who: 'Linux PC', has: ['DejaVu Sans'], want: 'sans-serif' },
];
const GENERIC = { 'sans-serif': 'a sans-serif font', serif: 'a serif font' };
const pickFont = (stack, d) => stack.find((f) => GENERIC[f] || d.has.includes(f)) || 'the browser default (often Times)';

const LENGTH = { '30ch': 'short', '65ch': 'good', '120ch': 'long' };
const HEIGHT = { 1: 'tight', 1.6: 'good', 3: 'loose' };

const SIZES = {
  auto: 'the photo at its own size: the header shows only a corner of it',
  cover: 'the photo fills the header; the edges that do not fit are cropped',
  contain: 'the whole photo, with empty strips beside it',
  '100% 100%': 'the photo is squashed to the header\'s shape',
};
const SPOTS = { 'top left': 'the sky and a roof edge', center: 'the café door', 'bottom right': 'the pavement' };

const LOOKS = {
  a: { what: 'Profile photo: a circle', prop: 'border-radius', opts: ['0', '12px', '50%'], right: '50%' },
  b: { what: 'Floating card: lifted off the page', prop: 'box-shadow', opts: ['none', '0 4px 12px rgba(0,0,0,.15)', '6px 6px 0 black'], right: '0 4px 12px rgba(0,0,0,.15)' },
  c: { what: 'Retro sticker: a hard offset shadow', prop: 'box-shadow', opts: ['none', '0 4px 12px rgba(0,0,0,.15)', '6px 6px 0 black'], right: '6px 6px 0 black' },
  d: { what: 'Quote: a bar on the left side only', prop: 'border', opts: ['border: 4px solid teal', 'border-left: 4px solid teal', 'border-left: 4px teal'], right: 'border-left: 4px solid teal' },
};
const LOOK_SAYS = {
  0: 'square corners', '12px': 'gently rounded corners', '50%': 'a circle',
  none: 'flat on the page', '0 4px 12px rgba(0,0,0,.15)': 'a soft blurred shadow below', '6px 6px 0 black': 'a hard black shadow offset to the bottom right',
  'border: 4px solid teal': 'a box on all four sides', 'border-left: 4px solid teal': 'a teal bar on the left', 'border-left: 4px teal': 'nothing: the style is missing',
};

export default {
  'w2.2.1': {
    engine: 'slots',
    kind: 'Can you read it?',
    title: 'Pick readable text colours',
    goal: 'Three cards with fixed backgrounds. Pick a text colour for each that reaches 4.5:1 contrast.',
    prompt: 'The output shows each card\'s contrast ratio.',
    hint: 'Light backgrounds need dark text, dark backgrounds need light text. Mid-gray on white is weaker than it looks.',
    win: 'All three cards pass 4.5:1: readable in sunlight and for weaker eyes.',
    outLabel: 'Contrast',
    lines: Object.entries(CARDS).map(([k, c]) => `.card-${k} { background: ${c.bg}; color: {${k}}; }`),
    slots: Object.fromEntries(Object.entries(CARDS).map(([k, c]) => [k, c.opts])),
    solution: { a: '#595959', b: 'white', c: 'black' },
    evaluate: (ch) => {
      const rows = Object.entries(CARDS).map(([k, c]) => {
        const r = ratio(hex(c.bg), hex(ch[k]));
        return { ok: r >= 4.5, text: `${ch[k]} on ${c.bg}: ${r.toFixed(1)}:1  ${r >= 4.5 ? 'pass' : 'fail'}` };
      });
      const solved = rows.every((r) => r.ok);
      return { output: rows.map((r) => r.text).join('\n'), solved, note: solved ? 'Every card is readable.' : 'Below 4.5:1, normal text is hard to read for many people.', tone: solved ? 'good' : 'mid' };
    },
  },
  'w2.2.2': {
    engine: 'slots',
    kind: 'Three visitors',
    title: 'Build a font stack',
    goal: 'Windows should get Segoe UI, Android should get Roboto, and the Linux PC (which has neither) a clean sans-serif.',
    prompt: 'Each visitor gets the first font in the stack that their device has.',
    hint: 'Put the specific fonts first, in any order, and finish with a generic family.',
    win: 'Each device got the font you wanted, and no one fell back to the browser default.',
    outLabel: 'What each visitor sees',
    lines: ['body {', '  font-family: {a}, {b}, {c};', '}'],
    slots: { a: ['"Segoe UI"', 'Roboto', '"Comic Sans MS"'], b: ['Roboto', 'Arial', '"Segoe UI"'], c: ['sans-serif', 'serif', 'Roboto'] },
    solution: { a: '"Segoe UI"', b: 'Roboto', c: 'sans-serif' },
    evaluate: (ch) => {
      const stack = [ch.a, ch.b, ch.c];
      const got = DEVICES.map((d) => ({ d, f: pickFont(stack, d) }));
      const solved = got.every(({ d, f }) => f === d.want);
      const out = got.map(({ d, f }) => `${d.who}: ${GENERIC[f] || f}${f === d.want ? '' : '  ?'}`);
      return { output: out.join('\n'), solved, note: solved ? 'Specific fonts first, a generic family last.' : 'Lines with ? got a different font than wanted.', tone: solved ? 'good' : 'mid' };
    },
  },
  'w2.2.3': {
    engine: 'slots',
    kind: 'Easy on the eyes',
    title: 'Make a paragraph comfortable',
    goal: 'Choose a line length and a line height that make a long paragraph easy to read.',
    prompt: 'A 300-word paragraph about Buna Corner, shown on a wide laptop screen.',
    hint: 'About 50 to 75 characters per line; a line height around 1.5.',
    win: 'Lines short enough to follow back to the start, with room to breathe between them.',
    outLabel: 'How it reads',
    lines: ['p {', '  max-width: {len};', '  line-height: {lh};', '}'],
    slots: { len: Object.keys(LENGTH), lh: ['1', '1.6', '3'] },
    solution: { len: '65ch', lh: '1.6' },
    evaluate: (ch) => {
      const l = LENGTH[ch.len], h = HEIGHT[ch.lh];
      const out = [
        l === 'short' ? 'Lines of ~30 characters: the eye jumps to a new line every few words.' : l === 'long' ? 'Lines of ~120 characters: easy to lose your place going back to the start.' : 'Lines of ~65 characters: comfortable.',
        h === 'tight' ? 'Line height 1: the lines almost touch.' : h === 'loose' ? 'Line height 3: the lines drift apart and stop looking like one paragraph.' : 'Line height 1.6: room to breathe.',
      ];
      const solved = l === 'good' && h === 'good';
      return { output: out.join('\n'), solved, note: solved ? 'Comfortable to read.' : 'Something still makes reading harder than it needs to be.', tone: solved ? 'good' : 'mid' };
    },
  },
  'w2.2.4': {
    engine: 'stepper',
    kind: 'Step through',
    title: 'em compounds, rem does not',
    goal: 'The root is 16px. Follow the font size down the tree and predict each value in pixels.',
    prompt: 'em multiplies by the parent\'s size; rem always multiplies by the root.',
    hint: 'em: parent size × number. rem: 16 × number.',
    win: 'em grew from 24 to 36 inside the card; rem stayed at 24 wherever it was.',
    code: ['html { font-size: 16px; }', '.card { font-size: 1.5em; }', '.card p { font-size: 1.5em; }', '.card p { font-size: 1.5rem; }  /* instead */'],
    varOrder: ['element', 'size'],
    steps: [
      { line: 0, vars: { element: 'html', size: '16px' }, out: '', note: 'The root size: 1rem is 16px.' },
      { line: 1, vars: { element: '.card', size: '24px' }, out: '', ask: { q: '.card is 1.5em and its parent is 16px. Size?', options: ['24px', '36px'], answer: 0, hides: 'size', explain: '16 × 1.5 = 24.' } },
      { line: 2, vars: { element: '.card p', size: '36px' }, out: '', ask: { q: 'The p inside is 1.5em; its parent, the card, is 24px. Size?', options: ['24px', '36px'], answer: 1, hides: 'size', explain: '24 × 1.5 = 36: em compounds.' } },
      { line: 3, vars: { element: '.card p', size: '24px' }, out: '', ask: { q: 'Now the p uses 1.5rem instead. Size?', options: ['24px', '36px'], answer: 0, hides: 'size', explain: 'rem ignores the parent: 16 × 1.5 = 24.' } },
    ],
  },
  'w2.2.5': {
    engine: 'slots',
    kind: 'Frame the photo',
    title: 'Fit the café into the header',
    goal: 'A wide header and the café photo. Fill the header without squashing the photo, and keep the café door in view.',
    prompt: 'The door is in the middle of the photo.',
    hint: 'One size fills and crops; one setting keeps the middle.',
    win: 'The photo fills the header at its own proportions, with the door right in the middle.',
    outLabel: 'The header shows',
    lines: ['header {', '  background-image: url("images/cafe.jpg");', '  background-size: {size};', '  background-position: {pos};', '}'],
    slots: { size: Object.keys(SIZES), pos: Object.keys(SPOTS) },
    solution: { size: 'cover', pos: 'center' },
    evaluate: (ch) => {
      const out = [SIZES[ch.size]];
      if (ch.size === 'cover') out.push(`Visible part: ${SPOTS[ch.pos]}.`);
      const solved = ch.size === 'cover' && ch.pos === 'center';
      return { output: out.join('\n'), solved, note: solved ? 'Filled, not stretched, door in view.' : 'Not quite the header you want yet.', tone: solved ? 'good' : 'mid' };
    },
  },
  'w2.2.6': {
    engine: 'slots',
    kind: 'Match the look',
    title: 'Corners, shadows and bars',
    goal: 'Four elements, four descriptions. Pick the declaration that gives each one its look.',
    prompt: 'The output describes what each choice draws.',
    hint: '50% makes a circle. Blur makes a shadow soft. A border needs a style.',
    win: 'Circle, soft lift, retro shadow and a quote bar: four looks from three properties.',
    outLabel: 'What you get',
    lines: Object.entries(LOOKS).map(([k, l]) => `{${k}}   /* ${l.what} */`),
    slots: Object.fromEntries(Object.entries(LOOKS).map(([k, l]) => [k, l.opts])),
    solution: Object.fromEntries(Object.entries(LOOKS).map(([k, l]) => [k, l.right])),
    evaluate: (ch) => {
      const solved = Object.entries(LOOKS).every(([k, l]) => ch[k] === l.right);
      const out = Object.entries(LOOKS).map(([k, l]) => `${l.what.split(':')[0]}: ${LOOK_SAYS[ch[k]]}${ch[k] === l.right ? '' : '  ?'}`);
      return { output: out.join('\n'), solved, note: solved ? 'Each element has its look.' : 'Lines with ? do not match their description.', tone: solved ? 'good' : 'mid' };
    },
  },
};
