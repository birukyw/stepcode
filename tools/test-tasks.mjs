// Tests for src/utils/tasks.js and src/data/locks.js. Usage: node tools/test-tasks.mjs
import assert from 'assert/strict';
import path from 'path';
import { pathToFileURL } from 'url';

const { parseTask, lessonTasks, taskKey } = await import(pathToFileURL(path.resolve('src/utils/tasks.js')).href);

const t = parseTask('Print your city.\n---hint\nUse print.\n---check\ncheck("x", "a" in out)\n---solution\nprint("a")');
assert.equal(t.prompt, 'Print your city.');
assert.equal(t.hint, 'Use print.');
assert.equal(t.checks, 'check("x", "a" in out)');
assert.equal(t.solution, 'print("a")');
assert.equal(t.choices, null);
assert.equal(t.interactive, false);

const c = parseTask('Which one?\n---choices\n- a\n- b\n---answer\n1\n---explain\nBecause.');
assert.deepEqual(c.choices, ['a', 'b']);
assert.equal(c.answer, 1);
assert.equal(c.explain, 'Because.');

assert.equal(parseTask('x\n---check\nr = run_with_inputs(["1"])').interactive, true);

const body = 'Text\n```python\nprint(1)\n```\n\n```task\nOne\n---check\nc\n```\n\n```text\nout\n```\n```task\nTwo\n```\n';
assert.deepEqual(lessonTasks(body), ['One\n---check\nc', 'Two']);
assert.equal(taskKey('1.1.1', 2), 'task:1.1.1:2');

console.log('all task parser tests passed');

// ---- locks
const { isOpen, blockerOf, testoutKey } = await import(pathToFileURL(path.resolve('src/data/locks.js')).href);
const L = (m, n) => ({ kind: 'lesson', moduleId: m, key: `lesson:${m}.${n}` });
const seq = [L('a', 1), L('a', 2), { kind: 'quiz', moduleId: 'a', key: 'a-quiz' }, { kind: 'project', moduleId: 'a', key: 'a-project' }, L('b', 1), L('z', 1)];
const courseOf = (m) => (m === 'z' ? 'other' : 'main');
assert.equal(isOpen(seq, 0, {}, courseOf), true, 'first lesson open');
assert.equal(isOpen(seq, 1, {}, courseOf), false, 'second locked');
assert.equal(blockerOf(seq, 3, {}, courseOf), seq[0], 'blocker is first unsatisfied');
assert.equal(isOpen(seq, 1, { 'lesson:a.1': true }, courseOf), true, 'second opens after first');
assert.equal(isOpen(seq, 2, {}, courseOf), true, 'quiz always open');
assert.equal(isOpen(seq, 3, { [testoutKey('a')]: true }, courseOf), true, 'test out opens project');
assert.equal(isOpen(seq, 4, { [testoutKey('a')]: true }, courseOf), true, 'test out opens next module');
assert.equal(isOpen(seq, 5, {}, courseOf), true, 'first item of another course open');
assert.equal(isOpen(seq, 4, {}, courseOf, true), true, 'admin opens all');
assert.equal(isOpen(seq, 4, { 'lesson:b.1': true }, courseOf), true, 'done stays open');
console.log('all lock tests passed');
