# ml2b5 — RESUME card (ML2B5: fix the FC defects of the live mini-tour and build the switch)

Brief: `docs/tours/polya-batch1/runners/ML2B5.md` (coordinator branch c2c2404f). Branch `ml2-b5` from `ml2fc-run` b5bf8567; worktree
`S/wt_ml2b5` (S = /tmp/claude-0/s/967059300564/scratchpad), scratch `S/b5/`. Flags OFF by default, every change two-sided, red-first.

## Steps
1. DONE — read the brief, run.md, ruling.md, ML2FC_TOUR.md, ML2B4.md, design §3/§4.1/§7, AGENTS.md, take36's fcEv36 (origin/merge36, not merged).
2. DONE — `SH.step` (a52: the verifier ⇒ log ⇒ fold ⇒ Q51 of one extraction, pure refactor, the live turn calls it) and
   `tests/ml2_fc_replay.js` (node replay of the 121 recorded turns through SH.context + SH.rebase + SH.step). With the run's NEW flags it
   reproduces run.md exactly: FC asks 7 (oA1 1, s31 1, s32 1, dB3 4); calibration = hand count in s31, s28, s32, nB1, pwC2; the 14 defects.

3. DONE 8c40ae60 — items 1–7 behind their own flags (EV49.FLAGS / APP.Q31, OFF): ML2_FCDUE, ML2_FCSURE, ML2_FCCAL, ML2_FCASK, ML2_FCTOL,
   ML2_FCOMIT, ML2_FCEV (+ X48 boundary lines behind FCSURE / FCOMIT). tests/test_ml2_b5.js 47 checks, 28 red on b5bf8567 (LLA_SRC), NO ERRORS now.
   The switch code (item 8) is in the same commit behind APP.Q31.ML2_FC: OLD_FC_BOOK/VERDICT/READ/NEWS/ASK/STATE guards (a27, a41, a47),
   STATE_X_NOFC (a27), SH.applyFC / syncFC / heldFC / fcLines (a52), PR.fcNews (a41, the words), the 🎯 renderer reading the store (a31).

## Next
Page test of the switch (tests/test_ml2_fcswitch.js), the page ML2 tests + r31 full replay with flags off, the 121-turn replay table,
a real-model probe of the model-dependent defect turns, docs, hand-back.
