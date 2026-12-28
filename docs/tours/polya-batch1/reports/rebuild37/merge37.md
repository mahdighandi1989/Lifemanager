# merge37 — the rebuild families merged (brief runners/MERGE37.md)

## ▶ RESUME
- **PAUSED 2026-12-28 (owner's order), safe point.** Branch `merge37`, head = the commit that carries this card (stage 2b code = merge 12aca9ec; final bundle lla.8246c45fc7.js). Everything is pushed; nothing in flight; no build output committed.
- **Stage 2b DONE** (dossier37d/e merged; suites engine37 NO ERRORS 41 checks / kind-O 3, date37 7/35 · 0/72, dossier 2/87 · 0/54 · 0/11; pass-B 66/66; docs gate 14; replay 0 unexplained, 28 INTERACTION C_pwC1; questions 255 ⇒ 255; pairs 366 ⇒ 364) — see «Stage 2b» below.
- **Repo-wide gate pre-run on 8d43eb2a (S/wt_merge37):**
  - `cd frontend && npm install && npm run build`: **green** (exit 0; only the >500 kB chunk warning). Same on origin/main 375bab15 (exit 0). The build rewrote the tracked `frontend/dist/index.html`; it was restored, not committed.
  - `python -m pytest tests/ -q` (venv): **61 failed, 2214 passed** in 2 h 35 m. Every failure is one parametrized case of `tests/test_learning_architecture_graph_browser.py` (each page `test*.js` judged by exit code, pool 4, `LLA_BROWSER_TIMEOUT` default 900 s); all other repo tests pass.
    - 17 timed out at 900 s (long tour suites that need `LLA_BROWSER_TIMEOUT=3600` and are green in pass-B): test_tour1_r31_forecast_replay, test_tour1_r32_ask, test_tour1_r32_corr, test_tour1_r32_dates, test_tour1_r33_stale, test_tour1_r33_take, test_tour1_r34_disp, test_tour1_r35_bind35, test_tour1_r35_stale35, test_tour1_r35_take, test_tour1_r36_bind36, test_tour1_r36_date36, test_tour1_r36_fix36b, test_tour1_r36_take36, test_tour1_r37_date37, test_tour1_r37_dossier37, test_tour1_r37_engine37.
    - 44 exited 1: test_assist_proposals_budget, test_fixes_1015b, test_tour1_r11_coach, test_tour1_r12_coach, test_tour1_r16_coach, test_tour1_r17_coach, test_tour1_r18_coach, test_tour1_r19_coach, test_tour1_r21_coach, test_tour1_r21_live, test_tour1_r23_ageclass, test_tour1_r23_today, test_tour1_r24_today, test_tour1_r25_classify, test_tour1_r25_loop, test_tour1_r25_today, test_tour1_r26_classify, test_tour1_r26_loop, test_tour1_r26_story, test_tour1_r26_story_bank, test_tour1_r26_today, test_tour1_r27_loop, test_tour1_r27_story, test_tour1_r27_story_bank, test_tour1_r27b_history, test_tour1_r28_dates, test_tour1_r28_dates_replay, test_tour1_r28_forecast, test_tour1_r28_forecast_bank, test_tour1_r28_forecast_replay, test_tour1_r28_story, test_tour1_r28_story_bank, test_tour1_r28_surface, test_tour1_r29_dates, test_tour1_r29_forecast, test_tour1_r29_forecast_bank, test_tour1_r29_forecast_replay, test_tour1_r29_surface, test_tour1_r30_dates, test_tour1_r30_forecast, test_tour1_r30_forecast_replay, test_tour1_r30_surface_replay, test_tour1_r31_forecast, test_tour1_r31_surface_replay. Several are green in pass-B with the round's own runner (e.g. r26_today, r28_dates, r27b_history/r28_story/r28_story_bank are the known base reds); r11–r21 coach tests fail on a module load inside the pytest sandbox. test_tour1_r37_dossier37.js exits 1 by design (2 instances still defective).
    - **Comparison with origin/main: NOT FINISHED — re-run.** 42 of the 61 files exist on main; the main subset run (`pytest tests/test_learning_architecture_graph_browser.py -k …`, same settings) was killed at the pause before it reported. Raw logs: S/m37/pytest.log, S/m37/failed_cls.txt (name ⇒ exit), S/m37/npm_build*.log.
- **NEXT:** (1) re-run the main comparison for the 42 files (or the whole gate on main) and classify each merge37 failure as also-on-main / new; (2) stage 2c — merge engine37c when its agent hands back, then the same stage checks as 2b.

- **DONE — handed back 2026-12-27.** Branch `merge37`, code = 0cdc1cc7 (merged bundle lla.c2e459333a.js, build S/m37/merged.html); later commits are test-check notes (INTERACTIONs) and docs. Nothing in flight. engine37b is not merged (later small step).
- Page tests on the merged build (S/m37/pb, 76 = 3 suites + pass-B 66 + 7 dossier page tests): pass-B 66/66 (test_live_problem red once under load — a 30 s locator timeout — and green on 3 re-runs, also green on each tip); dossier extras: r19b_live, r24_story, r28_story_replay, r29_story green; r27b_history #200, r28_story C95_step_and_fc / C95_label_undo, r28_story_bank B191 red — exactly the set red on the base build too (dossier37 hand-back) ⇒ no new red. Docs gate 14 passed, build --check in sync.

- DONE step 1: merged origin/rb37-date37b 7606631b (44bdabce) and origin/rb37-engine37 c19520f8 (0cdc1cc7); normal merges. build.py list = base list + `a50_engine37.js` right after a26 (a50_date37, a52_dossier37 after a47). APP.E37 / APP.D37 / APP.DS37 and flags RB37_ENGINE37_OLD / RB37_DATE37_OLD / RB37_DOSSIER37_OLD distinct; no ML2 name in src/app. Bundles rebuilt by build.py (bundle lla.c2e459333a.js). Docs: date37b ⇒ WORKLOG 215 / PROGRESS 212 / §12 150, engine37 ⇒ 216 / 213 / 151 (engine37's WORKLOG heading and PROGRESS row date set to 2026-12-27, the merge day, because the ledger gate needs non-decreasing dates). r36_pack.js: engine37's code (round35 attachment fallback) with date37's header. AUDIT_LOG / REMOVAL_CANDIDATES unioned. Docs gate 14 passed, build --check in sync.
- Step 2 (merged build S/m37/merged.html): suites — engine37 NO ERRORS 28/28 (kind-O open 4, as handed back); date37 7/35 · 0/72; dossier37 2/56 · 0/52 · flag sides 0/10 · changed 1/1 (the 57th instance «A34-8/C35-1 s02: 📜 plan rows show the day her open ask holds» is generated only when s02 ends with an open plan ask — after date37b's A33-7 fix none is left, so it does not arise). Three suite checks were INTERACTIONS and were re-stated, each committed with a merge37 note: engine37 [F] A36-4 flag side (old engine path now shows dossier37's row label «حسابِ تو»), dossier37 L s06 (engine37's A36-4 fix: p15 no longer lands «۷ ⇐ ۸»; the landed pair is p16's), date37 L C31-47~nothing-moved-line (engine37's A35-4 fix lands that correction beside the 🎯 evidence). Pass-B + dossier page tests running in S/m37/pb (5 lanes).
- Step 3 running: S/m37/NEW112 (merged) and S/m37/BASEtoday (ceb2d851, md5 8c638b97 = the known base).

## Whole-tour r31 replay (step 3)
- NEW `S/m37/NEW112` = merged build (S/m37/merged.html, bundle lla.c2e459333a.js); BASE `S/m37/BASEtoday` = fresh dump of ceb2d851 (base.html md5 8c638b97 = the base all three families used). Files: `S/m37/diff.md` / `diff.json` (NONREPRO excluded), `diff_all.md` (no exclusion: 3647 changed), `diff_runs.md` (per run × class), `q.json`, attribution `S/m37/attr.py`, `inter.py`, `final_cls.json`.
- `{"runs":112,"turns":8281,"changed":3494,"excluded":199}`. Attribution: each changed turn was looked up in each tip's own diff against the same BASEtoday — engine37 `S/rb37e/NEW112` (165 changed), dossier37c `S/rb37d/NC` (3459; this tip already carries date37), date37b `S/date37b/N5` (385) — and in a second dump of the same base build (`S/fix36b/NEW112`, 28 changed = environment).

| class | turns | how |
|---|---|---|
| dossier37 (merged = dossier37c tip, all fields) | 2953 | |
| date37 (merged = dossier37c tip; the date37b tip changes the same turn the same way) | 378 | date37 is inside dossier37c; date37b's own delta over date37 is environment only (date37b hand-back) |
| engine37 (merged = engine37 tip) | 35 | |
| **INTERACTION engine37 × dossier37** | **118** | a field equal to neither tip: dossier37's 📜 row / route layout carrying engine37's value (the verb clitic stripped from her quoted value — «۱۴ متره» ⇒ «۱۴ متر», «۱۴۰ ساعته» ⇒ «۱۴۰ ساعت», «۲۸ دقیقه‌ست» ⇒ «۲۸ دقیقه», «۱۵ تان» ⇒ «۱۵» — and engine37's arith ✓); messages (`r.m`/`d.msg`) = engine37 tip. Checked line by line (every extra line is either in the engine37 tip or equals the dossier37c line with the clitic stripped) |
| dossier37 + environment | 8 | same-second record order / page URL in `r.e` (A_s05 ×3, A_tA1, C_tC1, C_tC1t, D_tD2 ×2) |
| environment (order only) | 2 | C_s29 #105, D_arD2 #12 (`r.e` lines = base, reordered; D_arD2 `r.x` = dossier37c) |
| unexplained | **0** | |

INTERACTION turns (118): C_aC3 17 (#99–115), C_oC1 34 (#31–64), C_s23 27 (#165–191), D_pwD1 40 (#6–45) — full list in `S/m37/diff_runs.md`. None is a defect: both modules do what their hand-backs say on the same turn (dossier's row, engine's value).
- Closed questions (qcount, `S/m37/q.json`): **257 ⇒ 255** (A_s03 4 ⇒ 3, D_aD2 4 ⇒ 3 — both date37's; none added).

## Stage 2 (2026-12-28; rulings ruling_engine37b.md, ruling_filter37s1.md)
### ▶ RESUME (stage 2)
- DONE: merged origin/rb37-engine37b 680c96a2 (code 90ecbbfc) onto 73ae11d3 ⇒ 3f288fa7 (normal merge; src a27/a38/a45/a50_engine37 auto-merged; docs: engine37b ⇒ WORKLOG 217 / PROGRESS 214 / §12 152; bundles rebuilt lla.065eb8a7d6.js; docs gate 14, --check in sync).
- RUNNING: whole-tour dump of this intermediate tree (S/m37/merged_e37b.html ⇒ S/m37/N_e37b) to separate engine37b's turns from dossier37d's later.
- DONE stage 2a (engine37b): see «Stage 2a» below — suites at the briefed numbers, pass-B 66/66, replay 0 unexplained / 0 INTERACTION.
- DONE: merged origin/rb37-dossier37d 755dc828 (code e00abd1d) ⇒ 12aca9ec (docs: dossier37d 218/215/153, dossier37e 219/216/154; bundle lla.8246c45fc7.js; docs gate 14 passed on the merged tree, --check in sync). DONE stage 2b — see below. then on the final tree: three suites, pass-B 66, docs gate, full r31 replay vs S/m37/NEW112, qcount.

### Stage 2a — engine37b on merge37 (tree 3f288fa7, build S/m37/merged_e37b.html, bundle lla.065eb8a7d6.js)
- Suites: engine37 **NO ERRORS (40 checks)**, kind-O open **3**; date37 **7/35 · 0/72**; dossier37 **2/56 · 0/52** · flag sides 0/10 · changed 1/1 (= stage 1; dossier37d not merged yet).
- Whole-tour r31 dump S/m37/N_e37b vs the stage-1 merged dump S/m37/NEW112 (NONREPRO excluded): `{"changed":123}` (S/m37/s2e_diff.md/.json). Attribution against engine37b's own delta (S/rb37e/g/diff.json = engine37 ⇒ engine37b tip):
  | class | turns |
  |---|---|
  | engine37b intended (E9: a number only on a verified written relation) — C_pwC1 28, A_s07 3, D_tD1 74 | 105 (= engine37b's own 105) |
  | environment also in engine37b's own delta (page path A_tA1, C_tC1, C_tC1t; equal-timestamp row order D_arD2) | 4 |
  | environment — same-second order (C_s23 4, C_s29 1, D_tD2 5, D_s31 4: the «۳ پیش‌بینی» row shows 2 of 3 equal-time forecasts in another order) | 14 |
  | INTERACTION engine37b × others | 0 |
  | unexplained | 0 |
- Closed questions N_e37b vs NEW112: 255 ⇒ 255.
- Pass-B 66 on this tree: **66/66 rc 0** (S/m37/pb2/status.txt).

### Stage 2b — dossier37d/e on merge37 (merge 12aca9ec of origin/rb37-dossier37d 755dc828, code e00abd1d; final build S/m37/final.html, bundle lla.8246c45fc7.js)
- Docs: dossier37d ⇒ WORKLOG 218 / PROGRESS 215 / §12 153, dossier37e ⇒ 219 / 216 / 154 (after engine37b 217/214/152). **Docs gate on the merged tree: 14 passed**; `build.py --check` in sync.
- Suites on the final tree: engine37 **NO ERRORS (41 checks)** — the 40 plus dossier37d's second exact A36-4 flag check (engine flag alone ⇒ «حسابِ تو: «۷»», both flags ⇒ «شرط به حرفِ خودت: «۷»»), kind-O open 3; date37 **7/35 · 0/72**; dossier37 **2/87 · 0/54 · 0/11** (changed 1/1).
- Pass-B **66/66**: test_tour1_r24_correction red once in a lane under load (26 s run) and NO ERRORS on re-run on the same build; all others exit 0 (S/m37/pb3/status.txt).
- Whole-tour r31 dump S/m37/N_final vs S/m37/N_e37b (NONREPRO excluded): `{"changed":780}` (S/m37/s2d_diff.md/.json). Attribution against the dossier deltas S/rb37f/ND vs NEW112 (dossier37d, 735) and NE vs ND (dossier37e, 91) (`S/m37/attr2b.py`):
  | class | turns |
  |---|---|
  | dossier37d (merged = dossier tip on every field) | 665 |
  | dossier37e (merged = dossier tip on every field) | 79 |
  | **INTERACTION dossier37d × engine37b** — C_pwC1 #85–112 (28): dossier37d's 📜 rows/route with engine37b's E9 result (no number on an unverified relation); every merged line is a line of one of the two tips | **28** |
  | dossier37d/e + environment (page URL: A_tA1 #63, C_tC1 #85, C_tC1t #85; same-second order: C_s29 #105, D_s31 ×4) | 8 |
  | unexplained | **0** |
- Closed questions N_e37b ⇒ N_final: **255 ⇒ 255**. Correction pairs (S/m37/pairs.js = dossier37d's pairs.js): **366 ⇒ 364** (A_s01 t243 «۱۸ میلیون» ⇐ «۲۱۶ هزار», t362 «۱۹ میلیون» ⇐ «۱۸ میلیون»: both new values were already pairs in the same run — the same 2 dossier37d reported). 📜 heads with a pair: 149, bare-unit heads **0** (bareheads.js).

