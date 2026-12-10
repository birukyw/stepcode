import { useState } from 'react';
import { Link } from 'react-router-dom';
import Bit from '../art/Bit';
import { runPython, preloadPython, isPythonReady } from '../../utils/pyRunner';

// "Try it right now": real Python, in the browser, on the home page. Python loads only when the visitor
// shows interest (focus or hover), so the home page itself stays light.

const CHALLENGES = [
  {
    id: 'hello',
    label: 'Say hello',
    task: 'Change the name to yours, then press Run.',
    code: 'name = "Ada"\nprint("Hello, " + name + "!")\nprint("Welcome to CodeTemar.")\n',
  },
  {
    id: 'stairs',
    label: 'Build stairs',
    task: 'Make the stairs taller: change 5 to 8.',
    code: 'for step in range(1, 5 + 1):\n    print("#" * step)\n',
  },
  {
    id: 'reverse',
    label: 'Secret word',
    task: 'Reverse a word with slicing. Try "stressed", then your own.',
    code: 'word = "stressed"\nprint(word[::-1])\n',
  },
];

export default function TryIt() {
  const [pick, setPick] = useState(0);
  const [codes, setCodes] = useState(() => CHALLENGES.map((c) => c.code));
  const [out, setOut] = useState('');
  const [state, setState] = useState('idle'); // idle | loading | running | ok | error
  const c = CHALLENGES[pick];

  const warm = () => preloadPython();

  const run = async () => {
    setState(isPythonReady() ? 'running' : 'loading');
    setOut('');
    const res = await runPython(codes[pick], '', { timeoutMs: 5000 });
    if (res.fallback) {
      setState('error');
      setOut('Python could not load here. Check your connection and try again.');
      return;
    }
    const text = (res.output || '').replace(/\n+$/, '');
    const failed = /Traceback|Error:/.test(text) || res.timedOut;
    setOut(text || '(no output)');
    setState(failed ? 'error' : 'ok');
  };

  const onKey = (e) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      const el = e.target;
      const { selectionStart: a, selectionEnd: b, value } = el;
      const next = `${value.slice(0, a)}    ${value.slice(b)}`;
      setCodes((cs) => cs.map((x, i) => (i === pick ? next : x)));
      requestAnimationFrame(() => { el.selectionStart = el.selectionEnd = a + 4; });
    } else if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
      e.preventDefault();
      run();
    }
  };

  const mood = state === 'ok' ? 'cheer' : state === 'error' ? 'sad' : state === 'idle' ? 'wink' : 'think';
  const say = {
    idle: 'Go on, edit the code. You cannot break anything.',
    loading: 'Loading Python into your browser. Only the first run takes a few seconds...',
    running: 'Running...',
    ok: 'That was real Python, running right here. Imagine a whole course of this.',
    error: 'An error! Read the last line: it says what went wrong. Fix it and run again.',
  }[state];

  return (
    <section className="cx-sec tryit" id="try" onMouseEnter={warm} onFocus={warm} data-say="bit|Try the editor. That is real Python.">
      <h2 className="cx-h2">Try it yourself</h2>
      <p className="cx-sub">No sign-up, nothing to install. This is the same editor every lesson has.</p>

      <div className="tryit__box">
        <div className="tryit__tabs" role="tablist" aria-label="Mini challenges">
          {CHALLENGES.map((x, i) => (
            <button key={x.id} type="button" role="tab" aria-selected={i === pick} className={`tryit__tab ${i === pick ? 'is-on' : ''}`} onClick={() => { setPick(i); setOut(''); setState('idle'); }}>
              {x.label}
            </button>
          ))}
        </div>

        <div className="tryit__grid">
          <div className="tryit__editor">
            <div className="tryit__bar">
              <span>main.py</span>
              <span className="tryit__task">{c.task}</span>
            </div>
            <textarea
              value={codes[pick]}
              onChange={(e) => { const v = e.target.value; setCodes((cs) => cs.map((x, i) => (i === pick ? v : x))); }}
              onKeyDown={onKey}
              spellCheck={false}
              autoCapitalize="off"
              autoCorrect="off"
              aria-label={`Code for ${c.label}`}
              rows={6}
            />
            <div className="tryit__actions">
              <button type="button" className="cx-btn cx-btn--sm" onClick={run} disabled={state === 'loading' || state === 'running'}>
                {state === 'loading' ? 'Loading Python...' : state === 'running' ? 'Running...' : '▶ Run'}
              </button>
              <button type="button" className="tryit__reset" onClick={() => { setCodes((cs) => cs.map((x, i) => (i === pick ? CHALLENGES[i].code : x))); setOut(''); setState('idle'); }}>Reset</button>
              <span className="tryit__hint">Ctrl + Enter runs it too</span>
            </div>
          </div>

          <div className="tryit__side">
            <div className={`tryit__term tryit__term--${state}`}>
              <div className="tryit__bar"><span>Terminal</span>{state === 'ok' && <em>done</em>}</div>
              <pre>{out || <span className="tryit__muted">Press Run to see the output here.</span>}</pre>
            </div>
            <div className="tryit__bit">
              <Bit mood={mood} size={44} />
              <p>{say}</p>
            </div>
            {state === 'ok' && (
              <Link className="cx-btn tryit__cta" to="/python">Keep going: start Python for free</Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
