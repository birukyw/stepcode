// Builds the page a web lesson shows in its preview: index.html with style.css and script.js put inline where
// they are linked, a small runtime first (console forwarding, link and form handling, storage; webRuntime.js)
// and, for tasks and projects, a check script last.
import { parseWeb } from './webFiles.js';

const GUARD = '__ctLoop';
// Defined on the script's first line (no newline), so line numbers in errors stay the learner's.
const GUARD_DEF = `var ${GUARD}=(function(){var s={};return function(n){var t=Date.now(),e=s[n];if(!e||t-e.last>100){e=s[n]={start:t,last:t};}e.last=t;if(t-e.start>1500){delete s[n];var x=new Error('Loop stopped: it ran for too long (line '+n+'). Check that its condition can become false.');x.ctLine=n;x.ctPlain=true;throw x;}return true;};})();`;

/**
 * Guard every while, do-while and for loop so an endless loop throws instead of freezing the tab.
 * Conditions become `__ctLoop(line) && (condition)`; for...of / for...in get the call at the top of their body.
 */
export function protectLoops(js) {
  const src = js || '';
  const edits = []; // [position, text]
  const n = src.length;
  let i = 0;
  let line = 1;
  let prevSig = ''; // last significant character, to tell a regex from a division
  const lineAt = (pos) => src.slice(0, pos).split('\n').length;

  // Skip a string, template, comment or regex starting at k; returns the index after it, or k if none.
  const skip = (k, prev) => {
    const c = src[k];
    if (c === '/' && src[k + 1] === '/') { while (k < n && src[k] !== '\n') k += 1; return k; }
    if (c === '/' && src[k + 1] === '*') { const e = src.indexOf('*/', k + 2); return e < 0 ? n : e + 2; }
    if (c === '"' || c === "'" || c === '`') {
      k += 1;
      while (k < n && src[k] !== c) { if (src[k] === '\\') k += 1; k += 1; }
      return k + 1;
    }
    if (c === '/' && (prev === '' || '(,=:[!&|?{};+-*%<>~^'.includes(prev))) {
      k += 1;
      let cls = false;
      while (k < n && src[k] !== '\n' && (cls || src[k] !== '/')) {
        if (src[k] === '\\') k += 1; else if (src[k] === '[') cls = true; else if (src[k] === ']') cls = false;
        k += 1;
      }
      k += 1;
      while (/[a-z]/i.test(src[k] || '')) k += 1;
      return k;
    }
    return k;
  };
  // Index of the ')' matching the '(' at k.
  const closeParen = (k) => {
    let depth = 0;
    let p = '';
    while (k < n) {
      const after = skip(k, p);
      if (after !== k) { k = after; p = 'x'; continue; }
      const c = src[k];
      if (c === '(') depth += 1;
      else if (c === ')') { depth -= 1; if (depth === 0) return k; }
      if (!/\s/.test(c)) p = c;
      k += 1;
    }
    return -1;
  };

  while (i < n) {
    const after = skip(i, prevSig);
    if (after !== i) { i = after; prevSig = 'x'; continue; }
    const c = src[i];
    const word = /[A-Za-z_$]/.test(c) && !/[\w$.]/.test(src[i - 1] || '') ? src.slice(i).match(/^[A-Za-z_$][\w$]*/)[0] : null;
    if (word === 'while' || word === 'for') {
      let k = i + word.length;
      while (/\s/.test(src[k] || '')) k += 1;
      if (word === 'for' && src.startsWith('await', k)) { k += 5; while (/\s/.test(src[k] || '')) k += 1; }
      if (src[k] === '(') {
        const close = closeParen(k);
        if (close > 0) {
          const ln = lineAt(i);
          const head = src.slice(k + 1, close);
          // top-level semicolons of a classic for header
          const semis = [];
          if (word === 'for') {
            let d = 0; let q = k + 1; let p = '';
            while (q < close) {
              const a = skip(q, p);
              if (a !== q) { q = a; p = 'x'; continue; }
              const ch = src[q];
              if ('([{'.includes(ch)) d += 1; else if (')]}'.includes(ch)) d -= 1; else if (ch === ';' && d === 0) semis.push(q);
              if (!/\s/.test(ch)) p = ch;
              q += 1;
            }
          }
          if (word === 'while') {
            edits.push([k + 1, `${GUARD}(${ln})&&(`], [close, ')']);
          } else if (semis.length === 2) {
            const cond = src.slice(semis[0] + 1, semis[1]);
            if (cond.trim()) edits.push([semis[0] + 1, ` ${GUARD}(${ln})&&(`], [semis[1], ')']);
            else edits.push([semis[0] + 1, ` ${GUARD}(${ln})`]);
          } else if (head.trim()) {
            let b = close + 1;
            while (/\s/.test(src[b] || '')) b += 1;
            if (src[b] === '{') edits.push([b + 1, `${GUARD}(${ln});`]);
          }
        }
      }
      i += word.length;
      prevSig = 'x';
      continue;
    }
    if (word) { i += word.length; prevSig = 'x'; continue; }
    if (!/\s/.test(c)) prevSig = c;
    if (c === '\n') line += 1;
    i += 1;
  }
  if (!edits.length) return src;
  let out = src;
  edits.sort((a, b) => b[0] - a[0]).forEach(([pos, text]) => { out = out.slice(0, pos) + text + out.slice(pos); });
  return GUARD_DEF + out;
}

