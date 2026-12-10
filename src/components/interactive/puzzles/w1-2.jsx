// Learn Web, module w1-2: TRY THIS configs (see registry.js). Pictures are plain JSX and never run learner code.

const mono = { fontFamily: 'var(--font-mono, monospace)', fontSize: 13 };

// Boxes inside boxes: the p and strong of the nesting puzzle.
function Boxes({ ok, crossed }) {
  const box = (label, color, children) => (
    <div style={{ border: `2px solid ${color}`, padding: '6px 10px', marginTop: 4 }}>
      <span style={{ ...mono, color }}>{label}</span>{children}
    </div>
  );
  if (!ok && !crossed) return <p style={{ ...mono, opacity: 0.7 }}>Fill the blanks to see the boxes.</p>;
  return (
    <div style={{ maxWidth: 340 }}>
      {box('p', 'var(--brand, #7c5cff)', crossed
        ? <div style={{ border: '2px dashed #d1495b', padding: '6px 10px', marginTop: 4, marginRight: -40 }}><span style={{ ...mono, color: '#d1495b' }}>strong sticks out of p</span></div>
        : box('strong', '#2f9e6e', null))}
    </div>
  );
}

// The outline drawn from the chosen heading levels.
const LEVELS = { a: 'Buna Corner', b: 'Menu', c: 'Hot drinks', d: 'Opening hours' };
const RIGHT_LEVELS = { a: 'h1', b: 'h2', c: 'h3', d: 'h2' };

// Which element fits each piece of text.
const MEANING = {
  a: { text: 'Warning:', why: 'it matters', el: 'strong' },
  b: { text: 'Ctrl', why: 'a key to press', el: 'kbd' },
  c: { text: 'macchiato', why: 'matches the search', el: 'mark' },
  d: { text: 'Monday', why: 'a date (2027-01-11)', el: 'time' },
  e: { text: 'print()', why: 'code', el: 'code' },
};
const LOOK = { strong: 'bold', kbd: 'a key cap', mark: 'highlighted', time: 'plain, but machine-readable', code: 'monospace', span: 'plain, no meaning' };

