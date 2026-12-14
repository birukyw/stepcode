// Learn Web, module w2-1: TRY THIS configs (see registry.js).

const PLACES = {
  a: { what: 'A 20-page café site: every heading teal', right: 'style.css' },
  b: { what: 'Trying a colour on one heading for a minute, then deleting it', right: 'style attribute' },
  c: { what: 'The menu page and the contact page share one look', right: 'style.css' },
  d: { what: 'One page sent as a single file: no other files allowed', right: 'style element' },
};
const COST = { 'style attribute': 'edit every element', 'style element': 'edit every page', 'style.css': 'edit one rule' };

// The café page the selector queries run against, and what each query finds.
const PAGE = ['h1 Menu', 'p Fresh every morning', 'p.price Buna 25', 'p.price Tea 15', 'nav a Home', 'nav a Menu', 'footer a Email us'];
const FINDS = {
  p: [1, 2, 3], '.price': [2, 3], '#price': [], price: [],
  a: [4, 5, 6], 'nav a': [4, 5], 'nav, a': [4, 5, 6], 'footer a': [6],
  'h1 .price': [], 'h1, .price': [0, 2, 3], 'h1.price': [],
};
const QUERIES = {
  a: { want: 'both prices', opts: ['p', '.price', '#price', 'price'], right: [2, 3] },
  b: { want: 'only the nav links', opts: ['a', 'nav a', 'nav, a', 'footer a'], right: [4, 5] },
  c: { want: 'the heading and both prices', opts: ['h1 .price', 'h1, .price', 'h1.price'], right: [0, 2, 3] },
};
const same = (x, y) => x.length === y.length && x.every((v, i) => v === y[i]);

const ITEMS = ['Buna', 'Macchiato', 'Tea', 'Juice', 'Water'];
const PICK = {
  ':first-child': (i) => i === 0,
  ':last-child': (i, n) => i === n - 1,
  ':nth-child(even)': (i) => (i + 1) % 2 === 0,
  ':nth-child(odd)': (i) => (i + 1) % 2 === 1,
  ':nth-child(2)': (i) => i === 1,
  ':not(:first-child)': (i) => i !== 0,
};
const GOALS = {
  a: { want: 'every other item, starting with the 2nd', right: ':nth-child(even)' },
  b: { want: 'only the last item', right: ':last-child' },
  c: { want: 'every item except the first', right: ':not(:first-child)' },
};
const lit = (sel) => ITEMS.map((t, i) => (PICK[sel](i, ITEMS.length) ? `[${t}]` : ` ${t} `)).join(' ');

const PROPS = {
  a: { prop: 'color: teal', right: 'inherits' },
  b: { prop: 'font-family: Georgia', right: 'inherits' },
  c: { prop: 'border: 2px solid brown', right: 'does not inherit' },
  d: { prop: 'padding: 20px', right: 'does not inherit' },
  e: { prop: 'text-align: center', right: 'inherits' },
};

