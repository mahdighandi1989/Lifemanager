# ML2B9 — FCEV3: an objection that contradicts the recorded outcome is HELD, not booked (worker brief)

Read: reports/ml2fc/ruling_b8.md, ml2b8_handback.md, ruling_run4.md, ML2FC_TOUR.md, sealed labels origin/ml2fc-label4 a73b726c, apps/learning-architecture/AGENTS.md.
Branch `ml2-b9` from `ml2-b8` f49baf3c; worktree /tmp/claude-0/s/967059300564/scratchpad/wt_ml2b9; push only it, after every step. Reuse ml2b8_tools.
Item: under flag `ML2_FCEV3` (off by default), when FCEV2 would book her objection's verdict but that verdict contradicts the outcome numbers already on
record for that forecast (nB1 t4: «شد — یکی از کارتن‌ها شکسته بود» vs 22.49 > 22), the page keeps the old verdict, marks it disputed (reversible on 🎯),
asks no extra card beyond the one allowed «which?»; the coach sees «disputed» in context. No word lists: the contradiction is checked from the row's
recorded numbers vs the verdict, meaning comes from the model. Look-alikes: tD2 t13 «نشد» (consistent ⇒ still booked), an objection with no
recorded numbers (⇒ FCEV2 as is). Red-first; ≥3 real-model samples of nB1 t4 and tD2 t13 (gemini-3.5-flash via proxy, dummy header
`proxy-injects-the-key`, NODE_USE_ENV_PROXY=1; never read/echo/write the key; real tokens). Replay table runs 1–4 with b5..b9 flags (0 wrong,
0 not-allowed, 0 missing); full replay flags off unchanged (base f49baf3c). Gates: test_ml2_*.js NO ERRORS, ml2_rec check 0 bad, build.py + --check,
docs gate 14. Docs: WORKLOG/PROGRESS/HANDBOOK row, AUDIT_LOG, experiences merge. Card reports/ml2fc/ml2b9.md after every step. Commits
`type(scope): summary`, no trailers; never force-push; no e-mail address anywhere; kill only own PIDs; df first (floor 3 GB). No live tour.
Hand-back: FIXED/OPEN with evidence, per-sample results, table, flags (run-5 set), gates, tokens.