const linkRe = /<link\b[^>]*\bhref\s*=\s*["']?(?:\.\/)?style\.css["']?[^>]*>/i;
const scriptRe = /<script\b[^>]*\bsrc\s*=\s*["']?(?:\.\/)?script\.js["']?[^>]*>\s*<\/script\s*>/i;

/**
 * One HTML document from a web program.
 * runtime: JS placed first in <head>; checks: JS placed at the end of <body>.
 * Returns { doc, notes, jsLine } where jsLine is the document line on which script.js starts (0 if not linked).
 */
export function buildPage(code, { runtime = '', checks = null, base = '' } = {}) {
  const { html, css, js } = parseWeb(code);
  const notes = [];
  let doc = html;
  if (linkRe.test(doc)) doc = doc.replace(linkRe, () => `<style>\n${css}</style>`);
  else if (css.trim()) notes.push('style.css is not linked from index.html');
  const inlineJs = `${protectLoops(js)}\n//# sourceURL=script.js`;
  const hasScript = scriptRe.test(doc);
  if (hasScript) doc = doc.replace(scriptRe, () => `<script>${inlineJs}</script>`);
  else if (js.trim()) notes.push('script.js is not linked from index.html');

  // base: where relative paths like images/cup.png load from (the course's example files), unless the page sets its own.
  const baseTag = base && !/<base\b/i.test(doc) ? `<base href="${base}">` : '';
  if (runtime || baseTag) {
    const tag = baseTag + (runtime ? `<script>${runtime}</script>` : '');
    if (/<head\b[^>]*>/i.test(doc)) doc = doc.replace(/<head\b[^>]*>/i, (m) => `${m}${tag}`);
    else if (/<html\b[^>]*>/i.test(doc)) doc = doc.replace(/<html\b[^>]*>/i, (m) => `${m}${tag}`);
    else doc = tag + doc;
  }
  if (checks) {
    const tag = `<script>${checks}</script>`;
    if (/<\/body\s*>/i.test(doc)) doc = doc.replace(/<\/body\s*>(?![\s\S]*<\/body)/i, (m) => `${tag}${m}`);
    else doc += tag;
  }
  let jsLine = 0;
  if (hasScript) {
    const at = doc.indexOf(`<script>${inlineJs}`);
    if (at >= 0) jsLine = doc.slice(0, at).split('\n').length;
  }
  doc = doc.replace('/*__CT_JSLINE__*/0', String(jsLine)); // the runtime maps error lines to script.js
  return { doc, notes, jsLine };
}

// Example files (images, sounds) for web lessons live in public/web-assets/; the preview loads relative paths from there.
export const assetBase = () => (typeof location !== 'undefined' ? new URL('/web-assets/', location.href).href : '');
