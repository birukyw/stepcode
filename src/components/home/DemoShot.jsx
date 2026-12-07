import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import Bit from '../art/Bit';

// The "How it works" product panel. Each tab plays a short, self-running demo: a pixel cursor moves around,
// presses buttons, and the panel reacts like the real lesson page would. When a demo ends it calls onDone,
// so the home page can move on to the next tab. Visitors can still click the quiz answers themselves.

const LEARN_CODE = 'def greet(name):\n    return f"Hello, {name}"\n\nprint(greet("Ada"))';
const BAD_LINE = 'duration = f"{hours}h"';
const GOOD_LINE = 'duration = f"{hours}h {mins}m {secs:02}s"';
const KEEP = 'duration = f"{hours}h'.length; // the part both versions share: only the rest is retyped
const CHECKS = ['hours is 27', 'minutes is 26', 'duration is 27h 26m 05s', 'fuel_cost is 49.35', 'receipt prints correctly'];
const OPTIONS = ['14', '20', '24'];

const reduced = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const EMPTY = {
  lines: 0, typed: 0, ran: false, pressed: false, xp: null, face: 'read',
  picked: null, wrongFirst: null, shake: false, confetti: false,
  checks: [], fixing: 0, fixed: false, allPass: false, bar: 0,
};

// The end state of each demo, shown at once for reduced motion.
const FINAL = {
  learn: { lines: 6, typed: LEARN_CODE.length, ran: true, face: 'cheer' },
  practice: { picked: 0, wrongFirst: 1, face: 'cheer' },
  build: { checks: CHECKS.map(() => 'pass'), fixed: true, fixing: GOOD_LINE.length, allPass: true, bar: 100, face: 'cheer' },
};

function Cursor({ pos, down }) {
  if (!pos) return null;
  return (
    <span className={`demo-cursor ${down ? 'is-down' : ''}`} style={{ left: pos.x, top: pos.y }} aria-hidden="true">
      <svg viewBox="0 0 10 14" width="20" height="28" shapeRendering="crispEdges">
        <path d="M0 0h1v1h1v1h1v1h1v1h1v1h1v1h1v1h1v1h1v1h-3v1h1v1h1v2h-1v1h-1v-1h-1v-1h-1v-1h-1v1h-1v1h-1z" fill="#0a0b17" />
        <path d="M1 2h1v1h1v1h1v1h1v1h1v1h1v1h-2v1h1v1h1v1h-1v-1h-1v-1h-1v-1h-1v1h-1v1h-1z" fill="#fff" />
      </svg>
    </span>
  );
}

