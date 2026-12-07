import { useEffect, useState } from 'react';

// "You are the algorithm." The learner makes every move; the engine checks each one against the real algorithm.
// config: {
//   init() -> state
//   actions(state) -> [{ id, label }]          buttons offered right now
//   correct(state) -> id | [ids]                the move the algorithm would make (a list when several are right)
//   apply(state, id) -> state                   the state after that move
//   done(state) -> null | message               finished? (a message is shown on success)
//   render(state, act) -> picture               cells, pointers, a tree... call act(id) to make a move by clicking it
//   status?(state) -> text                      one line of live numbers ("sum 9, target 10")
//   why?(state, id) -> text                     feedback for a wrong move
// }

export default function Drive({ config, onSolve, onMood }) {
  const [state, setState] = useState(() => config.init());
  const [log, setLog] = useState([]);
  const [wrong, setWrong] = useState(null);
  const [moves, setMoves] = useState(0);
  const [misses, setMisses] = useState(0);
  const finished = config.done(state);

  useEffect(() => {
    if (finished) { onSolve(); onMood('cheer'); }
  }, [finished, onSolve, onMood]);

  const act = (id) => {
    if (finished) return;
    const right = config.correct(state);
    if (Array.isArray(right) ? !right.includes(id) : id !== right) {
      setWrong({ id, text: (config.why && config.why(state, id)) || 'Not the move the algorithm makes here. Look at the numbers again.' });
      setMisses((m) => m + 1);
      onMood('sad');
      return;
    }
    const label = config.actions(state).find((a) => a.id === id)?.label || id;
    setLog((l) => [...l.slice(-5), label]);
    setState(config.apply(state, id));
    setWrong(null);
    setMoves((m) => m + 1);
    onMood('happy');
  };

  return (
    <div className="drive">
      <div className="drive__picture">{config.render(state, act)}</div>
      {config.status && <p className="drive__status">{config.status(state)}</p>}
      {finished ? (
        <p className="drive__done">{finished}</p>
      ) : config.actions(state).length === 0 ? (
        <p className="drive__tap">Click the picture to make your move.</p>
      ) : (
        <div className="drive__actions" role="group" aria-label="Your move">
          {config.actions(state).map((a) => (
            <button key={a.id} type="button" className={`token ${wrong?.id === a.id ? 'is-bad' : ''}`} onClick={() => act(a.id)}>{a.label}</button>
          ))}
        </div>
      )}
      {config.clickOnly && config.actions(state).length > 0 && !finished && <p className="drive__tap">Click the picture to make your move, or use the button.</p>}
      {wrong && !finished && <p className="drive__why">{wrong.text}</p>}
      <p className="drive__meta">
        <span>{moves} move{moves === 1 ? '' : 's'}{misses ? `, ${misses} miss${misses === 1 ? '' : 'es'}` : ''}</span>
        {log.length > 0 && <span className="drive__log">{log.join(' · ')}</span>}
      </p>
    </div>
  );
}

// Array cells with named pointers above them, an optional highlighted range and per-cell marks.
export function Cells({ values, ptrs = {}, range, marks = {}, labels, below }) {
  return (
    <div className="cells">
      {values.map((v, i) => {
        const here = Object.entries(ptrs).filter(([, p]) => p === i).map(([n]) => n);
        const inRange = range && i >= range[0] && i <= range[1];
        return (
          <div key={i} className={`cells__cell ${inRange ? 'is-in' : ''} ${marks[i] ? `is-${marks[i]}` : ''}`}>
            <span className="cells__ptr">{here.join(' ')}</span>
            <span className="cells__val">{v}</span>
            <span className="cells__idx">{labels ? labels[i] : i}</span>
            {below && <span className="cells__below">{below[i] ?? ''}</span>}
          </div>
        );
      })}
    </div>
  );
}

// A clickable grid. cells[r][c] = { text, cls, id }; clicking a cell with an id calls onPick(id).
export function Grid({ cells, onPick }) {
  return (
    <div className="pgrid" style={{ gridTemplateColumns: `repeat(${cells[0].length}, 38px)` }}>
      {cells.flat().map((c, k) => (
        <button key={k} type="button" className={`pgrid__cell ${c.cls || ''}`} disabled={!c.id || !onPick} onClick={() => c.id && onPick && onPick(c.id)}>{c.text}</button>
      ))}
    </div>
  );
}
