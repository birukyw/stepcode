# Handover (2026-12-22)

Read this, CLAUDE.md and docs/web-module-recipe.md. Nothing else is needed to pick up the work; do not re-read old chats.

## Where things stand
- Live site: stepcode-blue.vercel.app (push to `main` deploys). Everything is committed and pushed.
- Python Tracks 1-3, Learn Java, Learn Web Tracks 1-2 complete. Learn Web Track 3 (JavaScript): w3-1, w3-2 done; next w3-3..w3-6, then the Track 3 final (plan it with the user first).
- How modules get written: one parent session per track ("Learn Web Module 3") starts one fresh Sonnet child per module ("lw3-3"), each following docs/web-module-recipe.md. Naming and nesting rules are in the recipe's Sessions line.

## Open items
- Track 3 project checks have never been run in Chrome (only jsdom). Before launch, run each Track 2-3 project solution once through `runWebChecks` (see the recipe's Verify section).
- Domain codetemar.com not bought yet. After purchase: add it in Vercel, add it to Supabase Site URL and redirects, add it to Render `ALLOWED_ORIGINS`.
- Pro stays OFF until the user gives a price, a telebirr number and contact details (never invent them).
- Not started, waiting for the user: AI & ML course, Speak Java, Speak Web content.

## How the user wants to work
- Weekly usage is tight: short replies, fresh sessions per piece of work, command-line checkers instead of browser runs, no screenshots unless layout matters.
- Keep the pixel art look. Commits are the user's only (no AI attribution). Learners never see the word "puzzle" (TRY THIS).
