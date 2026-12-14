# CodeTemar: Python, from noob to master

One course. Lesson page = article (left) + IDE and terminal (right), both splits draggable.
IDE languages: Python and Java only. Interactive (Brilliant-style) mode is announced as "coming soon" and lives under the Python course.

## Stack
React 19 + Vite 6 + React Router 7, CodeMirror 6, react-split. Plain JS/JSX and plain CSS (`src/index.css`). No TypeScript, no Tailwind.
Python runs in the browser: Pyodide 0.26.4 in a Web Worker (`public/py-worker.js`, wrapper `src/utils/pyRunner.js`; streamed output, Stop/timeout restarts the worker, falls back to the server). Java still uses the Express runner in `server/index.js` (`POST /api/run`, local `java File.java`; sandbox before deploying).

## Routes
`/` landing, `/python` course (modules are dropdowns), `/lesson/:moduleId/:index`, `/quiz/:moduleId`, `/project/:moduleId`.

## Content
- `src/data/curriculum.js`: course outline (4 tracks, 22 modules, 115 lesson titles). Titles only.
- `src/content/lessons/<module>/`: one `.md` per lesson (+ `project.md`) and an `index.js` with starters, `quiz`, `project` (starter + Python `checks`).
- `src/content/lessons/index.js` registers modules as lazy loaders: each module's text is its own chunk, downloaded when one of its pages opens (`useContent(moduleId, trackId)`, `lessonFrom`). What exists comes from `manifest.json` (`lessonWritten`, `moduleInfo`, `finalInfo`), written by `node tools/build-manifest.mjs` (runs before every `npm run build`; run it by hand after adding a lesson, quiz, project or final). Lessons without content show "Coming soon". Pages other than Home are lazy routes, so the first download stays small for phones.
- Snippets that need real threads or processes are fenced ```python local (shows "Copy code" instead of "Open in editor"). Top-level `asyncio.run(...)` works in the editor: `public/py-worker.js` rewrites it to `await` and runs such programs through `_stepcode_run_async`.
- Markdown subset: see `src/components/Markdown.jsx` (callouts `> **Tip:**`, folded `+++ Title ... +++`, ```python error, ```text output).
- Project checks run through `src/utils/checkHarness.js` (helpers: `ns`, `out`, `check`, `close`, `run_with_inputs`).
- `node tools/check-lessons.mjs` runs every snippet and compares it with the output shown in the lesson, and runs project solutions against their checks. Run it after editing lessons.

## Design
Clean modern system (Bricolage Grotesque display, Inter, JetBrains Mono; violet `--brand`, amber only for XP/rewards; thin 1.5px translucent `--edge` borders). Pixel art is gone (sprite files deleted); photo banners stay. Bit is a vector mascot (`art/Bit.jsx`, moods idle/happy/wink/think/read/cheer/sad) and the only guide (`Companion.jsx`, draggable, position saved in localStorage, double-click resets). Brilliant-style rewards: `LevelRing.jsx`, `Reward.jsx` (modal on first lesson/quiz/project completion), streak in `utils/activity.js`. The modern CSS block is at the end of `src/index.css` and overrides older rules.

## Deploy (see DEPLOY.md)
Website on Vercel (`vercel.json`), Java runner on Render (`render.yaml`, `server/Dockerfile`). Python runs in the browser, so only Java needs the runner. `VITE_API_URL` points the site at the runner; the runner limits origins with `ALLOWED_ORIGINS`. Phones (width <= 820px) get lesson tabs Read / Code / Terminal (`IdePanel` `view` prop); Run jumps to Terminal. PWA manifest and icons live in `public/`.

## Commands
`npm run dev` (Vite :3000, runner :3001), `npm run build`.

## Java course
- Two courses in `curriculum.js` (`JAVA_SECTIONS`): Learn Java `/java` (J1, modules j1-1..j1-8, lesson ids like `j1.1.1`) and Speak Java `/java-further` (J2 DSA, j2-1..j2-6, final java-track-2; then J3 Spring Boot, j3-1..j3-6, final java-track-3 The Campus Market API: build-along lessons run on the learner's machine, not in the runner). Content in `src/content/lessons/j1-1/` etc., registered in `lessons/index.js`; written for complete beginners.
- Lessons open in the course language (`courseLanguage`). ```java snippets may be bare statements: `utils/javaSnippet.js` wraps them in `Main`. Blocks reading `System.in` are skipped by the checker; demos use `new Scanner("text")`.
- Java projects: `checks` are Java statements for `utils/javaCheckHarness.js` (`check(name, () -> cond, hint)`, `out`, `runWithInput(...)`, `close`); the full solution lives in a `+++ Full solution` fold in `project.md`.
- `node tools/check-lessons.mjs` runs Java too (javac/java from PATH or `~/.local/bin`, where the JDK 21 and Node 22 are installed). The full run takes >10 min; pass module prefixes to check a subset (`node tools/check-lessons.mjs j1-8 final-j1`). It evaluates `checks`/starters as JS template literals, like the site: inside them write `\\"` and `\\n` for Java's `\"` and `\n`.
- Java runs on Render (`stepcode-runner.onrender.com`, login required); `VITE_API_URL` is set in Vercel.

