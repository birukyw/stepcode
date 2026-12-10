// Learn Web, module w1-4: TRY THIS configs (see registry.js).

const NONE = '(nothing)';

// Which field fits each question.
const FIELDS = {
  a: { q: 'Which of 20 cities do you live in?', right: 'select' },
  b: { q: 'Small or large?', right: 'radio' },
  c: { q: 'A note for the barista', right: 'textarea' },
  d: { q: 'Add sugar?', right: 'checkbox' },
  e: { q: 'Your email address', right: 'email input' },
};
const WHY = {
  select: 'one choice from a long list, in one line',
  radio: 'one choice, all options visible',
  textarea: 'several lines of free text',
  checkbox: 'a yes/no switch',
  'email input': 'one line, @ keyboard, checked on submit',
};

const FORM = [
  '<form>',
  '  <input name="name" required>',
  '  <input type="number" name="cups" min="1" max="10">',
  '  <input type="tel" name="phone" pattern="09[0-9]{8}">',
  '  <button>Order</button>',
  '</form>',
];

export default {
  'w1.4.1': {
    engine: 'slots',
    kind: 'Match the halves',
    title: 'Labels and names',
    goal: 'The email label should focus its field when clicked, the email should be sent, and the Phone label should find its field.',
    prompt: 'A label finds its field when for and id are identical. A field is sent only if it has a name.',
    hint: 'for holds the id exactly, without #. Ids are case-sensitive.',
    win: 'Both labels point at their fields, and both fields are sent.',
    outLabel: 'What happens',
    lines: ['<label for="{a}">Email</label>', '<input type="email" id="email" name="{b}">', '<label for="phone">Phone</label>', '<input type="tel" id="{c}" name="phone">'],
    slots: { a: ['email', '#email', 'e-mail'], b: ['email', NONE], c: ['phone', 'tel', 'Phone'] },
    solution: { a: 'email', b: 'email', c: 'phone' },
    evaluate: (ch) => {
      const lines = [
        ch.a === 'email' ? 'Click "Email": the cursor jumps into the email field' : `Click "Email": nothing; no element has the id "${ch.a}"`,
        ch.c === 'phone' ? 'Click "Phone": the cursor jumps into the phone field' : `Click "Phone": nothing; the field's id is "${ch.c}", not "phone"`,
        `Sent: ${[ch.b === 'email' ? 'email=abebe@example.com' : null, 'phone=0911223344'].filter(Boolean).join(', ')}${ch.b === NONE ? '  (the email has no name, so it is left out)' : ''}`,
      ];
      const solved = ch.a === 'email' && ch.b === 'email' && ch.c === 'phone';
      return { output: lines.join('\n'), solved, note: solved ? 'Connected and sent.' : 'Read what happens line by line.', tone: solved ? 'good' : 'mid' };
    },
  },
  'w1.4.2': {
    engine: 'slots',
    kind: 'Build the groups',
    title: 'One question, one name',
    goal: 'A visitor chooses Large and ticks sugar. The form should send size=large and sugar=yes, and Small and Large must be one either-or choice.',
    prompt: 'Radios with the same name are one group. The name is the question; the value is the answer.',
    hint: 'Both radios answer the question "size". A checkbox sends its value when ticked.',
    win: 'size=large, sugar=yes: one question per name, one answer per value.',
    outLabel: 'Sent when the visitor picks Large and ticks sugar',
    lines: ['<input type="radio" name="{a}" value="small">', '<input type="radio" name="{b}" value="large">', '<input type="checkbox" name="sugar" value="{c}">'],
    slots: { a: ['size', 'small', 'large'], b: ['size', 'small', 'large'], c: ['yes', 'on?'] },
    solution: { a: 'size', b: 'size', c: 'yes' },
    evaluate: (ch) => {
      const sameGroup = ch.a === ch.b;
      const sent = [`${ch.b}=large`, `sugar=${ch.c === 'yes' ? 'yes' : 'on?'}`];
      if (!sameGroup) sent.unshift(`(${ch.a}: a separate group, so Small can be chosen too)`);
      const notes = [];
      if (!sameGroup) notes.push('Two names make two groups: both radios can be on at once.');
      else if (ch.a !== 'size') notes.push(`The group's name is "${ch.a}", so the server receives ${ch.a}=large: a confusing question name.`);
      if (ch.c !== 'yes') notes.push('Give the checkbox a clear value.');
      const solved = ch.a === 'size' && ch.b === 'size' && ch.c === 'yes';
      return { output: [sent.join(', '), ...notes].join('\n'), solved, note: solved ? 'Clean data.' : 'Read what the server would receive.', tone: solved ? 'good' : 'mid' };
    },
  },
  'w1.4.3': {
    engine: 'slots',
    kind: 'Fit the field',
    title: 'The right field for each question',
    goal: 'Five questions on the order form. Choose the field that makes each one quickest and clearest to answer.',
    prompt: 'Long lists, short choices, free text, yes/no and typed answers each have their field.',
    hint: 'Many options: select. Few options: radio. Long text: textarea. Yes/no: checkbox. An email: an email input.',
    win: 'Every question has the field that fits its answer.',
    outLabel: 'Why',
    lines: Object.entries(FIELDS).map(([k, f]) => `{${k}}  ${f.q}`),
    slots: Object.fromEntries(Object.keys(FIELDS).map((k) => [k, ['select', 'radio', 'textarea', 'checkbox', 'email input']])),
    solution: Object.fromEntries(Object.entries(FIELDS).map(([k, f]) => [k, f.right])),
    evaluate: (ch) => {
      const solved = Object.entries(FIELDS).every(([k, f]) => ch[k] === f.right);
      const out = Object.entries(FIELDS).map(([k, f]) => `${f.q}: ${ch[k] === f.right ? `${ch[k]}, ${WHY[ch[k]]}` : `${ch[k]} is ${WHY[ch[k]]}; is that this answer?`}`);
      return { output: out.join('\n'), solved, note: solved ? 'A fitting field for each.' : 'Think about the shape of each answer.', tone: solved ? 'good' : 'mid' };
    },
  },
  'w1.4.4': {
    engine: 'stepper',
    kind: 'Step through',
    title: 'Which guard stops it?',
    goal: 'Visitors press Order with different answers. Predict which attribute stops each attempt, and when the form is finally sent.',
    prompt: 'The browser checks the fields in order and stops at the first problem.',
    hint: 'required: not empty. min/max: in range. pattern: matches the whole value. Empty optional fields are not checked.',
    win: 'Each guard checks one thing. Together they catch the common mistakes before anything is sent.',
    code: FORM,
    varOrder: ['name', 'cups', 'phone', 'result'],
    steps: [
      { line: 1, vars: { name: '(empty)', cups: '2', phone: '0911223344', result: 'stopped at name' }, out: '', ask: { q: 'Name is empty. What happens?', options: ['Sent anyway', 'Stopped by required on name', 'Stopped by pattern'], answer: 1, hides: 'result', explain: '"Please fill out this field."' } },
      { line: 2, vars: { name: 'Sara', cups: '0', phone: '0911223344', result: 'stopped at cups' }, out: '', ask: { q: 'Name is Sara, cups is 0. What happens?', options: ['Sent', 'Stopped by min="1"', 'Stopped by required'], answer: 1, hides: 'result', explain: '"Value must be greater than or equal to 1."' } },
      { line: 3, vars: { name: 'Sara', cups: '2', phone: '911223344', result: 'stopped at phone' }, out: '', ask: { q: 'Phone 911223344 (the 0 is missing). What happens?', options: ['Sent', 'Stopped by the pattern'], answer: 1, hides: 'result', explain: 'The pattern needs 09 and 8 more digits: 10 in all.' } },
      { line: 3, vars: { name: 'Sara', cups: '2', phone: '(empty)', result: 'sent' }, out: '[preview] Form submitted: name=Sara, cups=2, phone=', ask: { q: 'Phone left empty, everything else fine. What happens?', options: ['Stopped by the pattern', 'Sent: phone is not required'], answer: 1, hides: 'result', explain: 'An empty optional field is not checked against its pattern. Add required if it must be filled.' } },
    ],
  },
};
