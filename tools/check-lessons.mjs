// Verifies lesson code samples: each ```python block is run and, if followed by a ```text block,
// its output must match. "error" blocks must fail with the same error type.
// Also runs each project's full solution through its checks.
// Usage: node tools/check-lessons.mjs [--fix] [module-prefix ...]
// With prefixes (e.g. `j1-` or `final-j1`), only module folders starting with one of them are checked.
import fs from 'fs';
import path from 'path';
import os from 'os';
import { spawnSync } from 'child_process';
import { pathToFileURL } from 'url';

const root = path.resolve('src/content/lessons');
const FIX = process.argv.includes('--fix');
const ONLY = process.argv.slice(2).filter((a) => !a.startsWith('--'));
const wanted = (d) => !ONLY.length || ONLY.some((p) => d.startsWith(p));
let failures = 0;
let ran = 0;

function run(code, input = '') {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'chk-'));
  fs.writeFileSync(path.join(dir, 'main.py'), code);
  const r = spawnSync('python3', ['main.py'], { cwd: dir, input, encoding: 'utf8', timeout: 10000 });
  fs.rmSync(dir, { recursive: true, force: true });
  return r;
}

// Java: compile and run exactly like the site's runner (javac then java). Uses java/javac on PATH or ~/.local/bin.
const { wrapJava } = await import(pathToFileURL(path.resolve('src/utils/javaSnippet.js')).href);
const JBIN = (n) => (fs.existsSync(path.join(os.homedir(), '.local/bin', n)) ? path.join(os.homedir(), '.local/bin', n) : n);
function runJava(code, input = '') {
  const pub = code.match(/\bpublic\s+(?:(?:final|abstract|sealed|strictfp)\s+)*(?:class|interface|enum|record)\s+(\w+)/);
  const file = pub ? pub[1] : 'Main';
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'jchk-'));
  fs.writeFileSync(path.join(dir, `${file}.java`), code);
  const c = spawnSync(JBIN('javac'), ['-encoding', 'UTF-8', '-g', '-Xlint:none', '-d', dir, `${file}.java`], { cwd: dir, encoding: 'utf8', timeout: 60000 });
  if (c.status !== 0) { fs.rmSync(dir, { recursive: true, force: true }); return { status: 1, stdout: '', stderr: c.stdout + c.stderr }; }
  const r = spawnSync(JBIN('java'), ['-Xss512k', '-cp', dir, file], { cwd: dir, input, encoding: 'utf8', timeout: 30000 });
  fs.rmSync(dir, { recursive: true, force: true });
  return r;
}

function blocks(md) {
  const out = [];
  const re = /```(\w*)[ \t]*(\w*)\n([\s\S]*?)```/g;
  let m;
  while ((m = re.exec(md))) out.push({ lang: m[1], flag: m[2], text: m[3].replace(/\n$/, '') });
  return out;
}

const norm = (s) => s.split('\n').map((l) => l.replace(/\s+$/, '')).join('\n').trim();
const { runWebPage, pageForJs, programFrom } = await import(pathToFileURL(path.resolve('tools/webDom.mjs')).href);
const isWebDir = (d) => /^(w\d|final-w)/.test(d);
const { register } = await import('node:module');
register(pathToFileURL(path.resolve('tools/rawLoader.mjs')).href);
// A web module's lesson starters, so tasks can be checked against the untouched starter too.
const webStarters = async (modDir) => {
  try { return (await import(pathToFileURL(path.join(root, modDir, 'index.js')).href)).default?.lessons || {}; } catch (e) { console.log(`note: could not load ${modDir}/index.js (${e.message})`); return {}; }
};

