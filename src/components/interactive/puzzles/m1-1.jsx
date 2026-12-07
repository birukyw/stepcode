import Bit from '../../art/Bit';

// Module 1.1 puzzles: Thinking in Code.

/* ---------- 1.1.1 The Sequential Machine: reorder the robot's program ---------- */
const GRID = 3;
const WALL = '1,1';
const KEY = '2,0';
const DOOR = '2,2';

function robotRun(order, cards) {
  let x = 0; let y = 0; let key = false; let open = false;
  const out = [];
  const frames = [{ x, y, key, open, out: [...out], line: -1 }];
  for (let i = 0; i < order.length; i += 1) {
    const op = cards[order[i]].op;
    if (op === 'right' || op === 'down') {
      const nx = op === 'right' ? x + 1 : x; const ny = op === 'down' ? y + 1 : y;
      if (nx >= GRID || ny >= GRID || `${nx},${ny}` === WALL) {
        frames.push({ x, y, key, open, out: [...out], line: i, crash: true });
        return { frames, solved: false, message: `Line ${i + 1} walks into a wall. The robot does exactly what each line says, in order.` };
      }
      if (`${nx},${ny}` === DOOR && !key) {
        frames.push({ x, y, key, open, out: [...out], line: i, crash: true });
        return { frames, solved: false, message: 'The door is locked: the robot reached it before picking up the key.' };
      }
      x = nx; y = ny;
      if (`${x},${y}` === DOOR) open = true;
    } else if (op === 'key') {
      if (`${x},${y}` === KEY) key = true;
      else out.push('(nothing to pick up here)');
    } else if (op === 'print') {
      out.push(open ? 'Escaped!' : 'Escaped?! (but the robot is still inside)');
    }
    frames.push({ x, y, key, open, out: [...out], line: i });
  }
  const solved = open && out.length === 1 && out[0] === 'Escaped!';
  return {
    frames,
    solved,
    message: solved ? 'Out! Every line ran once, top to bottom, and the order made all the difference.'
      : open ? 'The robot escaped, but the print is in the wrong place: it should report escaping only after it is out.' : 'The robot never reached the door. Follow the lines one at a time.',
  };
}

function RobotGrid({ f }) {
  const cells = [];
  for (let y = 0; y < GRID; y += 1) {
    for (let x = 0; x < GRID; x += 1) {
      const id = `${x},${y}`;
      cells.push(
        <div key={id} className={`robo__cell ${id === WALL ? 'is-wall' : ''} ${f.crash && f.x === x && f.y === y ? 'is-crash' : ''}`}>
          {id === KEY && !f.key && <span className="robo__key" title="key">🔑</span>}
          {id === DOOR && <span className={`robo__door ${f.open ? 'is-open' : ''}`} title="door">{f.open ? '🚪' : '🔒'}</span>}
          {f.x === x && f.y === y && <span className="robo__bot"><Bit mood={f.crash ? 'sad' : f.open ? 'cheer' : 'idle'} size={34} /></span>}
        </div>,
      );
    }
  }
  return (
    <div className="robo">
      <div className="robo__grid">{cells}</div>
      <div className="robo__console">
        <span>Console</span>
        <pre>{f.out.length ? f.out.join('\n') : ' '}</pre>
        {f.key && <em>holding the key</em>}
      </div>
    </div>
  );
}

const ROBOT_CARDS = {
  r1: { id: 'r1', text: 'move("right")', op: 'right' },
  d1: { id: 'd1', text: 'move("down")', op: 'down' },
  k: { id: 'k', text: 'pick_up("key")', op: 'key' },
  r2: { id: 'r2', text: 'move("right")', op: 'right' },
  d2: { id: 'd2', text: 'move("down")', op: 'down' },
  p: { id: 'p', text: 'print("Escaped!")', op: 'print' },
};

/* ---------- 1.1.3 Arithmetic & Modular Clocks ---------- */
const ops = {
  '//': (a, b) => Math.floor(a / b),
  '%': (a, b) => ((a % b) + b) % b,
  '/': (a, b) => a / b,
  '*': (a, b) => a * b,
  '+': (a, b) => a + b,
  '-': (a, b) => a - b,
};
const show = (v) => (Number.isInteger(v) ? String(v) : String(Math.round(v * 10000) / 10000));

function Clock({ h, m }) {
  const ok = Number.isInteger(h) && Number.isInteger(m) && h >= 0 && h < 24 && m >= 0 && m < 60;
  const ha = ok ? ((h % 12) + m / 60) * 30 : 0;
  const ma = ok ? m * 6 : 0;
  return (
    <div className="clock">
      <svg viewBox="0 0 100 100" className="clock__face" aria-hidden="true">
        <circle cx="50" cy="50" r="44" className="clock__ring" />
        {Array.from({ length: 12 }, (_, i) => (
          <rect key={i} x="48.5" y="9" width="3" height={i % 3 === 0 ? 8 : 5} className="clock__tick" transform={`rotate(${i * 30} 50 50)`} />
        ))}
        {ok && <rect x="47.5" y="27" width="5" height="24" className="clock__hand clock__hand--h" transform={`rotate(${ha} 50 50)`} />}
        {ok && <rect x="48.5" y="15" width="3" height="36" className="clock__hand clock__hand--m" transform={`rotate(${ma} 50 50)`} />}
        <rect x="46" y="46" width="8" height="8" className="clock__pin" />
      </svg>
      <div className="clock__digital">{ok ? `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}` : '--:--'}</div>
      <p className="clock__label">Arrival time</p>
    </div>
  );
}

