import { useEffect, useState } from 'react';

// Timeline scrubber & state predictor. config.steps is a list of states:
//   { line, vars: { name: value }, out: 'printed so far', note, ask: { q, options, answer, explain } }
// The learner steps forward; at an `ask` step they must predict correctly before moving on.
// config.visual(step, index) can draw a picture for the current state (a fuel gauge, a call stack...).

export default function Stepper({ config, onSolve, onMood }) {
  const steps = config.steps;
  const [i, setI] = useState(0);
  const [answered, setAnswered] = useState({});
  const [wrong, setWrong] = useState(null);
  const step = steps[i];
  const ask = step.ask;
  const locked = ask && answered[i] === undefined;
  const last = i === steps.length - 1;

  useEffect(() => {
    if (last && !locked) { onSolve(); onMood('cheer'); }
  }, [last, locked, onSolve, onMood]);

  const answer = (k) => {
    if (k === ask.answer) { setAnswered((a) => ({ ...a, [i]: k })); setWrong(null); onMood('happy'); }
    else { setWrong(k); onMood('sad'); }
  };

  const varNames = config.varOrder || Object.keys(steps.reduce((acc, s) => ({ ...acc, ...s.vars }), {}));

  return (
    <div className="stepper">
      <div className="stepper__grid">
        <ol className="stepper__code" aria-label="Program">
          {config.code.map((line, n) => (
            <li key={n} className={n === step.line ? 'is-now' : ''}>
              <span className="stepper__ln">{n + 1}</span>
              <code>{line || ' '}</code>
            </li>
          ))}
        </ol>
        <div className="stepper__side">
          {config.visual && <div className="stepper__visual">{config.visual(step, i)}</div>}
          <table className="stepper__vars">
            <thead><tr><th>Name</th><th>Value</th></tr></thead>
            <tbody>
              {varNames.map((v) => (
                <tr key={v} className={i > 0 && JSON.stringify(steps[i - 1].vars[v]) !== JSON.stringify(step.vars[v]) ? 'is-changed' : ''}>
                  <td>{v}</td>
                  <td>{step.vars[v] === undefined ? '' : (locked && ask.hides === v ? '?' : String(step.vars[v]))}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <pre className="stepper__out">{(locked && ask.hidesOut ? (steps[i - 1]?.out || '') : step.out) || ' '}</pre>
        </div>
      </div>

      {step.note && !locked && <p className="stepper__note">{step.note}</p>}

      {ask && (
        <div className={`stepper__ask ${wrong !== null ? 'is-wrong' : ''} ${!locked ? 'is-right' : ''}`}>
          <p className="stepper__q">{ask.q}</p>
          <div className="stepper__opts">
            {ask.options.map((o, k) => (
              <button key={o} type="button" disabled={!locked}
                className={`token ${!locked && k === ask.answer ? 'is-on' : ''} ${wrong === k ? 'is-bad' : ''}`}
                onClick={() => answer(k)}>{o}</button>
            ))}
          </div>
          {(wrong !== null || !locked) && <p className="stepper__explain">{!locked ? ask.explain : 'Not quite. Look at the highlighted line and the values in the table.'}</p>}
        </div>
      )}

      <div className="stepper__controls">
        <button type="button" className="puzzle__btn" onClick={() => { setI((n) => Math.max(0, n - 1)); setWrong(null); }} disabled={i === 0}>◀ Back</button>
        <span className="stepper__count">Step {i + 1} / {steps.length}</span>
        <button type="button" className="puzzle__btn puzzle__btn--go" onClick={() => { setI((n) => Math.min(steps.length - 1, n + 1)); setWrong(null); }} disabled={locked || last}>
          {locked ? 'Predict first' : 'Step ▶'}
        </button>
      </div>
    </div>
  );
}
