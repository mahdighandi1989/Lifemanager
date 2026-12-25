# ML2B6 — fix the run-2 FC root causes (worker brief)

Read fully: reports/ml2fc/run2.md, ruling_run2.md, ruling_b5.md (+ addendum), ml2b5_handback.md, runners/ML2B5.md, ML2FC_TOUR.md, the sealed labels
(origin/ml2fc-label2 96682915, kit/ml2fc/run2/labels/) and apps/learning-architecture/AGENTS.md.
Branch `ml2-b6` from `ml2fc-run2` 9d303629 (= ml2-b5 + run-2 kit); worktree /tmp/claude-0/s/967059300564/scratchpad/wt_ml2b6. Push only it, after every step.
Principle: the page only verifies and asks; meaning comes from the model; no word lists; never lower the bar; flags OFF by default, two-sided,
red-first from the recorded run-2 turn (kit/ml2fc/run2/) with look-alikes.
Root causes (run2.md §Root causes), each FIXED or OPEN with evidence:
1. FCASK: "coach already asks" must mean the coach asks THE SAME question (same row / same choice), not any «؟» (pwC2 t12, tD2 t10). Decide the
   check from what the page can verify (e.g. the coach's reply names the row's claim span or quotes the two readings).
2. Ambiguous percent with the coach not asking ⇒ the two-readings question (not only ⏳) (s20 t2, s32 t1).
3. Completing a held forecast: the claim comes from her forecast sentence, never her confidence words; a share she names is not p (s31 t4, s32 t2, oA1 t3).
4. a49 approximate-verdict rule (≈557–564) refuses her own tolerance numbers unless a page card asked first (pwC2 t5, t16) — her explicit
   tolerance is her ruling (consistent with ML2_FCTOL).
5. Coach `fcast_verdict` (a41 AS.DO.fcast_verdict) must go behind an OLD_FC_* flag under ML2_FC (one decider); its row must stay reopenable.
6. applyFC must not write an unresolved due into the row («Invalid Date», tD2 t5) — show «بی موعد» / held due.
7. One sentence, one confidence, «هر دو» ⇒ one forecast with a count (s01 t4) — a verifier rule the page can check from the model's spans.
8. Model omitted the near-number item (dB2 t8) — prompt/context cause; page side: a required hit/miss after the due must not vanish silently.
Then: tests/ml2_fc_replay.js over run 1 (121) AND run 2 (122) recorded turns with all b5+b6 flags: every defect turn fixed, 0 wrong verdict,
required questions present, no question on not-allowed turns (score against the sealed labels for run 2 and run-1 labels for run 1), 0 unexplained;
a real-model probe of the model-dependent turns (gemini-3.5-flash via proxy, dummy header `proxy-injects-the-key`, never read/echo/write the key;
real tokens). Full replay tests/tour1_r31_fullreplay.js with flags off unchanged (base 9d303629; include docs/supervisor/ownership.json in the base build).
Gates: tests/test_ml2_*.js NO ERRORS, ml2_rec check 0 bad, build.py + --check, docs gate 14. Docs: next ML2 numbers (renumbered at merge), AUDIT_LOG,
experiences merge. Card reports/ml2fc/ml2b6.md after every step. Commits `type(scope): summary`, no trailers; never force-push; no owner e-mail;
kill only your own PIDs; df first (floor 3 GB). Do NOT run the live tour. Hand-back: per item FIXED/OPEN, replay table, flags, gates, tokens.
