import { useState } from 'react';

// The YOUR TASK box at the end of a lesson part. Code tasks are checked by onSubmit (runs the learner's
// editor code with the task's checks); choice tasks are answered here.
export default function TaskBox({ task, passed, onSubmit, onPass, admin }) {
  const [hint, setHint] = useState(false);
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState(null); // { ok, message }
  const [picked, setPicked] = useState(null);

  const submit = async () => {
    setBusy(true);
    const r = await onSubmit();
    setBusy(false);
    setResult(r);
    if (r.ok) onPass();
  };
  const choose = (i) => {
    setPicked(i);
    if (i === task.answer) onPass();
  };

  const isChoice = !!task.choices;
  return (
    <section className={`taskbox ${passed ? 'is-passed' : ''}`} aria-label="Your task">
      <header className="taskbox__head">
        <span className="taskbox__badge">YOUR TASK</span>
        {passed && <span className="taskbox__done">✓ done</span>}
      </header>
      <p className="taskbox__prompt">{renderInline(task.prompt)}</p>

      {isChoice ? (
        <ul className="taskbox__opts">
          {task.choices.map((o, i) => {
            const state = picked === null ? (passed && i === task.answer ? 'is-right' : '') : i === task.answer && picked === i ? 'is-right' : i === picked ? 'is-wrong' : '';
            return (
              <li key={i}>
                <button type="button" className={`taskbox__opt ${state}`} disabled={passed && picked === null} onClick={() => choose(i)}>{renderInline(o)}</button>
              </li>
            );
          })}
        </ul>
      ) : null}

      {isChoice && picked !== null && (
        <p className={`taskbox__msg ${picked === task.answer ? 'is-ok' : 'is-bad'}`}>
          {picked === task.answer ? 'Correct. ' : 'Not quite, try again. '}{task.explain && renderInline(task.explain)}
        </p>
      )}

      {!isChoice && result && (
        <p className={`taskbox__msg ${result.ok ? 'is-ok' : 'is-bad'}`}>{result.ok ? '✓ ' : '✗ '}{result.message}</p>
      )}
      {hint && task.hint && <p className="taskbox__hint">{renderInline(task.hint)}</p>}

      <div className="taskbox__actions">
        {task.hint && !hint && <button type="button" className="taskbox__btn" onClick={() => setHint(true)}>Hint</button>}
        {admin && !passed && <button type="button" className="taskbox__btn" onClick={onPass}>Skip check (admin)</button>}
        {!isChoice && (
          <button type="button" className="taskbox__btn taskbox__btn--go" disabled={busy} onClick={submit}>
            {busy ? 'Checking…' : passed ? 'Submit again' : 'Submit answer'}
          </button>
        )}
      </div>
    </section>
  );
}

// `code` spans only: task text stays short and plain.
function renderInline(text) {
  return text.split(/(`[^`]+`)/g).map((p, i) => (p.startsWith('`') && p.endsWith('`') && p.length > 2 ? <code key={i}>{p.slice(1, -1)}</code> : p));
}
