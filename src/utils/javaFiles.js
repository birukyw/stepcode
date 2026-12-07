// Java programs with one file per class.
//
// The editor, drafts, starters and checks all keep passing ONE string around. A multi-file program is that
// string with a marker line before each file:
//
//   // ==> Main.java
//   public class Main { ... }
//   // ==> Account.java
//   public class Account { ... }
//
// A string without markers is a single file (Main.java, or the name of its public class), exactly as before.

const MARK = /^\/\/ ==> ([A-Za-z_]\w*\.java)[ \t]*$/;

export const isJavaFileName = (name) => /^[A-Za-z_]\w*\.java$/.test(name);

/** The file name a single Java source needs: its public type's name, else Main.java. */
export function fileNameFor(source) {
  const pub = source.match(/^\s*public\s+(?:(?:final|abstract|sealed|strictfp)\s+)*(?:class|interface|enum|record)\s+(\w+)/m);
  return `${pub ? pub[1] : 'Main'}.java`;
}

export const hasFiles = (code) => (code || '').split('\n').some((l) => MARK.test(l));

/** Split a program into [{ name, content }]. */
export function parseFiles(code) {
  const text = code || '';
  if (!hasFiles(text)) return [{ name: fileNameFor(text), content: text }];
  const files = [];
  let current = null;
  const lead = [];
  text.split('\n').forEach((line) => {
    const m = line.match(MARK);
    if (m) { current = { name: m[1], lines: [] }; files.push(current); }
    else if (current) current.lines.push(line);
    else lead.push(line);
  });
  const out = files.map((f) => ({ name: f.name, content: f.lines.join('\n').replace(/\n+$/, '') + '\n' }));
  if (lead.join('').trim()) out.unshift({ name: fileNameFor(lead.join('\n')), content: lead.join('\n').replace(/\n+$/, '') + '\n' });
  return out;
}

/** Join files back into one string. A lone file is stored without a marker. */
export function joinFiles(files) {
  if (files.length === 1) return files[0].content;
  return files.map((f) => `// ==> ${f.name}\n${f.content.replace(/\n+$/, '')}\n`).join('\n');
}

/**
 * Merge files into ONE compilable source: imports deduplicated at the top, package lines dropped, and every
 * top-level type made package-private (a Java file may hold many non-public classes). Used for project checks
 * and as a fallback for runners that only take one file.
 */
export function mergeJava(files) {
  const isImport = (l) => /^\s*import\s+(static\s+)?[\w.*]+;\s*$/.test(l);
  const imports = [];
  const bodies = files.map((f) => f.content.split('\n').filter((l) => {
    if (isImport(l)) { if (!imports.includes(l.trim())) imports.push(l.trim()); return false; }
    return !/^\s*package\s+[\w.]+;\s*$/.test(l);
  }).join('\n').replace(/^public\s+((?:(?:final|abstract|sealed|strictfp)\s+)*(?:class|interface|enum|record)\s)/gm, '$1'));
  return `${imports.length ? imports.join('\n') + '\n\n' : ''}${bodies.join('\n\n')}`;
}

/** A new, empty class file. */
export const newClassFile = (name) => ({ name, content: `public class ${name.replace(/\.java$/, '')} {\n\n}\n` });
