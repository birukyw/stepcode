# Learn Web Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Ship the Learn Web course (`/web`): an HTML/CSS/JS editor whose Run flips the lesson article into a live preview, then the W1, W2 and W3 content with tasks, TRY THIS, quizzes and projects.

**Architecture:** Web code is one string with `<!-- ==> index.html -->`-style file markers (like `utils/javaFiles.js`). `utils/webPage.js` turns it into one HTML document (CSS and JS inlined, loops guarded, a small runtime injected for console forwarding, link/form interception, a localStorage shim and checks). `components/PreviewPane.jsx` shows it in a sandboxed iframe on the back of the article flip card. Checks run inside the iframe and report back with `postMessage`; the lesson checker runs the same document in jsdom.

**Tech Stack:** React 19, CodeMirror 6 (+ `@codemirror/lang-html`, which brings CSS and JS), plain CSS, Node tools; `jsdom` as a dev dependency for `tools/check-lessons.mjs`.

**Spec:** `docs/superpowers/specs/2026-12-10-web-course-design.md`

## Global Constraints

- Course: **Learn Web**, slug `web`, path `/web`, in Hello World; tracks W1 Pages, W2 Style, W3 Behaviour; module ids `w1-1`..`w1-5`, `w2-1`..`w2-6`, `w3-1`..`w3-6`; lesson ids `w1.1.1`; checkpoints are track finals `web-track-1..3` (100 XP).
- File tabs exactly `index.html`, `style.css`, `script.js`. No adding/removing files.
- iframe `sandbox="allow-scripts allow-forms allow-modals"` (never `allow-same-origin`).
- Before any Run the preview says "Your page will show up here."
- Phones (width <= 820px): Run switches to the Read tab already flipped to the preview.
- Python and Java lessons behave exactly as before.
- Every lesson part ends with a ```task (checks are JS: `check(name, () => cond, hint)` with `$`, `$$`, `style`, `click`, `type`, `logs`); every Track lesson has a TRY THIS; learners never see the word "puzzle".
- Freemium: first 2 modules of each track free (existing `isProContent`), locks as in `data/locks.js`.
- No Codédex content or names, no verbatim text from `for_web_curriculum/` (never committed).
- Pixel style stays; CSS uses theme tokens so dark and cream themes both work; flip animation off under `prefers-reduced-motion`.

## Review Focus

1. `while (true) {}` in script.js: the tab must not freeze; the loop stops with a console message naming the line (`protectLoops`, Task 1).
2. Clicking a link like `<a href="about.html">` or submitting a form inside the preview must not load the CodeTemar site into the iframe; it logs what would happen (runtime, Task 2).
3. `localStorage` in the sandbox throws `SecurityError` in real browsers; W3-6 lessons need it to work (shim, Task 2).
4. A runtime error in script.js must show the line number of script.js, not of the built document (Task 2).
5. A learner who deletes the `<link>` or `<script src>` line gets a page without CSS/JS (that is the lesson), but the console says "style.css is not linked from index.html" (Task 1).

---

### Task 1: Web files and page builder

**Files:**
- Create: `src/utils/webFiles.js`, `src/utils/webPage.js`, `tools/test-web.mjs`

**Interfaces:**
- Produces: `WEB_FILES = ['index.html','style.css','script.js']`; `parseWeb(code) -> {html, css, js}` and `joinWeb({html, css, js}) -> string` (markers `<!-- ==> index.html -->`, `/* ==> style.css */`, `// ==> script.js`; a string without markers is all html); `protectLoops(js) -> js`; `buildPage(code, {runtime = '', checks = null}) -> {doc, notes: string[], jsLineOffset: number}`.

- [ ] Step 1: tests in `tools/test-web.mjs`: round trip `joinWeb(parseWeb(x))`; `buildPage` replaces `<link rel="stylesheet" href="style.css">` with `<style>` holding the css and `<script src="script.js"></script>` with an inline script; missing link gives note `style.css is not linked from index.html`; `protectLoops('while (true) {}')` output, evaluated with `new Function`, throws `Loop stopped` within 1 s; `for (const x of a) {` and `do {` are guarded too; strings containing "while (" are untouched.
- [ ] Step 2: run `node tools/test-web.mjs`, expect failures.
- [ ] Step 3: implement. Loop guard: counter + `Date.now()` check, stop after 1500 ms with `throw new Error('Loop stopped: it ran for too long (line N)')`.
- [ ] Step 4: run tests, expect "all web tests passed". Commit.

### Task 2: Preview runtime and checks

**Files:**
- Create: `src/utils/webRuntime.js`
- Modify: `tools/test-web.mjs`; `package.json` (dev dependency `jsdom`)

