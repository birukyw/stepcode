import { useEffect, useRef, useState, useCallback } from 'react';
import { useLocation } from 'react-router-dom';
import Bit from './art/Bit';
import { useSettings } from './Settings';

// Bit, the purple guide. He is helpful, not chatty:
// - he greets once per kind of page (home, course, lesson...), the first time you see it;
// - on catalog pages he comments on at most one section (sections opt in with data-say="bit|text");
// - inside lessons and projects, and on phones, he only talks when you tap him;
// - the bubble never takes clicks, and he can be switched off in Settings.
// Drag him anywhere; double-click sends him back to his corner.

const routeKind = (path) => {
  if (path.startsWith('/lesson/')) return 'lesson';
  if (path.startsWith('/project/') || path.startsWith('/final/')) return 'project';
  if (path.startsWith('/quiz/')) return 'quiz';
  if (path === '/') return 'home';
  if (path === '/pro') return 'pro';
  if (path.startsWith('/login')) return 'login';
  return 'course';
};

const GREETING = {
  home: 'Selam! I am Bit. Pick a course below and I will tag along.',
  course: 'Open a module to see its lessons, quiz and project. Start with the first one.',
  lesson: 'Read a part, then try it in the editor. Tap me any time for a tip.',
  project: 'Build it in small steps, and press Check whenever you want feedback.',
  quiz: 'Take your time. Every answer explains itself afterwards.',
};

const TIPS = {
  lesson: [
    'Predict the output before you press Run. Then check yourself.',
    'Change one thing at a time and run again. That is how you learn what each line does.',
    'An error is a clue, not a verdict. Read its last line first.',
    'Stuck? Re-read the example just above, then try a smaller version.',
    'Typing the code yourself sticks better than copying it.',
  ],
  project: [
    'Get the first check passing, then the next. Small wins add up.',
    'Print things while you work. You can remove the prints later.',
    'Read the failing check’s hint: it says what it expected.',
    'If a check fails, try that exact input yourself with Run.',
  ],
  quiz: [
    'Read every option before choosing. The tricky ones look almost right.',
    'Wrong answers are useful: read the explanation, it is the lesson.',
  ],
  default: [
    'Ten focused minutes a day beats one long weekend session.',
    'Learning to code feels slow, then suddenly it clicks. Keep going.',
    'You can switch me off in Settings if you prefer the quiet.',
  ],
};

