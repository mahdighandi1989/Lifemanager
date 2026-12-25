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

4. DONE — the switch page test `tests/test_ml2_fcswitch.js` (19; 12 red on the base build), held-forecast completion (FCOMIT), real-model
   probe of 21 defect turns (`kit/ml2fc/probe_b5`, tool `ml2b5_tools/probe.js`, 52 calls / 310 382 tokens in all), replay table
   (`ml2b5_tools/table.js` ⇒ `ml2b5_table.json`; b5p 31/1/0, FC questions 4 vs BASE 13, dB3 2 vs 1), changed turns (`changes.js`, 23, 0 unexplained).
5. DONE 02ed17c5 — docs: WORKLOG (218), PROGRESS 215, HANDBOOK §12 153, design §4.1 «ml2-b5», REMOVAL_CANDIDATES (OLD_FC_*), AUDIT_LOG, experiences.
   Docs gate 14 passed; build --check in sync. Node ML2 tests all NO ERRORS; ml2_rec check 663/0; kit 121 + probes 21 validate (0 bad).
6. Page tests DONE on the final build: fcswitch 19, shadow 76, coachctx 41, replay 88 — all NO ERRORS.
   DONE — the r31 full replay flags off: 0 unexplained (B_s19 9 turns = base-vs-base nondeterminism; D_arD2 t12 = load flake, identical
   when rerun alone); reports in `ml2b5_fullreplay/`. Was: the r31 full replay flags off (a first pass was thrown away: its base build lacked docs/supervisor/ownership.json, which build.py
   bundles, so A_tA1 / B_tB1* / C_pC2 … differed for that reason; the base is rebuilt with it as `S/b5/basedist/`), base b5bf8567 vs
   ml2-b5, batches of 24 (`S/b5/fr/run.sh`, progress `S/b5/fr/progress.txt`, diffs `S/b5/fr/diff_<n>.md`). Resumable: re-run run.sh (done batches skipped).

## Next
## State: DONE — handed back (`ml2b5_handback.md`). Next = coordinator: the FC live re-run (separate labeller) with the switch set.
