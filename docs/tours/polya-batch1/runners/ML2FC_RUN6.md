# ML2FC_RUN6: live FC mini-tour, run 6 (switch ON, b5..b10 flags) (worker brief)

This brief is the same as runners/ML2FC_RUN5.md, which follows RUN4 and RUN3, except for the points below.

## Page
- Branch `ml2-b10` 1f3b015d.
- Worktree: /tmp/claude-0/s/967059300564/scratchpad/wt_ml2fc_run6.
- Branch `ml2fc-run6` from ml2-b10.
- Run dirs: S/ml2fc_run6/<sid>.

## Flags
- NEW flags = the **36-flag run-6 set** in reports/ml2fc/ml2b10_handback.md §Flags. That is run 5's 33 plus `ML2_A13D`, `ML2_FCHELDV` and `ML2_FCSUBJ`.
- `OLD_FC_COACH` stays OFF.
- Node fetch needs `NODE_USE_ENV_PROXY=1`.

## Her turns and the coach
- Her turns are replayed from run 5. Her text is unchanged, and the s31 t10/t11 resend is kept.
- If the page now asks a question that her recorded next turn does not answer, do NOT invent an answer for her. Keep her recorded turns and record the gap in new_replies.md.
- For the coach, reuse run 5's coach prose where it is still true for the page's lines. Otherwise write a fresh coach reply in the coach's role, and record each one in new_replies.md.

## Phase 1
1. Run all 12 scenarios and save the outputs.
2. Write code-blind transcripts to S/ml2fc6/blind/<sid>.json: her turns and coach turns only, page lines removed, in the form `{t, role, at, text}`.
3. Push, and hand back «PHASE 1 DONE».

Do not score in phase 1.

## Phase 2
Phase 2 starts when the coordinator sends you the seal hash of branch `ml2fc-label6`.
1. Fetch the sealed labels read-only.
2. Score per ML2FC_TOUR §4 plus all rulings: ruling_b5 (with its addendum), ruling_run2, ruling_run3, ruling_run4, ruling_b8 and ruling_run5. Use the two need maps.
3. Write reports/ml2fc/run6.md and run6_card.md, then hand back.

## Loop guard (ruling_run5)
- Report total PASS and deep PASS explicitly, compared with run 5 (11/12, deep 6/7).
- Run 6 must reach 12/12 and 7/7 with zero defects. Otherwise the FC line stops.
- Report real tokens, both for scored samples and including discarded ones.

Everything else is as in RUN3/RUN2.