export default function DemoShot({ tab, playing, onDone, runId }) {
  const [s, setS] = useState(EMPTY);
  const [cursor, setCursor] = useState(null);
  const [down, setDown] = useState(false);
  const box = useRef(null);
  const runBtn = useRef(null);
  const opts = useRef([]);
  const codeLine = useRef(null);
  const checkBtn = useRef(null);
  const manual = useRef(false);
  const doneRef = useRef(onDone);
  useLayoutEffect(() => { doneRef.current = onDone; });

  const set = (patch) => setS((p) => ({ ...p, ...patch }));
  const at = (el, dx = 0.5, dy = 0.55) => {
    if (!el || !box.current) return null;
    const b = box.current.getBoundingClientRect();
    const r = el.getBoundingClientRect();
    return { x: r.left - b.left + r.width * dx, y: r.top - b.top + r.height * dy };
  };

  useEffect(() => {
    manual.current = false;
    setS({ ...EMPTY, face: tab === 'learn' ? 'read' : 'think' });
    setCursor(null);
    setDown(false);
    if (!playing) return undefined;
    if (reduced()) {
      setS((p) => ({ ...p, ...FINAL[tab] }));
      const t = setTimeout(() => doneRef.current?.(), 7000);
      return () => clearTimeout(t);
    }

    const timers = [];
    let t = 0;
    const step = (ms, fn) => { t += ms; timers.push(setTimeout(() => { if (!manual.current) fn(); }, t)); };
    const click = (getEl, dx, dy) => {
      step(150, () => setCursor(at(getEl(), dx, dy)));
      step(650, () => setDown(true));
      step(160, () => setDown(false));
    };
    const start = () => ({ x: (box.current?.clientWidth || 600) * 0.82, y: (box.current?.clientHeight || 330) * 0.86 });

    if (tab === 'learn') {
      for (let i = 1; i <= 6; i += 1) step(170, () => set({ lines: i }));
      step(200, () => setCursor(start()));
      for (let c = 1; c <= LEARN_CODE.length; c += 1) step(LEARN_CODE[c - 1] === '\n' ? 120 : 34, () => set({ typed: c }));
      click(() => runBtn.current);
      step(10, () => set({ pressed: true }));
      step(380, () => set({ ran: true, pressed: false, face: 'cheer', xp: '+10 XP' }));
      step(2600, () => doneRef.current?.());
    }

    if (tab === 'practice') {
      step(500, () => setCursor(start()));
      click(() => opts.current[1]);
      step(10, () => set({ picked: 1, wrongFirst: 1, shake: true, face: 'sad' }));
      step(500, () => set({ shake: false }));
      step(1500, () => {});
      click(() => opts.current[0]);
      step(10, () => set({ picked: 0, face: 'cheer', confetti: true, xp: '+25 XP' }));
      step(2900, () => doneRef.current?.());
    }

    if (tab === 'build') {
      step(400, () => setCursor(start()));
      click(() => checkBtn.current);
      ['pass', 'pass', 'fail'].forEach((r, i) => step(380, () => set({ checks: Array.from({ length: i + 1 }, (_, k) => ['pass', 'pass', 'fail'][k]), bar: (i + 1) * 20, face: r === 'fail' ? 'sad' : 'think' })));
      step(900, () => {});
      click(() => codeLine.current, 0.85, 0.5);
      for (let c = KEEP; c <= GOOD_LINE.length; c += 1) step(38, () => set({ fixing: c }));
      step(250, () => set({ fixed: true }));
      click(() => checkBtn.current);
      step(10, () => set({ checks: [], bar: 0, face: 'think' }));
      CHECKS.forEach((_, i) => step(300, () => set({ checks: CHECKS.slice(0, i + 1).map(() => 'pass'), bar: (i + 1) * 20 })));
      step(250, () => set({ allPass: true, face: 'cheer', xp: '+50 XP' }));
      step(2700, () => doneRef.current?.());
    }

    return () => timers.forEach(clearTimeout);
  }, [tab, playing, runId]);

  // A visitor clicking an answer takes over the quiz demo.
  const answer = (i) => {
    if (s.picked === 0) return;
    manual.current = true;
    setCursor(null);
    set(i === 0 ? { picked: 0, face: 'cheer', confetti: true, xp: '+25 XP' } : { picked: i, shake: true, face: 'sad' });
    if (i !== 0) setTimeout(() => set({ shake: false }), 450);
  };

  const title = { learn: '1.1.1 The Sequential Machine', practice: 'Module 1.1 quiz · Question 3 of 10', build: 'Project: Trip Receipt' }[tab];
  const chips = {
    learn: ['Opens with a challenge', 'Short parts', 'Quick check inside'],
    practice: ['Instant feedback', 'Wrong answers explain themselves'],
    build: ['Automatic checks', 'Hints for every fail', '+50 XP'],
  }[tab];
  const shownCode = LEARN_CODE.slice(0, s.typed);
  const codeNow = s.fixing ? GOOD_LINE.slice(0, s.fixing) : BAD_LINE;

  return (
    <div className="cx-shot cx-shot--demo" ref={box} role="img" aria-label={`${tab} preview`}>
      <div className="cx-shot__bar"><i /><i /><i /><span>{title}</span></div>

      {tab === 'learn' && (
        <div className="cx-shot__body">
          <div className="cx-shot__left">
            <b className={s.lines >= 1 ? 'is-in' : ''} />
            <div className={`cx-shot__hook ${s.lines >= 2 ? 'is-in' : ''}`}><em>Challenge</em><p /><p className="s" /></div>
            <p className={s.lines >= 3 ? 'is-in' : ''} /><p className={s.lines >= 4 ? 'is-in' : ''} /><p className={`s ${s.lines >= 5 ? 'is-in' : ''}`} />
            <div className={`cx-shot__code ${s.lines >= 6 ? 'is-in' : ''}`}>print("Hello")</div>
          </div>
          <div className="cx-shot__right">
            <div className="cx-shot__edbar"><span>main.py</span><button type="button" tabIndex={-1} ref={runBtn} className={`cx-shot__run ${s.pressed ? 'is-down' : ''}`}>▶ Run</button></div>
            <pre className="cx-shot__ed">{shownCode}<span className="hcard__caret" /></pre>
            <div className={`cx-shot__term ${s.ran ? 'is-on' : ''}`}>{s.ran ? 'Hello, Ada' : '$ _'}</div>
          </div>
        </div>
      )}

      {tab === 'practice' && (
        <div className={`cx-shot__quiz ${s.shake ? 'is-shake' : ''}`}>
          <p className="cx-shot__qlabel">Quick check</p>
          <p className="cx-shot__q">What does this print?</p>
          <div className="cx-shot__code">print(2 + 3 * 4)</div>
          {OPTIONS.map((o, i) => {
            let cls = '';
            if (s.picked === 0) cls = i === 0 ? 'is-right' : i === s.wrongFirst ? 'is-wrong is-dim' : 'is-dim';
            else if (s.picked !== null) cls = i === s.picked ? 'is-wrong' : '';
            return (
              <button key={o} type="button" ref={(el) => { opts.current[i] = el; }} onClick={() => answer(i)} className={`cx-shot__opt ${cls}`}>
                <span>{'ABC'[i]}</span>{o}
              </button>
            );
          })}
          <p className="cx-shot__hint">
            {s.picked === null ? 'Pick an answer.' : s.picked === 0 ? 'Correct! Multiplication runs first, so it is 2 + 12.' : 'Not quite: multiplication runs first. Try again!'}
          </p>
          {s.confetti && <span className="demo-confetti" aria-hidden="true">{Array.from({ length: 14 }, (_, i) => <i key={i} style={{ '--i': i }} />)}</span>}
        </div>
      )}

      {tab === 'build' && (
        <div className="cx-shot__body">
          <div className="cx-shot__left">
            <b className="is-in" />
            <p className="is-in" /><p className="s is-in" />
            <div ref={codeLine} className={`cx-shot__code is-in ${s.fixing && !s.fixed ? 'is-editing' : ''} ${s.fixed ? 'is-fixed' : ''}`}>{codeNow}</div>
            <p className="is-in" /><p className="s is-in" />
          </div>
          <div className="cx-shot__right">
            <button type="button" tabIndex={-1} ref={checkBtn} className="cx-shot__runbar"><span>Run checks</span><i style={{ width: `${s.bar}%` }} /></button>
            <div className="cx-shot__checks">
              {s.checks.map((r, i) => (
                <div key={`${CHECKS[i]}-${r}`} className={`cx-shot__check is-${r}`}><em>{r === 'pass' ? 'PASS' : 'FAIL'}</em> {CHECKS[i]}</div>
              ))}
              {s.allPass && <div className="cx-shot__done">ALL CHECKS PASSED</div>}
            </div>
          </div>
        </div>
      )}

      <ul className="cx-shot__chips">{chips.map((c) => <li key={c}>{c}</li>)}</ul>
      {s.xp && <span className="demo-xp" key={`${tab}-${s.xp}`}>{s.xp}</span>}
      <span className="cx-shot__bit" key={`${tab}-${s.face}`}><Bit mood={s.face} size={76} /></span>
      <Cursor pos={cursor} down={down} />
    </div>
  );
}
