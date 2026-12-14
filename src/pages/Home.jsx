import { lazy, Suspense, useEffect, useRef, useState } from 'react';

// The playable lesson parts carry every TRY THIS config, so they load after the rest of the home page.
const InsideLesson = lazy(() => import('../components/home/InsideLesson'));
import { Link } from 'react-router-dom';
import Bit from '../components/art/Bit';
import Ambient from '../components/art/Ambient';
import LiveHero from '../components/home/LiveHero';
import TopicTicker from '../components/home/TopicTicker';
import TryIt from '../components/home/TryIt';
import DemoShot from '../components/home/DemoShot';

import { COURSES, getCourse } from '../data/curriculum';
import { courseStats, siteStats } from '../data/availability';
import useTitle from '../utils/useTitle';

const WORDS = ['computer scientist', 'software engineer', 'data scientist', 'game designer', 'problem solver'];

function Typewriter() {
  const [state, setState] = useState({ i: 0, n: 0, dir: 1 });
  useTyper(state, setState);
  return (
    <p className="cx-typer" aria-live="off">
      Become a <span>{WORDS[state.i].slice(0, state.n)}</span><i className="cx-caret" />
    </p>
  );
}
function useTyper({ i, n, dir }, set) {
  useEffect(() => {
    const word = WORDS[i];
    const t = setTimeout(() => {
      if (dir === 1) {
        if (n < word.length) set({ i, n: n + 1, dir });
        else set({ i, n, dir: -2 });
      } else if (dir === -2) set({ i, n, dir: -1 });
      else if (n > 0) set({ i, n: n - 1, dir });
      else set({ i: (i + 1) % WORDS.length, n: 0, dir: 1 });
    }, dir === 1 ? 85 : dir === -2 ? 1200 : 40);
    return () => clearTimeout(t);
  }, [i, n, dir, set]);
}

const TABS = [
  { id: 'learn', label: 'Learn', title: 'Short lessons you can finish', text: 'Each lesson is a few minutes of reading, split into small parts, with a quick check along the way.', rows: ['Read one idea', 'Try the example', 'Answer a quick check'] },
  { id: 'practice', label: 'Practice', title: 'Quizzes that explain themselves', text: 'Every module ends with a quiz. A wrong answer tells you why, so the quiz teaches as well as tests.', rows: ['10 questions per module', 'Instant explanations', 'Retake any time'] },
  { id: 'build', label: 'Build', title: 'A project in every module', text: 'You build something real and run checks that say exactly which requirement is still missing.', rows: ['Starter code provided', 'Automatic checks', 'Earn bonus XP'] },
];



function CountUp({ to, ms = 1100 }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setN(to); return undefined; }
    let raf;
    const t0 = performance.now();
    const tick = (now) => {
      const k = Math.min(1, (now - t0) / ms);
      setN(Math.round(to * (1 - (1 - k) ** 3)));
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [to, ms]);
  return n;
}

