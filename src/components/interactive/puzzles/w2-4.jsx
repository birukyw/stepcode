// Learn Web, module w2-4: TRY THIS configs (see registry.js).

export default {
  'w2.4.1': {
    engine: 'slots',
    kind: 'Switch it on',
    title: 'Put the menu links in a row',
    goal: 'Three links are stacked. Turn the right element into a flex container so they sit side by side.',
    prompt: 'Flexbox is switched on at the parent, never at the items.',
    hint: 'The links are children of the ul. The ul needs display: flex.',
    win: 'display: flex on the ul makes it the container; its li children become flex items in a row.',
    outLabel: 'What you see',
    lines: ['{target} {', '  display: {d};', '}'],
    slots: { target: ['ul', 'li', 'body'], d: ['block', 'flex', 'inline'] },
    solution: { target: 'ul', d: 'flex' },
    evaluate: (ch) => {
      const solved = ch.target === 'ul' && ch.d === 'flex';
      let output;
      if (solved) output = 'Home   Menu   Contact   (in a row)';
      else if (ch.d === 'flex') output = `Each ${ch.target} is a container for its own children: the links still stack.`;
      else output = 'Home\nMenu\nContact   (stacked)';
      return { output, solved, note: solved ? 'The ul is the container, the li elements are the items.' : 'Switch on flex, on the parent of the links.', tone: solved ? 'good' : 'mid' };
    },
  },
  'w2.4.2': {
    engine: 'slots',
    kind: 'Line them up',
    title: 'A header bar',
    goal: 'The header holds a tall logo, then a menu. Get the logo at the left, the menu at the right, both centred vertically.',
    prompt: 'justify-content works along the row, align-items across it.',
    hint: 'space-between sends the first and last items to opposite ends. center in align-items centres them vertically.',
    win: 'space-between puts the logo and menu at opposite ends; align-items: center centres them against each other.',
    outLabel: 'The bar',
    lines: ['header {', '  display: flex;', '  justify-content: {j};', '  align-items: {a};', '}'],
    slots: { j: ['flex-start', 'center', 'space-between'], a: ['stretch', 'flex-start', 'center'] },
    solution: { j: 'space-between', a: 'center' },
    evaluate: (ch) => {
      const along = { 'flex-start': 'both packed at the left', center: 'both packed in the middle', 'space-between': 'logo left, menu right' }[ch.j];
      const across = { stretch: 'stretched to the same height', 'flex-start': 'stuck to the top', center: 'centred vertically' }[ch.a];
      const solved = ch.j === 'space-between' && ch.a === 'center';
      return { output: `Along the row: ${along}\nAcross the row: ${across}`, solved, note: solved ? 'Logo left, menu right, centred.' : 'Not the bar you wanted yet.', tone: solved ? 'good' : 'mid' };
    },
  },
  'w2.4.3': {
    engine: 'slots',
    kind: 'Wrap them up',
    title: 'Cards that wrap with space between',
    goal: 'Six cards must sit in a row, wrap onto new lines on a narrow screen, and have 16px between them.',
    prompt: 'Which values let items continue on a new line, and put space only between items?',
    hint: 'flex-wrap: wrap allows new lines. gap puts space between items without margins.',
    win: 'flex-wrap: wrap lets them fall onto new lines; gap: 16px spaces them without extra margins.',
    outLabel: 'On a phone',
    lines: ['.cards {', '  display: flex;', '  flex-wrap: {w};', '  {s}: {v};', '}'],
    slots: { w: ['nowrap', 'wrap'], s: ['gap', 'padding', 'margin'], v: ['0', '16px'] },
    solution: { w: 'wrap', s: 'gap', v: '16px' },
    evaluate: (ch) => {
      const wrapped = ch.w === 'wrap';
      const spaced = ch.s === 'gap' && ch.v === '16px';
      const solved = wrapped && spaced;
      const lines = [wrapped ? 'The cards fall onto new lines when the row is full.' : 'All six squash into one row.'];
      lines.push(spaced ? '16px between the cards, none at the edges.' : ch.s === 'gap' ? 'No space between the cards.' : `${ch.s} is not the way to space items: it adds space inside or outside the container.`);
      return { output: lines.join('\n'), solved, note: solved ? 'A wrapping, spaced row.' : 'Fix the lines that do not match.', tone: solved ? 'good' : 'mid' };
    },
  },
  'w2.4.4': {
    engine: 'slots',
    kind: 'Do the sum',
    title: 'Share a 600px row',
    goal: 'A 600px row holds a sidebar and a content area. Make the sidebar exactly 200px and the content take the rest (400px).',
    prompt: 'flex: 0 0 200px never grows and never shrinks. flex: 1 takes the leftover.',
    hint: 'The sidebar must not grow, so its grow is 0. The content must grow.',
    win: 'The sidebar keeps its 200px basis (0 0 200px); the content takes the leftover 400px.',
    outLabel: 'Widths',
    lines: ['.sidebar { flex: {a}; }', '.content { flex: {b}; }'],
    slots: { a: ['1', '0 0 200px', '2'], b: ['0', '1', '3'] },
    solution: { a: '0 0 200px', b: '1' },
    evaluate: (ch) => {
      const total = 600;
      let side;
      let main;
      if (ch.a === '0 0 200px') {
        side = 200;
        main = ch.b === '0' ? 0 : total - 200;
      } else {
        const ga = parseInt(ch.a, 10);
        const gb = parseInt(ch.b, 10);
        side = ga + gb === 0 ? 0 : Math.round((total * ga) / (ga + gb));
        main = total - side;
      }
      const solved = side === 200 && main === 400;
      return { output: `sidebar ${side}px, content ${main}px`, solved, note: solved ? 'Sidebar 200px, content 400px.' : 'Not 200 and 400 yet.', tone: solved ? 'good' : 'mid' };
    },
  },
  'w2.4.5': {
    engine: 'slots',
    kind: 'Keep it down',
    title: 'A footer that stays at the bottom',
    goal: 'The page is short, so the footer floats in the middle of a tall window. Make the body a column at least as tall as the window and let main take the spare height.',
    prompt: 'The body is a column; one child must grow and the body must be at least window height.',
    hint: 'flex-direction: column, min-height: 100vh, and flex: 1 on main.',
    win: 'A column body with min-height: 100vh and main { flex: 1 } pushes the footer to the bottom.',
    outLabel: 'The page',
    lines: ['body { display: flex; flex-direction: {d}; min-height: {h}; }', 'main { flex: {m}; }'],
    slots: { d: ['row', 'column'], h: ['0', '100vh'], m: ['0', '1'] },
    solution: { d: 'column', h: '100vh', m: '1' },
    evaluate: (ch) => {
      const solved = ch.d === 'column' && ch.h === '100vh' && ch.m === '1';
      let output;
      if (ch.d === 'row') output = 'header, main and footer sit side by side: not a page.';
      else if (ch.h !== '100vh') output = 'The body is only as tall as its content: the footer follows the text.';
      else if (ch.m !== '1') output = 'The body is tall, but nothing grows: the footer floats in the middle.';
      else output = 'Header at the top, footer at the bottom, main fills between.';
      return { output, solved, note: solved ? 'Sticky footer.' : 'The footer is not at the bottom yet.', tone: solved ? 'good' : 'mid' };
    },
  },
  'w2.4.6': {
    engine: 'slots',
    kind: 'Search bar',
    title: 'An input that stretches beside a button',
    goal: 'A search form has an input and a button. The input should take all the spare width and the button keep its size, 8px apart.',
    prompt: 'The form is the flex container; one item must grow.',
    hint: 'display: flex on the form, gap: 8px, and flex: 1 on the input.',
    win: 'display: flex puts them in a row; gap spaces them; flex: 1 on the input makes it take the rest.',
    outLabel: 'The search bar',
    lines: ['.search { display: {d}; gap: 8px; }', '.search input { flex: {i}; }', '.search button { flex: {b}; }'],
    slots: { d: ['block', 'flex'], i: ['0', '1'], b: ['0 0 auto', '1'] },
    solution: { d: 'flex', i: '1', b: '0 0 auto' },
    evaluate: (ch) => {
      const solved = ch.d === 'flex' && ch.i === '1' && ch.b === '0 0 auto';
      let output;
      if (ch.d !== 'flex') output = 'The input and the button are stacked.';
      else if (ch.i === '0') output = '[input small]  [Search]  (spare space on the right)';
      else if (ch.b === '1') output = '[input half] [Search button also stretched]';
      else output = '[input takes all the spare width] [Search]';
      return { output, solved, note: solved ? 'The input stretches, the button keeps its size.' : 'Not yet.', tone: solved ? 'good' : 'mid' };
    },
  },
};
