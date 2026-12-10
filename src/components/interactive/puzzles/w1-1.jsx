// Learn Web, module w1-1: TRY THIS configs (see registry.js). The pictures are drawn with plain JSX, so they
// look the same in both themes and never run learner code.

// A tiny browser window showing how the café page renders for the chosen tags.
function MiniPage({ open, close, para }) {
  const headingOk = open === 'h1' && close === 'h1';
  const swallowed = open === 'h1' && close && close !== 'h1'; // the heading never closes: everything turns big
  const big = { fontSize: 22, fontWeight: 800, margin: '4px 0' };
  const normal = { fontSize: 14, margin: '4px 0' };
  return (
    <div className="pz-browser" style={{ border: '1.5px solid var(--edge)', background: '#fff', color: '#111', maxWidth: 360 }}>
      <div style={{ background: 'var(--surface-2)', color: 'var(--text)', fontSize: 11, padding: '4px 8px' }}>index.html</div>
      <div style={{ padding: '8px 12px', fontFamily: 'Georgia, serif' }}>
        {!open || !close ? <p style={{ ...normal, color: '#888' }}>Fill the blanks to see the page.</p> : (
          <>
            <p style={headingOk || swallowed ? big : normal}>Abebe&apos;s Coffee</p>
            <p style={swallowed ? big : normal}>Fresh buna every morning.</p>
            {para && para !== 'p' && <p style={{ ...normal, color: '#b42318' }}>(the paragraph never closes)</p>}
          </>
        )}
      </div>
    </div>
  );
}

// Which of the three files each line belongs to.
const SORT = {
  a: { text: '<h2>Opening hours</h2>', file: 'HTML' },
  b: { text: 'h2 { color: darkgreen; }', file: 'CSS' },
  c: { text: 'button.addEventListener("click", order);', file: 'JS' },
  d: { text: '<button>Order</button>', file: 'HTML' },
};
const FILE_OF = { HTML: 'index.html', CSS: 'style.css', JS: 'script.js' };

// The folder tree for the paths puzzle: the learner is writing inside pages/menu.html.
function Tree({ marks }) {
  const row = (indent, name, key) => (
    <div style={{ paddingLeft: indent * 16, fontFamily: 'var(--font-mono, monospace)', fontSize: 13 }}>
      {name}{key && marks[key] !== undefined && <b style={{ marginLeft: 8, color: marks[key] ? 'var(--ok, #2f9e6e)' : 'var(--bad, #d1495b)' }}>{marks[key] ? '✓ found' : '✗ 404'}</b>}
    </div>
  );
  return (
    <div style={{ border: '1.5px solid var(--edge)', padding: '8px 12px', maxWidth: 360 }}>
      {row(0, 'my-site/')}
      {row(1, 'index.html', 'home')}
      {row(1, 'css/')}
      {row(2, 'style.css', 'css')}
      {row(1, 'images/')}
      {row(2, 'logo.png', 'logo')}
      {row(1, 'pages/')}
      {row(2, 'menu.html  ← you are writing here')}
    </div>
  );
}

