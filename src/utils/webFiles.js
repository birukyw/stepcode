// Web lessons edit three files: index.html, style.css and script.js.
//
// Like Java programs (javaFiles.js), the editor, drafts, starters and checks keep passing ONE string around.
// A web program is that string with a marker line before each file:
//
//   <!-- ==> index.html -->
//   <h1>Hi</h1>
//   /* ==> style.css */
//   h1 { color: teal; }
//   // ==> script.js
//   console.log('hi');
//
// A string without markers is all index.html.

export const WEB_FILES = ['index.html', 'style.css', 'script.js'];
const MARKS = { html: '<!-- ==> index.html -->', css: '/* ==> style.css */', js: '// ==> script.js' };
const KEY_OF = { 'index.html': 'html', 'style.css': 'css', 'script.js': 'js' };
export const keyOfFile = (name) => KEY_OF[name];

const markerRe = /^(<!-- ==> index\.html -->|\/\* ==> style\.css \*\/|\/\/ ==> script\.js)[ \t]*$/gm;

export const hasWebFiles = (code) => new RegExp(markerRe.source, 'm').test(code || '');

/** Split a web program into { html, css, js }. */
export function parseWeb(code) {
  const text = code || '';
  const found = [...text.matchAll(markerRe)];
  if (!found.length) return { html: text, css: '', js: '' };
  const out = { html: '', css: '', js: '' };
  found.forEach((m, i) => {
    const key = Object.keys(MARKS).find((k) => MARKS[k] === m[1]);
    const start = m.index + m[0].length + 1; // after the marker line's newline
    const end = i + 1 < found.length ? found[i + 1].index : text.length;
    out[key] = start > end ? '' : text.slice(start, end);
  });
  return out;
}

/** Join files back into one string (always with all three markers). */
export function joinWeb({ html = '', css = '', js = '' }) {
  const nl = (s) => (s === '' || s.endsWith('\n') ? '' : '\n');
  return `${MARKS.html}\n${html}${nl(html)}${MARKS.css}\n${css}${nl(css)}${MARKS.js}\n${js}`;
}
