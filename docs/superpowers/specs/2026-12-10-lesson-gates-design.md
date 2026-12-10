# Lesson gates: a task on every part, locked progress, test out, admin

Date: 2026-12-10

## Why

Learners can scroll through lessons without writing any code. The user wants every part of a lesson to end with something the learner must do in the IDE, checked by Submit, and lessons locked until the previous step is passed, with the user (admin) exempt.

## Decisions (made with the user)

- Option A: a gate on every part (page) of a lesson, plus TRY THIS solved, plus a "Your turn" exercise at the end of the lesson.
- Gates are **written tasks**, not "run the shown snippet": the learner gets an instruction and must write the code themselves. Pasting the lesson's snippet does not pass, because the task asks for something different (other names, other values, one more step).
- Test out: passing a module's quiz skips the whole module.
- Admin: `app_metadata.admin = true`, set by the user in the Supabase dashboard.

## The task box (end of each part)

```
┌ YOUR TASK ─────────────────────────────────────┐
│ Make a variable called city with your city,    │
│ then print "I live in <city>".                 │
│ [Hint]                     [Submit answer]     │
│ ✗ Nothing printed yet: write it in main.py     │
│   and press Run first.                         │
└────────────────────────────────────────────────┘
```

- Written in the lesson markdown as a fenced block after the part's text:

  ````
  ```task
  Make a variable called `city` holding your city, then print `I live in <city>`.
  ---hint
  Use an f-string: f"I live in {city}".
  ---check
  check("city is a string", isinstance(ns.get("city"), str) and ns["city"].strip() != "", "Create city = \"...\"")
  check("the sentence is printed", f"I live in {ns.get('city')}" in out, "print(f\"I live in {city}\")")
  ```
  ````

- Submit runs the learner's **current editor code** with the check script (same harness as project checks: `ns`, `out`, `check`, `run_with_inputs`; Java uses the Java harness). It passes when every check passes. Messages say which check failed and give its hint.
- Submit needs code in the editor that differs from the starter; if the code was never run, Submit runs it.
- Parts with no code to practise (e.g. "how the web works") get a `task` with one multiple-choice question instead: `---choices` / `---answer`.
- The part's **Next** button stays disabled until the task passes; a passed task shows ✓ and stays passed (saved per lesson part, e.g. `task:1.2.3:2`).
- The editor starter for each part stays the lesson starter; tasks do not overwrite the learner's code.

## End of lesson: "Your turn"

The last part (before Recap) holds a bigger `task` built from the existing Practice ladder rung 2-3, with several checks. Completing the lesson needs: all part tasks, the TRY THIS, and Your turn.

## Locking

- Order inside a course: lessons in order; the module quiz after the module's lessons; the project after the quiz; the next module after the project. Track finals after the track's last project.
- Locked items show a lock and "Finish <previous> first" on the course page; opening a locked URL shows the same message with a link to the step to do.
- **Test out**: the module quiz is always open as "Test out of this module". Passing it marks every lesson in the module (and the quiz) complete; the project stays optional for unlocking but still gives XP.
- Already completed lessons stay unlocked (existing learners lose nothing).
- Guests are gated the same way, with progress in localStorage.
- **Admin**: everything unlocked, an "admin" chip in the top bar, and a "Skip check" button on every task. Read from `app_metadata.admin` (cannot be set from the browser). LAUNCH.md gets the SQL.
- The gates are for learning, not security: lesson text is in the bundle.

## Authoring and verification

- ~146 written lessons × ~6 parts ≈ 900 tasks. Written module by module; each task's model solution lives in the markdown (`---solution`) so `tools/check-lessons.mjs` verifies that the solution passes and the empty starter / the lesson's own snippet does not.
- Rollout: mechanism + one pilot module (m1-1) first, reviewed by the user, then the rest of Python Track 1, Track 2, Java J1, then the web course is written with tasks from the start.
- Until a module has its tasks, its parts are not gated (only lesson order is).

## Left to the builder

- Exact copy of messages, the chip's look, how the lock looks on the course timeline (pixel style kept).
