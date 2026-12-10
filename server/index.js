// Code runner for the in-browser IDE.
// Python runs in the browser (Pyodide), so this server exists mainly for Java.
//
// SECURITY: this executes code submitted by anyone who can reach it. Run it only inside a
// disposable container (see server/Dockerfile and render.yaml), keep secrets out of its
// environment, and keep the limits below. Never expose it on a machine you care about.
//
// Optional login gate: set REQUIRE_LOGIN=1 with SUPABASE_URL and SUPABASE_ANON_KEY and only
// people with a valid CodeTemar session can run code. Strangers then cannot use the server at all.
import express from 'express';
import cors from 'cors';
import fs from 'fs';
import os from 'os';
import path from 'path';
import { spawn } from 'child_process';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PROD = process.env.NODE_ENV === 'production';

// Which languages this server will run. Production default: Java only (Python runs in the browser).
const LANGUAGES = new Set((process.env.RUNNER_LANGUAGES || (PROD ? 'java' : 'python,java')).split(',').map((s) => s.trim()).filter(Boolean));
const ORIGINS = (process.env.ALLOWED_ORIGINS || '').split(',').map((s) => s.trim()).filter(Boolean);
const MAX_OUTPUT = 64 * 1024;
const MAX_CONCURRENT = Number(process.env.MAX_CONCURRENT || 3);
const RATE_PER_MIN = Number(process.env.RATE_PER_MIN || 30);
const TIMEOUTS = { python: 8000, compile: 20000, java: 15000 };

const REQUIRE_LOGIN = process.env.REQUIRE_LOGIN === '1';
const SUPABASE_URL = (process.env.SUPABASE_URL || '').replace(/\/$/, '');
const SUPABASE_KEY = process.env.SUPABASE_ANON_KEY || '';

const app = express();
app.set('trust proxy', 1);
app.disable('x-powered-by');
app.use(cors({
  origin(origin, cb) {
    // No Origin header: curl, health checks. In dev everything is allowed. In production only listed sites.
    if (!origin || !PROD || ORIGINS.includes('*') || ORIGINS.includes(origin)) return cb(null, true);
    return cb(null, false);
  },
  methods: ['GET', 'POST', 'OPTIONS'],
}));
app.use(express.json({ limit: '100kb' }));

// ---- Login gate: ask Supabase whether the bearer token is a real, current session ----
const tokenCache = new Map(); // token -> { id, until }

