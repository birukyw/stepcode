import { hasFiles, mergeJava, parseFiles } from './javaFiles.js';
import { runPython } from './pyRunner';
import { getSupabase } from './supabase';

// In development Vite proxies /api to the local runner. On the deployed site set VITE_API_URL to the
// runner's address (for example https://stepcode-runner.onrender.com). Without it, only Python (in the browser) works.
const API_URL = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '');
const API_BASE = `${API_URL}/api`;
const HAS_RUNNER = !import.meta.env.PROD || !!API_URL;

const NO_RUNNER = 'Java needs the code server, which is not switched on for this site yet. Python works fully in your browser.';
const WAKE_AFTER_MS = 4000;      // after this long, tell the learner the free server is probably waking up
const GIVE_UP_AFTER_MS = 90000;  // compile plus run, plus a cold start

let controller = null;           // the Java request that is in flight, so Stop can cancel it
let warmedAt = 0;

/** The learner's login token, when they are signed in. The runner can require it. */
async function authHeaders() {
  try {
    const supabase = await getSupabase();
    if (!supabase) return {};
    const { data } = await supabase.auth.getSession();
    const token = data && data.session ? data.session.access_token : '';
    return token ? { Authorization: `Bearer ${token}` } : {};
  } catch {
    return {};
  }
}

/**
 * Wake the Java server in the background (free hosting sleeps when idle), so the first Run is quick.
 * Safe to call often: it only pings once every few minutes.
 */
export function warmJava() {
  if (!HAS_RUNNER || Date.now() - warmedAt < 4 * 60 * 1000) return;
  warmedAt = Date.now();
  fetch(`${API_BASE}/health`, { method: 'GET' }).catch(() => { warmedAt = 0; });
}

/** Stop a Java run that is waiting on the server. The server kills the program when the request is dropped. */
export function cancelJava() {
  if (controller) controller.abort();
}

async function runOnServer(code, language, stdin, opts = {}) {
  if (!HAS_RUNNER) return { error: NO_RUNNER };
  const ctl = new AbortController();
  controller = ctl;
  let stopped = true;
  const giveUp = setTimeout(() => { stopped = false; ctl.abort(); }, GIVE_UP_AFTER_MS);
  const wake = setTimeout(() => { if (opts.onStatus) opts.onStatus('waking'); }, WAKE_AFTER_MS);
  try {
    const res = await fetch(`${API_BASE}/run`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', ...(await authHeaders()) },
      // A program split into several Java files goes as `files`; `code` carries the same program merged into
      // one source, so a runner that only knows single files still runs it.
      body: JSON.stringify(language === 'java' && hasFiles(code)
        ? { code: mergeJava(parseFiles(code)), files: parseFiles(code), language, stdin }
        : { code, language, stdin }),
      signal: ctl.signal,
    });
    let data = {};
    try { data = await res.json(); } catch { /* an HTML error page from a proxy */ }
    if (res.status === 401) return { error: 'Java runs on a server that needs an account. Log in (top right of the page), then press Run again.' };
    if (res.status === 429) return { error: data.error || 'Too many runs. Wait a minute and try again.' };
    if (res.status === 503) return { error: data.error || 'The Java server is busy right now. Try again in a few seconds.' };
    if (!res.ok) return { error: data.error || `The Java server returned an error (${res.status}). Try again in a moment.` };
    return data;
  } catch (err) {
    if (err && err.name === 'AbortError') {
      return stopped ? { output: '[Stopped]' } : { error: 'The Java server took too long to answer. It may have been asleep: press Run again.' };
    }
    return { error: 'Could not reach the Java server. Check your connection and try again.' };
  } finally {
    clearTimeout(giveUp);
    clearTimeout(wake);
    if (controller === ctl) controller = null;
  }
}

/** Python runs in the browser. Java runs on the server runner. */
export async function runCode(code, language, stdin = '', opts = {}) {
  if (language === 'python') {
    const res = await runPython(code, stdin, opts);
    if (!res.fallback) return { output: res.output || '(no output)', stopped: res.stopped, timedOut: res.timedOut };
    // Pyodide could not load (offline or blocked). Fall back to the dev server if one is running.
    const viaServer = await runOnServer(code, language, stdin, opts);
    if (viaServer.error) return { error: `Python could not load in your browser (${res.reason}), and no server runner is available.` };
    return viaServer;
  }
  return runOnServer(code, language, stdin, opts);
}
