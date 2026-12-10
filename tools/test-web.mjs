// Tests for the web course plumbing: file markers, page builder, loop guard (and, later, the preview runtime).
// node tools/test-web.mjs
import assert from 'node:assert/strict';
import { parseWeb, joinWeb, WEB_FILES } from '../src/utils/webFiles.js';
import { buildPage, protectLoops } from '../src/utils/webPage.js';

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

let failed = 0;
for (const t of tests) {
  try { await t.fn(); } catch (e) { failed += 1; console.log(`FAIL ${t.name}\n  ${e.message.split('\n')[0]}`); }
}
if (failed) { console.log(`${failed} of ${tests.length} web tests failed`); process.exit(1); }
console.log(`all web tests passed (${tests.length})`);
