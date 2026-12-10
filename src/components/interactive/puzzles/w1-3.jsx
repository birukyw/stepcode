// Learn Web, module w1-3: TRY THIS configs (see registry.js). Pictures are plain JSX and never run learner code.

const mono = { fontFamily: 'var(--font-mono, monospace)', fontSize: 13 };
const NONE = '(nothing)';

// Where each href really goes.
const HREFS = {
  home: { label: 'Home (index.html, same folder)', right: 'index.html' },
  mail: { label: 'Email the café', right: 'mailto:hello@example.com' },
  hours: { label: 'Jump to the opening hours below', right: '#hours' },
  wiki: { label: 'Coffee on Wikipedia', right: 'https://en.wikipedia.org/wiki/Coffee' },
};
const whereTo = (k, v) => {
  if (!v) return '?';
  if (v === HREFS[k].right) return 'ok';
  if (v === 'hello@example.com' || v === 'en.wikipedia.org/wiki/Coffee' || v === 'hours') return `looks for a file named "${v}" on this site: 404`;
  if (v === 'email:hello@example.com') return '"email:" is not a link scheme; mailto: is';
  if (v === '#index') return 'looks for an element with id="index" on this page';
  if (v === 'https://index.html') return 'looks for a website called index.html';
  if (v === '#id=hours') return 'looks for an element with the id "id=hours"';
  if (v === 'wikipedia') return 'looks for a file named "wikipedia" on this site: 404';
  return 'goes somewhere else';
};

// The three pictures of the alt puzzle, with what a screen reader would say for each alt.
const PICS = {
  logo: { src: 'logo.png', where: 'the logo, used as the link to the home page', right: 'Buna Corner home' },
  beans: { src: 'beans.png', where: 'a row of beans, decoration between two sections', right: 'alt="" (empty)' },
  cafe: { src: 'cafe.jpg', where: 'a photo of the café on the "Find us" page', right: 'Purple sign and brown door, next to the main gate' },
};
const READS = (k, v) => {
  if (!v) return '...';
  if (v === 'alt="" (empty)') return '(skips it)';
  if (v === 'no alt attribute') return `"${PICS[k].src.replace('.', ' dot ')}, image"`;
  return `"${v}, ${k === 'logo' ? 'link' : 'image'}"`;
};

function Pictures({ ch }) {
  return (
    <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
      {Object.entries(PICS).map(([k, p]) => (
        <div key={k} style={{ border: '1.5px solid var(--edge)', padding: 8, width: 150 }}>
          <img src={`/web-assets/images/${p.src}`} alt="" style={{ width: '100%', height: 70, objectFit: 'contain', imageRendering: 'pixelated', background: '#fff' }} />
          <div style={{ ...mono, fontSize: 11, marginTop: 6 }}>Screen reader: {READS(k, ch[k])}</div>
        </div>
      ))}
    </div>
  );
}

// The nested list puzzle: which tag goes in each blank.
const NEST_RIGHT = { a: '<ul>', b: '<ul>', c: '</ul>', d: '</li>', e: '</ul>' };

// The price table read aloud.
const TABLE = [
  '<table>',
  '  <tr><th></th><th scope="col">Small</th><th scope="col">Large</th></tr>',
  '  <tr><th scope="row">Buna</th><td>25 birr</td><td>35 birr</td></tr>',
  '  <tr><th scope="row">Tea</th><td>15 birr</td><td>20 birr</td></tr>',
  '</table>',
];

// The media switches.
const MEDIA_RIGHT = { a: 'controls', b: 'muted', c: 'controls' };

