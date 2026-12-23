# ml2-gaps — RESUME card (the 8 gaps of the first S5 measurement in the NEW meaning-layer path)

Branch `ml2-gaps` (from `ml2-int` ae6247f9), worktree `S/wt_ml2gaps`. Local commits only; never pushed by ml2-gaps.
Mandate: STATE 2026-12-23 «ml2-s5 DONE» — «Rulings on the gaps» (1)–(6), (8) skipped (needs a key), (7) ownership ruled: the work is this builder's.
Evidence of S5: `S/ml2s5/` (rp1 = the official replay; measure.txt = S5's table). Base replay on THIS base: `S/ml2gaps/rp0`.

## Plan
1. (1) TK/DATE fold compares the FULL value: a range fix = its pair (contract x5 `retract[].fix_range {lo, hi}`); a time fix = day + hour.
2. (2) DATE: a quiet hold keeps its own src_msg + span (a `Hold` event, `context.open.held`); the completing plan / deadline of a later
   message names it by `held_id` (x5); its spans are checked against the held item's own words, `when` against her new message.
3. (3a) ST: same-message corrections that precede a calc in writing order (span position) apply before the calc is checked.
   (3b) V50 readings add the carried scale of the operands (closed-class grammar: the scale of the operand's last written group);
   the STORED result is the exact matching reading. (3c) ✗ lines projected into the ST diff (both sides).
4. (4) `calc.replaces`: the replaced line keeps its own record (marked `replacedBy`); what was computed from it is stale.
5. (5) FC: x5 `fcast[].outcome {span, verdict}` — a forecast told with its outcome is booked settled at once; span verified.
6. (6) STAGE: classifier rule + §7.4 gate text: the gate compares routing (🧭 stage), not the coach's progress event.
7. Recorded outputs refilled for x5 (`ml2_rec.js capture` + `fix`, `by: runner-opus`); replay of the 14 runs; before ⇒ after tables;
   per-case proof of the 6 false ✗; harmful before ⇒ after.
8. Gates, docs (WORKLOG / PROGRESS / HANDBOOK §12 next free numbers, design §4.1 / §7.4, AUDIT_LOG, experiences `## Update`).

## Where we are
- base built: bundle lla.085fffe785.js; ml2 node tests on the base all NO ERRORS. Base replay `S/ml2gaps/rp0` (LLA_FX_DIR r33_tour,
  LLA_FILE = base build) reclassified with the BASE classifier (`S/ml2gaps/base_tree`) = S5's table exactly (measure_base.txt).
- DONE 2f6e857c + cd376c70 — code + red-first tests (red logs S/ml2gaps/red_*.log): V50 carried / carryReadings / rangeOk / held spans;
  EV49 x5 (Hold, held_id, fix_range, day + hour, writing order, carried scale, replaced lines kept, fcast.outcome); schema x5; a52
  context + ✗ projection; a46 marks; classifier (COACHEV-STAGE gate outside, UNCERTAIN-HOLD resolved, ST-WRONG-*).
- DONE d0b30407 — coordinator item: base test_ml2_replay red [events D_s31/D_s32] = ONLY the stprep derive edge on Result+calc_id
  (6 events: A_s08 ×2, D_s31 ×3, D_s32 ×1; browser replay of the base and the node refresh agree, 198/198 records equal after refresh);
  `ml2_rec.js refresh` (events only, `evv` stamp), refreshed fixtures; test names a stale recording. Base test on refreshed fixtures:
  S/base_full (git archive of ae6247f9 + refreshed fixtures) running ⇒ S/ml2gaps/base_full_replay.log.
- a49: a corrected datum's value_span follows her fix (A_s04 t27 carried scale needs «۱۲ میلیارد»); re-capture cap2 running.

## Next step
- cap2 done ⇒ `ml2_rec.js fix` (restore DIFF.json, then BLESS after reading), check, replay rp1 + measure; per-case proof; gates; docs.
