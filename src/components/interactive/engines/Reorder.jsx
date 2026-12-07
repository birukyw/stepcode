import { useEffect, useRef, useState } from 'react';

// Reorder the code cards, press Run, and watch the result play out.
// config: { cards: [{ id, text }], order: [ids] (scrambled start), simulate(order) -> { frames, solved, message },
//           render(frame) -> picture of one moment, runLabel }

export default function Reorder({ config, onSolve, onMood }) {
  const [order, setOrder] = useState(config.order);
  const [frame, setFrame] = useState(null);
  const [running, setRunning] = useState(false);
  const [msg, setMsg] = useState(null);
  const drag = useRef(null);
  const timers = useRef([]);
  const byId = Object.fromEntries(config.cards.map((c) => [c.id, c]));

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const move = (from, to) => {
    if (to < 0 || to >= order.length || from === to) return;
    const next = [...order];
    const [x] = next.splice(from, 1);
    next.splice(to, 0, x);
    setOrder(next);
    setMsg(null);
  };

  const run = () => {
    timers.current.forEach(clearTimeout);
    const res = config.simulate(order);
    setRunning(true);
    setMsg(null);
    res.frames.forEach((f, k) => {
      timers.current.push(setTimeout(() => setFrame(f), k * (config.frameMs || 420)));
    });
    timers.current.push(setTimeout(() => {
      setRunning(false);
      setMsg({ text: res.message, good: res.solved });
      if (res.solved) { onSolve(); onMood('cheer'); } else onMood('sad');
    }, res.frames.length * (config.frameMs || 420) + 120));
  };

  return (
    <div className="reorder">
      <div className="reorder__picture">{config.render(frame || config.simulate(order).frames[0])}</div>
      <ol className="reorder__cards" aria-label="Program lines, in order">
        {order.map((id, k) => (
          <li key={id}
            className="reorder__card"
            draggable={!running}
            onDragStart={() => { drag.current = k; }}
            onDragOver={(e) => e.preventDefault()}
            onDrop={() => { move(drag.current, k); drag.current = null; }}>
            <span className="reorder__grip" aria-hidden="true">⋮⋮</span>
            <code>{byId[id].text}</code>
            <span className="reorder__arrows">
              <button type="button" onClick={() => move(k, k - 1)} disabled={running || k === 0} aria-label="Move up">▲</button>
              <button type="button" onClick={() => move(k, k + 1)} disabled={running || k === order.length - 1} aria-label="Move down">▼</button>
            </span>
          </li>
        ))}
      </ol>
      <div className="reorder__bar">
        <button type="button" className="puzzle__btn puzzle__btn--go" onClick={run} disabled={running}>{running ? 'Running...' : (config.runLabel || '▶ Run')}</button>
        {msg && <p className={`reorder__msg ${msg.good ? 'is-good' : 'is-bad'}`}>{msg.text}</p>}
      </div>
    </div>
  );
}
