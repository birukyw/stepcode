// Tests for the web course plumbing: file markers, page builder, loop guard (and, later, the preview runtime).
// node tools/test-web.mjs
import assert from 'node:assert/strict';
import { parseWeb, joinWeb, WEB_FILES } from '../src/utils/webFiles.js';
import { buildPage, protectLoops } from '../src/utils/webPage.js';
import { runtimeFor, checkScript } from '../src/utils/webRuntime.js';
import { JSDOM, VirtualConsole } from 'jsdom';

// Run a web program like the preview does, in jsdom; resolves with every message the page posted.
function runPage(code, { checks = null, seed = {}, wait = 300 } = {}) {
  const { doc } = buildPage(code, { runtime: runtimeFor({ seed }), checks: checks ? checkScript(checks, code) : null });
  const msgs = [];
  const dom = new JSDOM(doc, { runScripts: 'dangerously', pretendToBeVisual: true, virtualConsole: new VirtualConsole(), beforeParse(w) { w.__ctPost = (m) => msgs.push(JSON.parse(JSON.stringify(m))); } });
  return new Promise((res) => setTimeout(() => { dom.window.close(); res(msgs); }, wait));
}
const page = (html, css = '', js = '') => joinWeb({ html: `<!DOCTYPE html><html><head><link rel="stylesheet" href="style.css"></head><body>\n${html}\n<script src="script.js"></script></body></html>`, css, js });

const tests = [];
const test = (name, fn) => tests.push({ name, fn });

const sample = joinWeb({
  html: '<!DOCTYPE html>\n<html>\n<head>\n  <link rel="stylesheet" href="style.css">\n</head>\n<body>\n  <h1>Hi</h1>\n  <script src="script.js"></script>\n</body>\n</html>\n',
  css: 'h1 { color: red; }\n',
  js: 'console.log("hi");\n',
});

test('three files, fixed names', () => assert.deepEqual(WEB_FILES, ['index.html', 'style.css', 'script.js']));
test('round trip', () => assert.equal(joinWeb(parseWeb(sample)), sample));
test('string without markers is all html', () => assert.deepEqual(parseWeb('<p>x</p>'), { html: '<p>x</p>', css: '', js: '' }));
test('parse gives each file', () => {
  const f = parseWeb(sample);
  assert.match(f.html, /<h1>Hi<\/h1>/);
  assert.equal(f.css, 'h1 { color: red; }\n');
  assert.equal(f.js, 'console.log("hi");\n');
});

test('css and js are inlined in place of link and script src', () => {
  const { doc, notes } = buildPage(sample);
  assert.match(doc, /<style[^>]*>\s*h1 \{ color: red; \}/);
  assert.doesNotMatch(doc, /href="style\.css"/);
  assert.doesNotMatch(doc, /src="script\.js"/);
  assert.match(doc, /console\.log\("hi"\)/);
  assert.deepEqual(notes, []);
});
test('missing link and script give notes', () => {
  const { notes } = buildPage(joinWeb({ html: '<h1>x</h1>', css: 'h1{}', js: 'let a = 1;' }));
  assert.ok(notes.includes('style.css is not linked from index.html'));
  assert.ok(notes.includes('script.js is not linked from index.html'));
});
test('empty css/js files need no link', () => {
  assert.deepEqual(buildPage(joinWeb({ html: '<h1>x</h1>', css: '', js: '' })).notes, []);
});
test('runtime goes first in the head, checks last', () => {
  const { doc } = buildPage(sample, { runtime: 'window.RT=1;', checks: 'window.CK=1;' });
  assert.ok(doc.indexOf('window.RT=1;') < doc.indexOf('h1 { color'));
  assert.ok(doc.indexOf('window.CK=1;') > doc.indexOf('console.log("hi")'));
});
test('a page without head still gets the runtime', () => {
  const { doc } = buildPage('<h1>x</h1>', { runtime: 'window.RT=1;' });
  assert.match(doc, /window\.RT=1;/);
});

const runsOut = (js) => {
  const t = Date.now();
  assert.throws(() => new Function(protectLoops(js))(), /Loop stopped/);
  assert.ok(Date.now() - t < 3000);
};
test('while (true) stops', () => runsOut('while (true) {}'));
test('for (;;) stops', () => runsOut('for (;;) { }'));
test('for...of over endless iterator stops', () => runsOut('function* g(){ while(1) yield 1 }\nfor (const x of g()) {}'));
test('do-while stops', () => runsOut('do { } while (true);'));
test('loop without braces stops', () => runsOut('let i = 0;\nwhile (true) i++;'));
test('error names the line', () => {
  assert.throws(() => new Function(protectLoops('let a = 1;\n\nwhile (true) {}'))(), /line 3/);
});
test('normal loops still work', () => {
  const out = new Function(protectLoops('let s = 0;\nfor (let i = 0; i < 100000; i++) { s += i; }\nreturn s;'))();
  assert.equal(out, 4999950000);
});
test('strings and comments are untouched', () => {
  const js = 'const s = "while (x) {";\n// for (;;) {\nreturn s;';
  assert.equal(new Function(protectLoops(js))(), 'while (x) {');
});

