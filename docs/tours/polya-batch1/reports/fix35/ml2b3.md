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
   Q5 (EV.PROBLEM_BOUND_X6), prompt lines; tests/test_ml2_b3.js (46/47 green at this point). Next: A10/A2/A4 behind flags.
