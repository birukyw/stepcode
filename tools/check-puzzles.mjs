// Checks every interactive puzzle config without a browser:
// - the config's `solution` really solves it, and the starting state does not;
// - every slot combination evaluates without throwing;
// - memory/stepper configs are well formed.
// Usage: node tools/check-puzzles.mjs
import { build } from 'esbuild';
import path from 'path';
import { pathToFileURL } from 'url';
import fs from 'fs';
import os from 'os';

const out = path.join(os.tmpdir(), `puzzles-${process.pid}.mjs`); // react is bundled in, so this runs from any folder
await build({
  entryPoints: [path.resolve('src/components/interactive/registry.js')],
  bundle: true, format: 'esm', platform: 'node', outfile: out, jsx: 'automatic', loader: { '.jsx': 'jsx', '.js': 'jsx' },
  logLevel: 'error',
});
const { PUZZLES } = await import(pathToFileURL(out).href);
fs.unlinkSync(out);

let problems = 0;
const fail = (id, msg) => { problems += 1; console.log(`FAIL ${id}: ${msg}`); };
const combos = (slots) => Object.entries(slots).reduce((acc, [k, opts]) => acc.flatMap((c) => opts.map((o) => ({ ...c, [k]: o }))), [{}]);

for (const [id, p] of Object.entries(PUZZLES)) {
  try {
    if (!p.title || !p.goal || !p.engine) fail(id, 'missing title, goal or engine');
    if (p.engine === 'slots') {
      if (!p.solution) { fail(id, 'no solution'); continue; }
      const all = combos(p.slots);
      for (const c of all) p.evaluate(c);
      if (!p.evaluate(p.solution).solved) fail(id, 'solution does not solve it');
      const solvedCount = all.filter((c) => p.evaluate(c).solved).length;
      if (solvedCount > Math.max(2, all.length / 3)) fail(id, `too easy: ${solvedCount} of ${all.length} combinations solve it`);
    } else if (p.engine === 'reorder') {
      if (!p.simulate(p.solution).solved) fail(id, 'solution does not solve it');
      if (p.simulate(p.order).solved) fail(id, 'starting order is already solved');
    } else if (p.engine === 'memory') {
      p.steps.forEach((s, k) => Object.values(s.expect).forEach((o) => { if (!p.objects.some((x) => x.id === o)) fail(id, `step ${k} points at a missing object ${o}`); }));
    } else if (p.engine === 'stepper') {
      p.steps.forEach((s, k) => {
        if (s.line < 0 || s.line >= p.code.length) fail(id, `step ${k} line out of range`);
        if (s.ask && (s.ask.answer < 0 || s.ask.answer >= s.ask.options.length)) fail(id, `step ${k} answer index out of range`);
      });
    } else if (p.engine === 'drive') {
      // play the algorithm's own moves: they must always be on offer and must finish the puzzle
      let st = p.init();
      if (p.done(st)) fail(id, 'already finished at the start');
      let n = 0;
      while (!p.done(st) && n < 500) {
        const right = p.correct(st);
        const mv = Array.isArray(right) ? right[0] : right;
        if (mv === undefined) { fail(id, `no correct move at step ${n}`); break; }
        if (!p.clickOnly && !p.actions(st).some((a) => a.id === mv)) { fail(id, `move ${mv} is not offered at step ${n}`); break; }
        st = p.apply(st, mv); n += 1;
      }
      if (!p.done(st)) fail(id, 'never finishes'); else if (process.env.SHOW) console.log(`     ${id} ends after ${n} moves: ${p.done(st)}`);
    } else if (p.check) {
      const r = p.check(p.solution);
      if (!r) fail(id, 'solution does not solve it');
      if (p.start !== undefined && p.check(p.start)) fail(id, 'start state already solves it');
    }
    console.log(`ok   ${id} ${p.engine}`);
  } catch (e) { fail(id, e.stack.split('\n').slice(0, 2).join(' ')); }
}
console.log(`\n${Object.keys(PUZZLES).length} puzzles, ${problems} problem(s)`);
process.exit(problems ? 1 : 0);