test('console.log reaches the terminal', async () => {
  const msgs = await runPage(page('<h1>x</h1>', '', 'console.log("hi", 2, [1, 2], { a: 1 });'));
  assert.deepEqual(msgs.filter((m) => m.kind === 'log').map((m) => m.text), ['hi 2 [1, 2] { a: 1 }']);
});
test('a check passes on the right page and fails on an empty one', async () => {
  const checks = 'check("h1 says Hi", () => $("h1")?.textContent === "Hi", "Write <h1>Hi</h1>");';
  const ok = (await runPage(page('<h1>Hi</h1>'), { checks })).find((m) => m.kind === 'checks');
  assert.deepEqual(ok.results, [{ name: 'h1 says Hi', ok: true, hint: 'Write <h1>Hi</h1>' }]);
  const bad = (await runPage(page(''), { checks })).find((m) => m.kind === 'checks');
  assert.equal(bad.results[0].ok, false);
});
test('checks can click, type and read logs', async () => {
  const js = 'document.querySelector("button").addEventListener("click", () => { document.querySelector("p").textContent = document.querySelector("input").value; console.log("clicked"); });';
  const checks = 'type($("input"), "Abebe"); click($("button")); check("shows the name", () => $("p").textContent === "Abebe"); check("logs", () => logs.includes("clicked"));';
  const r = (await runPage(page('<input><button>Go</button><p></p>', '', js), { checks })).find((m) => m.kind === 'checks');
  assert.deepEqual(r.results.map((x) => x.ok), [true, true]);
});
test('checks see the source files', async () => {
  const r = (await runPage(page('<h1>x</h1>', 'h1 { color: red; }'), { checks: 'check("css", () => files.css.includes("color"))' })).find((m) => m.kind === 'checks');
  assert.equal(r.results[0].ok, true);
});
test('a script error reports its script.js line', async () => {
  const msgs = await runPage(page('<h1>x</h1>', '', 'let a = 1;\nlet b = 2;\nnope();'));
  const err = msgs.find((m) => m.kind === 'error');
  assert.ok(err, 'no error message');
  assert.match(err.text, /nope/);
  assert.equal(err.line, 3);
});
test('an endless loop reports the loop line, not the guard line', async () => {
  const msgs = await runPage(page('<h1>x</h1>', '', 'let n = 0;\n\nwhile (true) { n++; }'), { wait: 2500 });
  const err = msgs.find((m) => m.kind === 'error');
  assert.ok(err, 'no error message');
  assert.equal(err.line, 3);
  assert.match(err.text, /^Loop stopped/);
});
test('a check whose text contains </script> still runs', async () => {
  const r = (await runPage(page('<h1>x</h1>'), { checks: 'check("mentions </script>", () => "</script>".length === 9, "keep </script>")' })).find((m) => m.kind === 'checks');
  assert.ok(r && r.results[0].ok);
});
test('localStorage works in the sandbox and reports changes', async () => {
  const msgs = await runPage(page('<p></p>', '', 'localStorage.setItem("n", "2"); document.querySelector("p").textContent = localStorage.getItem("seen");'), { seed: { seen: 'yes' }, checks: 'check("seed", () => $("p").textContent === "yes")' });
  assert.deepEqual(msgs.filter((m) => m.kind === 'storage').pop().data, { seen: 'yes', n: '2' });
  assert.equal(msgs.find((m) => m.kind === 'checks').results[0].ok, true);
});
test('a link to another page is stopped and explained', async () => {
  const msgs = await runPage(page('<a href="about.html">About</a>'), { checks: 'click($("a"))' });
  assert.ok(msgs.some((m) => m.kind === 'log' && /about\.html/.test(m.text)));
});
test('base option puts a base tag before the runtime, so images resolve to the course assets', () => {
  const { doc } = buildPage(sample, { runtime: 'window.RT=1;', base: 'https://x.test/web-assets/' });
  assert.match(doc, /<head><base href="https:\/\/x\.test\/web-assets\/"><script>window\.RT=1;/);
});
test('a page with its own base tag keeps it', () => {
  const { doc } = buildPage('<html><head><base href="/mine/"></head><body></body></html>', { base: '/web-assets/' });
  assert.ok(!doc.includes('/web-assets/'));
});
test('a #link stays on the page without a log and cancels the navigation', async () => {
  const msgs = await runPage(page('<a href="#menu">Menu</a><h2 id="menu">Menu</h2>'), { checks: 'const ev = new MouseEvent("click", { bubbles: true, cancelable: true }); $("a").dispatchEvent(ev); check("cancelled", () => ev.defaultPrevented)' });
  assert.ok(!msgs.some((m) => m.kind === 'log' && /preview/.test(m.text)));
  assert.equal(msgs.find((m) => m.kind === 'checks').results[0].ok, true);
});
test('a form submit without a handler is stopped and shows its data', async () => {
  const msgs = await runPage(page('<form><input name="who" value="Sara"><button>Send</button></form>'), { checks: 'click($("button"))' });
  assert.ok(msgs.some((m) => m.kind === 'log' && /who=Sara/.test(m.text)));
});

let failed = 0;
for (const t of tests) {
  try { await t.fn(); } catch (e) { failed += 1; console.log(`FAIL ${t.name}\n  ${e.message.split('\n')[0]}`); }
}
if (failed) { console.log(`${failed} of ${tests.length} web tests failed`); process.exit(1); }
console.log(`all web tests passed (${tests.length})`);
