# ML2FC_RUN3 — live FC mini-tour run 3 (switch ON, b5 + b6 flags) (worker brief)

Same as runners/ML2FC_RUN2.md except:
- Page: branch `ml2-b6` b6df8e7a. Worktree /tmp/claude-0/s/967059300564/scratchpad/wt_ml2fc_run3; branch `ml2fc-run3` from ml2-b6; run dirs S/ml2fc_run3/<sid>.
- NEW flags = run 2's set + ML2_FCASK2, ML2_FCREAD2, ML2_FCHELD, ML2_FCTOL2, ML2_FCONE, ML2_FCMISS, ML2_FCDUE2 (OLD_FC_COACH stays OFF). Node fetch needs NODE_USE_ENV_PROXY=1 for the proxy.
- Her turns replayed from run 2; coach: reuse run 2's coach prose where it is still true for the page's lines, otherwise write a fresh coach reply in the coach's role (record every one in new_replies.md). No `fcast_verdict` actions are needed (the store decides).
- **Two phases (labels are fresh for THIS run's transcripts):**
  Phase 1: run all 12, save outputs, then write code-blind transcripts S/ml2fc3/blind/<sid>.json = her + coach turns only, page lines removed,
  `{t, role: her|coach, at, text}`; push; hand back «PHASE 1 DONE» with the list. Do not score.
  Phase 2 (on the coordinator's message with the seal hash of branch `ml2fc-label3`): fetch the sealed labels read-only, score per ML2FC_TOUR §4 +
  ruling_b5 (+ addendum: allowed/required) + ruling_run2; two need maps; write reports/ml2fc/run3.md (+ card run3_card.md) and hand back.
- Loop guard (ruling_run2): report deep PASS explicitly.
Everything else (real gemini-3.5-flash via proxy with the dummy header only; never read/echo/write the key; real tokens; one harness at a time;
kill only own PIDs; df floor 3 GB; push after every scenario; no trailers; never force-push; no owner e-mail; secret scan) as RUN2.
