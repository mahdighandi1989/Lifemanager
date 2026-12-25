# ML2B7 — fix the run-3 FC root causes (worker brief)

Read fully: reports/ml2fc/run3.md, ruling_run3.md, ruling_run2.md, ruling_b5.md (+ addendum), ml2b5_handback.md, runners/ML2B5.md, ML2FC_TOUR.md, the sealed labels
(origin/ml2fc-label3 ea8d9aa3, kit/ml2fc/run3/labels/ (and run 2 labels origin/ml2fc-label2 96682915)) and apps/learning-architecture/AGENTS.md.
Branch `ml2-b7` from `ml2fc-run3` 436222f4 (= ml2-b6 + run-3 kit); worktree /tmp/claude-0/s/967059300564/scratchpad/wt_ml2b7. Push only it, after every step.
Principle: the page only verifies and asks; meaning comes from the model; no word lists; never lower the bar; flags OFF by default, two-sided,
red-first from the recorded run-3 turn (kit/ml2fc/run3/) with look-alikes.
Root causes (run3.md §Root causes), each FIXED or OPEN with evidence:
1. Her own tolerance verdict reported by the model as uncertain ⇒ page asks instead of settling; FCTOL2 must read her tolerance words whatever the model verdict (pwC2 t16).
2. A13 refuses a late answer to a parked card even when she names its forecast ⇒ must settle and close the card (tD2 t16).
3. FCASK2 «same question» via any of her numbers: the coach's «چرا ۳ رخداد؟» was another question; tighten to the row's claim/choice (pwC2 t12).
4. FCMISS reads numbers inside LaTeX and re-fires on a resent message while a card for that forecast is open; card quotes must never show raw/broken LaTeX (s31 t10/t11).
5. One singular verdict bound to two open rows with no «which?» (s31 t13) ⇒ bind only to the row the model names, else one which-card.
6. Hedged «شد» before the due ⇒ which-card although the coach already says it stays open (dB2 t4) ⇒ no page card (FCASK path for statements of HOLD).
7. FCHELD completion keeps the clause and confidence of another forecast in the same sentence (s20 t3) ⇒ the claim is only her clause for this forecast.
Then: tests/ml2_fc_replay.js over run 1 (121), run 2 (122) AND run 3 (123) recorded turns with all b5+b6+b7 flags: every defect turn fixed, 0 wrong verdict,
required questions present, no question on not-allowed turns (score against the sealed labels of each run), 0 unexplained;
a real-model probe of the model-dependent turns (gemini-3.5-flash via proxy, dummy header `proxy-injects-the-key`, never read/echo/write the key;
real tokens). Full replay tests/tour1_r31_fullreplay.js with flags off unchanged (base 436222f4; include docs/supervisor/ownership.json in the base build).
Gates: tests/test_ml2_*.js NO ERRORS, ml2_rec check 0 bad, build.py + --check, docs gate 14. Docs: next ML2 numbers (renumbered at merge), AUDIT_LOG,
experiences merge. Card reports/ml2fc/ml2b7.md after every step. Commits `type(scope): summary`, no trailers; never force-push; no owner e-mail;
kill only your own PIDs; df first (floor 3 GB). Do NOT run the live tour. Hand-back: per item FIXED/OPEN, replay table, flags, gates, tokens.
