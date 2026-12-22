# CodeTemar

Learn-to-code site: courses Python, Java, Web (HTML/CSS/JS). Live on Vercel (stepcode-blue.vercel.app). Commits by the user only (`git -c user.name="birukyw" ...`), never AI attribution.

## Working lean (the user's weekly usage is tight)
- One module per session. Read only the files a task needs.
- Sessions: follow `docs/session-workflow.md` (nested parent/child sessions per track and module).
- Writing a web module: follow `docs/web-module-recipe.md` (read it first, it has the current status).
- Verify with the command-line checkers below. One browser run per module at most; screenshots only when layout matters.

## Stack
React 19 + Vite 6 + React Router 7, CodeMirror 6, plain JS/JSX and plain CSS (`src/index.css`; the newest block at the end overrides older rules). No TypeScript, no Tailwind.
Python runs in the browser (Pyodide in `public/py-worker.js`, wrapper `src/utils/pyRunner.js`). Java runs on the Render runner (`server/index.js`, JDK 17: no Java 21-only features; compiled with `-g`). Web pages run in a sandboxed iframe.
Commands: `npm run dev` (Vite :3000, runner :3001), `npm run build` (runs `node tools/build-manifest.mjs` first).

## Content layout
- Outline: `src/data/curriculum.js` (titles only; `SECTIONS`, `JAVA_SECTIONS`, `WEB_SECTIONS`, finals). Visible numbers come from position (`lessonNumber(id)`); progress is saved by stable id (`lesson:2.2.6`). Never edit `src/data/legacyLessonOrder.js`. To insert a lesson: next free id, place it in curriculum.js, then `python3 tools/renumber-refs.py old=new ...`.
- Module folder `src/content/lessons/<module>/`: one `.md` per lesson, `project.md` (with a `+++ Full solution` fold), `index.js` (starters, 10-question `quiz`, `project` with `checks`). Registered as lazy loaders in `src/content/lessons/index.js`; `manifest.json` (from build-manifest) decides what exists, the rest shows "Coming soon". Engage hooks per lesson in `src/content/lessons/engage.js`.
- Markdown subset: `src/components/Markdown.jsx` (callouts `> **Tip:**`, folds `+++ Title ... +++`, ```python error, ```text output, ```python local = copy-only).
- Lessons are paged at `##` headings. Each part can end with a ```task fence (`utils/tasks.js`): prompt, `---hint`, `---check`, `---solution`, or `---choices` / `---answer` (0-based) / `---explain`. A task or unsolved TRY THIS blocks Next. Keep tasks short and simple, different from the lesson's snippet; hints are nudges.
- Checks: Python via `src/utils/checkHarness.js` (`ns`, `out`, `check`, `close`, `run_with_inputs`, `timed`); Java via `utils/javaCheckHarness.js` (`check(name, () -> cond, hint)`, `out`, `runWithInput`); web: see the recipe. `checks`/starters are JS template literals: write `\\"`, `\\n`, `\\s` for `\"`, `\n`, `\s`.
- Java snippets may be bare statements (wrapped in `Main`); multi-file programs use `// ==> Name.java` markers. Blocks reading `System.in` are skipped by the checker.

## TRY THIS (code calls them puzzles; learners never see the word "puzzle")
- In a lesson: a sentence starting "Think of it this way:" then a ```puzzle fence with the lesson id. The frame badge says TRY THIS.
- Configs in `src/components/interactive/puzzles/<module>.jsx`, registered in `registry.js` (import + spread into `PUZZLES`). Engines in `engines/`: `slots` (blanks `{id}` that are keys of `slots`; `evaluate(ch)` returns `{output, solved, note, tone}`), `stepper` (`code`, `varOrder`, `steps` with `ask`), `reorder`, `memory`, `drive`.
- Configs run in node for the checker: no DOM; hardcode tables. A slots config fails if more than max(2, combos/3) combinations solve it.
- `/puzzles` page is the only place they are called puzzles.

## Checkers (run after editing)
- `node tools/check-lessons.mjs <module...>`: snippets match their shown output, task solutions pass and empty programs fail, project solutions pass. A full run takes >10 min: always pass module prefixes.
- `node tools/check-puzzles.mjs`, `node tools/test-tasks.mjs`, `node tools/test-web.mjs`.

## Access and Pro
- Locks (`data/locks.js`): steps unlock in order per track; quizzes always open; passing a quiz early sets `testout:<moduleId>`. Admin = `app_metadata.admin` (everything open, "Skip check").
- Pro (`data/plans.js`, `ProGate.jsx`, `/pro`): first 2 modules per track free; Pro = `app_metadata.pro`, set by hand in Supabase. Ships OFF until the user gives price, telebirr number and contact (never invent them). Activation SQL in LAUNCH.md. Never change the production Supabase schema or create real accounts without asking.
- `src/data/availability.js` for any count shown to visitors; `src/data/site.js` for contact details.

## Design
- The pixel look is the brand (Pixelify Sans headings, notched frames, hard shadows). Build on it; never swap it for a "cleaner" style.
- Bit (`art/Bit.jsx`, `Companion.jsx`) is the only guide. Rewards: `LevelRing.jsx`, `Reward.jsx`; XP in `src/data/xp.js` (lesson 10, quiz 25, project 50, final 100).
- Themes: dark default, cream light (`:root[data-theme='light']`; puzzle CSS uses theme tokens only). Settings rows in `components/Settings.jsx`.
- Phones (<= 820px) get lesson tabs Read / Code / Terminal (web: Read, flipped to the preview). Always consider mobile.
- Course banners are pixel art drawn by `tools/pixel-banners.py` (48x27 grid, dark outline on every object) into `public/images/banner-*.png` and `-wide.png`; course header CSS `.cx-course-hero--<slug>`. Never animate or zoom pixel images. Site icons: `tools/make-icons.py`.
- Home "Pick your path": Hello World (Python, Java, Web, SQL), Level Up (Speak Python, Speak Java, Speak Web), Extras row (AI & ML, C & C++, Go, Rust; cards without a course are hard-coded in Home.jsx).

## Deploy
Vercel (site, `vercel.json`), Render (Java runner, `render.yaml`, `server/Dockerfile`; `ALLOWED_ORIGINS`), `VITE_API_URL` set in Vercel. See DEPLOY.md. Domain codetemar.com is planned (not bought yet).

## Status
- Python (`/python`): Tracks 1-3 complete (finals The Lost Terminal, Atlas, Taskforge). AI & ML (`/ai`, Track 4, module m4-6 PyTorch with local/Colab snippets): not started.
- Java: Learn Java (`/java`, j1-1..j1-8 + final The Pocket Bank) complete. Do not start Speak Java (J2/J3) until the user says so.
- Web: Learn Web (`/web`): Tracks 1-2 complete, Track 3 in progress (w3-1..w3-3 done), see `docs/web-module-recipe.md`. Speak Web (`/web-further`, w4-w6) is an outline only.
- `for_web_curriculum/` is source material: never commit it.
