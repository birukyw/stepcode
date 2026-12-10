# Learn Web: course design (draft for approval)

Date: 2026-12-10

## Why

StepCode has a "Learn Web" card in Hello World marked coming soon. The user wants a beginner web course in the same spirit as Learn Python, with Codédex-style live previews, shaped by the roadmap in `for_web_curriculum/` (phases 0-3: foundations, HTML, CSS, JavaScript) but written in StepCode's own style.

## Goals

- One course, **Learn Web** (`/web`, slug `web`), in Hello World. Three tracks, each ending in a checkpoint project:
  - **W1 Pages**: how the web works + HTML.
  - **W2 Style**: CSS.
  - **W3 Behaviour**: JavaScript in the browser.
- Lessons run entirely in the learner's browser (no server, works on phones).
- Every lesson has a TRY THIS interactive, a hook and quick check, starter files, a practice ladder; every module has a quiz and a project with automatic checks.

## Non-goals (for now)

- Phase 4 (terminal, Git, DevTools, deploying) and Phase 5 (React, Node, databases): a later Level Up course, written as build-along lessons on the learner's machine (like the Spring Boot track).
- The free-form `/build` playground (Codédex Builds). It reuses the same editor and preview, so it comes cheaply afterwards.
- Copying Codédex exercise names or content, or the source PDFs verbatim. `for_web_curriculum/` is source material only and stays out of git.

## Anti-goals

- A preview squeezed into the terminal strip.
- Lessons that only show code without the learner writing any.
- Checks that pass on an empty page or fail on correct-but-different code (checks look at the resulting page, not at the exact text typed).

## The lesson screen: article flip card

```
┌──── flip card ─────┐┌──────── code ────────┐
│ FRONT: article     ││ index.html|style.css │
│ BACK:  live preview││ |script.js           │
│ [⟲ flip]           ││              [▶ Run] │
│                    │├──────────────────────┤
│                    ││ terminal (console)   │
└────────────────────┘└──────────────────────┘
```

- Editor: file tabs `index.html`, `style.css`, `script.js` (the Java one-file-per-class tabs, generalised; code stays one string with file markers).
- **Run** builds the page (style.css and script.js inlined in place of their `<link>`/`<script src>`) into a sandboxed iframe (`sandbox="allow-scripts allow-forms allow-modals"`, no same-origin) and flips the article to the preview.
- **Flip** toggles back and forth; the article keeps its scroll position. Before any Run the back shows an empty page: "Your page will show up here."
- The terminal stays: `console.log`/errors from the page are forwarded with `postMessage` and shown there, with the line number.
- Phones: Run jumps to the Read tab, already flipped to the preview.
- Python and Java lessons are unchanged.

## Course outline

Numbers are module.lesson. ~5 lessons per module, like the Python course. Track sizes: W1 21 lessons, W2 26, W3 26.

### Track W1 Pages (Foundations + HTML)

**w1-1 How the Web Works**
1. What happens when you type a URL (browser, server, request and response, DNS as a phone book)
2. Three languages, three jobs (HTML structure, CSS look, JS behaviour; the house analogy)
3. Your first page (the editor, Run, the flip card; edit a heading and watch it change)
4. Files, folders and paths (index.html, relative vs absolute paths, why names are lowercase-kebab)

**w1-2 Elements & Text**
1. Anatomy of an element (tags, content, attributes, nesting, void elements)
2. The boilerplate (doctype, html lang, head vs body, meta charset/viewport, title)
3. Headings and paragraphs (h1-h6 order, whitespace collapsing, br and hr)
4. Text with meaning (strong, em, mark, code, blockquote, entities like &copy;, comments)

