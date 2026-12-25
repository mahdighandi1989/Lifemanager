# ml2b5 — RESUME card (ML2B5: fix the FC defects of the live mini-tour and build the switch)

Brief: `docs/tours/polya-batch1/runners/ML2B5.md` (coordinator branch c2c2404f). Branch `ml2-b5` from `ml2fc-run` b5bf8567; worktree
`S/wt_ml2b5` (S = /tmp/claude-0/s/967059300564/scratchpad), scratch `S/b5/`. Flags OFF by default, every change two-sided, red-first.

## Steps
1. DONE — read the brief, run.md, ruling.md, ML2FC_TOUR.md, ML2B4.md, design §3/§4.1/§7, AGENTS.md, take36's fcEv36 (origin/merge36, not merged).
2. DONE — `SH.step` (a52: the verifier ⇒ log ⇒ fold ⇒ Q51 of one extraction, pure refactor, the live turn calls it) and
   `tests/ml2_fc_replay.js` (node replay of the 121 recorded turns through SH.context + SH.rebase + SH.step). With the run's NEW flags it
   reproduces run.md exactly: FC asks 7 (oA1 1, s31 1, s32 1, dB3 4); calibration = hand count in s31, s28, s32, nB1, pwC2; the 14 defects.

## Next
Items 1–8 red-first (tests/test_ml2_b5.js), then the replay with the switch on (item 9), gates, docs, hand-back.
