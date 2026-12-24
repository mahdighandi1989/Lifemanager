# ml2b2 — RESUME card (second ML2 builder: the real meaning errors)

Brief: `docs/tours/polya-batch1/runners/ML2B2.md` (coordinator rulings Q1–Q6, binding). Branch `ml2-b2` (from `ml2-b1` f5c10d32), worktree
`S/wt_ml2b2` (S = /tmp/claude-0/s/967059300564/scratchpad). Scratch: `S/b2/` (old sources for red-first, diagnostics, logs). Pushed after every step.
The ML2 path stays behind APP.Q31.ML2 / ML2_SHADOW (default OFF). Key: injected by the proxy for generativelanguage.googleapis.com; scripts send the dummy.

## Plan
1 verifier first (a49/a50): Q2 unit row; Q4 a answers ⇐ the shown question only; b approximate forecast ⇒ no verdict + one question;
  c plan_done fitting ≥ 2 plans ⇒ hold + which; d said-fix of her final answer (store) refused ⇒ ans. Then the prompt lines (a48 X48.GUIDE).
2 Q5 contract ml2.x6 (problem_ref on every report item, parts {span, problem_ref}, fcast_verdict.approx_span) — schema, store, scorer
  (x5 outputs upgraded by the changelog), eval expansion; red-first `tests/test_ml2_b2.js`.
3 Q6 `ml2_rec.js refresh --cap <capture dir>`; re-record the recorded set under x6 (old x5 records quarantined in `tests/fixtures/ml2rec_x5/`).
4 Q3 disputed labels ⇒ `reports/fix35/ml2b2_disputed.md` (nothing relabelled).
5 real arm 986 + 465 (gemini-3.5-flash), old vs new side by side, every remaining harmful item read; gates; docs; hand-back.

## Steps
1. DONE — read brief, ml2b1 card + harmful.json, design §3/§4.1/§6.1, bind35 R3 (bind35_handback C33-17).
2. IN PROGRESS — code: a49 (Q2, Q4a–d, x6 items/parts), a50 (fcText, words, namesApart, approx_span of a verdict), a48 (GUIDE + x6),
   a52 (corrections carry the unit pair; Q51 binds only the booked answers), schema x6, scorer upgrade, expand/fill.
   `tests/test_ml2_b2.js`: 41 checks; on ml2-b1 sources (LLA_SRC=S/b2/oldsrc) 21 red; on ml2-b2 41/41.

3. DONE 15f0bdf7 + ba240f29 — the code above; other ML2 tests adapted to x6 (extract: x6 slots, x5 rejected, prompt still < 9000 chars;
   real_arm / score: version; b1 prov: an x6 part names its problem); `reports/fix35/ml2b2_disputed.md` written (41 cases, nothing relabelled).
4. DONE — Q6: `ml2_rec.js refresh --cap DIR [--fxr DIR]` writes dropped / asks only from a byte-identical capture output, logs each write
   (`_refresh_writes.jsonl`); test_ml2_b2 q6 (3 red on the b1 ml2_rec.js). `fix` keeps DIFF.json. Old records quarantined:
   `tests/fixtures/ml2rec_x5/` (663 records + README). eval nonEmpty: an item's problem_ref alone is no content.
5. RUNNING — re-capture of all 34 runs under x6 (`S/b2/cap`, jobs 2, log `S/b2/cap.log`); real arm 986 ⇒ `recorded/gemini-3.5-flash.b2/`
   (log `S/b2/run986.log`); real arm 465 r34 on the QUARANTINED x5 contexts (same inputs and ids as b1's r34 run) ⇒ `….r34b2/`
   (log `S/b2/runr34.log`). Resumable: re-run the same command (recorded ids are skipped).

## State: IN PROGRESS — next: when the capture ends, `ml2_rec.js fix --runs <all> --from S/b2/cap`, check, replay test (BLESS after reading).