**w1-3 Links, Images, Lists & Tables**
1. Links (href, relative/absolute, #ids, mailto, opening a new tab safely)
2. Images (src, alt that describes, width/height, figure and figcaption)
3. Lists (ul, ol, nested lists, description lists)
4. Tables (caption, thead/tbody, th with scope; tables for data, never for layout)

**w1-4 Forms**
1. form, label and input (action, method, name, why every input needs a label)
2. Input types (text, email, number, date, password, checkbox, radio groups in fieldset/legend)
3. select, textarea and buttons (submit vs button vs reset)
4. Validation in the browser (required, min/max, minlength, pattern, type checks)

**w1-5 Semantic HTML & Accessibility**
1. Page landmarks (header, nav, main, footer, aside)
2. article, section, figure, time, address, details/summary
3. Accessibility basics (alt text, heading order, keyboard use, aria-current, link text that makes sense)
4. Checking your HTML (validator errors and what they mean, common nesting mistakes)

**Checkpoint W1: Profile Page.** One complete page: header with nav, about section with a figure, a list of what you're learning, a projects table, a contact form, details/summary FAQ, footer. Checks inspect the page structure.

### Track W2 Style (CSS)

**w2-1 Selectors & the Cascade**
1. Three ways to add CSS (inline, style tag, stylesheet; why the stylesheet wins in practice)
2. Rules and selectors (type, class, id, grouping, descendant)
3. Pseudo-classes (hover, focus, first-child, nth-child)
4. The cascade and specificity (who wins, and how to read it)
5. Inheritance (which properties pass down, inherit)

**w2-2 Colour, Type & Units**
1. Colours (names, hex, rgb, hsl, opacity; contrast for readability)
2. Fonts (font-family stacks, web fonts, weight, style)
3. Text layout (size, line-height, letter-spacing, text-align, max line length)
4. Units (px, rem, em, %, vw/vh, and when to use each)
5. Backgrounds (colours, images, gradients, cover/contain)

**w2-3 The Box Model**
1. Everything is a box (content, padding, border, margin)
2. box-sizing: border-box (how big is a box really)
3. display: block, inline, inline-block, none
4. Centring and margin collapsing
5. Overflow and images that never spill out

**w2-4 Flexbox**
1. Flex containers and items (main and cross axis)
2. justify-content and align-items
3. gap, wrap and direction
4. flex-grow, flex-shrink, flex-basis
5. Patterns: nav bar, card row, centred hero, sticky footer

**w2-5 Grid & Positioning**
1. Grid basics (columns, rows, fr, gap)
2. repeat, minmax and auto-fit (cards that reflow by themselves)
3. Grid areas (named page layouts)
4. position: relative, absolute, fixed, sticky
5. Layers (z-index, stacking)

**w2-6 Responsive & Motion**
1. Mobile first (the viewport meta, fluid widths)
2. Media queries and breakpoints
3. Responsive images and clamp()
4. Transitions and transforms (hover effects)
5. Keyframe animations and prefers-reduced-motion
6. CSS custom properties (variables, a light/dark theme)

**Checkpoint W2: Styled Portfolio.** The W1 profile page restyled: CSS variables, flexbox nav, grid project cards, responsive down to phone width, hover transitions. Checks use computed styles in the preview at two widths.

### Track W3 Behaviour (JavaScript)

**w3-1 JavaScript Basics**
1. Hello, console (script tags, console.log, the terminal under the editor)
2. Variables: let and const
3. Data types (string, number, boolean, null, undefined, typeof)
4. Strings and template literals
5. Numbers and Math (rounding, random, NaN)

**w3-2 Decisions & Loops**
1. Comparison (=== vs ==) and logic (&&, ||, !)
2. if, else if, else; truthy and falsy
3. switch and the ternary operator
4. while and for loops
5. for...of and breaking out

**w3-3 Functions**
1. Declaring and calling functions; parameters and return
2. Arrow functions
3. Scope (block scope, why let beats var)
4. Functions as values: callbacks
5. Small, testable functions (refactoring a long script)

**w3-4 Arrays & Objects**
1. Arrays (index, length, push, pop, includes)
2. Array methods: map, filter, find, reduce
3. Objects (properties, dot vs bracket, methods)
4. Arrays of objects (a menu, a contact list)
5. JSON (stringify, parse, the rules)

**w3-5 The DOM & Events**
1. The DOM tree (querySelector, querySelectorAll)
2. Changing the page (textContent, classList, attributes, style)
3. Creating elements (createElement, append, remove; why not innerHTML with user text)
4. Events (addEventListener, the event object, click, input, keydown)
5. Forms in JavaScript (submit, preventDefault, reading values, showing errors)
6. Event delegation (one listener for many items)

**w3-6 Data & Memory**
1. Asynchronous code (setTimeout, promises, why code does not wait)
2. fetch and async/await (loading JSON from a public API)
3. Loading and error states
4. localStorage (save, load, JSON with storage)
5. Putting it together: a searchable list that remembers

**Checkpoint W3: Study Planner.** Add, tick, delete and filter tasks; counts update; saved in localStorage; a "quote of the day" fetched with a fallback when offline. Checks click buttons and type in the preview.

## Additions so a beginner is not missing anything (approved plan + "everything a beginner might need")

Folded into the modules above when they are written:

- **w1-1** + lesson 5 *How to get unstuck*: reading error messages, searching well, MDN, asking good questions, the browser's Inspect tool on a real computer.
- **w1-2** + characters and emoji (UTF-8, `meta charset`, entities for `<` and `&`).
- **w1-3** + lesson 5 *Audio, video and embeds* (`audio`, `video` with controls and captions, `iframe` for maps/videos, file formats and sizes).
- **w1-5** + lesson 5 *The head: titles, meta tags, favicons and sharing* (description, Open Graph preview, why search engines care).
- **w2-2** + borders, rounded corners and shadows (border-radius, box-shadow, text-shadow).
- **w2-3** + pseudo-elements (`::before`, `::after`, `::marker`, `::placeholder`).
- **w2-4** + lesson 6 *Styling forms and buttons* (focus rings you must keep, `:invalid`, `accent-color`, resetting buttons).
- **w2-6** + lesson 7 *Debugging CSS* (why a rule does not apply: selector, specificity, typo, inheritance; outline trick).
- **w3-1** + reading JavaScript errors (ReferenceError, TypeError, SyntaxError, the line number in the terminal).
- **w3-3** + default parameters, and `try`/`catch`/`throw`.
- **w3-4** + string methods (split, join, slice, includes, trim, toUpperCase), spread and destructuring, sorting arrays of objects, `Date` basics.
- **w3-5** + timers in the page (setInterval countdown), and a short note on `this`-free code.
- **w3-6** + *Debugging JavaScript* (console.log strategy, `debugger`, isolating the bug).
- A one-page **cheat sheet** per track (printable), unlocked after its checkpoint.
- A **glossary** page (every term the course introduces, linked from where it first appears).

With these the tracks are about W1 25, W2 30, W3 30 lessons.

## Inside every lesson (same rhythm as Python lessons)

1. **Hook + quick check** (engage.js), shown at the top.
2. **From zero**: the idea in plain words, an analogy, no jargon left unexplained.
3. **Concept sections**, one page each (`##`): short explanation, an ```html / ```css / ```js snippet with "Open in editor" (loads it into the file tabs, Run flips to the preview), and what you will see.
4. **TRY THIS** mid-lesson, after "Think of it this way:".
5. **Going deeper**: the why behind it (e.g. how the browser builds the DOM, how specificity is counted).
6. **Check your understanding**: 3-4 questions with folded answers.
7. **Trace it / Inspect it**: watch the result step by step.
8. **Common mistakes**: the bugs beginners actually hit, with the broken code and the fix.
9. **Practice** (3 tasks, folded solutions) and a **Practice ladder** (5 rungs, easy to hard, with hints).
10. **Recap**.
11. Starter files in the editor for that lesson.

Each module: a 10-question **quiz** and a **project** (starter files + automatic checks on the resulting page, full solution folded in `project.md`). XP as everywhere else: lesson 10, quiz 25, project 50, checkpoint 100. First 2-3 modules free, per the launch plan.

## TRY THIS for the web (examples)

Most reuse existing engines:
- **slots**: complete a tag, a selector or a flex rule; the preview picture shows whether it matches the target.
- **drive**: be the browser (build the DOM tree from HTML one tag at a time), be the cascade (pick the winning rule), click the matching elements for a selector, pick justify-content/align-items until the boxes match a target layout.
- **stepper**: an event fires, predict what runs and what the page shows.
- **reorder**: put the boilerplate or a fetch-then-render flow in order.
- New small visual: a box-model diagram where you click margin, border, padding or content.

## Checks (projects and ladders)

- Learner code runs in the sandboxed iframe; a check script runs inside it after load: `check(name, () => condition, hint)` with helpers `$`/`$$` (querySelector/All), `style(el, prop)` (computed style), `click(el)`, `type(el, text)`, `logs` (console output), `width(px)` (re-check at a phone width).
- `tools/check-lessons.mjs` gains web support: snippet outputs that are console logs are compared like Python; project solutions and starters run against their checks in a headless DOM (jsdom, dev dependency; layout-dependent checks such as widths are skipped there and noted).

## Build order

1. Editor and flip card (web language, file tabs, sandboxed preview, console forwarding, phone tab behaviour), with one sample lesson end to end.
2. Course registration (`/web`, curriculum, availability, Home card no longer "soon" once W1 is written).
3. Track W1 content, then W2, then W3, each module with puzzles, quiz and project, verified by the checkers.

## Left to the builder

- Exact iframe sandbox flags and how `alert`/`prompt` behave in it.
- Visual styling of the flip (a quick 3D turn, disabled under prefers-reduced-motion).
- Wording of each lesson, examples and project themes (Ethiopian/local flavour welcome, as in the source PDFs).
