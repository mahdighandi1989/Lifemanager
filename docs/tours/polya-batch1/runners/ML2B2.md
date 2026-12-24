# ML2B2 — second ML2 builder: the real meaning errors (worker brief)

Coordinator decision 2026-12-24 ~08:40Z, from the ml2-b1 hand-back (reports/fix35/ml2b1_handback.md; read it, ml2b1_harmful.json and design §4.1/§6.1).
Branch `ml2-b2` from `ml2-b1` f5c10d32; worktree /tmp/claude-0/s/967059300564/scratchpad/wt_ml2b2. Push only this branch. All behind APP.Q31 flags, OFF by default.

Rulings on ml2-b1's questions (coordinator, binding):
- Q1 G10: accepted — the replaced datum keeps its own unit with the exact conversion; her new datum stays word for word.
- Q2 A_s02: do NOT infer metres; a datum without a unit stays without one. The row must not read as if 1.6 and 150 share a unit:
  show the old value as she wrote it and the new with her unit (no invented unit). Red-first.
- Q4 real errors: VERIFIER FIRST (the page verifies, the model means), prompt line second, each red-first on the 18+15 real errors:
  (a) `answers` binds only to the page question shown right before her message (same R3 rule bind35 put on the page side) — else uncertain/hold;
  (b) `fcast_verdict`: an approximate forecast («حدودِ ۵۰») without a stated tolerance ⇒ no hit/miss verdict, one closed question;
  (c) `plan_done` with ≥ 2 open plans matching her words ⇒ hold + «کدام؟», never pick;
  (d) a take-back of her final answer (target = her ans message) must be `ans`, never `said`; check against the store, not words.
- Q5 ml2.x6 `problem_ref`: approved; implement + re-record the recorded set BEFORE any STORY switch (keep the old records quarantined).
- Q6 `ml2_rec.js refresh` may write `dropped`/`asks` only when a scratch re-capture gives byte-identical outputs; log each such write; replace
  the manual D_tD1 t24 step with it.
- Q3 disputed labels (22 eval + 19 r34): relabel NOTHING yourself. Write each case (message, label, model output, the contract rule both
  sides rest on) into reports/fix35/ml2b2_disputed.md; an independent reviewer rules later. Scores must be reported on the CURRENT labels.
Then re-run the real arm (gemini-3.5-flash, billed key via proxy; scripts send `proxy-injects-the-key`; never read/echo/write the key) on
986 + 465, report old vs new P/R/item-exact/VW/harmful and re-read every remaining harmful item. Real token numbers only.
Gates: all tests/test_ml2_*.js NO ERRORS, ml2_rec check 0 bad, build.py + --check, docs gate 14. Docs ML2 line: WORKLOG 215, PROGRESS 212,
HANDBOOK §12 150 (+ in order), AUDIT_LOG, experiences merge. Resume card reports/fix35/ml2b2.md pushed after every step.
Commits `type(scope): summary`, no trailers. Never force-push. No owner e-mail. Check df before big runs.
