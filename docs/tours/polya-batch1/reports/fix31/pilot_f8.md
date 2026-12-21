# F8 pilot (corrections) — round 31, Step 3

## ▶ RESUME
- **Branch / base:** fixer worktree branch, base 16183e6d (integrate31 merged). Not pushed, not on main.
- **Done:** 1adbb93e (r17 rc4- fix) · 4ec1d92a (F8 quarantines + closed ask) · d137374c (key/unit only verify; take-back ask wording) · test + tool commits; 13 fresh replies frozen in c4951064 (`tests/variants/F8_PILOT_R31/replies.json`, written from captured prompts before any run).
- **Baseline:** 42 tests measured on a copy of 16183e6d (`scratchpad/f8/BASE_T`, all green except r17 rc4-); the rest from integrate31's suite at the same src (261 passed, reds: r17 rc4-, r11/r12 env, boot_guard fixed). Oracle at base: 373/373.
- **Measured so far:** NEW test set 63/63 green (68 listed; r22 #89 re-run pending after its two-sided rewrite; r20/r24/r25/r26 re-run green by hand after d137374c); oracle 373/373; fresh 13 replies: BASE = NEW (13 accepted; by hand 11 right, 2 wrong store from the apply engine: P01, P06).
- **Running / next:** whole-tour dump NEW in `scratchpad/f8/DUMP_NEW` (two 1-job halves, `runsA.txt`/`runsB.txt`, from a copy of d137374c src); then diff vs `scratchpad/int31/NEW` with NONREPRO excluded, classify, count asks (`scratchpad/f8/count_asks.py`); a40 📜 label for asks («پرسشِ صفحه …» instead of «صفحه نپذیرفت») landed after the dump started ⇒ re-dump only the runs whose diff shows an ask; fill ‹REPLAY›/‹ASKS› in WORKLOG (193); AUDIT_LOG; commit; hand back.
- **If resumed after a stop:** re-run `python apps/learning-architecture/build.py`, read this card, continue from «Running / next».

## What changed
(filled at hand-back)
