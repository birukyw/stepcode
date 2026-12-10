// Runs a web program's checks in a hidden sandboxed iframe (browser only) and returns terminal-style text:
// "PASS  name" / "FAIL  name  (hint)" lines and "ALL CHECKS PASSED", like the Python and Java check harnesses,
// so lessons parse the result the same way.
import { buildPage, assetBase } from './webPage';
import { runtimeFor, checkScript } from './webRuntime';

export const SANDBOX = 'allow-scripts allow-forms allow-modals';

export function runWebChecks(code, checks, { seed = {}, timeoutMs = 8000 } = {}) {
  return new Promise((resolve) => {
    const { doc, notes } = buildPage(code, { runtime: runtimeFor({ seed }), checks: checkScript(checks, code), base: assetBase() });
    const frame = document.createElement('iframe');
    frame.setAttribute('sandbox', SANDBOX);
    frame.setAttribute('aria-hidden', 'true');
    frame.style.cssText = 'position:fixed;left:-10000px;top:0;width:1024px;height:768px;border:0;visibility:hidden';
    const lines = notes.map((n) => `Note: ${n}`);
    let done = false;
    const finish = (text) => {
      if (done) return;
      done = true;
      window.removeEventListener('message', onMsg);
      clearTimeout(timer);
      frame.remove();
      resolve(text);
    };
    const onMsg = (e) => {
      if (e.source !== frame.contentWindow || e.data?.src !== 'codetemar') return;
      const m = e.data;
      if (m.kind === 'log') lines.push(m.text);
      else if (m.kind === 'error') lines.push(`Error${m.line ? ` on line ${m.line} of script.js` : ''}: ${m.text}`);
      else if (m.kind === 'checks') {
        m.results.forEach((r) => lines.push(r.ok ? `PASS  ${r.name}` : `FAIL  ${r.name}${r.hint ? `  (${r.hint})` : ''}`));
        lines.push(m.results.length && m.results.every((r) => r.ok) ? 'ALL CHECKS PASSED' : 'Some checks failed.');
        finish(lines.join('\n'));
      }
    };
    const timer = setTimeout(() => finish([...lines, 'FAIL  the page finished loading  (the checks did not run: is there an endless loop or a script that never ends?)'].join('\n')), timeoutMs);
    window.addEventListener('message', onMsg);
    frame.srcdoc = doc;
    document.body.appendChild(frame);
  });
}
