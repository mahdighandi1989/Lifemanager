# RESUME card — ML2FC live mini-tour run (branch `ml2fc-run`) — **DONE**

- Brief: `docs/tours/polya-batch1/runners/ML2FC_RUN.md`; scenarios `kit/ml2fc/SCENARIOS.md` @ ml2fc-design 4a888432.
- Worktree S/wt_ml2fc_run (= ml2-b4 496e5d7c + this run's files); run dirs S/ml2fc_run/<sid> (harness `tools/h.js`, start `tools/start.sh SID 2026-12-29T09:00:00`, stop `tools/stop.sh`).
- All 12 scenarios run, labelled (before `out`), analysed; totals by `tools/agg.js` (`kit/ml2fc/run/agg.json`).
- Result: **3 PASS (s31, s28, nB1) / 9 FAIL** — 14 FC defect turns; questions no rise in total (NEW 7 vs BASE 14 FC; flags-off 7); ml2rec 121/0 bad; 7 auto-unexplained FC diff entries, all classified by hand (4 harmful).
- Verdict: the FC switch is NOT ready. Blockers in `run.md` («What blocks the FC switch»): switch not built; A11 after-due dead on the live path (a52 ctx rows without `due`); verifier / calendar causes; model settles from non-outcome words.
- Next step (coordinator): send to a builder (A11 ctx `due`, FCKEEP due, calendar «هفتهٔ دیگه» / «این ماه», coach-asks suppression, tolerance refusal, a guard for question / «فکر کنم» / premature «شد» verdicts), then re-run this tour.
