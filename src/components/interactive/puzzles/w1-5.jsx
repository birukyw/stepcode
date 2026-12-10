// Learn Web, module w1-5: TRY THIS configs (see registry.js).

const REGIONS = {
  a: { what: 'The logo and the café name, top of every page', right: 'header' },
  b: { what: 'The site menu: Home, Menu, Contact', right: 'nav' },
  c: { what: "This page's own content", right: 'main' },
  d: { what: '"Did you know?" box beside the content', right: 'aside' },
  e: { what: 'Copyright and contact details', right: 'footer' },
};
const SAYS = { header: 'banner', nav: 'navigation', main: 'main', aside: 'complementary', footer: 'content info', div: '(nothing: not a landmark)' };

const CHUNKS = {
  a: { what: 'A news post you could share on its own', right: 'article' },
  b: { what: 'The "Opening hours" part of the page, with an h2', right: 'section' },
  c: { what: 'A box that only exists to put two things side by side', right: 'div' },
  d: { what: 'A customer review under a product', right: 'article' },
};

const PAGE = [
  '<a href="#main">Skip to main content</a>',
  '<h1>Order</h1>',
  '<div class="button" onclick="order()">Order now</div>',
  '<label for="n">Name</label> <input id="n">',
  '<button type="submit">Send</button>',
  '<p>Questions? <a href="mailto:hi@example.com">Email us</a></p>',
];

const MESSAGES = {
  a: { msg: 'End tag "h2" seen, but there were open elements (line 1: <h1>Menu</h2>)', right: 'close with </h1>' },
  b: { msg: 'Duplicate ID "price" (line 5)', right: 'rename one id' },
  c: { msg: 'An img element must have an alt attribute (line 3)', right: 'add alt' },
  d: { msg: 'Element "li" not allowed as child of element "div" (line 7)', right: 'wrap in ul' },
};
const FIXES = ['close with </h1>', 'rename one id', 'add alt', 'wrap in ul', 'delete the line'];

const HEAD = {
  a: { tag: '<title>Menu | Buna Corner</title>', right: 'the browser tab and search link' },
  b: { tag: '<meta name="description" content="...">', right: 'the grey text in search results' },
  c: { tag: '<meta property="og:image" content="https://...">', right: 'the picture in a Telegram card' },
  d: { tag: '<link rel="icon" href="images/logo.png">', right: 'the little icon on the tab' },
};
const PLACES = ['the browser tab and search link', 'the grey text in search results', 'the picture in a Telegram card', 'the little icon on the tab'];

