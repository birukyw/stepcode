// Scripts injected into a web lesson's preview page (see webPage.js buildPage).
//
// The page runs in a sandboxed iframe with no access to CodeTemar. It talks to the lesson through postMessage:
//   { src: 'codetemar', kind: 'log' | 'error', text, line }   console output and errors (line = script.js line)
//   { src: 'codetemar', kind: 'storage', data }               localStorage changed (the lesson saves it)
//   { src: 'codetemar', kind: 'checks', results }             task/project check results [{ name, ok, hint }]
// window.__ctPost, if set before the page runs (tools/check-lessons.mjs, tools/test-web.mjs), receives the
// messages instead of the parent.
import { parseWeb } from './webFiles.js';

export const JSLINE_TOKEN = '/*__CT_JSLINE__*/0';

const RUNTIME = `(function(){
var post = window.__ctPost || function(m){ try { parent.postMessage(m, '*'); } catch (e) {} };
var send = function(m){ m.src = 'codetemar'; post(m); };
var JSLINE = ${JSLINE_TOKEN};
var logs = window.__ctLogs = [];

function show(v, depth){
  if (typeof v === 'string') return depth ? JSON.stringify(v) : v;
  if (v === null || v === undefined || typeof v === 'number' || typeof v === 'boolean' || typeof v === 'bigint') return String(v);
  if (typeof v === 'function') return '[Function' + (v.name ? ': ' + v.name : '') + ']';
  if (typeof Element !== 'undefined' && v instanceof Element) return '<' + v.tagName.toLowerCase() + (v.id ? '#' + v.id : '') + '>';
  if (v instanceof Error) return v.name + ': ' + v.message;
  if ((depth || 0) > 2) return Array.isArray(v) ? '[...]' : '{...}';
  var d = (depth || 0) + 1;
  if (Array.isArray(v)) return '[' + v.map(function(x){ return show(x, d); }).join(', ') + ']';
  try {
    var keys = Object.keys(v);
    if (!keys.length) return '{}';
    return '{ ' + keys.map(function(k){ return (/^[A-Za-z_$][\\w$]*$/.test(k) ? k : JSON.stringify(k)) + ': ' + show(v[k], d); }).join(', ') + ' }';
  } catch (e) { return String(v); }
}
function lineOf(err, fallback){
  if (err && err.ctLine) return err.ctLine;
  var m = err && err.stack && String(err.stack).match(/script\\.js:(\\d+)/);
  if (m) return +m[1];
  if (fallback && JSLINE) return fallback - JSLINE + 1;
  return fallback || 0;
}
['log', 'info', 'warn', 'error', 'debug'].forEach(function(level){
  var orig = console[level] ? console[level].bind(console) : function(){};
  console[level] = function(){
    var text = Array.prototype.map.call(arguments, function(a){ return show(a, 0); }).join(' ');
    logs.push(text);
    send({ kind: level === 'error' ? 'error' : 'log', level: level, text: text });
    orig.apply(null, arguments);
  };
});
window.addEventListener('error', function(e){
  var err = e.error;
  var text = err ? (err.ctPlain ? err.message : err.name + ': ' + err.message) : String(e.message || 'Error');
  send({ kind: 'error', text: text, line: lineOf(err, e.lineno) });
});
window.addEventListener('unhandledrejection', function(e){
  var r = e.reason;
  send({ kind: 'error', text: 'Uncaught (in promise) ' + (r && r.message ? r.name + ': ' + r.message : String(r)), line: lineOf(r, 0) });
});

// Links to other pages and forms without a handler would load a page that does not exist here.
document.addEventListener('click', function(e){
  var a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
  if (!a || e.defaultPrevented) return;
  var href = a.getAttribute('href') || '';
  if (/^javascript:/i.test(href)) return;
  e.preventDefault();
  // In-page links scroll here instead of navigating (a base tag would turn them into links to another page).
  if (href.charAt(0) === '#') {
    var id = href.slice(1), t = null;
    try { id = decodeURIComponent(id); } catch (x) {}
    t = id ? document.getElementById(id) : document.documentElement;
    if (t && t.scrollIntoView) t.scrollIntoView();
    return;
  }
  if (/^(https?:)?\\/\\//i.test(href)) send({ kind: 'log', text: '[preview] This link goes to ' + href + '. Links to other sites do not open inside the preview.' });
  else send({ kind: 'log', text: '[preview] This link goes to ' + href + '. Only this one page exists in the preview, so it stays here.' });
});
window.addEventListener('submit', function(e){
  if (e.defaultPrevented) return;
  e.preventDefault();
  var pairs = [];
  try { new FormData(e.target).forEach(function(v, k){ pairs.push(k + '=' + v); }); } catch (x) {}
  send({ kind: 'log', text: '[preview] Form submitted: ' + (pairs.join(', ') || '(no named fields)') });
});

// localStorage is blocked in a sandboxed page; this one keeps the data and hands it to the lesson to save.
var store = __CT_SEED__;
function changed(){ send({ kind: 'storage', data: Object.assign({}, store) }); }
var shim = {
  getItem: function(k){ k = String(k); return Object.prototype.hasOwnProperty.call(store, k) ? store[k] : null; },
  setItem: function(k, v){ store[String(k)] = String(v); changed(); },
  removeItem: function(k){ delete store[String(k)]; changed(); },
  clear: function(){ store = {}; changed(); },
  key: function(i){ return Object.keys(store)[i] || null; },
};
Object.defineProperty(shim, 'length', { get: function(){ return Object.keys(store).length; } });
try { Object.defineProperty(window, 'localStorage', { value: shim, configurable: true }); } catch (e) {}
})();`;

