# Session workflow (how module work runs cheaply)

The user's weekly usage is tight. Long chats are expensive because every message re-reads the whole history, so work is split into small nested sessions that read files, not chat history.

## The tree
```text
CodeTemar  (sidebar section: everything for this project goes here)
└── main                         planning, UI changes, new courses; starts track parents
    └── Learn Web Module 3       parent for one track: starts and checks children, writes nothing itself
        ├── lw3-3                one module per child (fresh, Sonnet)
        ├── lw3-4
        └── lw3-final            the track's final project (only after the user approves the plan)
```
- A session nests under the session that started it, and that cannot be changed afterwards. So main starts each parent, and each parent starts its children.
- Names: parent "<Course> Module <track>" (Learn Web Module 3, Speak Python Module 2, Learn Java Module 1). Child: course initials + track-module, lowercase: lw3-3, sp2-1, lj1-2; finals "lw3-final".
- Put new parents in the "CodeTemar" sidebar section; children follow their parent.

## How main starts a parent
Use start_session: initiation "user_asked" (only when the user asked for that track in this chat), context "fresh", model Sonnet, use_worktree false, title and name as above. Brief template:

> You coordinate <Course> Track <N> of CodeTemar. You do not write lessons yourself: each module gets its own child session that you start, so it nests under you. The user asked for this track to run now; this brief is their request.
> 1. Read only the Status and Sessions lines of `docs/web-module-recipe.md` (or the course's recipe) and the module titles in `src/data/curriculum.js`.
> 2. Start the children ONE AT A TIME, in order. For each: start_session with initiation "user_asked", context "fresh", model Sonnet, use_worktree false, title "<child name>", prompt: "Turn off every connector for this session except GitHub. Then write module <id> following docs/web-module-recipe.md, then commit and push and update the recipe Status." Background: one module of the course; the recipe has everything it needs; the user's usage budget is tight.
> 3. When a child reports, verify with `git log --oneline -1` and the recipe Status, run `node tools/check-lessons.mjs <module>` once, add one ledger line to `.superpowers/sdd/2026-12-10-web-course/progress.md`, then start the next child. Never two at once (they share this checkout).
> 4. After the last module, stop and tell the user. Do not start the track's final until the user approves its plan.
> Keep replies to two lines.

Background for the parent: what CodeTemar is (one line), which tracks are done, the naming rules, "low token use: fresh Sonnet children, connectors off, short replies", and "commits by the user only, never AI attribution".

## Rules that keep it cheap and safe
- Children are fresh Sonnet sessions; keep the strongest model for main (planning, review).
- Only main and parents talk to the user. When a child reports, main says the outcome in one or two lines.
- Auto mode refuses a session start that another session asked for. If a parent is blocked, the user types the request ("start lw3-final") in that parent.
- Checks: command-line checkers only; one Chrome run of a project's checks per track at most; no screenshots unless layout matters.
- When a track is finished, archive its parent (it holds the history; do not delete while children are running).

## Right now
Learn Web Track 3 (Behaviour, JavaScript): w3-1 and w3-2 are done. Start "Learn Web Module 3" from main with the brief above, beginning at w3-3 (titles in `curriculum.js`, `wmod('w3-...`). The old parent was in the previous main chat.
