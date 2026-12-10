import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import Puzzle from '../components/interactive/Puzzle';
import { PUZZLES } from '../components/interactive/registry';
import { ALL_LESSONS, getModule, lessonNumber } from '../data/curriculum';
import useTitle from '../utils/useTitle';

// Every hands-on part of the lessons, gathered in one place to play on its own.
// Solved state is shared with the lessons (same localStorage key as Puzzle.jsx).

const KEY = 'stepcode_puzzles_solved';
const readSolved = () => { try { return new Set(JSON.parse(localStorage.getItem(KEY) || '[]')); } catch { return new Set(); } };
const SHORT = {
  'm1-1': 'Thinking in code', 'm1-2': 'Decisions', 'm1-3': 'Loops', 'm1-4': 'Lists & tuples', 'm1-5': 'Functions', 'm1-6': 'Dicts & sets', 'm1-7': 'Real-world Python',
  'm2-1': 'Big-O & two pointers', 'm2-2': 'Linked lists, stacks & queues', 'm2-3': 'Search, sort & hashing', 'm2-4': 'Trees & heaps', 'm2-5': 'Graphs', 'm2-6': 'Backtracking, greedy & DP',
};
const FILTERS = [['all', 'All'], ['1', 'Python basics'], ['2', 'Data structures'], ['web', 'Web'], ['todo', 'Not solved yet']];

export default function PuzzlesPage() {
  useTitle('Puzzles');
  const [solved, setSolved] = useState(readSolved);
  const [filter, setFilter] = useState('all');
  const [openId, setOpenId] = useState(null);

  const items = useMemo(() => Object.keys(PUZZLES).map((id) => {
    const lesson = ALL_LESSONS.find((l) => l.id === id);
    return { id, p: PUZZLES[id], lesson, track: id.split('.')[0], moduleId: lesson?.moduleId };
  }).filter((x) => x.lesson), []);

  // Puzzle of the day: the same one for everybody on a given date.
  const daily = items[Math.floor(Date.now() / 86400000) % items.length];

  useEffect(() => {
    if (!openId) return undefined;
    const onKey = (e) => { if (e.key === 'Escape') setOpenId(null); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [openId]);

  const close = () => { setOpenId(null); setSolved(readSolved()); };
  const shown = items.filter((x) => (filter === 'all' ? true : filter === 'todo' ? !solved.has(x.id) : filter === 'web' ? x.track.startsWith('w') : x.track === filter));
  const groups = [...new Set(shown.map((x) => x.moduleId))].map((m) => ({ m, list: shown.filter((x) => x.moduleId === m) }));
  const open = items.find((x) => x.id === openId);
  const lessonUrl = (x) => `/lesson/${x.lesson.moduleId}/${x.lesson.index}`;

  return (
    <main className="cx pz">
      <section className="cx-sec pz__top">
        <p className="pz__kicker">{solved.size} of {items.length} solved</p>
        <h1 className="cx-h2">Puzzles</h1>
        <p className="cx-sub">Every hands-on part of the lessons, in one place. Trace code, wire up memory and run real algorithms by hand. Solve them before a lesson as a warm-up, or after it to check you really got it.</p>
        <div className="pz__meter" aria-hidden="true"><i style={{ width: `${(solved.size / items.length) * 100}%` }} /></div>
      </section>

      <section className="cx-sec pz__daily">
        <div className="pz__daily-head">
          <span className="pz__badge">Puzzle of the day</span>
          <span className="pz__from">from lesson {lessonNumber(daily.id)} · {daily.lesson.title}</span>
        </div>
        <Puzzle key={daily.id} id={daily.id} />
      </section>

      <section className="cx-sec pz__all">
        <div className="pz__filters" role="tablist" aria-label="Filter puzzles">
          {FILTERS.map(([id, label]) => (
            <button key={id} type="button" role="tab" aria-selected={filter === id} className={`cx-chip ${filter === id ? 'is-on' : ''}`} onClick={() => setFilter(id)}>{label}</button>
          ))}
        </div>
        {groups.map(({ m, list }) => (
          <div key={m} className="pz__group">
            <h2 className="pz__group-title"><span>{m.replace('m', '').replace('-', '.')}</span> {SHORT[m] || getModule(m)?.title}</h2>
            <div className="pz__grid">
              {list.map((x) => (
                <button key={x.id} type="button" className={`pz__tile ${solved.has(x.id) ? 'is-solved' : ''}`} onClick={() => setOpenId(x.id)}>
                  <span className="pz__tile-kind">{x.p.kind}</span>
                  <span className="pz__tile-title">{x.p.title}</span>
                  <span className="pz__tile-foot">{lessonNumber(x.id)}{solved.has(x.id) && <b>✓ solved</b>}</span>
                </button>
              ))}
            </div>
          </div>
        ))}
        {!groups.length && <p className="cx-empty">All solved here. Nice work.</p>}
      </section>

      {open && (
        <div className="pz__modal" role="dialog" aria-modal="true" aria-label={open.p.title} onClick={(e) => { if (e.target === e.currentTarget) close(); }}>
          <div className="pz__sheet">
            <div className="pz__sheet-head">
              <span className="pz__from">lesson {lessonNumber(open.id)} · {open.lesson.title}</span>
              <span className="pz__sheet-btns">
                <Link className="cx-btn cx-btn--sm cx-btn--ghost" to={lessonUrl(open)}>Open the lesson</Link>
                <button type="button" className="cx-btn cx-btn--sm" onClick={close}>Close</button>
              </span>
            </div>
            <Puzzle key={open.id} id={open.id} />
          </div>
        </div>
      )}
    </main>
  );
}
