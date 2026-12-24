# ml2b3 — RESUME card (third ML2 builder)

Brief: `docs/tours/polya-batch1/runners/ML2B3.md` (coordinator rulings Q1–Q7, binding). Branch `ml2-b3` (from `ml2-b2` 84723b73), worktree
`S/wt_ml2b3` (S = /tmp/claude-0/s/967059300564/scratchpad). Scratch: `S/b3/`. Pushed after every step. All behind APP.Q31 flags, OFF by default.

## Plan
1 Q1 value answer read as yes/skip (verifier) · 2 Q2' page reopens a solved state when her final answer is retracted · 3 Q3 retract with
neither id nor value ⇒ uncertain · 4 Q4 «X در ساعت/روز/ماه/ثانیه» compound unit · 5 Q5 x6 items held while the problem is uncertain —
all red-first in `tests/test_ml2_b3.js` with look-alikes. 6 real arm: 986 + 465 r34 on b1 contexts AND on re-recorded x6 contexts (Q7).
7 every remaining harmful item read; scores on current labels (+ ruled labels when `ml2_disputed_rulings.md` exists). 8 gates, docs, hand-back.

## Coordinator additions (2026-12-24, binding; reviewer rulings `reports/fix35/ml2_disputed_rulings.md`, fdc88510: 15 KEEP / 31 RELABEL / 1 BOTH)
- Ruled labels = a separate QUARANTINED overlay (current labels never overwritten); scores on BOTH sets side by side.
- A10 (flag, off): an explicit «[اصلاحِ پیامِ قبلی]» edit of her final answer is the take-back + the new answer; Q4d adds no «درست است؟» after it;
  the page books the new answer and verifies it as usual. Red-first.
- A2 (flag, off): a number naming WHICH item the goal is about (problem 4 ⇒ 5) is no go13 parameter ⇒ new goal text from her span. Red-first.
- A4 (flag, off): a day word inside an edit resolves against the edited message's time (context prev[].at); a weekday said on that same
  weekday ⇒ uncertain + one closed question. Red-first.
- A1, A3, A5–A9, A11–A13: labels kept; each proposed sentence goes in design §4.1 as an x7 proposal, NOT implemented.

## Steps
1. DONE — read brief, ml2b2 hand-back + harmful.json, AGENTS.md ML2 parts, the reviewer's rulings.
2. IN PROGRESS — code Q1 (a49 answers: yes/skip on a value kind ⇒ value / held; calendar copula «‌ست» added as CW.cop — reported),
   Q2' (fold: kind ans reopens; EV.solved; state.reopened), Q3 (empty retract held + which, none when the reply asks), Q4 (a50 perin=در),
   Q5 (EV.PROBLEM_BOUND_X6); NO prompt line (the system part had 17 characters left under the 9000 bar).
3. DONE ea926587 — code above + A10 / A2 / A4 behind EV.FLAGS / APP.Q31.ML2_A10 / ML2_A2 / ML2_A4 (OFF): a52 sets msg.edit_of (the page's
   edit marker, as escapes) and prev[].at only with a flag on; a48 X48.context passes them; a50 V.sameWeekday, V.itemNumber (units table
   «label» list), V.asks (TOKENIZER 3rd section = question marks). test_ml2_b3 61/61; on ml2-b2 sources 30 red (every section).
   Node ML2 tests all NO ERRORS; build.py + --check in sync; ml2_rec check 663/0.
4. IN PROGRESS — ruled overlay `tests/ml2_eval/ruled35/overlay.json` (28 relabels in the scored sets + tD1 BOTH; quarantined, no gate reads
   it); `reports/fix35/ml2b3_tools/compare.js` (code b2/b3 × runs × labels). Page tests (replay/shadow/coachctx) running → S/b3/page1.log.
   Real arm: r34 on the RE-RECORDED x6 contexts ⇒ `recorded/gemini-3.5-flash.r34b3/` (running, log S/b3/runr34b3.log); then 986 ⇒ `.b3`
   (the b2 986/465 runs were made BEFORE b2's x6 errata, so the final schema needs its own 986 run).
5. DONE — r34 on the re-recorded x6 contexts ⇒ `recorded/gemini-3.5-flash.r34b3/` (465, 0 malformed, 27 retried; tokens 3 146 491 =
   in 1 665 160 / out 325 231 / thoughts 1 156 100). Scores (b3 code): current labels P 65.7 R 83.9 item-exact 58.8 VW 1037 harmful 73;
   ruled labels harmful 71. Every harmful item read (S/b3/hR34*.json): current 73 = span-boundary 53 + disputed 11 + real 8 + contract
   gap (A6) 1; ruled 71 = 55 + 2 + 13 (incl. 3 A13 duplicate closes) + 1. pwC1 t032: the fix now reads as m³/h (Q4), the store asks
   one question (the t31 datum was stored as «متر مکعب»).
6. DONE — 986 run ⇒ `recorded/gemini-3.5-flash.b3/` (0 malformed, 16 retried; one ECONNRESET stop at 895, resumed — the stopped
   run records nothing it did not finish). Tokens 4 234 048 (in 2 384 982 / out 498 192 / thoughts 1 350 874). Every harmful item
   read: `reports/fix35/ml2b3_harmful.json` (tools `ml2b3_tools/` hclass, foldeff, mkclass, compare, tokens, foldone).
   eval current 113 = SB 77 + DL 21 + real 15; ruled 102 = 84 + 2 + 16. r34 current 73 = 52 + DL 9 + DR 2 + real 8 + gap 1 + A6 1;
   ruled 71 = 54 + DR 2 + real 13 + 1 + 1.
7. DONE — `refresh` written; replay 88 NO ERRORS (a first re-run failed «norm» — two flag-off dumps of r31 A_s01 differed on 2
   turns under merge35's concurrent page tests; re-run green), shadow 76, coachctx 41; node ML2 tests, ml2_rec check 663/0, build --check,
   docs gate 14. Docs: WORKLOG 216, PROGRESS 213, HANDBOOK 151, design §4.1/§6.1, AUDIT_LOG, experiences. Hand-back `ml2b3_handback.md`.

## State: DONE — handed back Replay: 87 + 1 «stale recording» (a49 hash) —
   `ml2_rec.js refresh --dry` changes ONE record: D_s31 t5 «پس جوابم غلط بود» (said, no target, no fix) ⇒ held (Q3), no page question
   (the coach's reply asks). Refresh to be written after shadow/coachctx finish, then replay again.