export default {
  'w1.2.1': {
    engine: 'slots',
    kind: 'Fix the boxes',
    title: 'Close in the right order',
    goal: 'Finish the paragraph so it has the class price and its strong element sits fully inside it.',
    prompt: 'Click a blank, then a choice. The picture shows the boxes the browser builds.',
    hint: 'Close the box you opened last first. Attribute values with spaces need quotes.',
    win: 'Inner box closed first, value in quotes: the browser builds exactly the tree you meant.',
    outLabel: 'What the browser builds',
    lines: ['<p {attr}>Today: <strong>buna{first}{second}'],
    slots: { attr: ['class="price special"', 'class=price special', '"price special"'], first: ['</p>', '</strong>'], second: ['</p>', '</strong>'] },
    solution: { attr: 'class="price special"', first: '</strong>', second: '</p>' },
    evaluate: (ch) => {
      const attrOk = ch.attr === 'class="price special"';
      const crossed = ch.first === '</p>';
      const doubled = ch.first === ch.second;
      const lines = [
        attrOk ? 'p has the classes price and special' : ch.attr === 'class=price special' ? 'p gets class "price" and a strange attribute named "special"' : 'p gets an attribute named "price special"? Not valid: an attribute needs a name',
        doubled ? `${ch.first} twice: one element never closes` : crossed ? 'p closes while strong is still open: the browser has to guess' : 'strong closes inside p',
      ];
      const solved = attrOk && !crossed && !doubled;
      return { output: lines.join('\n'), solved, note: solved ? 'Clean tree.' : 'Read each line of what the browser builds.', tone: solved ? 'good' : 'mid' };
    },
    visual: (ch) => <Boxes ok={ch.first === '</strong>' && ch.second === '</p>'} crossed={ch.first === '</p>'} />,
  },
  'w1.2.2': {
    engine: 'slots',
    kind: 'Fill the frame',
    title: 'A head for an Amharic menu',
    goal: 'The menu page is written in Amharic, must look right on phones, shows ፊደል and emoji, and its tab should say ምናሌ | Buna Corner. Fill the head.',
    prompt: 'Each line of the boilerplate has one job. The result shows what goes wrong with each choice.',
    hint: 'Amharic is am. UTF-8 covers every script. Phones need width=device-width. The title is what the tab shows.',
    win: 'Right language, right encoding, phone-ready, and a tab title that says what the page is.',
    outLabel: 'What visitors get',
    lines: ['<html lang="{lang}">', '<meta charset="{cs}">', '<meta name="viewport" content="{vp}">', '<title>{t}</title>'],
    slots: { lang: ['am', 'en', 'ethiopia'], cs: ['UTF-8', 'ASCII'], vp: ['width=device-width, initial-scale=1', 'width=980'], t: ['ምናሌ | Buna Corner', 'index.html', 'Page 1'] },
    solution: { lang: 'am', cs: 'UTF-8', vp: 'width=device-width, initial-scale=1', t: 'ምናሌ | Buna Corner' },
    evaluate: (ch) => {
      const lines = [
        ch.lang === 'am' ? 'lang: screen readers read it with an Amharic voice' : ch.lang === 'en' ? 'lang: screen readers read Amharic with an English voice' : 'lang: "ethiopia" is not a language code; browsers ignore it',
        ch.cs === 'UTF-8' ? 'charset: ፊደል and ☕ show correctly' : 'charset: ፊደል turns into garbage like áˆ°áˆ‹áˆ',
        ch.vp.startsWith('width=device') ? 'viewport: phones use their real width' : 'viewport: phones shrink the page until the text is tiny',
        ch.t === 'ምናሌ | Buna Corner' ? 'title: the tab says what the page is' : `title: the tab says "${ch.t}", which tells visitors nothing`,
      ];
      const solved = ch.lang === 'am' && ch.cs === 'UTF-8' && ch.vp.startsWith('width=device') && ch.t === 'ምናሌ | Buna Corner';
      return { output: lines.join('\n'), solved, note: solved ? 'Every line does its job.' : 'Fix the lines that go wrong.', tone: solved ? 'good' : 'mid' };
    },
  },
  'w1.2.3': {
    engine: 'slots',
    kind: 'Fix the outline',
    title: 'Levels, not sizes',
    goal: 'Give each heading the level that makes the café page read like a table of contents. Hot drinks is part of the menu; Opening hours is a new section.',
    prompt: 'Pick a level for each heading. The outline on the right is what a screen reader user hears.',
    hint: 'One h1 for the page. Sections are h2. Parts of a section are one level deeper.',
    win: 'A clean outline: one h1, sections at h2, and Hot drinks nested inside Menu.',
    outLabel: 'The outline',
    lines: ['<{a}>Buna Corner', '<{b}>Menu', '<{c}>Hot drinks', '<{d}>Opening hours'],
    slots: { a: ['h1', 'h2', 'h3', 'h4'], b: ['h1', 'h2', 'h3', 'h4'], c: ['h1', 'h2', 'h3', 'h4'], d: ['h1', 'h2', 'h3', 'h4'] },
    solution: RIGHT_LEVELS,
    evaluate: (ch) => {
      let prev = 0;
      const problems = [];
      const out = Object.keys(LEVELS).map((k) => {
        const n = +ch[k][1];
        if (n > prev + 1) problems.push(`${LEVELS[k]} skips from h${prev || 0} to h${n}`);
        prev = n;
        return `${'  '.repeat(n - 1)}${ch[k]}  ${LEVELS[k]}`;
      });
      const h1s = Object.keys(LEVELS).filter((k) => ch[k] === 'h1').length;
      if (h1s !== 1) problems.push(`${h1s} h1 headings: a page has exactly one`);
      const solved = Object.keys(RIGHT_LEVELS).every((k) => ch[k] === RIGHT_LEVELS[k]);
      if (!solved && !problems.length) problems.push('The levels are valid, but Hot drinks should be inside Menu and Opening hours beside it.');
      return { output: [...out, '', ...problems].join('\n'), solved, note: solved ? 'Reads like a table of contents.' : 'Read the outline as a list of contents.', tone: solved ? 'good' : 'mid' };
    },
  },
  'w1.2.4': {
    engine: 'slots',
    kind: 'Pick by meaning',
    title: 'One meaning, one element',
    goal: 'Each piece of text has a reason to be special. Wrap each in the element that says that reason.',
    prompt: 'Click a blank, then an element. Choose by meaning, not by how it looks.',
    hint: 'Importance: strong. A key: kbd. A search match: mark. A date: time. Code: code. span means nothing.',
    win: 'Every piece says what it is, so screen readers, search engines and CSS all understand it.',
    outLabel: 'Your HTML',
    lines: Object.entries(MEANING).map(([k, m]) => `{${k}}  "${m.text}"  (${m.why})`),
    slots: Object.fromEntries(Object.keys(MEANING).map((k) => [k, ['strong', 'kbd', 'mark', 'time', 'code', 'span']])),
    solution: Object.fromEntries(Object.entries(MEANING).map(([k, m]) => [k, m.el])),
    evaluate: (ch) => {
      const out = Object.entries(MEANING).map(([k, m]) => {
        const tag = ch[k];
        const attr = tag === 'time' ? ' datetime="2027-01-11"' : '';
        return `<${tag}${attr}>${m.text}</${tag}>  ${tag === m.el ? 'ok' : `looks ${LOOK[tag]}, but does not mean "${m.why}"`}`;
      });
      const solved = Object.entries(MEANING).every(([k, m]) => ch[k] === m.el);
      return { output: out.join('\n'), solved, note: solved ? 'Meaning first.' : 'Some elements look fine but say the wrong thing.', tone: solved ? 'good' : 'mid' };
    },
  },
  'w1.2.5': {
    engine: 'stepper',
    kind: 'Step through',
    title: 'What does the browser show?',
    goal: 'The browser reads each line one character at a time. Predict what each one shows on the page.',
    prompt: '< starts a tag and & starts a character reference. Everything else is plain text.',
    hint: 'A raw <p> starts a real paragraph. &amp; is &, &lt; is <, &nbsp; is a space that never breaks.',
    win: 'Now you can show any character: the special ones escaped, the rest typed directly.',
    code: [
      '<p>Coffee &amp; tea</p>',
      '<p>Use the <p> tag</p>',
      '<p>5 &lt; 7</p>',
      '<p>25&nbsp;birr</p>',
      '<p>&#9749; time</p>',
    ],
    varOrder: ['page shows'],
    steps: [
      { line: 0, vars: { 'page shows': 'Coffee & tea' }, out: '', ask: { q: 'What does line 1 show?', options: ['Coffee &amp; tea', 'Coffee & tea', 'Coffee tea'], answer: 1, hides: 'page shows', explain: '&amp; is the reference for &.' } },
      { line: 1, vars: { 'page shows': '"Use the" and "tag" in two separate paragraphs' }, out: '', ask: { q: 'What happens to the <p> in the middle?', options: ['It shows as text', 'It starts a real new paragraph', 'The browser shows an error'], answer: 1, hides: 'page shows', explain: 'A raw <p> is a tag. To show it, write &lt;p&gt;.' } },
      { line: 2, vars: { 'page shows': '5 < 7' }, out: '', ask: { q: 'What does line 3 show?', options: ['5 < 7', '5 &lt; 7', '5 7'], answer: 0, hides: 'page shows', explain: '&lt; is the reference for <.' } },
      { line: 3, vars: { 'page shows': '25 birr (never split across lines)' }, out: '', ask: { q: 'How is &nbsp; different from a normal space?', options: ['It is wider', 'It never becomes a line break', 'It is invisible'], answer: 1, explain: 'The number and the unit always stay on the same line.' } },
      { line: 4, vars: { 'page shows': '☕ time' }, out: '', note: '&#9749; is Unicode number 9749: the coffee emoji. With UTF-8 you could also type ☕ directly.' },
    ],
  },
};