## Status
Python: Tracks 1-3 complete. Track 4 (Teach a Machine) is its own course, AI & Machine Learning (`/ai`, slug `ai`, `SECTIONS[3]`; NumPy first, from-scratch ML and neural nets, then module m4-6 Deep Learning with PyTorch, taught with local/Colab snippets since PyTorch cannot run in Pyodide), not started; Speak Python is Tracks 2-3. Java: Learn Java (J1.1-J1.8 + final The Pocket Bank, `final-j1`, registered as `java-track-1`) complete. Do not start J2 (Speak Java) until the user says so. Java compiles with `-g` (runner and checker) so NullPointerException messages name variables. Project checks may call the learner's static methods directly (`Main.strength(...)`, see j1-5); give such starters compiling stubs. The Java runner uses JDK 17: avoid Java 21-only features (pattern matching in switch, record patterns).

## Launch features (December 2026)
- `src/data/availability.js`: counts only written lessons/modules; unwritten courses and modules show "Coming soon". Use it for any number shown to visitors.
- CodeTemar Pro: `src/data/plans.js` (config, `needsPro`, `isProUser`), `components/ProGate.jsx` wraps lesson/quiz/project/final routes, `pages/ProPage.jsx` (`/pro` and the lock screen). Pro = `app_metadata.pro` (+ optional `pro_until`), set by hand in Supabase; ships OFF until price, telebirr number and contact are filled in. LAUNCH.md has the activation SQL.
- `src/data/site.js`: public contact details for footer and `/privacy`, `/terms`, `/contact` (`pages/LegalPage.jsx`). Shared `components/Footer.jsx` on all non-lesson pages; `pages/NotFound.jsx` for unknown URLs; `utils/useTitle.js` sets every page title.
- Bit (`Companion.jsx`): greets once per kind of page, one section comment per page, quiet in lessons and on phones unless tapped (tips), bottom-right; on/off in Settings (`settings.bit`).
- Style: the pixel art look (Pixelify Sans headings, notched frames, hard shadows) is what the user wants. Do not replace it with a "cleaner" font or style; build on it.
- Link previews: `public/images/og.jpg` (1200x630) + Open Graph tags in `index.html`.

## UI notes
- Layout follows Codédex: hero, "Become a ..." typer, tabs, course grid; course page = chapter timeline (double white/grey `.cx-panel`) + sticky progress sidebar; lesson shell = top bar (XP progress), article | IDE, bottom bar with Back/Next.
- XP drives all progress bars (`src/data/xp.js`): lesson 10, quiz 25, project 50.
- Lessons are paged at `##` headings (`src/utils/pages.js`). Hooks and quick checks are injected from `src/content/lessons/engage.js`.
- Photo art lives in `public/images/` (`home-hero.png`, `python-hero.png`, `python-card.png`, `java-card.png`). They were downscaled and quantized with PIL, then drawn with `image-rendering: pixelated`.
- Settings gear (`src/components/Settings.jsx`): theme (dark default, cream light) and font size slider (`--fs`, applied with `zoom` to reading panes). Add new settings as rows in `SettingsButton`. `?theme=light` in the URL previews a theme.
- Each track ends with a final project (`/final/track-N`, 100 XP, `src/content/lessons/final-N/`, outlines in `FINALS` in `curriculum.js`). Track 1: The Lost Terminal. Track 2: Atlas (maps engine, `final-2`). Track 3: Taskforge (async job queue on SQLite, `final-3`; its checks use top-level `await`, which the worker allows).
- Banner motion: `src/components/art/Ambient.jsx` layers stepped particles (binary digits, fireflies, waterfall, steam, campfire glow) over the three photos; photos also pan slowly (`kenburns`). Respects `prefers-reduced-motion`.
- Project checks for speed use `timed(name, *args, limit=2.5)` (perf_counter; Pyodide has no SIGALRM) inside the check script; see `m2-1/index.js`.
- Home hero is the editorial one (`HeroArt` floating cards, no pixel scene). Photos (`python-hero.webp`, `java-card.webp`) are full resolution and never pixelated.

