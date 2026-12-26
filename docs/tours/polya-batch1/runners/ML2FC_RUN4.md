# ML2FC_RUN4 — live FC mini-tour run 4 (switch ON, b5 + b6 + b7 flags) (worker brief)

Same as runners/ML2FC_RUN3.md except:
- Page: branch `ml2-b7` 3cfcfd66. Worktree /tmp/claude-0/s/967059300564/scratchpad/wt_ml2fc_run4; branch `ml2fc-run4` from ml2-b7; run dirs S/ml2fc_run4/<sid>.
- NEW flags = run 3's 21 flags + ML2_FCTOL3, ML2_A13B, ML2_FCASK3, ML2_FCMISS2, ML2_FCBIND, ML2_FCHOLD, ML2_FCHELD2 (OLD_FC_COACH stays OFF). Node fetch needs NODE_USE_ENV_PROXY=1.
- Her turns replayed from run 3 (her text unchanged; s31 t10/t11 resend kept). Where the page now asks a question her recorded next turn does not answer, do NOT invent an answer for her: keep her recorded turns and record the gap in new_replies.md. Coach: reuse run 3's coach prose where still true for the page's lines, else a fresh coach reply in the coach's role (record each in new_replies.md).
- Phase 1: run all 12, save outputs, write code-blind transcripts S/ml2fc4/blind/<sid>.json (her + coach only, page lines removed, `{t, role, at, text}`); push; hand back «PHASE 1 DONE». Do not score.
- Phase 2 (on the coordinator's message with the seal hash of branch `ml2fc-label4`): fetch sealed labels read-only, score per ML2FC_TOUR §4 + ruling_b5 (+ addendum) + ruling_run2 + ruling_run3; two need maps; write reports/ml2fc/run4.md (+ run4_card.md); hand back.
- Loop guard (ruling_run3): report total PASS and deep PASS explicitly vs run 3 (7/12, deep 2/7). Report real tokens (scored and incl. discarded).
Everything else as RUN3/RUN2.
