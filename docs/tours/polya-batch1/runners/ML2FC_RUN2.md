# ML2FC_RUN2 — live FC mini-tour re-run with the switch ON (worker brief)

Read: runners/ML2FC_TOUR.md, ML2FC_RUN.md, reports/ml2fc/run.md, ml2b5_handback.md, ruling_b5.md, apps/learning-architecture/AGENTS.md.
Page: branch `ml2-b5` 269c6335. Worktree /tmp/claude-0/s/967059300564/scratchpad/wt_ml2fc_run2; branch `ml2fc-run2` from ml2-b5. Reuse the
run-1 harness (kit/ml2fc/run/ tools on ml2fc-run, `tools/h.js`, `start.sh`, `stop.sh`); run dirs /tmp/claude-0/s/967059300564/scratchpad/ml2fc_run2/<sid>.
NEW flags: ML2, ML2_SHADOW, ML2_LIVE, ML2_FC, ML2_A11, ML2_A13, ML2_FCKEEP, ML2_FCDUE, ML2_FCSURE, ML2_FCCAL, ML2_FCASK, ML2_FCTOL,
ML2_FCOMIT, ML2_FCEV (+ X48.GUIDE_B5 as the hand-back says). BASE = run-1's BASE (page as today) — reuse run 1's BASE numbers.
Her and coach turns: replay run 1's her turns and coach replies (kit/ml2fc/run/<sid>/transcript.json, ai_replies) so the two runs are comparable;
where the page's own lines now differ so much that a recorded coach reply would be false, write a new coach reply in the coach's role and record it.
Real gemini-3.5-flash as the extractor through the page's HOST.ai path via the proxy; scripts send the dummy `proxy-injects-the-key`; never
read/echo/write the key. Real tokens only (usageMetadata).
LABELS: you do NOT label. A separate code-blind labeller writes kit/ml2fc/run2/labels/ on branch `ml2fc-label2`. You may run all 12 scenarios
first, but you must NOT open the labels until their seal commit (message «sealed code-blind labels for run2») is on origin; then fetch them
read-only, score every turn against them, and judge with the two need maps. Do not edit the labels; record any disagreement as such.
Pass bar (ML2FC_TOUR §4), per ruling_b5: 0 FC defects; page questions per scenario ≤ BASE unless every extra ask is labelled as needed; ml2rec 0 bad;
0 unexplained. Watch: dB3 asks, s01 f2, pwC2 t3 claim span (ruling_b5 §3), the 🎯 page reading the store (screenshot each scenario end).
Output: reports/ml2fc/run2.md (per scenario PASS/FAIL, per turn label vs NEW, need maps, questions NEW/BASE, tokens) + card reports/ml2fc/run2_card.md
pushed after every scenario. One harness at a time; kill only your own PIDs (TERM then KILL). df first (floor 3 GB).
Commits `type(scope): summary`, no trailers. Never force-push. No owner e-mail; secret scan before every commit.
