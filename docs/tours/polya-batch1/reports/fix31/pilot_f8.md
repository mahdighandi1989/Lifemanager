# F8 pilot (corrections) — round 31, Step 3

## ▶ RESUME
- **Branch / base:** fixer worktree branch, base 16183e6d (integrate31 merged). Not pushed, not on main.
- **Done:** 1adbb93e (r17 rc4- fix) · 4ec1d92a (F8 quarantines + closed ask) · d137374c (key/unit only verify; take-back ask wording) · test + tool commits; 13 fresh replies frozen in c4951064 (`tests/variants/F8_PILOT_R31/replies.json`, written from captured prompts before any run).
- **Baseline:** 42 tests measured on a copy of 16183e6d (`scratchpad/f8/BASE_T`, all green except r17 rc4-); the rest from integrate31's suite at the same src (261 passed, reds: r17 rc4-, r11/r12 env, boot_guard fixed). Oracle at base: 373/373.
- **Running / next:** NEW test set (`scratchpad/f8/NEW_1`, copy of d137374c) — reds so far: r22 #89 (fixed two-sided in c4951064); fresh-reply run NEW then BASE (`LLA_FILE=<base dist>`); then whole-tour dump NEW (2 jobs) + diff vs `int31/NEW`; docs.
- **If resumed after a stop:** re-run `python apps/learning-architecture/build.py`, read this card, continue from «Running / next».

## What changed
(filled at hand-back)