export default {
  'w1.5.1': {
    engine: 'slots',
    kind: 'Signs on the doors',
    title: 'Landmarks for the café page',
    goal: 'Five regions of the café page. Give each the landmark element that describes it.',
    prompt: 'The output is the list of landmarks a screen reader offers for jumping around.',
    hint: 'Top: header. Menu: nav. Unique content: main. Beside it: aside. Bottom: footer.',
    win: 'A screen reader user can now jump straight to any region, starting with main.',
    outLabel: 'Landmarks a screen reader lists',
    lines: Object.entries(REGIONS).map(([k, r]) => `<{${k}}>  ${r.what}`),
    slots: Object.fromEntries(Object.keys(REGIONS).map((k) => [k, ['header', 'nav', 'main', 'aside', 'footer', 'div']])),
    solution: Object.fromEntries(Object.entries(REGIONS).map(([k, r]) => [k, r.right])),
    evaluate: (ch) => {
      const solved = Object.entries(REGIONS).every(([k, r]) => ch[k] === r.right);
      const mains = Object.values(ch).filter((v) => v === 'main').length;
      const out = Object.entries(REGIONS).map(([k, r]) => `${SAYS[ch[k]]}: ${r.what}${ch[k] === r.right ? '' : '  ?'}`);
      if (mains !== 1) out.push(`${mains} main landmarks: a page has exactly one.`);
      return { output: out.join('\n'), solved, note: solved ? 'Every region is signposted.' : 'Lines with ? have the wrong sign.', tone: solved ? 'good' : 'mid' };
    },
  },
  'w1.5.2': {
    engine: 'slots',
    kind: 'Stand alone?',
    title: 'article, section or div',
    goal: 'Choose the element for each chunk of content.',
    prompt: 'Could it be shared on its own? article. A titled part of something? section. Only a box? div.',
    hint: 'Posts and reviews stand alone. A themed part with a heading is a section. Layout boxes are divs.',
    win: 'Each chunk says what it is: standalone pieces, titled parts and plain boxes.',
    outLabel: 'Why',
    lines: Object.entries(CHUNKS).map(([k, c]) => `<{${k}}>  ${c.what}`),
    slots: Object.fromEntries(Object.keys(CHUNKS).map((k) => [k, ['article', 'section', 'div']])),
    solution: Object.fromEntries(Object.entries(CHUNKS).map(([k, c]) => [k, c.right])),
    evaluate: (ch) => {
      const why = { article: 'makes sense on its own', section: 'a titled part of something bigger', div: 'a box with no meaning' };
      const solved = Object.entries(CHUNKS).every(([k, c]) => ch[k] === c.right);
      return { output: Object.entries(CHUNKS).map(([k, c]) => `${c.what}: ${ch[k]} = ${why[ch[k]]}${ch[k] === c.right ? '' : '?'}`).join('\n'), solved, note: solved ? 'Right element for each.' : 'Ask the two questions for each line.', tone: solved ? 'good' : 'mid' };
    },
  },
  'w1.5.3': {
    engine: 'stepper',
    kind: 'Step through',
    title: 'Tab through the page',
    goal: 'Press Tab again and again. Predict where the keyboard focus lands each time.',
    prompt: 'Tab stops only at links, buttons and form fields, in the order they appear.',
    hint: 'Headings and divs are not stops. A div with onclick is still a div.',
    win: 'Tab skipped the fake button: keyboard users can never press it. A real button would have been a stop.',
    code: PAGE,
    varOrder: ['Tab', 'focus on'],
    steps: [
      { line: 0, vars: { Tab: '1', 'focus on': 'Skip to main content (link)' }, out: '', note: 'The skip link is the first stop.' },
      { line: 3, vars: { Tab: '2', 'focus on': 'Name field' }, out: '', ask: { q: 'Second Tab. Where does focus land?', options: ['The h1', 'The "Order now" div', 'The Name field'], answer: 2, hides: 'focus on', explain: 'Headings are not stops, and the div is not interactive, so Tab jumps to the field.' } },
      { line: 4, vars: { Tab: '3', 'focus on': 'Send (button)' }, out: '', ask: { q: 'Third Tab?', options: ['Send button', 'Order now div', 'Email link'], answer: 0, hides: 'focus on', explain: 'A real button is always a stop.' } },
      { line: 5, vars: { Tab: '4', 'focus on': 'Email us (link)' }, out: '', ask: { q: 'Fourth Tab?', options: ['Email us link', 'Back to Order now', 'Nothing'], answer: 0, hides: 'focus on', explain: 'Links are stops. The Order now div was never reached.' } },
    ],
  },
  'w1.5.4': {
    engine: 'slots',
    kind: 'Match the fix',
    title: 'Silence the validator',
    goal: 'Four validator messages about the menu page. Pick the fix for each one.',
    prompt: 'Each message names a broken rule and a line. Choose the change that follows the rule.',
    hint: 'Closing tags match opening ones. Ids are unique. Images need alt. li lives in ul or ol.',
    win: 'Zero errors. Each message pointed straight at its fix.',
    outLabel: 'Validator after your fixes',
    lines: Object.entries(MESSAGES).map(([k, m]) => `{${k}}  ${m.msg}`),
    slots: Object.fromEntries(Object.keys(MESSAGES).map((k) => [k, FIXES])),
    solution: Object.fromEntries(Object.entries(MESSAGES).map(([k, m]) => [k, m.right])),
    evaluate: (ch) => {
      const left = Object.entries(MESSAGES).filter(([k, m]) => ch[k] !== m.right);
      const out = left.length ? left.map(([k, m]) => `Error: ${m.msg}${ch[k] === 'delete the line' ? '  (deleting hides the content too)' : ''}`) : ['Document checking completed. No errors or warnings to show.'];
      return { output: out.join('\n'), solved: !left.length, note: left.length ? `${left.length} error(s) left.` : 'Clean.', tone: left.length ? 'mid' : 'good' };
    },
  },
  'w1.5.5': {
    engine: 'slots',
    kind: 'Follow the tag',
    title: 'Where does each head line show?',
    goal: 'Each line of the head feeds one preview. Match every tag with the place where people see it.',
    prompt: 'Nothing in the head is drawn on the page, but each line shows up somewhere.',
    hint: 'title: tabs and search links. description: search snippet. og:image: chat cards. icon: the tab icon.',
    win: 'Four lines, four previews: that is how people decide to click.',
    outLabel: 'Where it shows',
    lines: Object.entries(HEAD).map(([k, h]) => `${h.tag}  →  {${k}}`),
    slots: Object.fromEntries(Object.keys(HEAD).map((k) => [k, PLACES])),
    solution: Object.fromEntries(Object.entries(HEAD).map(([k, h]) => [k, h.right])),
    evaluate: (ch) => {
      const solved = Object.entries(HEAD).every(([k, h]) => ch[k] === h.right);
      return { output: Object.entries(HEAD).map(([k, h]) => `${h.tag.split(' ')[0]}...: ${ch[k] === h.right ? 'yes' : 'no, look again'}`).join('\n'), solved, note: solved ? 'All matched.' : 'Some tags are in the wrong place.', tone: solved ? 'good' : 'mid' };
    },
  },
};