const MAX_COMMENTS = 1;
const KEY_POS = 'stepcode_guide_pos';
const store = {
  get(k) { try { return localStorage.getItem(k); } catch { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch { /* ignore */ } },
  del(k) { try { localStorage.removeItem(k); } catch { /* ignore */ } },
};
const readPos = () => { try { return JSON.parse(store.get(KEY_POS)); } catch { return null; } };
const clamp = (v, lo, hi) => Math.min(Math.max(v, lo), Math.max(lo, hi));
const isNarrow = () => typeof window !== 'undefined' && window.matchMedia('(max-width: 820px)').matches;

export default function Companion() {
  const { pathname } = useLocation();
  const { settings } = useSettings();
  const [line, setLine] = useState(null);
  const [shown, setShown] = useState('');
  const [pos, setPos] = useState(readPos);
  const [dragging, setDragging] = useState(false);
  const [narrow, setNarrow] = useState(isNarrow);
  const hideTimer = useRef();
  const lastText = useRef('');
  const tipIndex = useRef(0);
  const root = useRef(null);
  const grab = useRef(null);

  const kind = routeKind(pathname);
  const inWorkspace = kind === 'lesson' || kind === 'project';
  const autoTalk = settings.bit && !inWorkspace && !narrow;

  const say = useCallback((text) => {
    if (!text || text === lastText.current) return;
    lastText.current = text;
    setLine(text);
    clearTimeout(hideTimer.current);
    hideTimer.current = setTimeout(() => setLine(null), 4000 + text.length * 30);
  }, []);

  useEffect(() => () => clearTimeout(hideTimer.current), []);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 820px)');
    const onChange = () => setNarrow(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  // Typewriter
  useEffect(() => {
    if (!line) { setShown(''); return undefined; }
    let i = 0;
    setShown('');
    const t = setInterval(() => {
      i += 1;
      setShown(line.slice(0, i));
      if (i >= line.length) clearInterval(t);
    }, 18);
    return () => clearInterval(t);
  }, [line]);

  // Greet once per kind of page; on catalog pages, comment on a few sections as they reach the middle.
  useEffect(() => {
    lastText.current = '';
    setLine(null);
    if (!settings.bit) return undefined;
    const greetKey = `stepcode_bit_greeted_${kind}`;
    let greet;
    if (GREETING[kind] && !store.get(greetKey) && autoTalk) {
      greet = setTimeout(() => { say(GREETING[kind]); store.set(greetKey, '1'); }, 900);
    }
    if (!autoTalk) return () => clearTimeout(greet);
    let io;
    let comments = 0;
    const attach = setTimeout(() => {
      io = new IntersectionObserver((entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting || comments >= MAX_COMMENTS) return;
          comments += 1;
          say(e.target.dataset.say.split('|').slice(1).join('|'));
          io.unobserve(e.target);
        });
      }, { rootMargin: '-42% 0px -50% 0px' });
      document.querySelectorAll('[data-say]').forEach((t) => io.observe(t));
    }, 2500);
    return () => { clearTimeout(greet); clearTimeout(attach); io?.disconnect(); };
  }, [pathname, kind, autoTalk, inWorkspace, settings.bit, say]);

  // A saved position can be off-screen on a different (smaller) screen: pull Bit back into view.
  useEffect(() => {
    const fit = () => setPos((p) => (p ? { x: clamp(p.x, 0, window.innerWidth - 70), y: clamp(p.y, 0, window.innerHeight - 70) } : p));
    fit();
    window.addEventListener('resize', fit);
    return () => window.removeEventListener('resize', fit);
  }, []);

  const tip = () => {
    const list = TIPS[kind] || TIPS.default;
    const text = list[tipIndex.current % list.length];
    tipIndex.current += 1;
    lastText.current = '';
    say(text);
  };

  const onDown = (e) => {
    if (e.button !== undefined && e.button !== 0) return;
    const r = root.current.getBoundingClientRect();
    grab.current = { dx: e.clientX - r.left, dy: e.clientY - r.top, w: r.width, h: r.height, x0: e.clientX, y0: e.clientY, moved: false };
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const onMove = (e) => {
    const g = grab.current;
    if (!g) return;
    if (!g.moved && Math.hypot(e.clientX - g.x0, e.clientY - g.y0) < 5) return;
    if (!g.moved) { g.moved = true; setDragging(true); }
    setPos({ x: clamp(e.clientX - g.dx, 0, window.innerWidth - g.w), y: clamp(e.clientY - g.dy, 0, window.innerHeight - g.h) });
  };
  const onUp = () => {
    const g = grab.current;
    if (!g) return;
    grab.current = null;
    if (!g.moved) { tip(); return; }
    setDragging(false);
    setPos((p) => { if (p) store.set(KEY_POS, JSON.stringify(p)); return p; });
  };
  const goHome = () => { setPos(null); store.del(KEY_POS); };

  // Off in Settings, or on phones inside a lesson, where every pixel belongs to the lesson.
  if (!settings.bit || (inWorkspace && narrow)) return null;

  const free = !!pos;
  const nearTop = free && pos.y < 140;
  return (
    <aside
      ref={root}
      className={`buddies ${inWorkspace && !free ? 'buddies--bar' : ''} ${free ? 'buddies--free' : ''} ${nearTop ? 'buddies--below' : ''} ${dragging ? 'is-dragging' : ''}`}
      style={free ? { left: pos.x, top: pos.y, right: 'auto', bottom: 'auto' } : undefined}
      aria-label="Bit, your coding guide"
    >
      {line && !dragging && (
        <div className="buddies__bubble buddies__bubble--bit" role="status">
          <span className="buddies__name">Bit</span>
          <span>{shown}</span>
        </div>
      )}
      <button
        type="button"
        className="buddies__cast"
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={() => { grab.current = null; setDragging(false); }}
        onDoubleClick={goHome}
        onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); tip(); } }}
        title="Tap me for a tip. Drag me anywhere."
        aria-label="Bit: tap for a tip"
      >
        <span className="buddies__bit">
          <Bit mood={dragging ? 'cheer' : line ? 'happy' : 'idle'} size={inWorkspace ? 40 : 48} float={!line && !dragging} title="Bit" />
        </span>
      </button>
    </aside>
  );
}