export default {
  'w1.3.1': {
    engine: 'slots',
    kind: 'Give directions',
    title: 'Where does each link go?',
    goal: 'Four links on the café page. Give each one the href that takes visitors where its text promises.',
    prompt: 'Click a blank, then an href. The output says where the browser would really go.',
    hint: 'Own pages: a relative path. Other sites: the full https:// URL. Email: mailto:. Same page: # and the id.',
    win: 'Every link goes where it promises: a path, a mailto:, an in-page #id and a full URL.',
    outLabel: 'Where the browser goes',
    lines: Object.entries(HREFS).map(([k, h]) => `<a href="{${k}}">${h.label}</a>`),
    slots: {
      home: ['index.html', '#index', 'https://index.html'],
      mail: ['mailto:hello@example.com', 'hello@example.com', 'email:hello@example.com'],
      hours: ['#hours', 'hours', '#id=hours'],
      wiki: ['https://en.wikipedia.org/wiki/Coffee', 'en.wikipedia.org/wiki/Coffee', 'wikipedia'],
    },
    solution: Object.fromEntries(Object.entries(HREFS).map(([k, h]) => [k, h.right])),
    evaluate: (ch) => {
      const solved = Object.entries(HREFS).every(([k, h]) => ch[k] === h.right);
      return { output: Object.entries(HREFS).map(([k, h]) => `${h.label}: ${whereTo(k, ch[k])}`).join('\n'), solved, note: solved ? 'All four arrive.' : 'Follow each one.', tone: solved ? 'good' : 'mid' };
    },
  },
  'w1.3.2': {
    engine: 'slots',
    kind: 'Describe it',
    title: 'Alt text for three pictures',
    goal: 'Choose the alt for each picture, thinking of what a blind visitor needs to hear in that place.',
    prompt: 'Under each picture is what a screen reader says with your choice.',
    hint: 'A linked logo says where the link goes. Decoration gets an empty alt. A photo says what matters on that page.',
    win: 'Each picture says exactly what matters where it is, and the decoration stays quiet.',
    outLabel: 'Your HTML',
    lines: Object.entries(PICS).map(([k, p]) => `<img src="images/${p.src}" alt="{${k}}">  (${p.where})`),
    slots: {
      logo: ['Buna Corner home', 'image of logo', 'logo.png'],
      beans: ['alt="" (empty)', 'coffee beans image', 'no alt attribute'],
      cafe: ['Purple sign and brown door, next to the main gate', 'picture', 'cafe.jpg'],
    },
    solution: Object.fromEntries(Object.entries(PICS).map(([k, p]) => [k, p.right])),
    evaluate: (ch) => {
      const why = (k) => {
        const v = ch[k];
        if (v === PICS[k].right) return 'ok';
        if (/\.(png|jpg)$/.test(v) || v === 'no alt attribute') return 'a file name tells the listener nothing';
        if (/image|picture/.test(v)) return 'screen readers already say "image"; say what it shows';
        return 'say what matters here';
      };
      const solved = Object.entries(PICS).every(([k, p]) => ch[k] === p.right);
      return { output: Object.keys(PICS).map((k) => `${PICS[k].src}: ${why(k)}`).join('\n'), solved, note: solved ? 'Useful words only.' : 'Listen to each one.', tone: solved ? 'good' : 'mid' };
    },
    visual: (ch) => <Pictures ch={ch} />,
  },
  'w1.3.3': {
    engine: 'slots',
    kind: 'Build the list',
    title: 'A list inside a list item',
    goal: 'The menu has two categories (in no special order), and Hot drinks has two drinks. Fill in the tags so the drinks form a list inside the Hot drinks item.',
    prompt: 'Click a blank, then a tag. Lists hold only li; a sub-list lives inside its item.',
    hint: 'Categories in no special order: ul. The inner list opens and closes inside the Hot drinks item, then that item closes.',
    win: 'Two-level list: the drinks are a ul inside the Hot drinks li, and every list holds only li.',
    outLabel: 'The list the browser builds',
    lines: ['{a}', '  <li>Hot drinks', '    {b}', '      <li>Buna</li>', '      <li>Tea</li>', '    {c}', '  {d}', '  <li>Cold drinks</li>', '{e}'],
    slots: { a: ['<ul>', '<ol>', '<li>'], b: ['<ul>', '<li>', '</li>'], c: ['</ul>', '</li>'], d: ['</li>', '</ul>'], e: ['</ul>', '</ol>'] },
    solution: NEST_RIGHT,
    evaluate: (ch) => {
      const problems = [];
      if (ch.a === '<li>') problems.push('The list starts with an li, but an li needs a list around it.');
      if (ch.a === '<ol>') problems.push('ol means the order matters; two menu categories have no order: ul.');
      if ((ch.a === '<ul>' && ch.e !== '</ul>') || (ch.a === '<ol>' && ch.e !== '</ol>')) problems.push('The outer list closes with a different tag than it opened with.');
      if (ch.b !== '<ul>') problems.push(ch.b === '<li>' ? 'Buna and Tea need their own list (ul) around them, not an li.' : 'Closing Hot drinks before its drinks puts Buna and Tea straight into the outer list: not a sub-list.');
      if (ch.c !== '</ul>') problems.push('The inner list never closes.');
      if (ch.d !== '</li>') problems.push('The Hot drinks item never closes, so Cold drinks ends up inside it.');
      const solved = Object.entries(NEST_RIGHT).every(([k, v]) => ch[k] === v);
      const tree = '• Hot drinks\n    ◦ Buna\n    ◦ Tea\n• Cold drinks';
      return { output: solved ? tree : problems.join('\n'), solved, note: solved ? 'Two levels, clean.' : 'Fix the first problem listed.', tone: solved ? 'good' : 'mid' };
    },
  },
  'w1.3.4': {
    engine: 'stepper',
    kind: 'Step through',
    title: 'Listen to a table',
    goal: 'A screen reader moves through the price table cell by cell. Predict what it says for each cell, using the headers.',
    prompt: 'For every td, the screen reader adds the row header and the column header that belong to it.',
    hint: 'scope="row" headers name the row; scope="col" headers name the column.',
    win: 'With th and scope, every number comes with its meaning. Without them, a listener hears only "35 birr".',
    code: TABLE,
    varOrder: ['cell', 'screen reader says'],
    steps: [
      { line: 2, vars: { cell: '25 birr', 'screen reader says': 'Buna, Small, 25 birr' }, out: '', note: 'Row header Buna, column header Small, then the value.' },
      { line: 2, vars: { cell: '35 birr', 'screen reader says': 'Buna, Large, 35 birr' }, out: '', ask: { q: 'The next cell in the row: what is said?', options: ['35 birr', 'Buna, Large, 35 birr', 'Large, Buna, Tea'], answer: 1, hides: 'screen reader says', explain: 'Same row header (Buna), new column header (Large).' } },
      { line: 3, vars: { cell: '20 birr', 'screen reader says': 'Tea, Large, 20 birr' }, out: '', ask: { q: 'Down one row to 20 birr. What is said?', options: ['Tea, Large, 20 birr', 'Buna, Large, 20 birr', 'Tea, Small, 20 birr'], answer: 0, hides: 'screen reader says', explain: 'The row header changed to Tea; the column is still Large.' } },
      { line: 3, vars: { cell: '20 birr', 'screen reader says': '20 birr' }, out: '', ask: { q: 'Now imagine every th was a td with bold text. What would this cell say?', options: ['Tea, Large, 20 birr', '20 birr', 'Large'], answer: 1, hides: 'screen reader says', explain: 'Without real header cells there is nothing to add: just a number with no meaning.' } },
    ],
  },
  'w1.3.5': {
    engine: 'slots',
    kind: 'Flip the switches',
    title: 'Three players, three settings',
    goal: 'Visitors must be able to play the bell. The steam video is a silent background that starts by itself. The talk has sound, and visitors decide when to start it.',
    prompt: 'Boolean attributes are switches: written means on. Pick the switch each player needs.',
    hint: 'Visitors start it: controls. Autoplay only works muted. Sound that starts by itself is blocked and annoying.',
    win: 'Controls where visitors decide, muted where a video plays by itself.',
    outLabel: 'What visitors get',
    lines: ['<audio src="sounds/bell.wav" {a}></audio>', '<video src="steam.mp4" autoplay {b} loop></video>', '<video src="talk.mp4" {c}></video>'],
    slots: { a: ['controls', 'autoplay', NONE], b: ['muted', 'controls', NONE], c: ['controls', 'autoplay', 'autoplay muted'] },
    solution: MEDIA_RIGHT,
    evaluate: (ch) => {
      const lines = [
        ch.a === 'controls' ? 'bell: a player with a play button' : ch.a === 'autoplay' ? 'bell: tries to ring by itself; the browser blocks it, and there is no button' : 'bell: invisible, nobody can play it',
        ch.b === 'muted' ? 'steam: plays silently on its own, looping' : ch.b === 'controls' ? 'steam: autoplay with sound is blocked; it sits still with a player bar' : 'steam: autoplay with sound is blocked; it never starts',
        ch.c === 'controls' ? 'talk: waits for the visitor to press play' : ch.c === 'autoplay' ? 'talk: blocked from starting with sound, and no buttons' : 'talk: starts silently, with no way to unmute it',
      ];
      const solved = Object.entries(MEDIA_RIGHT).every(([k, v]) => ch[k] === v);
      return { output: lines.join('\n'), solved, note: solved ? 'Every player behaves.' : 'Fix the players that misbehave.', tone: solved ? 'good' : 'mid' };
    },
  },
};