## In-lesson interactives (code calls them puzzles)
- Learners never see the word "puzzle": they are part of the lesson. The frame badge says TRY THIS and lead-ins say "Think of it this way:".
- Every Track 1 (1.1-1.7, except 1.7.7) and Track 2 (2.1-2.6) lesson has one puzzle placed mid-text: a lead-in sentence starting "Think of it this way:" followed by a ```puzzle fence holding the lesson id. No separate interactive mode; no puzzle pages.
- `src/components/interactive/`: `Puzzle.jsx` (frame: TRY THIS badge, goal, hint, reset, solved state in localStorage `stepcode_puzzles_solved`), `registry.js` (lesson id -> config), `puzzles/<module>.jsx` (configs), `puzzles/Tree.jsx` and `Graph.jsx` (drawings).
- Engines (`engines/`): `slots` (fill blanks; `{id}` in a line is a blank only if it is a key of `slots`), `stepper` (step through with predictions), `reorder` (order cards, Run), `memory` (wire names to objects; steps may relabel objects), `drive` (learner makes each move of an algorithm; `correct` may return a list; `render(state, act)` for clickable pictures; exports `Cells` and `Grid`).
- `node tools/check-puzzles.mjs` checks every config (solutions solve, starts do not, drive puzzles finish by playing the algorithm's own moves; `SHOW=1` prints the end states). Run it after editing puzzles. The CodeQuest playbook PDF is loose inspiration only (its Track 3 is CodeTemar Track 2).
- Cream light theme: `:root[data-theme='light']` tokens at the end of `src/index.css`; puzzle CSS uses theme tokens only, so it works in both themes.

## Progress, numbering and new lessons (Dec 2026)
- Lesson progress is saved by stable id (`lesson:2.2.6`, `src/data/progressKeys.js`); old position keys (`m2-2-lesson-3`) are migrated with the frozen `src/data/legacyLessonOrder.js` (never edit it). Quiz/project/final keys are unchanged.
- Lessons can be inserted anywhere in a module: give the new lesson the next free id (file `2.2.6.md`), place it in `curriculum.js` where it belongs. Numbers learners see come from position (`lessonNumber(id)` in curriculum.js), so then run `python3 tools/renumber-refs.py 2.2.4=2.2.5 ...` to shift prose references (outside code fences).
- Track 2 added: Recursion from Scratch (id 2.2.6, shown 2.2.4), Simple Sorts (id 2.3.6, shown 2.3.2), DP Problem Clinic (id 2.6.5, shown 2.6.4), String Matching: Rolling Hash & KMP (2.3.7, last in 2.3), Range Queries: Segment & Fenwick Trees (2.4.6, last in 2.4). Every Track 2 lesson has a TRY THIS.
- `/puzzles` page (`pages/PuzzlesPage.jsx`): puzzle of the day, all puzzles by module, solved tracking. Called puzzles only there; in lessons they are TRY THIS.
- Course banners are pixel art in Bit's style (flat colours, dark #0a0b17 outline on every object) drawn by `tools/pixel-banners.py` on a 48x27 grid into `public/images/banner-*.png` (cards) and `banner-*-wide.png` (course page headers): a baby python (yellow, blue spots) hatching from an egg and saying HI! (Learn Python), a grown python whose body is a linked list of node boxes (Speak Python), a mug hot tub with bathers, a tall handle, a coffee drip and I ♥ / JAVA printed on it (Learn Java), one big deep mug with a huge left handle and a diver from a board (Speak Java), a spider lowering the last piece of a page into a browser window, with a cobweb in the corner (Web), the same spider at the centre of a web joining a laptop, a phone and a server (Speak Web), Bit watching a neural network light up (AI & ML), and coming-soon cards: a database and result table (SQL), a C++ microchip (C & C++), a green traffic light (Go), a crab with a gear (Rust), a boot on a spring (Spring Boot). Home 'Pick your path': Hello World = Python, Java, Web, SQL; Level Up = Speak Python, Speak Java (DSA + Spring Boot), Speak Web; Extras (full-width row below) = AI & ML, C & C++, Go, Rust (cards without a course entry are hard-coded in Home.jsx). Site icons come from Bit's pixel rows via `tools/make-icons.py`. Never animate or zoom them (fractional moves blur the pixels).
- Java programs can have one file per class (`utils/javaFiles.js`): the code stays one string with `// ==> Name.java` marker lines, so drafts, starters and checks are unchanged. The editor shows the files as tabs (+ class, double-click to rename, × to delete). The runner takes `files` (compiled together; the class with `main`, preferring Main.java, runs) and the browser also sends a merged single source as `code`, so older runners still work. Project checks merge the files first. Example: the j1.6.1 starter.

