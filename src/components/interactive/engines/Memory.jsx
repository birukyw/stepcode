import { useLayoutEffect, useRef, useState } from 'react';

// Memory pointer canvas. Names (labels) on the left, objects on the right, arrows between them.
// config: { code: [lines], names: [..], objects: [{ id, label, sub }],
//           steps: [{ line, expect: { name: objectId }, explain, labels?: { objectId: { label, sub } } }] }
// A step's labels show how objects look after its line ran (a list that was appended to, a copy that now exists).
// After each line runs, the learner wires each name to the object it now points at, then presses Check.

export default function Memory({ config, onSolve, onMood }) {
  const [k, setK] = useState(0); // which step the learner is wiring
  const [bind, setBind] = useState(config.initial || {});
  const [sel, setSel] = useState(null);
  const [verdict, setVerdict] = useState(null);
  const [lines, setLines] = useState([]);
  const box = useRef(null);
  const nameRefs = useRef({});
  const objRefs = useRef({});
  const step = config.steps[k];
  const done = k >= config.steps.length;
  const shown = config.steps[Math.min(k, config.steps.length - 1)].labels || {};
  const visibleNames = config.names.filter((n) => config.steps.slice(0, Math.min(k + 1, config.steps.length)).some((s) => n in s.expect));

  useLayoutEffect(() => {
    if (!box.current) return;
    const b = box.current.getBoundingClientRect();
    const out = [];
    Object.entries(bind).forEach(([n, o]) => {
      const a = nameRefs.current[n]; const z = objRefs.current[o];
      if (!a || !z) return;
      const r1 = a.getBoundingClientRect(); const r2 = z.getBoundingClientRect();
      out.push({ n, x1: r1.right - b.left, y1: r1.top + r1.height / 2 - b.top, x2: r2.left - b.left - 6, y2: r2.top + r2.height / 2 - b.top });
    });
    setLines(out);
  }, [bind, k, visibleNames.length]);

  const clickObj = (o) => {
    if (!sel || done) return;
    setBind((b) => ({ ...b, [sel]: o }));
    setSel(null);
    setVerdict(null);
  };

  const check = () => {
    const ok = Object.entries(step.expect).every(([n, o]) => bind[n] === o);
    if (ok) {
      setVerdict({ good: true, text: step.explain });
      onMood('happy');
      if (k === config.steps.length - 1) { onSolve(); onMood('cheer'); }
      setTimeout(() => { setK((x) => x + 1); setVerdict(null); }, k === config.steps.length - 1 ? 0 : 900);
    } else {
      setVerdict({ good: false, text: config.wrongHint || 'Not yet. Run the line in your head: which object does each name point at now?' });
      onMood('sad');
    }
  };

  return (
    <div className="memory">
      <ol className="memory__code" aria-label="Program">
        {config.code.map((l, n) => (
          <li key={n} className={`${!done && n === step.line ? 'is-now' : ''} ${(done || n < (step?.line ?? 0)) ? 'is-ran' : ''}`}><code>{l}</code></li>
        ))}
      </ol>
      <div className="memory__canvas" ref={box}>
        <div className="memory__col">
          <span className="memory__head">Names</span>
          {visibleNames.map((n) => (
            <button key={n} type="button" ref={(el) => { nameRefs.current[n] = el; }}
              className={`memory__name ${sel === n ? 'is-sel' : ''}`} onClick={() => !done && setSel(n)}>{n}</button>
          ))}
        </div>
        <div className="memory__col memory__col--objs">
          <span className="memory__head">Objects in memory</span>
          {config.objects.map((o) => (
            <button key={o.id} type="button" ref={(el) => { objRefs.current[o.id] = el; }}
              className={`memory__obj ${sel ? 'is-target' : ''}`} onClick={() => clickObj(o.id)}>
              <span className="memory__val">{{ ...o, ...shown[o.id] }.label}</span>
              {{ ...o, ...shown[o.id] }.sub && <span className="memory__id">{{ ...o, ...shown[o.id] }.sub}</span>}
            </button>
          ))}
        </div>
        <svg className="memory__arrows" aria-hidden="true">
          <defs><marker id="mem-head" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" /></marker></defs>
          {lines.map((l) => (
            <path key={l.n} d={`M${l.x1},${l.y1} C${(l.x1 + l.x2) / 2},${l.y1} ${(l.x1 + l.x2) / 2},${l.y2} ${l.x2},${l.y2}`} markerEnd="url(#mem-head)" />
          ))}
        </svg>
      </div>
      {!done && (
        <div className="memory__bar">
          <p className="memory__tip">{sel ? <>Now click the object <b>{sel}</b> points at.</> : <>After line {step.line + 1}: click a name, then the object it points at.</>}</p>
          <button type="button" className="puzzle__btn puzzle__btn--go" onClick={check}>Check</button>
        </div>
      )}
      {verdict && <p className={`memory__verdict ${verdict.good ? 'is-good' : 'is-bad'}`}>{verdict.text}</p>}
    </div>
  );
}