/* ---------- 1.1.4 boarding pass ---------- */
function Pass({ lines }) {
  return <div className="pass">{lines.map((l, i) => <div key={i} className={i === 0 || i === lines.length - 1 ? 'pass__border' : ''}>{l || ' '}</div>)}</div>;
}

export default {
  '1.1.1': {
    engine: 'reorder',
    kind: 'Timeline scrubber',
    title: 'Get Bit out of the room',
    goal: 'Put the six lines in the right order so Bit picks up the key, reaches the door, and only then prints "Escaped!".',
    prompt: 'Drag the lines (or use the arrows), then press Run. The grey block is a wall.',
    hint: 'The key is two squares to the right. The wall blocks the middle, so go right first, then down.',
    win: 'Escaped! A program runs line by line, top to bottom. Same lines, different order, different result.',
    cards: Object.values(ROBOT_CARDS),
    order: ['d1', 'p', 'k', 'r1', 'd2', 'r2'],
    solution: ['r1', 'r2', 'k', 'd1', 'd2', 'p'],
    simulate: (order) => robotRun(order, ROBOT_CARDS),
    render: (f) => <RobotGrid f={f} />,
  },
  '1.1.2': {
    engine: 'memory',
    kind: 'Memory pointer canvas',
    title: 'Where does each name point?',
    goal: 'After each line, wire every name tag to the object it points at. Watch what bonus does when score changes.',
    prompt: 'Click a name, then the object. Then press Check.',
    hint: 'bonus = score makes bonus point at the same object as score. The next line moves only the score tag.',
    win: 'Exactly. Names are labels on objects. Moving score to 25 does not drag bonus along: bonus still points at 10.',
    code: ['score = 10', 'bonus = score', 'score = 25'],
    names: ['score', 'bonus'],
    objects: [{ id: 10, label: '10', sub: 'id 1001' }, { id: 25, label: '25', sub: 'id 1002' }, { id: 35, label: '35', sub: 'id 1003' }],
    steps: [
      { line: 0, expect: { score: 10 }, explain: 'Line 1 creates the object 10 and sticks the label score on it.' },
      { line: 1, expect: { score: 10, bonus: 10 }, explain: 'Line 2 does not copy anything: bonus becomes a second label on the same 10.' },
      { line: 2, expect: { score: 25, bonus: 10 }, explain: 'Line 3 moves only the score label to a new object, 25.' },
    ],
  },
  '1.1.3': {
    engine: 'slots',
    kind: 'Token slots + dial',
    title: 'Set the arrival clock',
    goal: 'A trip takes 197 minutes and leaves at 22:00. Fill the blanks so the program prints the trip as hours and minutes and sets the clock to the right arrival time.',
    prompt: 'Click a blank, then a token. The clock and the output update straight away.',
    hint: '// gives whole hours (how many full 60s fit). % gives what is left over. A 24-hour clock wraps around with % 24.',
    win: '// and % are the clock-maker’s tools: whole units, then the remainder, and % 24 wraps past midnight.',
    lines: ['minutes = 197', 'hours = minutes {a} 60', 'mins = minutes {b} 60', 'arrive = (22 + hours) {c} 24', 'print(f"{hours}h {mins}m, arriving {arrive}:{mins}")'],
    slots: { a: ['//', '%', '/', '*'], b: ['//', '%', '/', '-'], c: ['%', '//', '+', '-'] },
    solution: { a: '//', b: '%', c: '%' },
    evaluate: (ch) => {
      const hours = ops[ch.a](197, 60);
      const mins = ops[ch.b](197, 60);
      const arrive = ops[ch.c](22 + hours, 24);
      const solved = ch.a === '//' && ch.b === '%' && ch.c === '%';
      const note = !Number.isInteger(hours) ? '/ always gives a float: 3.2833 hours is not something a clock can show.'
        : hours !== 3 ? 'hours should be the number of whole hours in 197 minutes.'
          : mins !== 17 ? 'mins should be the minutes left over after the whole hours.'
            : arrive !== 1 ? '22 + 3 is 25, which is not a time on a 24-hour clock. Wrap it.' : 'All three parts are right.';
      return { output: `${show(hours)}h ${show(mins)}m, arriving ${show(arrive)}:${show(mins)}`, solved, note, tone: solved ? 'good' : 'mid' };
    },
    visual: (ch) => {
      if (!ch.a || !ch.b || !ch.c) return <Clock h={null} m={null} />;
      const hours = ops[ch.a](197, 60); const mins = ops[ch.b](197, 60);
      return <Clock h={ops[ch.c](22 + hours, 24)} m={mins} />;
    },
  },
  '1.1.4': {
    engine: 'slots',
    kind: 'Token-slot builder',
    title: 'Print the boarding pass',
    goal: 'Make the pass print a 20-character border of = on the top and bottom, the passenger line with real values, and the gate number.',
    prompt: 'Fill the blanks; the boarding pass below is the real output.',
    hint: 'A string times a number repeats it. An f in front of the quotes fills in the {names}. To put a number after text in print, separate them with a comma.',
    win: 'Nice pass. "=" * 20 repeats a string, f"..." fills in values, and print("Gate", 7) joins items with a space.',
    outLabel: 'Boarding pass',
    lines: ['name = "Ada"', 'seat = "14C"', 'border = "=" {a} 20', 'print(border)', 'print({b}"Passenger: {name}  Seat: {seat}")', 'print("Gate" {c} 7)', 'print(border)'],
    slots: { a: ['*', '+', '//'], b: ['f', 'r', '(none)'], c: [',', '+', '*'] },
    solution: { a: '*', b: 'f', c: ',' },
    evaluate: (ch) => {
      const errors = [];
      let border;
      if (ch.a === '*') border = '='.repeat(20);
      else { errors.push(ch.a === '+' ? 'TypeError: can only concatenate str (not "int") to str' : "TypeError: unsupported operand type(s) for //: 'str' and 'int'"); }
      if (errors.length) return { output: `Traceback (most recent call last):\n  line 3\n${errors[0]}`, solved: false, tone: 'bad', note: 'Line 3 crashed. Which operator repeats a string?' };
      const passenger = ch.b === 'f' ? 'Passenger: Ada  Seat: 14C' : 'Passenger: {name}  Seat: {seat}';
      if (ch.c === '+') return { output: `${border}\n${passenger}\nTraceback (most recent call last):\n  line 6\nTypeError: can only concatenate str (not "int") to str`, solved: false, tone: 'bad', note: 'Text + number crashes. print can take several items separated by commas.' };
      const gate = ch.c === ',' ? 'Gate 7' : 'GateGateGateGateGateGateGate';
      const solved = ch.b === 'f' && ch.c === ',';
      return {
        output: [border, passenger, gate, border].join('\n'),
        solved,
        tone: solved ? 'good' : 'mid',
        note: ch.b !== 'f' ? 'Without the f, Python prints the braces literally.' : ch.c === '*' ? '"Gate" * 7 repeats the word seven times!' : '',
      };
    },
    visual: (ch, res) => (res && !res.output.includes('Traceback') ? <Pass lines={res.output.split('\n')} /> : <Pass lines={['====================', 'PASSENGER  ?', 'GATE ?', '====================']} />),
  },
  '1.1.5': {
    engine: 'slots',
    kind: 'Adversarial bug-hunter',
    title: 'The $1520 checkout',
    goal: 'The till adds two prices typed by the cashier, but 15 + 20 comes out as $1520. Wrap each input so all three test receipts pass.',
    prompt: 'input() always gives back text. Pick a converter for each blank, then read the test results.',
    hint: 'Text + text glues the strings together. One test has prices with decimals, so whole numbers are not enough.',
    win: 'All receipts pass. input() returns a str; float(...) turns it into a number that can have decimals.',
    outLabel: 'Test receipts',
    lines: ['a = input("Price 1: ")', 'b = input("Price 2: ")', 'total = {x}(a) + {y}(b)', 'print(f"Total: ${total}")'],
    slots: { x: ['str', 'int', 'float'], y: ['str', 'int', 'float'] },
    solution: { x: 'float', y: 'float' },
    evaluate: (ch) => {
      const tests = [['15', '20', 35], ['2.5', '1.5', 4], ['7', '3', 10]];
      const conv = (fn, s) => {
        if (fn === 'str') return { v: s, str: true };
        if (fn === 'int') { if (!/^-?\d+$/.test(s)) throw new Error(`ValueError: invalid literal for int() with base 10: '${s}'`); return { v: parseInt(s, 10) }; }
        return { v: parseFloat(s), float: true };
      };
      let pass = 0;
      const rows = tests.map(([a, b, want]) => {
        try {
          const A = conv(ch.x, a); const B = conv(ch.y, b);
          if (A.str !== B.str) return `✗ ${a} + ${b}: TypeError (text + number)`;
          if (A.str) return `✗ ${a} + ${b} → Total: $${a}${b}`;
          const sum = A.v + B.v;
          const txt = A.float || B.float ? (Number.isInteger(sum) ? `${sum}.0` : String(sum)) : String(sum);
          if (Math.abs(sum - want) < 1e-9) { pass += 1; return `✓ ${a} + ${b} → Total: $${txt}`; }
          return `✗ ${a} + ${b} → Total: $${txt}`;
        } catch (e) { return `✗ ${a} + ${b}: ${e.message}`; }
      });
      return { output: rows.join('\n'), solved: pass === 3, tone: pass === 3 ? 'good' : 'bad', note: `${pass} of 3 receipts correct.` };
    },
  },
};
