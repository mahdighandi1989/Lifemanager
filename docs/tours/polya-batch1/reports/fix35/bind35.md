# bind35 — round-35 fixer: binding answers/records to the right plan, problem, tool, record

## ▶ RESUME
- Worktree `S/wt_bind35`, branch `fix35-bind35`, base 804c44bf (work-branch head; code = a94f8a8b). Commit locally only, never push.
- Scratch: `S/bind35/` — `base.html` (base build), `final.html` (build of 8d34a33a src), `BASE/` (base dumps of the 16 packed r34 runs), `tools/diag.js` (+ `done.js`, `ca.js`, `ret.js`, `hn.js`, `sw.js`, `a33.js`: replay to step N and read state), `trace.html` (base + stack traces).
- DONE: fixtures + `tests/r34_pack.js`; src fixes for 11 ids (commits 53653623…b750971c); test `tests/test_tour1_r35_bind35.js`; docs WL202/PR199/§12 137 (next free; brief said 204/201/139) + AUDIT_LOG + REMOVAL_CANDIDATES + experience (8d34a33a); docs gate 14 passed; `build.py --check` in sync.
- RUNNING: full test on final.html (`t35_fin_a.log`, `t35_fin_b.log`).
- Next: red-first run of the same test on base.html; NEW dumps of the 16 runs on final.html (`tour1_r31_fullreplay.js dump --out S/bind35/NEW`) + diff vs BASE + classify; regressions bind_oracle, r33_fcast/take/stale/bigint, r34_disp, r32_corr; question counts; hand-back.
- Disk is nearly full (shared, ~100 MB free): keep at most one extra build copy.

## Ids
C31-25, C33-17, B34·D12, B34·D14, R34-D-1, R34-D-15, R34-D-17, A34-28, A34-31, A34-26, A34-24, R34-D-10, B34·D3 / C34-8.
