import { Fragment, useEffect, useMemo, useState } from 'react';

// Token-slot builder: code lines with blanks like {a}. Click a blank, then a token from the tray.
// The config's evaluate(choices) returns { output, solved, note, tone } and the preview updates live.
// Optional: config.visual(choices, result) renders a picture above the code (a clock, a ticket...).

const SLOT_RE = /\{(\w+)\}/g;

export default function Slots({ config, onSolve, onMood }) {
  const slotIds = useMemo(() => Object.keys(config.slots), [config]);
  const [choices, setChoices] = useState(() => ({ ...(config.start || {}) }));
  const [active, setActive] = useState(slotIds.find((s) => !(config.start || {})[s]) || slotIds[0]);

  const filled = slotIds.every((s) => choices[s] !== undefined);
  const result = useMemo(() => (filled || config.livePartial ? config.evaluate(choices) : null), [choices, filled, config]);

  useEffect(() => {
    if (!result) return;
    if (result.solved) { onSolve(); onMood('cheer'); } else onMood(result.tone === 'bad' ? 'sad' : 'think');
  }, [result, onSolve, onMood]);

  const pick = (opt) => {
    const next = { ...choices, [active]: opt };
    setChoices(next);
    const empty = slotIds.find((s) => next[s] === undefined);
    if (empty) setActive(empty);
  };

  const renderLine = (line, li) => {
    const parts = [];
    let last = 0;
    line.replace(SLOT_RE, (m, id, off) => {
      if (!(id in config.slots)) return m; // a real f-string field like {total}, not a blank
      parts.push(line.slice(last, off));
      parts.push(
        <button key={`${li}-${id}`} type="button" className={`slot ${active === id ? 'is-active' : ''} ${choices[id] !== undefined ? 'is-filled' : ''}`} onClick={() => setActive(id)} aria-label={`blank ${id}`}>
          {choices[id] !== undefined ? choices[id] : '?'}
        </button>,
      );
      last = off + m.length;
      return m;
    });
    parts.push(line.slice(last));
    return <div className="slots__line" key={li}>{parts.map((p, i) => <Fragment key={i}>{p}</Fragment>)}</div>;
  };

  return (
    <div className="slots">
      {config.visual && <div className="slots__visual">{config.visual(choices, result)}</div>}
      <div className="slots__code" aria-label="Code with blanks">{config.lines.map(renderLine)}</div>
      <div className="slots__tray" role="group" aria-label={`Tokens for blank ${active}`}>
        <span className="slots__tray-label">Fill <b>{active}</b> with:</span>
        {config.slots[active].map((opt) => (
          <button key={opt} type="button" className={`token ${choices[active] === opt ? 'is-on' : ''}`} onClick={() => pick(opt)}>{opt}</button>
        ))}
      </div>
      <div className={`slots__out ${result ? `is-${result.solved ? 'good' : result.tone || 'mid'}` : ''}`}>
        <span className="slots__out-label">{config.outLabel || 'Output'}</span>
        <pre>{result ? result.output : 'Fill every blank to see the result.'}</pre>
        {result && result.note && <p className="slots__note">{result.note}</p>}
      </div>
    </div>
  );
}
