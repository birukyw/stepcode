# Lesson Gates Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Every lesson part ends with a short task the learner must do in the IDE (checked by Submit), lessons unlock in order, a module quiz can test out of the module, and the admin bypasses all of it.

**Architecture:** Tasks live in the lesson markdown as ```task fences, parsed by a pure module (`utils/tasks.js`) and rendered by `components/TaskBox.jsx` through a Markdown render hook. Submit reuses the project check harnesses. Passed tasks are progress keys (`task:<lessonId>:<n>`) so they sync like everything else. Unlock rules are a pure function over the flow sequence (`data/locks.js`) used by CoursePage, LessonPage and QuizPage.

**Tech Stack:** React 19, Pyodide worker (`utils/pyRunner.js`), Java runner (`utils/api.js`), existing harnesses `utils/checkHarness.js` / `utils/javaCheckHarness.js`, node tools.

**Spec:** `docs/superpowers/specs/2026-12-10-lesson-gates-design.md`

## Global Constraints

- Learners never see the word "puzzle"; the task frame label is **YOUR TASK**.
- Tasks are simple: one short instruction, one or two lines of learner code, 1-3 checks.
- Admin = `user.app_metadata.admin === true`; never settable from the browser.
- A page is gated only if it contains a task (modules without tasks keep only lesson-order locking).
- Completed items stay unlocked; each course's first item is always open.
- Test out: passing a module quiz sets `testout:<moduleId>`; tested-out lessons unlock what follows but earn no lesson XP.
- No Supabase schema changes. Pixel style kept. Commits as `birukyw`, no attribution lines.

## Review Focus

- A learner whose code calls `input()`: Submit must not hang or crash (checks use `run_with_inputs`; the task is marked interactive when its checks mention it).
- Learner switched the editor to the other language: Submit explains the task is checked in the course language instead of failing silently.
- Existing learners with old progress: every lesson they completed stays open, and the next one too.
- Phone layout: the task box fits 360px wide; Submit on a phone shows the result in the article (not only in the Terminal tab).
- Signed-out guest: locks and passed tasks persist in localStorage and merge on login (they are ordinary progress keys).

---

### Task 1: Task format parser

**Files:** Create `src/utils/tasks.js`; Test `tools/test-tasks.mjs`

**Interfaces — Produces:**
- `parseTask(text: string) -> { prompt, hint, checks, solution, choices: string[]|null, answer: number|null, explain, interactive: boolean }` — sections split on lines `---hint`, `---check`, `---solution`, `---choices`, `---answer`, `---explain`; text before the first marker is the prompt; `choices` one per line starting `- `; `interactive = /run_with_inputs|runWithInput/.test(checks)`.
- `lessonTasks(body: string) -> string[]` — raw task texts in order (fences ```task).
- `taskKey(lessonId, n) -> 'task:<lessonId>:<n>'`.