async function verifyUser(req) {
  const header = req.get('authorization') || '';
  const token = header.startsWith('Bearer ') ? header.slice(7).trim() : '';
  if (!token) return null;
  const hit = tokenCache.get(token);
  if (hit && hit.until > Date.now()) return hit.id;
  try {
    const res = await fetch(`${SUPABASE_URL}/auth/v1/user`, {
      headers: { apikey: SUPABASE_KEY, Authorization: `Bearer ${token}` },
      signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) return null;
    const user = await res.json();
    if (!user || !user.id) return null;
    tokenCache.set(token, { id: user.id, until: Date.now() + 60 * 1000 });
    if (tokenCache.size > 2000) {
      const now = Date.now();
      for (const [k, v] of tokenCache) if (v.until < now) tokenCache.delete(k);
    }
    return user.id;
  } catch {
    return null;
  }
}

async function gate(req, res, next) {
  if (!REQUIRE_LOGIN) return next();
  if (!SUPABASE_URL || !SUPABASE_KEY) return res.status(503).json({ error: 'The login check is not configured on this server.' });
  const id = await verifyUser(req);
  if (!id) return res.status(401).json({ error: 'login_required' });
  req.userId = id;
  return next();
}

// Tiny in-memory rate limiter: RATE_PER_MIN runs per user (or per IP) per minute.
const hits = new Map();
setInterval(() => hits.clear(), 60 * 1000).unref();
function rateLimit(req, res, next) {
  const who = req.userId || req.ip || 'unknown';
  const n = (hits.get(who) || 0) + 1;
  hits.set(who, n);
  if (n > RATE_PER_MIN) return res.status(429).json({ error: 'Too many runs. Wait a minute and try again.' });
  return next();
}

let running = 0;

/** Run a command with a clean environment, an output cap, a time limit and an optional abort signal. */
function run(cmd, args, cwd, timeoutMs, stdin = '', signal = null) {
  return new Promise((resolve) => {
    let out = '';
    let timedOut = false;
    // A clean environment: nothing from the host (tokens, keys) is visible to submitted code.
    const env = { PATH: process.env.PATH, HOME: cwd, TMPDIR: cwd, LANG: 'C.UTF-8' };
    const child = spawn(cmd, args, { cwd, env, stdio: ['pipe', 'pipe', 'pipe'], detached: true });
    child.stdin.on('error', () => {});
    child.stdin.end(stdin);
    const add = (d) => { if (out.length < MAX_OUTPUT) out += d.toString(); };
    child.stdout.on('data', add);
    child.stderr.on('data', add);
    const killTree = () => { try { process.kill(-child.pid, 'SIGKILL'); } catch { child.kill('SIGKILL'); } };
    const timer = setTimeout(() => { timedOut = true; killTree(); }, timeoutMs);
    if (signal) {
      if (signal.aborted) killTree();
      else signal.addEventListener('abort', killTree, { once: true });
    }
    child.on('error', (e) => { clearTimeout(timer); resolve({ out: `Could not start ${cmd}: ${e.message}`, code: 1 }); });
    child.on('close', (code) => {
      clearTimeout(timer);
      if (out.length >= MAX_OUTPUT) out += '\n[Output cut off]';
      if (timedOut) out += `\n[Stopped: took longer than ${timeoutMs / 1000}s]`;
      resolve({ out, code });
    });
  });
}

// ---- A long-running compiler (server/CompileHelper.java) so each run skips javac's start-up ----
// Falls back to spawning javac if the helper is missing or keeps failing.
const HELPER_DIR = path.join(__dirname, 'helper');
const helper = { proc: null, ready: false, buf: '', waiting: null, queue: Promise.resolve(), failures: 0 };

function startHelper() {
  if (!LANGUAGES.has('java') || helper.failures > 3) return;
  const compiled = fs.existsSync(path.join(HELPER_DIR, 'CompileHelper.class'));
  const args = ['-Xmx160m', '-XX:+UseSerialGC', '-XX:TieredStopAtLevel=1',
    ...(compiled ? ['-cp', HELPER_DIR, 'CompileHelper'] : [path.join(__dirname, 'CompileHelper.java')])];
  const proc = spawn('java', args, { cwd: os.tmpdir(), env: { PATH: process.env.PATH, LANG: 'C.UTF-8' }, stdio: ['pipe', 'pipe', 'ignore'] });
  helper.proc = proc;
  helper.ready = false;
  helper.buf = '';
  proc.stdout.on('data', (d) => {
    helper.buf += d.toString();
    let nl;
    while ((nl = helper.buf.indexOf('\n')) >= 0) {
      const line = helper.buf.slice(0, nl).trim();
      helper.buf = helper.buf.slice(nl + 1);
      if (line === 'READY') { helper.ready = true; helper.failures = 0; console.log('Compile helper ready'); }
      else if (line.startsWith('DONE ') && helper.waiting) {
        const [, code, b64 = ''] = line.split(' ');
        const done = helper.waiting;
        helper.waiting = null;
        done({ code: Number(code), out: Buffer.from(b64, 'base64').toString('utf8') });
      }
    }
  });
  proc.on('error', () => {});
  proc.on('close', () => {
    if (helper.proc !== proc) return;
    helper.proc = null;
    helper.ready = false;
    if (helper.waiting) { const w = helper.waiting; helper.waiting = null; w(null); }
    helper.failures += 1;
    setTimeout(startHelper, 1000);       // restart, unless it keeps dying
  });
}

/** Compile with the helper. Resolves { code, out }, or null when the helper is unavailable (caller falls back). */
function helperCompile(dir, file, timeoutMs) {
  const job = helper.queue.then(() => new Promise((resolve) => {
    if (!helper.ready || !helper.proc) return resolve(null);
    const timer = setTimeout(() => {
      // too slow: kill it (it restarts) and report a timeout
      helper.waiting = null;
      try { helper.proc.kill('SIGKILL'); } catch { /* already gone */ }
      resolve({ code: 1, out: `[Stopped: compiling took longer than ${timeoutMs / 1000}s]` });
    }, timeoutMs);
    helper.waiting = (res) => { clearTimeout(timer); resolve(res); };
    helper.proc.stdin.write(`${dir}\t${file.split('\t').map((f) => path.join(dir, f)).join('\t')}\n`);
  }));
  helper.queue = job.catch(() => {});
  return job;
}

/**
 * Work out the file name and the class to start from a Java source.
 * A public type forces the file name. Otherwise the file is Main.java.
 */
function javaTargets(code) {
  const pub = code.match(/\bpublic\s+(?:(?:final|abstract|sealed|strictfp)\s+)*(?:class|interface|enum|record)\s+(\w+)/);
  const names = [...code.matchAll(/\b(?:class|interface|enum|record)\s+(\w+)/g)].map((m) => m[1]);
  const file = pub ? pub[1] : 'Main';
  const main = pub ? pub[1] : names.includes('Main') ? 'Main' : names[0] || 'Main';
  return { file, main };
}

/** Validate an optional list of Java files: [{ name: 'Account.java', content }]. Returns null when absent or invalid. */
function javaFiles(files) {
  if (!Array.isArray(files) || files.length < 2 || files.length > 12) return null;
  let total = 0;
  const seen = new Set();
  for (const f of files) {
    if (!f || typeof f.name !== 'string' || typeof f.content !== 'string') return null;
    if (!/^[A-Za-z_]\w*\.java$/.test(f.name) || seen.has(f.name)) return null;
    seen.add(f.name);
    total += f.content.length;
  }
  return total <= 50000 ? files : null;
}

// Never show the server's temporary folder to learners.
const tidy = (text, dir) => text.split(dir + path.sep).join('').split(dir).join('');

app.get('/healthz', (req, res) => res.json({ ok: true, languages: [...LANGUAGES], loginRequired: REQUIRE_LOGIN, compilerWarm: helper.ready }));
app.get('/api/health', (req, res) => res.json({ ok: true, loginRequired: REQUIRE_LOGIN }));

app.post('/api/run', gate, rateLimit, async (req, res) => {
  const { code, language, stdin } = req.body || {};
  if (typeof code !== 'string' || code.length > 50000) return res.status(400).json({ error: 'Missing or oversized code.' });
  if (!LANGUAGES.has(language)) return res.status(400).json({ error: `${language === 'python' ? 'Python runs in your browser, not on the server.' : 'That language is not enabled on this server.'}` });
  if (running >= MAX_CONCURRENT) return res.status(503).json({ error: 'The code runner is busy. Try again in a few seconds.' });
  const input = typeof stdin === 'string' ? stdin.slice(0, 10000) : '';

  // If the browser gives up (the Stop button, a closed tab), kill the work at once.
  const controller = new AbortController();
  res.on('close', () => { if (!res.writableEnded) controller.abort(); });

  running += 1;
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'stepcode-'));
  try {
    if (language === 'python') {
      fs.writeFileSync(path.join(dir, 'main.py'), code);
      const result = await run('python3', ['main.py'], dir, TIMEOUTS.python, input, controller.signal);
      return res.json({ output: result.out || '(no output)', exitCode: result.code });
    }

    // Java: compile first, so compile errors are reported on their own, then run the program.
    // A program may come as several files (one class per file); otherwise it is one source.
    const many = javaFiles(req.body.files);
    let sources;
    let main;
    if (many) {
      many.forEach((f) => fs.writeFileSync(path.join(dir, f.name), f.content));
      sources = many.map((f) => f.name);
      const withMain = many.filter((f) => /\bstatic\s+void\s+main\s*\(/.test(f.content));
      const pick = withMain.find((f) => f.name === 'Main.java') || withMain[0] || many[0];
      main = pick.name.replace(/\.java$/, '');
    } else {
      const t = javaTargets(code);
      fs.writeFileSync(path.join(dir, `${t.file}.java`), code);
      sources = [`${t.file}.java`];
      main = t.main;
    }
    const t0 = Date.now();
    const compiled = (await helperCompile(dir, sources.join('\t'), TIMEOUTS.compile))
      || await run('javac', ['-encoding', 'UTF-8', '-g', '-proc:none', '-Xlint:none', '-d', dir, ...sources], dir, TIMEOUTS.compile, '', controller.signal);
    const compileMs = Date.now() - t0;
    if (compiled.code !== 0) {
      return res.json({ output: tidy(compiled.out, dir).trim() || 'Compilation failed.', exitCode: compiled.code, phase: 'compile', compileMs });
    }
    const result = await run(
      'java',
      ['-Xmx128m', '-Xss512k', '-XX:+UseSerialGC', '-XX:TieredStopAtLevel=1', '-Dfile.encoding=UTF-8', '-cp', dir, main],
      dir,
      TIMEOUTS.java,
      input,
      controller.signal,
    );
    return res.json({ output: tidy(result.out, dir) || '(no output)', exitCode: result.code, phase: 'run', compileMs, runMs: Date.now() - t0 - compileMs });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  } finally {
    running -= 1;
    fs.rm(dir, { recursive: true, force: true }, () => {});
  }
});

// Local convenience: serve a built site from the same process (not used on Vercel).
const distPath = path.join(__dirname, '..', 'dist');
if (!PROD && fs.existsSync(distPath)) {
  app.use(express.static(distPath));
  app.use((req, res, next) => (req.path.startsWith('/api') ? next() : res.sendFile(path.join(distPath, 'index.html'))));
}

const PORT = process.env.PORT || 3001;
const HOST = process.env.HOST || (PROD ? '0.0.0.0' : '127.0.0.1');
startHelper();
app.listen(PORT, HOST, () => console.log(`Runner on http://${HOST}:${PORT} (${[...LANGUAGES].join(', ')})${REQUIRE_LOGIN ? ', login required' : ''}`));
