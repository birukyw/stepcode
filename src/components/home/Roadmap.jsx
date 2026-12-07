import { Link } from 'react-router-dom';
import { TRACKS } from '../../data/curriculum';
import { moduleReady } from '../../data/availability';

// The Python path at a glance: every module of Track 1 (Learn Python) and Track 2 (Speak Python), ending in each final project.
const SHORT = {
  'm1-1': 'Thinking in code', 'm1-2': 'Decisions', 'm1-3': 'Loops', 'm1-4': 'Lists & tuples', 'm1-5': 'Functions', 'm1-6': 'Dicts & sets', 'm1-7': 'Real-world Python',
  'm2-1': 'Big-O & two pointers', 'm2-2': 'Linked lists & stacks', 'm2-3': 'Search, sort, hash', 'm2-4': 'Trees & heaps', 'm2-5': 'Graphs', 'm2-6': 'Backtracking & DP',
};
const ROADS = [
  { track: TRACKS[0], course: 'Learn Python', to: '/python', n: 1 },
  { track: TRACKS[1], course: 'Speak Python', to: '/further', n: 2 },
];

export default function Roadmap() {
  return (
    <section className="cx-sec road" id="road" data-say="bit|Every box is a module. Each track ends with a project you build yourself.">
      <h2 className="cx-h2">From print() to graphs</h2>
      <p className="cx-sub">The whole Python path at a glance. Each box is a module of short lessons with a TRY THIS in every one, and each track ends in a real project.</p>
      {ROADS.map((r) => (
        <div key={r.n} className="road__track">
          <p className="road__head"><span className="road__badge">Track {r.n}</span> {r.course} · {r.track.title}</p>
          <ol className="road__stops">
            {r.track.modules.map((m, i) => (
              <li key={m.id} className={moduleReady(m) ? '' : 'is-soon'}>
                <Link to={r.to} className="road__stop">
                  <span className="road__num">{r.n}.{i + 1}</span>
                  <span className="road__name">{SHORT[m.id] || m.title.split(' — ')[0]}</span>
                  <span className="road__meta">{m.lessons.length} lessons</span>
                </Link>
              </li>
            ))}
            {r.track.final && (
              <li className="road__final">
                <Link to={`/final/track-${r.n}`} className="road__stop">
                  <span className="road__num">Final</span>
                  <span className="road__name">{r.track.final.title}</span>
                  <span className="road__meta">100 XP project</span>
                </Link>
              </li>
            )}
          </ol>
        </div>
      ))}
    </section>
  );
}
