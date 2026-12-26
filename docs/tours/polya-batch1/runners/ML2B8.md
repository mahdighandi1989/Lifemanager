# ML2B8 — fix the run-4 FC root causes (worker brief)

Read fully: reports/ml2fc/run4.md, ruling_run4.md, ruling_run3.md, ruling_run2.md, ruling_b5.md (+ addendum), ml2b5_handback.md, runners/ML2B5.md, ML2FC_TOUR.md, the sealed labels
(origin/ml2fc-label4 a73b726c kit/ml2fc/run4/labels/, plus run 3 ea8d9aa3 and run 2 96682915 labels) and apps/learning-architecture/AGENTS.md.
Branch `ml2-b8` from `ml2fc-run4` 81225f1c (= ml2-b7 + run-4 kit); worktree /tmp/claude-0/s/967059300564/scratchpad/wt_ml2b8. Push only it, after every step.
Principle: the page only verifies and asks; meaning comes from the model; no word lists; never lower the bar; flags OFF by default, two-sided,
red-first from the recorded run-4 turn (kit/ml2fc/run4/) with look-alikes.
Root causes (ruling_run4.md), each FIXED or OPEN with evidence:
1. Whole-message correction reopens every verdict of the message (tD2 t13/t14): reopen only the named verdict; her fix word is her new verdict, no re-ask, no second card.
2. Bare percent update booked as a NEW row with her math step as claim (s31 t8): a new forecast that restates an open row or is a math step of that turn ⇒ update (or one which-card).
3. Share-like percent filed as a guess skips the two-readings check (s32 t1): cover percents inside guess items; keep «آخرِ ماه» due at t3.
4. FC classifier rule for «held forecast completed by her number next turn» (tD2 t3, oA1 t3, s20 t3, s31 t4).
Robustness: probe every model-dependent root-cause turn with ≥3 real-model samples; each fix must hold on all samples (report per sample).
Then: tests/ml2_fc_replay.js over run 1 (121), run 2 (122) AND run 3 (123) AND run 4 recorded turns with all b5+b6+b7+b8 flags: every defect turn fixed, 0 wrong verdict,
required questions present, no question on not-allowed turns (score against the sealed labels of each run), 0 unexplained;
a real-model probe of the model-dependent turns (gemini-3.5-flash via proxy, dummy header `proxy-injects-the-key`, never read/echo/write the key;
real tokens). Full replay tests/tour1_r31_fullreplay.js with flags off unchanged (base 81225f1c; include docs/supervisor/ownership.json in the base build).
Gates: tests/test_ml2_*.js NO ERRORS, ml2_rec check 0 bad, build.py + --check, docs gate 14. Docs: next ML2 numbers (renumbered at merge), AUDIT_LOG,
experiences merge. Card reports/ml2fc/ml2b8.md after every step. Commits `type(scope): summary`, no trailers; never force-push; no owner e-mail;
kill only your own PIDs; df first (floor 3 GB). Do NOT run the live tour. Hand-back: per item FIXED/OPEN, replay table, flags, gates, tokens.