export default {
  'w2.1.1': {
    engine: 'slots',
    kind: 'Where does it live?',
    title: 'Pick a home for the CSS',
    goal: 'Four situations. Choose where the CSS should go for each.',
    prompt: 'The output shows how much work the next colour change costs.',
    hint: 'Shared by many pages: the stylesheet. A quick test: the attribute. One self-contained file: a style element.',
    win: 'The site needs one edit for a new colour, the test is gone in a second, and the single file stays single.',
    outLabel: 'Next colour change',
    lines: Object.entries(PLACES).map(([k, p]) => `{${k}}  ${p.what}`),
    slots: Object.fromEntries(Object.keys(PLACES).map((k) => [k, ['style attribute', 'style element', 'style.css']])),
    solution: Object.fromEntries(Object.entries(PLACES).map(([k, p]) => [k, p.right])),
    evaluate: (ch) => {
      const solved = Object.entries(PLACES).every(([k, p]) => ch[k] === p.right);
      const out = Object.entries(PLACES).map(([k, p]) => `${p.what}: ${COST[ch[k]]}${ch[k] === p.right ? '' : '  ?'}`);
      return { output: out.join('\n'), solved, note: solved ? 'Each choice fits its job.' : 'Lines with ? cost more than they need to, or break a rule of the situation.', tone: solved ? 'good' : 'mid' };
    },
  },
  'w2.1.2': {
    engine: 'slots',
    kind: 'Search the page',
    title: 'Find exactly these elements',
    goal: 'For each wish, choose the selector that finds exactly those elements: no more, no fewer.',
    prompt: 'The café page: h1 Menu, two plain paragraphs, two p.price, two nav links, one footer link.',
    hint: 'A dot is a class. A space means inside. A comma means "and also".',
    win: 'Three queries, each hitting exactly its targets.',
    outLabel: 'What each selector finds',
    lines: Object.entries(QUERIES).map(([k, q]) => `{${k}} { }   /* ${q.want} */`),
    slots: Object.fromEntries(Object.entries(QUERIES).map(([k, q]) => [k, q.opts])),
    solution: { a: '.price', b: 'nav a', c: 'h1, .price' },
    evaluate: (ch) => {
      const solved = Object.entries(QUERIES).every(([k, q]) => same(FINDS[ch[k]], q.right));
      const out = Object.entries(QUERIES).map(([k, q]) => {
        const f = FINDS[ch[k]];
        return `${ch[k]}  finds: ${f.length ? f.map((i) => PAGE[i]).join(', ') : 'nothing'}${same(f, q.right) ? '' : '  ?'}`;
      });
      return { output: out.join('\n'), solved, note: solved ? 'Exactly right each time.' : 'Lines with ? find too much, too little, or nothing.', tone: solved ? 'good' : 'mid' };
    },
  },
  'w2.1.3': {
    engine: 'slots',
    kind: 'Light them up',
    title: 'Pseudo-classes on a list',
    goal: 'A list of five drinks. Choose the pseudo-class that lights up exactly the items in each wish.',
    prompt: 'li{x} { background: gold; }  Lit items are shown in [brackets].',
    hint: 'nth-child counts from 1. even = 2nd, 4th... :not() flips a selector.',
    win: 'Each pseudo-class lit exactly its items, with no JavaScript.',
    outLabel: 'Lit items',
    lines: Object.entries(GOALS).map(([k, g]) => `li{${k}}   /* ${g.want} */`),
    slots: Object.fromEntries(Object.keys(GOALS).map((k) => [k, Object.keys(PICK)])),
    solution: Object.fromEntries(Object.entries(GOALS).map(([k, g]) => [k, g.right])),
    evaluate: (ch) => {
      const solved = Object.entries(GOALS).every(([k, g]) => lit(ch[k]) === lit(g.right));
      const out = Object.entries(GOALS).map(([k, g]) => `${ch[k].padEnd(19)} ${lit(ch[k])}${lit(ch[k]) === lit(g.right) ? '' : '  ?'}`);
      return { output: out.join('\n'), solved, note: solved ? 'All three wishes granted.' : 'Lines with ? light the wrong items.', tone: solved ? 'good' : 'mid' };
    },
  },
  'w2.1.4': {
    engine: 'stepper',
    kind: 'Step through',
    title: 'Who wins the paragraph?',
    goal: 'One paragraph, <div id="intro"><p class="note">, and five rules read one by one. Predict its colour after each rule.',
    prompt: 'Specificity (ids, classes, types) is compared first, from the left. Only a tie goes to the later rule.',
    hint: 'Score each selector. A later rule only wins if its score is at least as high.',
    win: 'Green held on: the last rule came later, but a later rule only wins a tie.',
    code: ['p { color: gray; }', '.note { color: teal; }', '#intro p { color: navy; }', '#intro .note { color: green; }', '.note { color: red; }'],
    varOrder: ['rule', 'score', 'colour'],
    steps: [
      { line: 0, vars: { rule: 'p', score: '(0,0,1)', colour: 'gray' }, out: '', note: 'The first rule wins by default.' },
      { line: 1, vars: { rule: '.note', score: '(0,1,0)', colour: 'teal' }, out: '', ask: { q: '.note scores (0,1,0) against p (0,0,1). Colour now?', options: ['gray', 'teal'], answer: 1, hides: 'colour', explain: 'A class beats a type.' } },
      { line: 2, vars: { rule: '#intro p', score: '(1,0,1)', colour: 'navy' }, out: '', ask: { q: '#intro p scores (1,0,1). Colour now?', options: ['teal', 'navy'], answer: 1, hides: 'colour', explain: 'Any id beats any number of classes.' } },
      { line: 3, vars: { rule: '#intro .note', score: '(1,1,0)', colour: 'green' }, out: '', ask: { q: '#intro .note scores (1,1,0) against (1,0,1). Colour now?', options: ['navy', 'green'], answer: 1, hides: 'colour', explain: 'Ids tie at 1, then classes: 1 beats 0.' } },
      { line: 4, vars: { rule: '.note (later)', score: '(0,1,0)', colour: 'green' }, out: '', ask: { q: 'A later .note rule says red. Colour now?', options: ['red: it comes last', 'green: (0,1,0) loses to (1,1,0)'], answer: 1, hides: 'colour', explain: 'Order only breaks ties. Specificity decided first.' } },
    ],
  },
  'w2.1.5': {
    engine: 'slots',
    kind: 'Flows down or not?',
    title: 'What does the paragraph get?',
    goal: 'Five declarations on a card. Decide which ones its inner paragraph inherits.',
    prompt: '.card { ... }  holds  <p>Fresh coffee</p>. The output shows the paragraph.',
    hint: 'Text properties flow down. Box properties (border, padding, margin, background) stay on the card.',
    win: 'The paragraph got the card\'s text look, without a second border and padding of its own.',
    outLabel: 'The paragraph inside the card',
    lines: Object.entries(PROPS).map(([k, p]) => `${p.prop.padEnd(24)} {${k}}`),
    slots: Object.fromEntries(Object.keys(PROPS).map((k) => [k, ['inherits', 'does not inherit']])),
    solution: Object.fromEntries(Object.entries(PROPS).map(([k, p]) => [k, p.right])),
    evaluate: (ch) => {
      const solved = Object.entries(PROPS).every(([k, p]) => ch[k] === p.right);
      const got = Object.entries(PROPS).filter(([k]) => ch[k] === 'inherits').map(([, p]) => p.prop);
      const out = [`p gets: ${got.length ? got.join('; ') : 'nothing'}`];
      if (ch.c === 'inherits') out.push('Every element inside would draw its own border: boxes in boxes.');
      if (ch.d === 'inherits') out.push('Padding would pile up at every level of the tree.');
      if (ch.a !== 'inherits' || ch.b !== 'inherits' || ch.e !== 'inherits') out.push('Text set on the card would stop at the card: every child needs its own rule.');
      return { output: out.join('\n'), solved, note: solved ? 'Text flows down; boxes stay put.' : 'Think: would this be useful or a mess on every child?', tone: solved ? 'good' : 'mid' };
    },
  },
};