// Web lessons: ```js snippets run in a page (jsdom); a following ```text block must match the console.
for (const modDir of fs.readdirSync(root).filter((d) => wanted(d) && isWebDir(d) && fs.statSync(path.join(root, d)).isDirectory())) {
  for (const file of fs.readdirSync(path.join(root, modDir)).filter((f) => f.endsWith('.md') && f !== 'project.md')) {
    const bs = blocks(fs.readFileSync(path.join(root, modDir, file), 'utf8'));
    for (let i = 0; i < bs.length; i++) {
      const b = bs[i];
      if (b.lang !== 'js' || b.flag === 'local') continue;
      const next = bs[i + 1];
      const expected = next && next.lang === 'text' ? next.text : null;
      ran++;
      const label = `${modDir}/${file} block ${i}`;
      // Snippets that work on a page's elements need that page: without an output block, only check the syntax.
      if (expected === null && b.flag !== 'error' && /\bdocument\./.test(b.text)) {
        try { new Function(`return async () => {\n${b.text}\n}`); } catch (e) { failures++; console.log(`FAIL ${label}: ${e.message}`); }
        continue;
      }
      const r = await runWebPage(pageForJs(b.text));
      if (b.flag === 'error') {
        if (!r.errors.length) { failures++; console.log(`FAIL ${label}: expected an error, ran fine`); }
        else if (expected && !expected.includes(r.errors[0].split(':')[0])) { failures++; console.log(`FAIL ${label}: error differs\n  want: ${expected}\n  got:  ${r.errors[0]}`); }
        continue;
      }
      if (r.errors.length) { failures++; console.log(`FAIL ${label}: raised ${r.errors[0]}`); continue; }
      if (expected !== null && norm(r.logs.join('\n')) !== norm(expected)) {
        failures++;
        console.log(`FAIL ${label}: output differs\n--- doc\n${norm(expected)}\n--- real\n${norm(r.logs.join('\n'))}`);
      }
    }
  }
}