export default {
  'w1.1.1': {
    engine: 'stepper',
    kind: 'Step through',
    title: 'Follow one request',
    goal: 'You type buna.example/menu.html and press Enter. Step through the trip and predict each answer before it happens.',
    prompt: 'Each step is one part of the conversation between your browser and the server.',
    hint: 'Names first become numbers (DNS). The server answers with a status code. The browser asks again for every extra file the HTML mentions.',
    win: 'That is the whole trip: DNS, request, response, and one more request for every file the page needs.',
    code: [
      'You type buna.example/menu.html',
      'Browser -> DNS: where is buna.example?',
      'Browser -> server: GET /menu.html',
      'Server -> browser: 200 OK + the HTML',
      'Browser reads the HTML: it needs style.css',
      'Browser -> server: GET /style.css',
      'Server -> browser: 404 Not Found',
      'Browser draws the page',
    ],
    varOrder: ['address', 'status', 'files'],
    steps: [
      { line: 0, vars: { address: '?', status: '-', files: 'none' }, out: '', note: 'The browser knows the name, but not where that computer is.' },
      { line: 1, vars: { address: '203.0.113.7', status: '-', files: 'none' }, out: '', ask: { q: 'What does DNS send back?', options: ['The page', 'An IP address like 203.0.113.7', 'A status code'], answer: 1, hides: 'address', explain: 'DNS only turns the name into a number the browser can connect to.' } },
      { line: 2, vars: { address: '203.0.113.7', status: '-', files: 'none' }, out: '', note: 'The request names the path: which file the browser wants.' },
      { line: 3, vars: { address: '203.0.113.7', status: '200', files: 'menu.html' }, out: '', ask: { q: 'The file exists. Which status code comes with it?', options: ['200', '404', '500'], answer: 0, hides: 'status', explain: '200 means OK: here is your file.' } },
      { line: 5, vars: { address: '203.0.113.7', status: '200', files: 'menu.html' }, out: '', ask: { q: 'The HTML links style.css. What does the browser do?', options: ['Draws the page without it', 'Sends another request for /style.css', 'Asks DNS again'], answer: 1, explain: 'Every file a page mentions gets its own request. DNS is remembered, so it is not asked again.' } },
      { line: 6, vars: { address: '203.0.113.7', status: '404', files: 'menu.html' }, out: '', ask: { q: 'The stylesheet is really at /css/style.css. What does the server answer?', options: ['200 OK', '404 Not Found', '500 Server error'], answer: 1, hides: 'status', explain: 'Nothing exists at /style.css, so the server says 404. The path in the <link> is wrong.' } },
      { line: 7, vars: { address: '203.0.113.7', status: '404', files: 'menu.html' }, out: 'The menu shows up, but plain and unstyled.', note: 'The HTML arrived, the CSS did not: so the page has content but no styling. Fix the path and it would look right.' },
    ],
  },
  'w1.1.2': {
    engine: 'slots',
    kind: 'Sort the lines',
    title: 'Which file does each line go in?',
    goal: 'Put every line of the café page in the file where it belongs: HTML, CSS or JS.',
    prompt: 'Click a blank, then a language. A wrong file breaks the page in a way you can see below.',
    hint: 'Tags in angle brackets are HTML. selector { property: value; } is CSS. Code that reacts to clicks is JavaScript.',
    win: 'Sorted: structure in index.html, looks in style.css, behaviour in script.js.',
    outLabel: 'What the browser does',
    lines: Object.entries(SORT).map(([k, l]) => `{${k}}  ${l.text}`),
    slots: Object.fromEntries(Object.keys(SORT).map((k) => [k, ['HTML', 'CSS', 'JS']])),
    solution: Object.fromEntries(Object.entries(SORT).map(([k, l]) => [k, l.file])),
    evaluate: (ch) => {
      const lines = Object.entries(SORT).map(([k, l]) => {
        if (!ch[k]) return `${l.text}  ->  ?`;
        if (ch[k] === l.file) return `${FILE_OF[ch[k]]}: ok`;
        if (ch[k] === 'HTML') return `index.html: shows "${l.text}" as plain text on the page`;
        if (ch[k] === 'CSS') return `style.css: not a CSS rule, the browser skips it`;
        return `script.js: SyntaxError, the script stops`;
      });
      const solved = Object.entries(SORT).every(([k, l]) => ch[k] === l.file);
      return { output: lines.join('\n'), solved, note: solved ? 'Every line is in its file.' : 'Look at what goes wrong for each misplaced line.', tone: solved ? 'good' : 'mid' };
    },
  },
  'w1.1.4': {
    engine: 'slots',
    kind: 'Walk the tree',
    title: 'Paths from a page in a folder',
    goal: 'You are writing inside pages/menu.html. Pick the path for each link so the home page, the stylesheet and the logo are all found.',
    prompt: 'Each path is a walk from the folder you are in. The tree marks each file found or 404.',
    hint: 'menu.html sits in pages/. To reach anything outside pages/, go up first with ../',
    win: 'Every file found. From inside a folder, ../ climbs back to the root before walking down again.',
    outLabel: 'Links in menu.html',
    lines: ['<a href="{home}">Home</a>', '<link rel="stylesheet" href="{css}">', '<img src="{logo}" alt="Logo">'],
    slots: {
      home: ['index.html', '../index.html', 'pages/index.html'],
      css: ['css/style.css', '../css/style.css', '../style.css'],
      logo: ['images/logo.png', '../images/logo.png', '../../images/logo.png'],
    },
    solution: { home: '../index.html', css: '../css/style.css', logo: '../images/logo.png' },
    evaluate: (ch) => {
      const ok = { home: ch.home === '../index.html', css: ch.css === '../css/style.css', logo: ch.logo === '../images/logo.png' };
      const solved = ok.home && ok.css && ok.logo;
      const why = (k, v) => (!v ? `${k}: ?` : ok[k] ? `${k}: found` : v.startsWith('../../') ? `${k}: 404, that climbs out of the site` : v.startsWith('../') ? `${k}: 404, wrong folder after going up` : `${k}: 404, looks for pages/${v}`);
      return { output: ['home', 'css', 'logo'].map((k) => why(k, ch[k])).join('\n'), solved, note: solved ? 'All three found.' : 'A path without ../ looks inside pages/.', tone: solved ? 'good' : 'mid' };
    },
    visual: (ch) => <Tree marks={{ home: ch.home ? ch.home === '../index.html' : undefined, css: ch.css ? ch.css === '../css/style.css' : undefined, logo: ch.logo ? ch.logo === '../images/logo.png' : undefined }} />,
  },
  'w1.1.5': {
    engine: 'stepper',
    kind: 'Step through',
    title: 'Halve the hunt',
    goal: 'An 8-line page shows everything in huge bold text. Hide half the lines at a time and predict where the bug must be.',
    prompt: 'A hidden line is wrapped in <!-- -->. If the bug stays, it is in the lines still showing.',
    hint: 'Each test rules out half of the lines that are left. Keep the half where the bug still shows.',
    win: 'Three tests for eight lines: the unclosed <h2> on line 3. Halving finds bugs fast, even in long files.',
    code: [
      '<h1>Buna Corner</h1>',
      '<p>Fresh buna every morning.</p>',
      '<h2>Opening hours',
      '<p>Every day, 7:00 to 20:00.</p>',
      '<h2>Menu</h2>',
      '<p>Buna, macchiato, tea.</p>',
      '<h2>Find us</h2>',
      '<p>Next to the main gate.</p>',
    ],
    varOrder: ['showing', 'bug still there?'],
    steps: [
      { line: 0, vars: { showing: 'lines 1-8', 'bug still there?': 'yes' }, out: '', note: 'Everything after the first section is huge. Eight suspects.' },
      { line: 4, vars: { showing: 'lines 1-4', 'bug still there?': 'yes' }, out: '', ask: { q: 'Lines 5-8 are hidden and the bug is still there. Where is it?', options: ['In lines 1-4', 'In lines 5-8', 'Anywhere'], answer: 0, explain: 'The hidden lines cannot cause what you still see. Four suspects left.' } },
      { line: 2, vars: { showing: 'lines 1-2', 'bug still there?': 'no' }, out: '', ask: { q: 'Now only lines 1-2 show, and they look fine. Where is the bug?', options: ['In lines 1-2', 'In lines 3-4', 'It is gone for good'], answer: 1, hides: 'bug still there?', explain: 'Lines 1-2 are clean, so the bug is in lines 3-4. Two suspects.' } },
      { line: 2, vars: { showing: 'lines 1-3', 'bug still there?': 'yes' }, out: 'Line 3 has no </h2>.', ask: { q: 'Adding line 3 back brings the bug back. What is wrong with it?', options: ['The h2 never closes', 'h2 is not a real tag', 'The text is too long'], answer: 0, explain: 'Without </h2> the heading swallows every line after it.' } },
    ],
  },
  'w1.1.3': {
    engine: 'slots',
    kind: 'Fill the tags',
    title: 'Label the café page',
    goal: 'Make "Abebe\'s Coffee" the main heading and "Fresh buna every morning." a normal paragraph, with every tag closed.',
    prompt: 'Click a blank, then a tag name. The little browser shows the page as it would really look.',
    hint: 'The main heading of a page is h1. An opening tag and its closing tag use the same name; the closing one has the slash.',
    win: 'That is a real page. <h1> labels the main heading, <p> a paragraph, and each closing tag repeats the name with a slash.',
    outLabel: 'Page',
    lines: ['<{a}>Abebe\'s Coffee</{b}>', '<p>Fresh buna every morning.</{c}>'],
    slots: { a: ['h1', 'p', 'title'], b: ['h1', 'p', 'h2'], c: ['p', 'h1', 'br'] },
    solution: { a: 'h1', b: 'h1', c: 'p' },
    evaluate: (ch) => {
      const solved = ch.a === 'h1' && ch.b === 'h1' && ch.c === 'p';
      const note = ch.a === 'title' ? '<title> is the text on the browser tab, not a heading on the page.'
        : ch.a === 'p' ? 'A <p> is a normal paragraph. The café name should be the main heading.'
          : ch.b !== ch.a ? 'The closing tag must repeat the opening tag\'s name, or the heading never ends.'
            : ch.c !== 'p' ? 'The paragraph opens with <p>, so it must close with </p>.' : 'Every tag is labelled and closed.';
      return { output: solved ? 'A big heading, then a normal paragraph.' : 'Not quite the page we want yet.', solved, note, tone: solved ? 'good' : 'mid' };
    },
    visual: (ch) => <MiniPage open={ch.a} close={ch.b} para={ch.c} />,
  },
};