- [ ] Write `tools/test-tasks.mjs` asserting: prompt/hint/check/solution split; choices `['a','b']` with `---answer 1`; `interactive` true when checks contain `run_with_inputs`; `lessonTasks` returns 2 for a body with two task fences and ignores ```python fences.
- [ ] Run `node tools/test-tasks.mjs` → fails (module missing). Implement. Run → `all task parser tests passed`.
- [ ] Commit.

### Task 2: TaskBox component and Markdown hook

**Files:** Create `src/components/TaskBox.jsx`; Modify `src/components/Markdown.jsx` (code block with `lang === 'task'` calls `renderTask(index)`), CSS at end of `src/index.css`.

**Interfaces — Consumes:** `parseTask`. **Produces:** `<Markdown source onRunSnippet renderTask={(n) => node} />` where `n` counts task fences within the source; `<TaskBox task passed onSubmit(): Promise<{ok, message}> onPass() admin onSkip()>`.

- Code task: prompt, Hint button, **Submit answer**, result line (✓ Passed / ✗ first failing check name + hint), "Skip check" only for admin.
- Choice task: option buttons; right answer passes; wrong shows `explain` and allows retry.
- [ ] Build; open a lesson with a sample task in dev and see the box render on desktop and at 375px.
- [ ] Commit.

### Task 3: Submit, page gating and lesson completion in LessonPage

**Files:** Modify `src/pages/LessonPage.jsx`, `src/data/plans.js` (add `isAdmin(user)`).

- Tasks for the whole lesson come from `lessonTasks(content.body)`; each page knows its first task index (count of task fences in earlier pages) and passes `renderTask` to Markdown.
- Submit: if editor language ≠ course language → message; else build `buildCheckScript(code, task.checks, {interactive})` (Java: `buildJavaCheckScript`), run through `execute`, pass when output contains `ALL CHECKS PASSED`; on pass `completeLesson(taskKey(id, n))`.
- Next disabled (with tooltip "Finish the task first") while the current page has an unpassed task or an unsolved TRY THIS (`stepcode_puzzles_solved` contains the lesson id; Puzzle dispatches `window` event `stepcode:puzzle-solved` that LessonPage listens to). Admin: never disabled.
- [ ] Dev check: pilot lesson page cannot advance until Submit passes; reload keeps it passed.
- [ ] Commit.

### Task 4: Unlock rules, test out, admin

**Files:** Create `src/data/locks.js`; Test `tools/test-locks.mjs`; Modify `src/pages/CoursePage.jsx`, `src/pages/LessonPage.jsx`, `src/pages/QuizPage.jsx`, `LAUNCH.md`.

**Interfaces — Produces:** `isOpen(seq, i, progress, admin) -> boolean`, `blockerOf(seq, i, progress) -> seqItem|null`, `satisfied(item, progress) -> boolean`.
- `satisfied`: `progress[item.key]` or (`item.kind` in lesson/quiz/project and `progress['testout:'+item.moduleId]`).
- `isOpen`: admin; or `progress[item.key]`; or quiz items (always open: test out); or first item of its course; or previous item in the same course satisfied.
- QuizPage on pass: if any lesson of the module is not done, also `completeLesson('testout:'+moduleId)` and say "You tested out of this module".
- CoursePage: locked rows show a lock and "Finish <title> first"; LessonPage/QuizPage on a locked item show a lock screen linking to the blocker.
- LAUNCH.md: SQL `update auth.users set raw_app_meta_data = raw_app_meta_data || '{"admin": true}' where email = '<your email>';`
- [ ] `tools/test-locks.mjs`: first lesson open; second locked until first done; quiz always open; after `testout:m` the module's project and the next module's first lesson open; admin opens everything; done item open even if previous not done.
- [ ] Run → pass. Commit.

### Task 5: Checker support

**Files:** Modify `tools/check-lessons.mjs`.
- For every task with `---check`: the `---solution` passes its checks; an empty program fails; prints `ok   <lesson> task <n>`. Choice tasks: `answer` within range. A task without solution is a FAIL.
- [ ] Run on the pilot. Commit.

### Task 6: Pilot module m1-1 tasks

**Files:** Modify `src/content/lessons/m1-1/1.1.*.md`.
- One ```task at the end of every teaching page (not Recap); Practice pages get the lesson's "Your turn" (rung 2 of the ladder as a task); pages with no code get a choice task.
- [ ] `node tools/check-lessons.mjs m1-1` → 0 problems. Build. Browser check desktop + phone. Commit, push.

### Task 7+: Roll out (one commit per module, same steps as Task 6)

Order: m1-2 … m1-7, m2-1 … m2-6, m3-1 … m3-5, j1-1 … j1-8. Each: tasks written, `node tools/check-lessons.mjs <module>` = 0 problems, build, commit.

### Task last: docs

- CLAUDE.md: task fence format, gating rules, admin flag, test out, checker behaviour.