for (const modDir of fs.readdirSync(root).filter((d) => wanted(d) && fs.statSync(path.join(root, d)).isDirectory())) {
  for (const file of fs.readdirSync(path.join(root, modDir)).filter((f) => f.endsWith('.md'))) {
    const md = fs.readFileSync(path.join(root, modDir, file), 'utf8');
    const bs = blocks(md);
    let patched = md;
    bs.forEach((b, i) => {
      if (b.lang !== 'python' && b.lang !== 'java') return;
      if (b.lang === 'python' && /\binput\(/.test(b.text)) return;
      if (b.lang === 'java' && /System\.in\b/.test(b.text)) return;
      const next = bs[i + 1];
      const expected = next && next.lang === 'text' && file !== 'project.md' ? next.text : null;
      ran++;
      const r = b.lang === 'java' ? runJava(wrapJava(b.text)) : run(b.text);
      const label = `${modDir}/${file} block ${i}`;
      if (b.flag === 'error') {
        if (r.status === 0) { failures++; console.log(`FAIL ${label}: expected an error, ran fine`); return; }
        if (expected && b.lang === 'java') {
          // compile errors: same first error line; exceptions: same exception class
          const want = expected.match(/error: .*|Exception in thread "main" [\w.$]+/);
          const got = (r.stdout + r.stderr).match(/error: .*|Exception in thread "main" [\w.$]+/);
          if (want && got && want[0] !== got[0]) { failures++; console.log(`FAIL ${label}: error differs\n  want: ${want[0]}\n  got:  ${got[0]}`); }
        } else if (expected) {
          const want = expected.trim().split('\n').pop();
          const got = r.stderr.trim().split('\n').pop();
          const wantType = want.split(':')[0];
          if (!got.startsWith(wantType)) { failures++; console.log(`FAIL ${label}: error type\n  want: ${want}\n  got:  ${got}`); }
        }
        return;
      }
      if (r.status !== 0) { failures++; console.log(`FAIL ${label}: raised\n${r.stderr.trim().split('\n').slice(-3).join('\n')}`); return; }
      if (expected !== null && norm(r.stdout) !== norm(expected)) {
        if (FIX) {
          // keep trailing spaces exactly as printed, trimmed of the final newline
          patched = patched.replace('```text\n' + next.text + '\n```', '```text\n' + r.stdout.replace(/\n$/, '') + '\n```');
          console.log(`fixed ${modDir}/${file} block ${i}`);
          return;
        }
        failures++;
        console.log(`FAIL ${label}: output differs\n--- doc\n${norm(expected)}\n--- real\n${norm(r.stdout)}`);
      }
    });
    if (FIX && patched !== md) fs.writeFileSync(path.join(root, modDir, file), patched);
  }
}

// Project solutions vs their checks
const { buildCheckScript } = await import(pathToFileURL(path.resolve('src/utils/checkHarness.js')).href);
const { buildJavaCheckScript } = await import(pathToFileURL(path.resolve('src/utils/javaCheckHarness.js')).href);
for (const modDir of fs.readdirSync(root).filter((d) => wanted(d) && fs.statSync(path.join(root, d)).isDirectory())) {
  const mdPath = path.join(root, modDir, 'project.md');
  if (!fs.existsSync(mdPath)) continue;
  const md = fs.readFileSync(mdPath, 'utf8');
  const tail = md.split('+++ Full solution')[1] || '';
  if (isWebDir(modDir)) {
    const raw = fs.readFileSync(path.join(root, modDir, 'index.js'), 'utf8');
    const checks = (raw.match(/checks: `([\s\S]*?)`,\n  \},/) || [])[1];
    const sol = programFrom(blocks(tail));
    if (!checks || !/==> index\.html -->\n\S/.test(sol)) { failures++; console.log(`FAIL ${modDir}: could not find solution or checks`); continue; }
    const cks = Function('return `' + checks + '`')();
    const good = await runWebPage(sol, { checks: cks });
    const passed = good.results && good.results.every((x) => x.ok);
    console.log(`${passed ? 'ok  ' : 'FAIL'} ${modDir} project solution vs checks`);
    if (!passed) { failures++; console.log((good.results || []).filter((x) => !x.ok).map((x) => `  FAIL ${x.name}`).join('\n') || '  checks did not run', good.errors.join('\n')); }
    const { default: mod } = await import(pathToFileURL(path.join(root, modDir, 'index.js')).href).catch((e) => { console.log(`note: could not load ${modDir}/index.js (${e.message})`); return { default: null }; });
    const starter = mod?.project?.starter?.web;
    if (starter) {
      const bad = await runWebPage(starter, { checks: cks });
      const all = bad.results && bad.results.every((x) => x.ok);
      console.log(`${all ? 'FAIL' : 'ok  '} ${modDir} starter does not pass checks`);
      if (all) failures++;
    }
    continue;
  }
  const isJava = /```java\n/.test(tail);
  const sol = (tail.match(isJava ? /```java\n([\s\S]*?)```/ : /```python\n([\s\S]*?)```/) || [])[1];
  const raw = fs.readFileSync(path.join(root, modDir, 'index.js'), 'utf8');
  const checks = (raw.match(/checks: `([\s\S]*?)`,\n  \},/) || [])[1];
  const interactive = /interactive: true/.test(raw);
  if (!sol || !checks) { failures++; console.log(`FAIL ${modDir}: could not find solution or checks`); continue; }
  // Evaluate the template literal exactly as the site's JavaScript does, so escapes match what learners get.
  const unescape = (t) => {
    try {
      return Function('return `' + t + '`')();
    } catch {
      // the regex grabbed more than one template literal (some starters are built by helper calls): use the text as is
      return t.replace(/\\\$/g, '$').replace(/\\\\n/g, '\\n');
    }
  };
  const script = isJava ? buildJavaCheckScript(sol, unescape(checks), { interactive }) : buildCheckScript(sol, unescape(checks), { interactive });
  const r = isJava ? runJava(script) : run(script);
  const passed = /ALL CHECKS PASSED/.test(r.stdout);
  console.log(`${passed ? 'ok  ' : 'FAIL'} ${modDir} project solution vs checks`);
  if (!passed) { failures++; console.log(r.stdout.split('\n').filter((l) => !l.startsWith('PASS')).join('\n'), r.stderr.slice(-400)); }
  // a blank starter must NOT pass
  const starter = isJava
    ? (raw.match(/project: \{[\s\S]*?starter: \{\s*java: `([\s\S]*?)`,\n    \},/) || [])[1]
    : (raw.match(/python: `([\s\S]*?)`,\n      java/) || [])[1];
  if (starter) {
    const s = isJava
      ? runJava(buildJavaCheckScript(unescape(starter), unescape(checks), { interactive }))
      : run(buildCheckScript(unescape(starter), unescape(checks), { interactive }));
    const bad = /ALL CHECKS PASSED/.test(s.stdout);
    console.log(`${bad ? 'FAIL' : 'ok  '} ${modDir} starter does not pass checks`);
    if (bad) failures++;
  }
}

// YOUR TASK boxes: each model solution passes its checks; an empty program does not.
const { lessonTasks, parseTask } = await import(pathToFileURL(path.resolve('src/utils/tasks.js')).href);
let taskCount = 0;
for (const modDir of fs.readdirSync(root).filter((d) => wanted(d) && fs.statSync(path.join(root, d)).isDirectory())) {
  const isJava = modDir.startsWith('j') || modDir.startsWith('final-j');
  const isWeb = isWebDir(modDir);
  for (const file of fs.readdirSync(path.join(root, modDir)).filter((f) => f.endsWith('.md') && f !== 'project.md')) {
    const list = lessonTasks(fs.readFileSync(path.join(root, modDir, file), 'utf8')).map(parseTask);
    const starter = isWeb ? (await webStarters(modDir))[file.replace(/\.md$/, '')]?.starter?.web : null;
    if (isWeb) {
      for (const [n, t] of list.entries()) {
        taskCount++;
        const label = `${modDir}/${file} task ${n}`;
        if (!t.prompt) { failures++; console.log(`FAIL ${label}: no instruction`); continue; }
        if (t.choices) { if (!(t.answer >= 0 && t.answer < t.choices.length)) { failures++; console.log(`FAIL ${label}: answer out of range`); } continue; }
        if (!t.checks || !t.solution) { failures++; console.log(`FAIL ${label}: needs ---check and ---solution`); continue; }
        const good = await runWebPage(t.solution, { checks: t.checks });
        if (!good.results || !good.results.every((x) => x.ok)) {
          failures++;
          console.log(`FAIL ${label}: solution does not pass\n${(good.results || []).filter((x) => !x.ok).map((x) => `  FAIL ${x.name}`).join('\n') || '  checks did not run'} ${good.errors.join(' ')}`);
          continue;
        }
        const empty = await runWebPage('', { checks: t.checks });
        if (empty.results && empty.results.every((x) => x.ok)) { failures++; console.log(`FAIL ${label}: an empty page passes`); }
        if (starter) {
          const st = await runWebPage(starter, { checks: t.checks });
          if (st.results && st.results.every((x) => x.ok)) { failures++; console.log(`FAIL ${label}: the lesson's starter already passes`); }
        }
      }
      continue;
    }
    list.forEach((t, n) => {
      taskCount++;
      const label = `${modDir}/${file} task ${n}`;
      if (!t.prompt) { failures++; console.log(`FAIL ${label}: no instruction`); return; }
      if (t.choices) {
        if (!(t.answer >= 0 && t.answer < t.choices.length)) { failures++; console.log(`FAIL ${label}: answer out of range`); }
        return;
      }
      if (!t.checks || !t.solution) { failures++; console.log(`FAIL ${label}: needs ---check and ---solution`); return; }
      const exec = (src) => {
        const r = isJava ? runJava(buildJavaCheckScript(src, t.checks, { interactive: t.interactive })) : run(buildCheckScript(src, t.checks, { interactive: t.interactive }));
        return /ALL CHECKS PASSED/.test(r.stdout) ? 'pass' : (r.stdout + r.stderr);
      };
      const good = exec(t.solution);
      if (good !== 'pass') { failures++; console.log(`FAIL ${label}: solution does not pass\n${good.trim().split('\n').slice(-6).join('\n')}`); return; }
      if (exec(isJava ? 'public class Main {\n    public static void main(String[] args) {\n    }\n}\n' : '') === 'pass') { failures++; console.log(`FAIL ${label}: an empty program passes`); }
    });
  }
}
if (taskCount) console.log(`checked ${taskCount} tasks`);

console.log(`\nran ${ran} snippets, ${failures} problem(s)`);
process.exit(failures ? 1 : 0);