## Lesson gates (Dec 2026)
- Every lesson part can end with a ```task fence (`utils/tasks.js`): prompt, then `---hint`, `---check` (Python/Java check statements, same harness as projects; `_src` is the learner's source; `run_with_inputs` makes it interactive), `---solution`; or `---choices` (`- option` lines), `---answer` (0-based), `---explain`. Rendered by `components/TaskBox.jsx` (YOUR TASK, Submit answer). Keep tasks short and simple, different from the lesson's snippet, and keep check hints as nudges (the box shows only the failing check's name).
- A part with a task or an unsolved TRY THIS blocks Next (`LessonPage` `pageBlocked`); passed tasks are progress keys `task:<lessonId>:<n>`. Task text does not count towards page length (`utils/pages.js`), so adding tasks never moves page breaks.
- Freemium (`plans.js`): the first `PRO.freePerTrack` (2) modules of every track are free; later modules and track finals are Pro (`isProContent`, enforced only while `paywallActive()`).
- Locks (`data/locks.js`): steps unlock in order within each track (each track's first lesson is open); quizzes are always open; passing a quiz before finishing the module sets `testout:<moduleId>` and unlocks the rest; completed items stay open; Admin = `app_metadata.admin` (`isAdmin` in plans.js; also counts as Pro): everything open, "Skip check" on tasks. SQL in LAUNCH.md.
- `node tools/check-lessons.mjs <module>` verifies every task: the solution passes, an empty program fails. `node tools/test-tasks.mjs` tests the parser and locks. Tasks are written in m1-1 (pilot); roll out module by module.

## Learn Web (Dec 2026, in progress)
- Status: track Pages (W1) complete: modules w1-1..w1-5 (5+5+5+4+5 lessons, each with TRY THIS, tasks, quiz, project) and final `final-w1` Your Profile Page (registered as `web-track-1`). Track Style (W2): w2-1 Selectors & the Cascade done (5 lessons, project Buna Corner Gets a Look); next w2-2. CSS checks use `style()` computed values, which jsdom computes for the cascade, specificity, inheritance and :nth-child; `color: inherit` stays the word `inherit` in jsdom, so such checks accept it.
- Course `web-further` Speak Web (`/web-further`, Level Up, outline only, coming soon): tracks Modern JavaScript (w4-1..w4-5), React (w5-1..w5-5), Servers (w6-1..w6-5), finals `web-track-4..6`; sections are `WEB_SECTIONS.slice(3)`, Learn Web is `WEB_SECTIONS.slice(0, 3)`.
- Course `web` (`/web`, Hello World), `WEB_SECTIONS` in curriculum.js: tracks Pages (w1-1..w1-5), Style (w2-1..w2-6), Behaviour (w3-1..w3-6); lesson ids `w1.1.3`; finals `web-track-1..3`. Spec `docs/superpowers/specs/2026-12-10-web-course-design.md`, plan `docs/superpowers/plans/2026-12-10-web-course.md`. `for_web_curriculum/` is source material only: never commit it.
- Code is one string with markers (`utils/webFiles.js`: `<!-- ==> index.html -->`, `/* ==> style.css */`, `// ==> script.js`); the editor shows three fixed tabs. `utils/webPage.js` `buildPage` inlines style.css/script.js where linked and guards loops (`protectLoops`, endless loops stop after 1.5 s with the line); `utils/webRuntime.js` forwards console/errors (script.js line numbers), keeps links/forms inside the preview, shims localStorage (saved per lesson), and `checkScript` runs checks.
- Lesson screen: Run flips the article (front) to `PreviewPane` (back, sandboxed iframe `allow-scripts allow-forms allow-modals`); phones jump to Read, flipped. Snippets ```html/```css/```js have "Open in editor" (replaces that file only).
- Web task/project checks are JS: `check(name, () => cond, hint)` with `$`, `$$`, `style(el, prop)`, `click`, `type`, `wait`, `logs`, `files` ({html, css, js} as typed). Task `---solution` is a program (markers) or bare HTML. `node tools/check-lessons.mjs w1-1` runs them in jsdom (`tools/webDom.mjs`): solution passes, empty page fails, the lesson's starter fails; ```js snippets followed by ```text must match the console. Layout (sizes, positions) is not computed in jsdom. `node tools/test-web.mjs` tests the plumbing.
- Example files for web lessons live in `public/web-assets/` (`images/cup.png`, `beans.png`, `logo.png` 192x156, `cafe.jpg` 768x432, `sounds/bell.wav`; drawn by `tools/web-assets.py`). `buildPage(..., { base: assetBase() })` adds `<base href="/web-assets/">`, so learners write `images/cup.png`; the runtime handles `#id` links itself. On `npm run dev` the sandboxed preview cannot load them (the browser blocks opaque-origin frames from reaching localhost); on the deployed HTTPS site they load.
- Web starters share `src/content/lessons/webStarter.js` (`page`, `web`).
