# Writing a Learn Web module

Read this instead of re-exploring. Copy the shape of the last finished module (`src/content/lessons/w2-2/`).

## Status (update at the end of each module)
- Done: w1-1..w1-5 + final-w1 (Track Pages), w2-1 Selectors & the Cascade, w2-2 Colour, Type & Units.
- In progress: **w2-3 The Box Model**. Lessons `w2.3.1.md`..`w2.3.6.md` are written (uncommitted). Still to do: `project.md`, `index.js`, `puzzles/w2-3.jsx`, registrations, checks, commit, push. Plan below.
- Then: w2-4 Flexbox, w2-5 Grid & Positioning, w2-6 Responsive & Motion, final web-track-2 Styled Portfolio (`final-w2`), then Track Behaviour w3-1..w3-6 + final. Titles are in `curriculum.js` (`wmod(...)`).
- Ledger: `.superpowers/sdd/2026-12-10-web-course/progress.md` gets one line per module ("Task N: complete ...": w2-3 is Task 14, w2-4 Task 15 ...).

## Files per module
1. `src/content/lessons/<mod>/<id>.md` per lesson: `# Title`, `## From zero: ...`, sections, one TRY THIS ("Think of it this way:" + ```puzzle fence with the id) mid-text, 2-3 ```task fences, `## Check your understanding` (+++ Answers fold), `## Common mistakes`, `## Practice ladder` (+++ Answers), `## Recap`. Running example: the Buna Corner café.
2. `project.md`: brief as a numbered list (one item per check) + `+++ Full solution` fold holding ```html (the full starter page) and ```css. Generate the html block from the `index.js` starter string with a small Python script (see git history of w2-2) instead of typing it twice.
3. `index.js`: `import bN from './<id>.md?raw'`, `web(body, css, js, title)` from `../webStarter`; `lessons: {'<id>': {body, starter: {web: web(...)}}}`, `quiz: {pass: 0.7, questions: [{q, options, answer, explain}] x10}`, `project: {title, body, starter, checks: \`...\`}`.
4. `src/components/interactive/puzzles/<mod>.jsx`: one config per lesson; add the import and spread in `registry.js`.
5. Loader line in `src/content/lessons/index.js`; hooks in `engage.js` (`'<id>': { hook: '...', quiz: Q(q, [a, b], answerIdx, explain) }`).

## Web checks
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

## w2-3 plan (remaining)
- Puzzles:
  - w2.3.1 slots: pick width (200/250/300px), padding (10/20/25px), border (0/5px) so the card is exactly 300px wide on screen (content-box: w + 2p + 2b).
  - w2.3.2 stepper: width 200, padding 20, border 2: content-box 244 wide; then border-box 200 wide, content 156.
  - w2.3.3 slots: display per job (block / inline / inline-block / none): nav links in a row with padding = inline-block, heading on its own line = block, menu hidden until tapped = none.
  - w2.3.4 slots: `max-width: {none|600px}; margin: {0|0 auto|auto 0}` centres on wide screens and shrinks on phones: 600px + 0 auto.
  - w2.3.5 slots: `.thumb object-fit` (fill/cover/contain) = cover, `.logo object-fit` = contain, `.chat overflow` (visible/hidden/auto) = auto.
  - w2.3.6 slots: `.price::{before|after|first-letter} { content: {" birr"|birr|none}; }` = after + `" birr"` (unquoted birr is invalid).
- Project "The Buna Corner Specials Board": starter page = header (h1 + nav with 3 links), `main.page` (h2, `article.card.special` with the wide `images/cafe.jpg` 768x432, `article.card` with `images/beans.png` 256x256, each with h3 + p), `section.notice` with several paragraphs, footer; empty CSS with numbered comments. Checks: (1) style.css linked, no style attributes; (2) universal `*` border-box rule + `.card` box-sizing border-box; (3) `.page` max-width set + `margin ... auto` regex; (4) `.card` padding and margin-bottom not 0; (5) `nav a` inline-block with padding; (6) `.card img` object-fit cover with width/height in CSS; (7) `.notice` max-height set + overflow auto/scroll; (8) `.special` ::before/::after with quoted content (regex).
- Quiz: 10 questions over the six lessons. Engage hooks for w2.3.1-6.