/** The runtime for one page, with the learner's saved localStorage. */
export function runtimeFor({ seed = {} } = {}) {
  const safe = JSON.stringify(seed || {}).replace(/</g, '\\u003c');
  return RUNTIME.replace('__CT_SEED__', () => safe);
}

/**
 * The check script: runs `checks` (JS statements) after the page has loaded, then posts the results.
 * Helpers: check(name, () => condition, hint), $, $$, style(el, prop), click(el), type(el, text), wait(ms),
 * logs (console lines so far), files ({ html, css, js } as typed).
 */
export function checkScript(checks, code) {
  const files = JSON.stringify(parseWeb(code)).replace(/</g, '\\u003c');
  // "</script" inside an inline script would end it early: "<\/script" means the same in JavaScript.
  const safe = String(checks).replace(/<\/(script)/gi, '<\\/$1');
  return `(function(){
var post = window.__ctPost || function(m){ try { parent.postMessage(m, '*'); } catch (e) {} };
var files = ${files};
var logs = window.__ctLogs || [];
var pending = [];
function check(name, fn, hint){
  pending.push(Promise.resolve().then(function(){ return fn(); }).then(function(v){ return { name: name, ok: !!v, hint: hint || '' }; },
    function(){ return { name: name, ok: false, hint: hint || '' }; }));
}
var $ = function(s){ return document.querySelector(s); };
var $$ = function(s){ return Array.prototype.slice.call(document.querySelectorAll(s)); };
var el = function(x){ return typeof x === 'string' ? $(x) : x; };
var style = function(x, prop){ var e = el(x); return e ? getComputedStyle(e).getPropertyValue(prop).trim() : ''; };
var click = function(x){ var e = el(x); if (e) e.click(); };
var type = function(x, text){ var e = el(x); if (!e) return; e.focus && e.focus(); e.value = text;
  e.dispatchEvent(new Event('input', { bubbles: true })); e.dispatchEvent(new Event('change', { bubbles: true })); };
var wait = function(ms){ return new Promise(function(r){ setTimeout(r, ms || 0); }); };
function run(){
  setTimeout(function(){
    Promise.resolve().then(async function(){
${safe}
    }).catch(function(e){ pending.push(Promise.resolve({ name: 'the checks finished', ok: false, hint: 'They stopped with ' + (e && e.message ? e.message : e) })); })
      .then(function(){ return Promise.all(pending); })
      .then(function(results){ post({ src: 'codetemar', kind: 'checks', results: results }); });
  }, 50);
}
if (document.readyState === 'complete') run(); else window.addEventListener('load', run);
})();`;
}
