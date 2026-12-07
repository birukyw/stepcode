// Writes src/content/lessons/manifest.json: which lessons, quizzes, projects and final projects exist.
// The site uses it to know what is written WITHOUT downloading the lesson text, which is loaded per module
// only when a lesson opens (see src/content/lessons/index.js). Runs before every build (package.json).
// Run it by hand after adding a lesson, quiz, project or final: node tools/build-manifest.mjs
import fs from 'fs';
import path from 'path';

const root = path.resolve('src/content/lessons');
const reg = fs.readFileSync(path.join(root, 'index.js'), 'utf8');
const lessons = [];
const modules = {};
const finals = {};


const finalMap = (reg.match(/const FINALS = \{([^}]*)\}/) || [])[1] || '';

for (const dir of fs.readdirSync(root)) {
  const file = path.join(root, dir, 'index.js');
  if (!fs.existsSync(file)) continue;
  const src = fs.readFileSync(file, 'utf8');
  const title = (src.match(/\n  project: \{\s*\n\s*title: ['"`](.+?)['"`]/) || [])[1] || null;
  if (dir.startsWith('final')) {
    for (const [, key, name] of finalMap.matchAll(/'([\w-]+)': '([\w-]+)'/g)) {
      if (name === dir) finals[key] = { title, moduleId: (src.match(/moduleId: ['"]([\w-]+)['"]/) || [])[1] || null };
    }
    continue;
  }
  const ids = [...src.matchAll(/\n    '([\w.]+)': \{\s*\n\s*body:/g)].map((m) => m[1]);
  lessons.push(...ids);
  modules[dir] = { quiz: /\n  quiz: /.test(src), project: title };
}

const out = { lessons: lessons.sort(), modules, finals };
fs.writeFileSync(path.join(root, 'manifest.json'), JSON.stringify(out, null, 1) + '\n');
console.log(`manifest: ${lessons.length} lessons, ${Object.keys(modules).length} modules, ${Object.keys(finals).length} finals`);
