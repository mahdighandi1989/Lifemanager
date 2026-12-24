# ml2r3 — RESUME card (third real-model confirmation run for FC; no code changes)

Brief: `docs/tours/polya-batch1/runners/ML2R3.md` (on claude/life-program-flow-diagram-q37jvr 08dd0c1e). Ruling 5 of
`reports/fix35/ml2b4_rulings.md`: runs 2 and 3 on unchanged ml2-b4 496e5d7c form the pair. Branch `ml2-r3` from 496e5d7c,
worktree `S/wt_ml2r3` (S = /tmp/claude-0/s/967059300564/scratchpad). Scratch `S/r3/`. No source file is changed.

## Steps
1. DONE — read the brief, the rulings, the b4 hand-back and resume card (same commands, model gemini-3.5-flash, rpm 60, par 8).
2. DONE — `S/r3/runs.sh` (log `S/r3/runs.log`; resumable: re-run it, recorded ids are skipped) ⇒
   `apps/learning-architecture/tests/ml2_eval/recorded/gemini-3.5-flash.r34b4c` (465) then `.b4c` (986). Started 2026-12-24T14:32Z.
2a. DONE — r34 (465) recorded 14:49Z, 0 malformed; archived `ml2r3_rec/r34b4c.tgz` (the run dir itself stays uncommitted in tests/).
   Tools: copies of `ml2b4_tools` in `S/r3/tools` (lib.js W ⇒ wt_ml2r3; classify.js also reads `S/r3/reads_r3.json`); reproduce
   b4 run 2 exactly (107/118, 72/74, asks 32/31, 47/48). r34 scored (`S/r3/sc_c_r34.json`): fc flags — FC harmful 7 = 6 span-boundary
   (oA1 t13, t20, dB2 t21, dB3 t19, pwC2 t4, t24: same fc_id + outcome) + pwC2 t26 (primary: label artefact A13, as runs 1–2) ⇒ 0 real.
   Flags off: tD2 t14 + t15 recur (real). Reversible: tD2 t16 forecast dropped by the verifier (model wrote «می‌کنند» for «می‌کنن»:
   not an exact span; silent, the coach says both are booked); nB1 t16 the tiles forecast not output (model miss). asks fc 55 vs off 56.
   UNREAD non-FC read (reads_r3.json): pwA1 t4, pwC1 t8, dp2 t8, tD1 t26 (pre35).
3. DONE — 986 recorded 15:09Z (0 malformed, 20 retried), archived `ml2r3_rec/b4c.tgz`; scored, every FC harmful item read
   (eval 5 span-boundary; r34 6 span-boundary + pwC2 t26), non-FC new items read (`ml2r3_out/reads_r3.json`), 0 unread. Old step: score + classify with the b4 tools (`ml2b4_tools/score.js`, `classify.js --flags fc|off --labels primary|pre35`, `fam.js`),
   read every FC harmful item by hand, closed-question counts on/off, tokens.
4. DONE — report `ml2r3_report.md` + tables `ml2r3_out/`, push ml2-r3, hand back.

## State: DONE — `ml2r3_report.md`. Verdict READY: 0 real irreversible FC errors on eval + r34, both label sets (flags fc), runs 2 + 3 on unchanged 496e5d7c.
