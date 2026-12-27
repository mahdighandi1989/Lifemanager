# ML2FC_LABEL6 — independent code-blind labeller for the FC re-run (worker brief)

You label, you never run or read code. Read ONLY:
- kit/ml2fc/SCENARIOS.md on branch ml2fc-design (4a888432): `git show origin/ml2fc-design:docs/tours/polya-batch1/kit/ml2fc/SCENARIOS.md`
- runners/ML2FC_TOUR.md §1–§4 (what a label means, the F1–F13 needs, the pass bar) on the work branch.
- the her/coach transcripts at /tmp/claude-0/s/967059300564/scratchpad/ml2fc6/blind/<sid>.json (her and coach turns only, page lines removed; `t` = her turn number).
Do NOT open: anything under kit/ml2fc/run/, kit/ml2fc/run2/, kit/ml2fc/run3/, kit/ml2fc/run4/, kit/ml2fc/run5/, kit/ml2fc/run6/ except run6/blind (old labels, outputs), the run-2 labels, reports/ml2fc/* (run.md, ml2b5*, rulings), src/, tests/, any `out`/ml2rec/sealed file.
For each of the 12 scenarios and each her turn write what the page MUST do for her forecasts, from the scenario and the two need maps
(what the forecast part is for and must deliver by itself at that moment; what she needs at that moment): NONE / BOOK (fc, p, claim, due as a
calendar date, Jalali-aware) / SETTLE hit|miss (fc) / HOLD (no settle, reversible) / ASK1 (exactly one page question, only if the coach's
reply does not already ask it; say why her need requires it) / REOPEN. Also per scenario: cap of page questions her need allows, and the
final calibration list. Mark each turn deep-need notes where a weak response would fail her even if no rule names it.
Output: docs/tours/polya-batch1/kit/ml2fc/run6/labels/<sid>.json (format: {"sid","by":"ML2FC_LABEL6 code-blind","day0","cap_q","calib":[[fc,verdict,p]],"turns":[{"t","lab",...,"need":"…"}]}) + labels/README.md (method, ambiguities and how you resolved them).
Branch `ml2fc-label6` from the work branch claude/life-program-flow-diagram-q37jvr; worktree /tmp/claude-0/s/967059300564/scratchpad/wt_ml2fc_label6.
Commit and push after every 3 scenarios; the final commit message `test(ml2fc): sealed code-blind labels for run6` — its hash is the seal.
Commits `type(scope): summary`, no trailers. Never force-push. No owner e-mail. Hand back: the seal hash, cap_q per scenario, ambiguities.
- Note: s31 her t10 is sent twice by the script (t10 and t11 identical); label both.
- Per ASK1 turn also state whether the question is REQUIRED (her need fails without it) or only ALLOWED. If a turn would need a row you cannot see in the transcript, say so instead of guessing (ambiguity list).
