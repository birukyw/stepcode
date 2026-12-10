import { useEffect, useState } from 'react';

// The home hero's floating editor: it types a short program, "runs" it in the terminal card, then moves on
// to the next one. Python, Java and a data-structures snippet, so visitors see everything CodeTemar covers.

const DEMOS = [
  {
    lesson: 'Learn Python · Functions',
    file: 'main.py',
    run: 'python main.py',
    code: 'def greet(name):\n    return f"Hello, {name}!"\n\nfor n in ["Ada", "Linus"]:\n    print(greet(n))',
    out: ['Hello, Ada!', 'Hello, Linus!'],
  },
  {
    lesson: 'Learn Java · Loops',
    file: 'Main.java',
    run: 'java Main.java',
    code: 'public class Main {\n  public static void main(String[] a) {\n    for (int lv = 1; lv <= 3; lv++) {\n      System.out.println("Level " + lv);\n    }\n  }\n}',
    out: ['Level 1', 'Level 2', 'Level 3'],
  },
  {
    lesson: 'Speak Python · Stacks',
    file: 'stack.py',
    run: 'python stack.py',
    code: 'stack = []\nfor ch in "abc":\n    stack.append(ch)\n\nprint(stack.pop(), stack.pop())\nprint("left:", stack)',
    out: ['c b', "left: ['a']"],
  },
];

const KEYWORDS = new Set(['def', 'return', 'for', 'in', 'if', 'else', 'while', 'import', 'from', 'class', 'public', 'static', 'void', 'int', 'new', 'private']);

// A tiny highlighter: strings, numbers, keywords and called names. Enough for the demos above.
function highlight(text) {
  const out = [];
  const re = /("[^"\n]*"?|'[^'\n]*'?|f"[^"\n]*"?)|(\b\d+\b)|([A-Za-z_][A-Za-z0-9_]*)|(\s+|[^\sA-Za-z0-9_"'])/g;
  let m;
  let i = 0;
  while ((m = re.exec(text))) {
    const [tok, str, num, word] = m;
    let cls = null;
    if (str) cls = 'tok-str';
    else if (num) cls = 'tok-num';
    else if (word) {
      if (KEYWORDS.has(word)) cls = 'tok-kw';
      else if (text[m.index + word.length] === '(') cls = 'tok-fn';
    }
    out.push(cls ? <span key={i} className={cls}>{tok}</span> : tok);
    i += 1;
  }
  return out;
}

const reducedMotion = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export default function LiveHero() {
  const [demo, setDemo] = useState(0);
  const [typed, setTyped] = useState(0);
  const [lines, setLines] = useState(0);
  const d = DEMOS[demo];

  useEffect(() => {
    if (reducedMotion()) {
      setTyped(d.code.length);
      setLines(d.out.length);
      const t = setTimeout(() => setDemo((n) => (n + 1) % DEMOS.length), 6000);
      return () => clearTimeout(t);
    }
    let alive = true;
    const timers = [];
    const later = (fn, ms) => timers.push(setTimeout(() => alive && fn(), ms));
    setTyped(0);
    setLines(0);
    let t = 500;
    for (let c = 1; c <= d.code.length; c += 1) {
      t += d.code[c - 1] === '\n' ? 140 : 32;
      later(() => setTyped(c), t);
    }
    t += 450;
    for (let l = 1; l <= d.out.length; l += 1) {
      t += 260;
      later(() => setLines(l), t);
    }
    later(() => setDemo((n) => (n + 1) % DEMOS.length), t + 2800);
    return () => { alive = false; timers.forEach(clearTimeout); };
  }, [demo, d]);

  const done = typed >= d.code.length;
  const progress = Math.round((typed / d.code.length) * 100);

  return (
    <div className="heroart heroart--live" aria-hidden="true">
      <div className="heroart__stack">
        <div className="hcard hcard--lesson">
          <span className="hcard__label">{d.lesson}</span>
          <i className="hcard__bar"><b style={{ width: `${Math.max(8, progress)}%` }} /></i>
        </div>

        <div className="hcard hcard--code">
          <div className="hcard__top"><i /><i /><i /><span>{d.file}</span></div>
          <pre>{highlight(d.code.slice(0, typed))}<span className={`hcard__caret ${done ? 'is-idle' : ''}`} /></pre>
        </div>

        <div className="hcard hcard--term">
          <div className="hcard__top"><span>Terminal</span>{lines === d.out.length && <em>ran in 0.04s</em>}</div>
          <pre>
            <span className="tok-prompt">$</span> {done ? d.run : ''}
            {d.out.slice(0, lines).map((o) => `\n${o}`).join('')}
            {done && lines < d.out.length && <span className="hcard__caret" />}
          </pre>
        </div>
      </div>
      <div className="heroart__dots">
        {DEMOS.map((x, i) => <i key={x.file} className={i === demo ? 'is-on' : ''} />)}
      </div>
    </div>
  );
}
