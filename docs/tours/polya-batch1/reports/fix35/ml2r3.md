# ml2r3 — RESUME card (third real-model confirmation run for FC; no code changes)

Brief: `docs/tours/polya-batch1/runners/ML2R3.md` (on claude/life-program-flow-diagram-q37jvr 08dd0c1e). Ruling 5 of
`reports/fix35/ml2b4_rulings.md`: runs 2 and 3 on unchanged ml2-b4 496e5d7c form the pair. Branch `ml2-r3` from 496e5d7c,
worktree `S/wt_ml2r3` (S = /tmp/claude-0/s/967059300564/scratchpad). Scratch `S/r3/`. No source file is changed.

## Steps
1. DONE — read the brief, the rulings, the b4 hand-back and resume card (same commands, model gemini-3.5-flash, rpm 60, par 8).
2. RUNNING — `S/r3/runs.sh` (log `S/r3/runs.log`; resumable: re-run it, recorded ids are skipped) ⇒
   `apps/learning-architecture/tests/ml2_eval/recorded/gemini-3.5-flash.r34b4c` (465) then `.b4c` (986). Started 2026-12-24T14:32Z.
3. TODO — score + classify with the b4 tools (`ml2b4_tools/score.js`, `classify.js --flags fc|off --labels primary|pre35`, `fam.js`),
   read every FC harmful item by hand, closed-question counts on/off, tokens.
4. TODO — report `ml2r3_report.md` + tables `ml2r3_out/`, push ml2-r3, hand back.

## State
Next step: wait for the run; if interrupted, re-run `S/r3/runs.sh` (it resumes).
