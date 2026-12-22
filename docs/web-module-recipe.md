# Writing a Learn Web module

Read this instead of re-exploring. Copy the shape of the last finished module (`src/content/lessons/w2-2/`).

## Status (update at the end of each module)
- Done: w1-1..w1-5 + final-w1 (Track Pages), w2-1 Selectors & the Cascade, w2-2 Colour, Type & Units, w2-3 The Box Model, w2-4 Flexbox, w2-5 Grid & Positioning, w2-6 Responsive & Motion, final-w2 Styled Portfolio (Track 2 complete), w3-1 JavaScript Basics, w3-2 Decisions & Loops, w3-3 Functions.
- Next: Track Behaviour w3-4..w3-6 + final (start with w3-4). Titles are in `curriculum.js` (`wmod(...)`).
- Sessions: one parent per track named "<Course> Module <track>" (e.g. "Learn Web Module 2") starts one child per module titled with course initials + module, e.g. "lw2-6"; the final is "lw2-final".
- Ledger: `.superpowers/sdd/2026-12-10-web-course/progress.md` gets one line per module ("Task N: complete ...": w2-5 is Task 16, w2-6 Task 17 ...).

## Files per module
1. `src/content/lessons/<mod>/<id>.md` per lesson: `# Title`, `## From zero: ...`, sections, one TRY THIS ("Think of it this way:" + ```puzzle fence with the id) mid-text, 2-3 ```task fences, `## Check your understanding` (+++ Answers fold), `## Common mistakes`, `## Practice ladder` (+++ Answers), `## Recap`. Running example: the Buna Corner café.
2. `project.md`: brief as a numbered list (one item per check) + `+++ Full solution` fold holding ```html (the full starter page) and ```css. Generate the html block from the `index.js` starter string with a small Python script (see git history of w2-2) instead of typing it twice.
3. `index.js`: `import bN from './<id>.md?raw'`, `web(body, css, js, title)` from `../webStarter`; `lessons: {'<id>': {body, starter: {web: web(...)}}}`, `quiz: {pass: 0.7, questions: [{q, options, answer, explain}] x10}`, `project: {title, body, starter, checks: \`...\`}`.
4. `src/components/interactive/puzzles/<mod>.jsx`: one config per lesson; add the import and spread in `registry.js`.
5. Loader line in `src/content/lessons/index.js`; hooks in `engage.js` (`'<id>': { hook: '...', quiz: Q(q, [a, b], answerIdx, explain) }`).

## Web checks
- JavaScript modules (Track 3): lessons use ```js snippets with a ```text block (console output, checked in jsdom; ```js error for errors). Starters pass JS as the third `web()` argument. Checks read `logs` (console lines), `files.js`. No inline backtick spans with backticks inside (Markdown.jsx cannot render them): describe them in words.
- `check(name, () => cond, hint)` with `$`, `$$`, `style(el, prop)` (computed), `files.{html,css,js}`, `logs`, `click`, `type`, `wait`.
- Task `---solution` is a full program with markers (`<!-- ==> index.html -->`, `/* ==> style.css */`, `// ==> script.js`).
- The lesson's starter must FAIL every task of that lesson (check-lessons tests it), and an empty page must fail.
- jsdom vs Chrome (checks must pass in both):
  - jsdom computes the cascade, specificity, inheritance, :nth-child, named colours as rgb, padding/margin/max-width/display/overflow/object-fit/box-sizing.
  - jsdom has NO layout (sizes, positions), no :hover, no pseudo-element styles, no UA defaults for some properties (`a` display, `p` margin are ""). Use regex on `files.css` for those.
  - Chrome turns `margin: auto` into pixels: check centring with a regex.
  - Chrome: `background-size` is a list per layer ("cover, cover"), `box-shadow` puts the colour first ("rgba(...) 0px 4px 12px 0px"). `color: inherit` stays "inherit" in jsdom.

## Verify (cheap)
`node tools/build-manifest.mjs && node tools/check-puzzles.mjs | tail -3 && node tools/check-lessons.mjs <mod> | grep -v '^ok' && npm run build | grep -E 'error|built'`
Optional, once per module: in the browser on `npm run dev`, run the project solution through `runWebChecks` from `/src/utils/webCheck.js` (catches jsdom/Chrome differences). Lessons after the first are locked in the UI; TRY THIS cards can be opened on `/puzzles`.
Commit with the user's identity, push, add the ledger line, update the Status section above.
