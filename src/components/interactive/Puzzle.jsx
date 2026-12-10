import { useCallback, useState } from 'react';
import Bit from '../art/Bit';
import { PUZZLES } from './registry';
import { ENGINES } from './engines';

// The frame every lesson puzzle sits in: a goal, the interactive engine, a hint, reset, and a solved state.
// Solved puzzles are remembered in this browser so the badge shows when a learner comes back.

const KEY = 'stepcode_puzzles_solved';
const readSolved = () => { try { return new Set(JSON.parse(localStorage.getItem(KEY) || '[]')); } catch { return new Set(); } };
const markSolved = (id) => {
  try { const s = readSolved(); s.add(id); localStorage.setItem(KEY, JSON.stringify([...s])); } catch { /* ignore */ }
  window.dispatchEvent(new CustomEvent('stepcode:puzzle-solved', { detail: id }));
};
export const isPuzzleSolved = (id) => readSolved().has(id);

export default function Puzzle({ id }) {
  const p = PUZZLES[id];
  const [round, setRound] = useState(0); // bumps on Reset, so the engine remounts fresh
  const [solved, setSolved] = useState(false);
  const [seenBefore] = useState(() => readSolved().has(id));
  const [hint, setHint] = useState(false);
  const [mood, setMood] = useState('think');
  const onSolve = useCallback(() => {
    setSolved((was) => { if (!was) markSolved(id); return true; });
    setMood('cheer');
  }, [id]);
  const onMood = useCallback((m) => setMood(m), []);
  if (!p) return null;
  const Engine = ENGINES[p.engine];
  if (!Engine) return null;

  const reset = () => { setRound((r) => r + 1); setSolved(false); setMood('think'); setHint(false); };

  return (
    <section className={`puzzle ${solved ? 'is-solved' : ''}`} aria-label={`Try this: ${p.title}`}>
      <header className="puzzle__head">
        <span className="puzzle__badge">TRY THIS</span>
        <span className="puzzle__engine">{p.kind}</span>
        {(solved || seenBefore) && <span className="puzzle__done">✓ solved</span>}
      </header>
      <p className="puzzle__goal"><strong>Goal:</strong> {p.goal}</p>

      <div className="puzzle__stage">
        <Engine key={round} config={p} onSolve={onSolve} onMood={onMood} solved={solved} />
      </div>

      <footer className="puzzle__foot">
        <span className="puzzle__bit"><Bit mood={mood} size={40} /></span>
        <p className="puzzle__say" role="status">
          {solved ? (p.win || 'Solved! You worked it out yourself.') : hint ? p.hint : (p.prompt || 'Try it. Wrong moves are fine: they show you how it works.')}
        </p>
        <div className="puzzle__btns">
          {!solved && p.hint && !hint && <button type="button" className="puzzle__btn" onClick={() => setHint(true)}>Hint</button>}
          <button type="button" className="puzzle__btn" onClick={reset}>Reset</button>
        </div>
      </footer>
      {solved && <span className="puzzle__confetti" aria-hidden="true">{Array.from({ length: 16 }, (_, i) => <i key={i} style={{ '--i': i }} />)}</span>}
    </section>
  );
}