**Interfaces:**
- Produces: `RUNTIME_JS` (string injected first into the page): forwards `console.log/warn/error`, `window.onerror` and unhandled rejections as `postMessage({src:'codetemar', kind:'log'|'error', text, line})` with line mapped to script.js; intercepts clicks on links that are not `#...` (`kind:'log'`, "Link to about.html (opens a new page on a real site)") and form submits ("Form submitted: name=..."); replaces `localStorage` with a shim persisted through `postMessage({kind:'storage', data})` and seeded from `window.__seed`; `checkScript(checks) -> string` defining `check`, `$`, `$$`, `style(el, prop)`, `click(el)`, `type(el, text)`, `logs`, `wait(ms)` and posting `{kind:'checks', results:[{name, ok, hint}]}` after `DOMContentLoaded` + 50 ms.
- [ ] Step 1: tests run `buildPage` + runtime + a check script in jsdom (`runScripts: 'dangerously'`) and assert: `console.log('hi')` arrives as a log message; `$('h1').textContent` check passes on a page with `<h1>Hi</h1>` and fails on an empty page; error in script.js line 3 reports `line: 3`; `localStorage.setItem` does not throw.
- [ ] Step 2-4: fail, implement, pass. Commit.

### Task 3: Editor support for the web language

**Files:**
- Modify: `src/components/IdePanel.jsx`, `src/components/CodeEditor.jsx`, `package.json` (`@codemirror/lang-html`)

**Interfaces:**
- Consumes: `parseWeb`, `joinWeb`, `WEB_FILES`.
- Produces: `language === 'web'` shows three fixed tabs and edits one file at a time (CodeMirror mode html/css/javascript per tab); the language select lists Web only when the course language is web (prop `languages`), so Python/Java lessons are unchanged; Input button hidden for web.
- [ ] Steps: build, open a web lesson stub, switch tabs, edit, reload: drafts persist. Commit.

### Task 4: Flip card, Run, tasks and projects in LessonPage

**Files:**
- Create: `src/components/PreviewPane.jsx`
- Modify: `src/pages/LessonPage.jsx`, `src/index.css`, `src/components/Markdown.jsx` (```html/```css/```js "Open in editor" puts the snippet into its tab, keeping the other files)

**Interfaces:**
- Produces: `<PreviewPane doc={string|null} onMessage={fn} runId={number} />` (iframe `srcdoc`, sandbox per constraints, empty state "Your page will show up here."); LessonPage state `flipped`, a Flip button in the article head (web only); Run for web: `buildPage` -> preview, flip, terminal shows forwarded logs; `submitTask`/`check` for web: run with `checkScript`, wait for `kind:'checks'` (timeout 8 s), same `{ok, message}` contract as Python (failing check name only); storage messages saved under `stepcode_webstore_<entryId>`.
- [ ] Steps: in the browser, desktop and phone width: Run flips, flip back keeps scroll, console.log reaches the terminal, a task passes and fails correctly, `while(true){}` does not freeze. Commit.

### Task 5: Register the course, sample lesson and checker

**Files:**
- Modify: `src/data/curriculum.js` (`WEB_SECTIONS`, course `{slug:'web', path:'/web', language:'web'}`), `src/main.jsx`/routes, `src/pages/Home.jsx` (Web card no longer hard-coded soon), `src/content/lessons/index.js`, `tools/build-manifest.mjs`, `tools/check-lessons.mjs` (web snippets: ```js with ```text output compared to console logs in jsdom; tasks and project checks via Task 2 helpers in jsdom; layout checks marked `// layout` skipped), `tools/check-puzzles.mjs` if needed, `CLAUDE.md`
- Create: `src/content/lessons/w1-1/index.js`, `w1-1/w1.1.3.md` (Your first page) as the end-to-end sample
- [ ] Steps: `/web` shows the course with only w1.1.3 written; lesson works end to end; `node tools/check-lessons.mjs w1-1` passes; build passes. Commit.

### Tasks 6-10: Track W1 content (one task per module: w1-1, w1-2, w1-3, w1-4, w1-5) and Task 11: Checkpoint W1 Profile Page

Each module task: lessons per the spec outline plus its "Additions" lesson, each with hook + quick check (engage.js), pages with snippets, TRY THIS (registry + `puzzles/w1-N.jsx`), a ```task at every part end, practice ladder, recap; module `index.js` with starters, 10-question quiz, project with checks and `+++ Full solution`. Verify: `node tools/check-lessons.mjs w1-N`, `node tools/check-puzzles.mjs`, build, a browser pass on one lesson. Commit per module.

### Tasks 12-18: Track W2 (w2-1..w2-6 + Checkpoint W2 Styled Portfolio), Tasks 19-25: Track W3 (w3-1..w3-6 + Checkpoint W3 Study Planner)

Same shape. W2 layout checks use computed styles (browser) and are skipped in jsdom; every W2 task also has at least one check jsdom can run. W3-6 uses the localStorage shim and a fetch with a fallback (checks stub `fetch`).

### Task 26: Cheat sheets, glossary, docs

One cheat sheet per track (opens after its checkpoint), a glossary page linked from first uses, CLAUDE.md "Web course" section. Commit.
