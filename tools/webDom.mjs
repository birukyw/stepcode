// Runs a web program in jsdom the way the lesson preview runs it (tools/check-lessons.mjs).
// Layout is not computed in jsdom: checks that measure sizes or positions belong in the browser only.
import { JSDOM, VirtualConsole } from 'jsdom';
import { pathToFileURL } from 'url';
import path from 'path';

const { buildPage } = await import(pathToFileURL(path.resolve('src/utils/webPage.js')).href);
const { runtimeFor, checkScript } = await import(pathToFileURL(path.resolve('src/utils/webRuntime.js')).href);
const { joinWeb } = await import(pathToFileURL(path.resolve('src/utils/webFiles.js')).href);

/** Resolves with { logs: string[], errors: string[], results: [{name, ok, hint}] | null }. */
export function runWebPage(code, { checks = null, wait = 2000 } = {}) {
  const { doc } = buildPage(code, { runtime: runtimeFor({}), checks: checks ? checkScript(checks, code) : null });
  const out = { logs: [], errors: [], results: null };
  return new Promise((resolve) => {
    let dom;
    const done = () => { clearTimeout(timer); try { dom.window.close(); } catch { /* closed */ } resolve(out); };
    const timer = setTimeout(done, checks ? wait : 300);
    dom = new JSDOM(doc, {
      runScripts: 'dangerously',
      pretendToBeVisual: true,
      virtualConsole: new VirtualConsole(),
      beforeParse(w) {
        w.__ctPost = (m) => {
          if (m.kind === 'log') out.logs.push(m.text);
          else if (m.kind === 'error') out.errors.push(`${m.text}${m.line ? ` (line ${m.line})` : ''}`);
          else if (m.kind === 'checks') { out.results = JSON.parse(JSON.stringify(m.results)); done(); }
        };
      },
    });
  });
}

/** A whole page around a bare JavaScript snippet, for ```js lesson snippets. */
export const pageForJs = (js) => joinWeb({ html: '<!DOCTYPE html><html><body><script src="script.js"></script></body></html>', css: '', js });

/** Join ```html / ```css / ```js blocks (e.g. a project's full solution) into one program. */
export function programFrom(blocks) {
  const f = { html: '', css: '', js: '' };
  blocks.forEach((b) => {
    const key = { html: 'html', css: 'css', js: 'js', javascript: 'js' }[b.lang];
    if (key) f[key] += `${b.text}\n`;
  });
  return joinWeb(f);
}
