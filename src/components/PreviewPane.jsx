import { useEffect, useRef } from 'react';
import { SANDBOX } from '../utils/webCheck';

/**
 * The back of a web lesson's flip card: the learner's page in a sandboxed iframe (no access to CodeTemar).
 * Messages the page posts (console, errors, storage; see utils/webRuntime.js) go to onMessage.
 * doc = null shows the empty state; runId remounts the frame so Run always starts the page fresh.
 */
export default function PreviewPane({ doc, runId, onMessage }) {
  const frame = useRef(null);
  const handler = useRef(onMessage);
  handler.current = onMessage;
  useEffect(() => {
    const on = (e) => {
      if (!frame.current || e.source !== frame.current.contentWindow || e.data?.src !== 'codetemar') return;
      handler.current?.(e.data);
    };
    window.addEventListener('message', on);
    return () => window.removeEventListener('message', on);
  }, []);

  if (!doc) {
    return (
      <div className="preview preview--empty">
        <p>Your page will show up here.</p>
        <span>Press <b>Run</b> to build it.</span>
      </div>
    );
  }
  return (
    <div className="preview">
      <iframe key={runId} ref={frame} title="Your page" sandbox={SANDBOX} srcDoc={doc} />
    </div>
  );
}