// Sections step in as they scroll into view (pixel-style stepped motion; nothing hides for reduced motion).
function useReveal() {
  useEffect(() => {
    const els = [...document.querySelectorAll('.home .cx-sec, .home .cx-band, .home .cx-final')];
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return undefined;
    els.forEach((el) => el.classList.add('reveal'));
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -12% 0px' });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}


export default function Home() {
  const [tab, setTab] = useState('learn');
  const [auto, setAuto] = useState(true); // tabs advance by themselves until the visitor picks one
  const [runId, setRunId] = useState(0);
  const [howVisible, setHowVisible] = useState(false);
  const howRef = useRef(null);
  useEffect(() => {
    const el = howRef.current;
    if (!el || !('IntersectionObserver' in window)) { setHowVisible(true); return undefined; }
    const io = new IntersectionObserver(([e]) => setHowVisible(e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const nextTab = () => {
    if (!auto) return;
    setTab((cur) => TABS[(TABS.findIndex((t) => t.id === cur) + 1) % TABS.length].id);
  };
  const pickTab = (id) => { setAuto(false); setTab(id); setRunId((n) => n + 1); };
  const site = siteStats(COURSES);
  useTitle(null);
  useReveal();
  const active = TABS.find((t) => t.id === tab);

  const learn = getCourse('python');
  const speak = getCourse('further');
  const learnJava = getCourse('java');
  const speakJava = getCourse('java-further');
  const ai = getCourse('ai');
  const web = getCourse('web');
  const speakWeb = getCourse('web-further');
  const stats = (c) => {
    const st = courseStats(c);
    if (!st.open) return null;
    return `${st.lessons} lessons · ${st.modules} modules`;
  };
  const card = (c, art, text) => ({ id: c.slug, to: c.path, art, title: c.title, text, level: c.level.split(' to ')[0], meta: stats(c), soon: !courseStats(c).open });
  const START = [
    card(learn, 'python', 'From your first print() to functions, lists, dictionaries and files. Nothing skipped.'),
    card(learnJava, 'java', 'Variables and loops first, then classes, objects and collections. Made for total beginners.'),
    card(web, 'web', 'HTML, CSS and JavaScript: build pages that anyone can open in a browser.'),
    { id: 'sql', art: 'sql', title: 'Learn SQL', text: 'Ask a database questions: SELECT, WHERE, JOIN and GROUP BY, running right in your browser.', level: 'Beginner', meta: null, soon: true },
  ];
  const ADVANCE = [
    card(speak, 'python-dsa', 'Big-O, linked lists, stacks, trees, heaps, graphs and dynamic programming, step by step.'),
    card(speakJava, 'java-dsa', 'Data structures and algorithms in Java, then real web backends with Spring Boot.'),
    card(speakWeb, 'web-further', 'Modern JavaScript and TypeScript, React, then servers with Node, Express and a database.'),
  ];
  // Extras: courses beyond the two main paths.
  const EXTRAS = [
    card(ai, 'ai', 'NumPy, data, classic machine learning, a neural network you write yourself, then PyTorch.'),
    { id: 'cpp', art: 'cpp', title: 'C & C++', text: 'How programs really use memory: pointers, arrays and classes, then data structures in C++.', level: 'Intermediate', meta: null, soon: true },
    { id: 'go', art: 'go', title: 'Go', text: 'Simple, fast programs and servers: Go types, slices, maps, goroutines and channels.', level: 'Intermediate', meta: null, soon: true },
    { id: 'rust', art: 'rust', title: 'Rust', text: 'Safe, fast systems code: ownership, borrowing, traits and fearless concurrency.', level: 'Advanced', meta: null, soon: true },
  ];

  const renderCard = (c) => {
    const inner = (
      <>
        <div className={`cx-mini__art cx-mini__art--${c.art}`} />
        <div className="cx-mini__body">
          <h3>{c.title}{c.soon && <span className="cx-mini__soon">Coming soon</span>}</h3>
          <p>{c.text}</p>
          <div className="cx-mini__foot">
            <span className="cx-pill">{c.level}</span>
            {c.meta && <span className="cx-mini__meta">{c.meta}</span>}
          </div>
        </div>
      </>
    );
    return c.soon
      ? <div key={c.id} className="cx-mini is-soon" aria-disabled="true">{inner}</div>
      : <Link key={c.id} to={c.to} className="cx-mini">{inner}</Link>;
  };

  return (
    <main className="home cx">
      <section className="hero hero--live">
        <Ambient kind="home" className="hero__amb" />
        <div className="hero__copy">
          <p className="eyebrow">For students learning Python, Java and data structures</p>
          <h1>Coding class not clicking yet? Start here.</h1>
          <p className="hero__lede">
            CodeTemar teaches Python and Java from zero, then the data structures and algorithms your course expects. Short
            lessons with a live editor beside every one, hands-on moments where you trace the code or run the algorithm
            yourself, quizzes that explain themselves, and real projects. Nothing to install.
          </p>
          <div className="hero__actions">
            <Link className="btn btn--primary btn--lg" to="/python">Start Python for free</Link>
            <a className="btn btn--ghost btn--lg" href="#start" onClick={(e) => { e.preventDefault(); document.getElementById('start')?.scrollIntoView({ behavior: 'smooth' }); }}>Where should I start?</a>
          </div>
          <ul className="hero__facts">
            <li><strong><CountUp to={site.lessons} /></strong> lessons</li>
            <li><strong><CountUp to={site.modules} /></strong> modules</li>
            <li><strong><CountUp to={site.courses} /></strong> courses</li>
            <li>No install</li>
          </ul>
        </div>
        <LiveHero />
      </section>

      <TopicTicker />

      <section className="cx-sec" id="how" ref={howRef} data-solo="bit" data-say="bit|Learn, practice, build. That is the whole loop. Watch, or pick a tab.">
        <h2 className="cx-h2">Learn coding in a new way</h2>
        <p className="cx-sub">Short lessons, quizzes that explain themselves and a project at the end of every module, all with the editor right beside you.</p>
        <div className="cx-tabs">
          <div className="cx-tabs__shot"><DemoShot tab={tab} playing={howVisible} runId={runId} onDone={nextTab} /></div>
          <div className="cx-tabs__list" role="tablist">
            {TABS.map((t) => (
              <button key={t.id} type="button" role="tab" aria-selected={tab === t.id} className={`cx-tab ${tab === t.id ? 'is-on' : ''}`} onClick={() => pickTab(t.id)}>
                <span className="cx-tab__label">{t.label}</span>
                <span className="cx-tab__title">{t.title}</span>
                {tab === t.id && <span className="cx-tab__text">{t.text}</span>}
              </button>
            ))}
          </div>
        </div>
      </section>

      <Suspense fallback={<section className="cx-sec" id="inside" style={{ minHeight: 480 }} />}><InsideLesson /></Suspense>

      <TryIt />

      <section className="cx-sec cx-paths" id="start" data-say="bit|Pick a side. Your progress is saved either way.">
        <h2 className="cx-h2">Pick your path</h2>
        <p className="cx-sub">Brand new, or ready for the hard stuff? Either way there is a course waiting.</p>
        <div className="cx-paths__split">
          <div className="cx-paths__col">
            <p className="cx-paths__kicker">print("Hello, world")</p>
            <h3 className="cx-paths__title">Hello, World</h3>
            <p className="cx-paths__lede">Never written code, or your class lost you? Start here, from zero.</p>
            <div className="cx-paths__cards">{START.map(renderCard)}</div>
          </div>
          <div className="cx-paths__col">
            <p className="cx-paths__kicker">while not mastered: level_up()</p>
            <h3 className="cx-paths__title">Level Up</h3>
            <p className="cx-paths__lede">Basics feel easy? Data structures, algorithms and real apps come next.</p>
            <div className="cx-paths__cards">{ADVANCE.map(renderCard)}</div>
            <div className="cx-paths__next">
              <p className="cx-paths__kicker">// after a Hello World course</p>
              <ul>
                <li><span>Learn Python</span><b>Speak Python</b></li>
                <li><span>Learn Java</span><b>Speak Java</b></li>
                <li><span>Learn Web</span><b>Speak Web</b></li>
              </ul>
            </div>
          </div>
        </div>
        <div className="cx-paths__col cx-paths__extras">
          <p className="cx-paths__kicker">import more_languages</p>
          <h3 className="cx-paths__title">Extras</h3>
          <p className="cx-paths__lede">Machine learning, and new languages once you know one well.</p>
          <div className="cx-paths__cards">{EXTRAS.map(renderCard)}</div>
        </div>
      </section>

      <section className="cx-band" data-say="bit|Whatever you want to become, it starts with one first lesson.">
        <Typewriter />
        <p className="cx-band__sub">Beginner-friendly courses with an editor built in, so you learn by doing from the first minute.</p>
      </section>

      <section className="cx-final" data-say="bit|Ready when you are. Pick a course above.">
        <div className="cx-final__copy">
          <h2>Ready when you are</h2>
          <p>Your first lesson takes about ten minutes. Bit will tag along.</p>
          <Link className="cx-btn" to="/python">Start Python for free</Link>
        </div>
      </section>

    </main>
  );
}
