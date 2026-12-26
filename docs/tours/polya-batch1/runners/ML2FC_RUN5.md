# ML2FC_RUN5 — live FC mini-tour run 5 (switch ON, b5..b9 flags) (worker brief)

Same as runners/ML2FC_RUN4.md (and RUN3) except:
- Page: branch `ml2-b9` da9ceb1c. Worktree /tmp/claude-0/s/967059300564/scratchpad/wt_ml2fc_run5; branch `ml2fc-run5` from ml2-b9; run dirs S/ml2fc_run5/<sid>.
- NEW flags = the 33-flag run-5 set in reports/ml2fc/ml2b9_handback.md (run 4's 28 + ML2_FCEV2, ML2_FCUPD, ML2_FCREAD3, ML2_A13C, ML2_FCEV3; OLD_FC_COACH stays OFF). Node fetch needs NODE_USE_ENV_PROXY=1.
- Her turns replayed from run 4 (her text unchanged; s31 t10/t11 resend kept). Where the page now asks a question her recorded next turn does not answer, do NOT invent an answer for her: keep her recorded turns and record the gap in new_replies.md. Coach: reuse run 4's coach prose where still true for the page's lines, else a fresh coach reply in the coach's role (record each in new_replies.md).
- Phase 1: run all 12, save outputs, write code-blind transcripts S/ml2fc5/blind/<sid>.json (her + coach only, page lines removed, `{t, role, at, text}`); push; hand back «PHASE 1 DONE». Do not score.
- Phase 2 (on the coordinator's message with the seal hash of branch `ml2fc-label5`): fetch sealed labels read-only, score per ML2FC_TOUR §4 + ruling_b5 (+ addendum) + ruling_run2 + ruling_run3 + ruling_run4 + ruling_b8; two need maps; write reports/ml2fc/run5.md (+ run5_card.md); hand back.
- Loop guard (ruling_run4): report total PASS and deep PASS explicitly vs run 4 (9/12, deep 5/7). Report real tokens (scored and incl. discarded).
Everything else as RUN3/RUN2.
