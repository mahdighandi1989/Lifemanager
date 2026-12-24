# merge35 (0550c4c6) — merged-tree filter classification (Pólya tour, r31 whole-tour replay)

**Verdict: 0 UNEXPLAINED, 0 defective INTERACTION. I found no regression in merge35.** No real date leaks into the replay.
The merge fix (M35_TBASK path) changes no turn of the r31 whole tour.

Everything is in `S/f35/` (S = `/tmp/claude-0/s/967059300564/scratchpad`). Scripts and outputs are in `S/f35/cls/`.
Nothing in the repo or in any worktree was edited.

## 0. Builds and dumps (all checked)
- **Builds come from `git archive <commit>` + `build.py`**, in my own directories `S/f35/b_<name>`.
  Each one is byte-identical (md5) to the page the fixer or merger tested:

| build | commit | md5 | equals |
|---|---|---|---|
| base | a94f8a8b | c6013651… | `m35/base.html` = `stale35/base.html` = `bind35/base.html` |
| stale35 tip | 0dbc9c58 | a870dfaf… | `stale35/new13.html` |
| take35 tip | bc49497b | 923748af… | `wt_take35` dist |
| bind35 tip | 4494cc5f | 0bb53d04… | `bind35/final8.html` |
| merge35 | 0550c4c6 | c7e2fb5f… | `m35/new2.html` |

  - take35's base 804c44bf has the same `src/` and `build.py` as a94f8a8b (`git diff` is empty).
- **Merged src = the automatic merges + the one merge fix.**
  - I recomputed `git merge-tree` for each of the three merges (f888950d + stale35 ⇒ +take35 ⇒ +bind35). `src/` is identical to 6a3c667d, 71e630fe and 961bd556.
  - 961bd556 ⇒ 0550c4c6 is only the a27 `retractRun20` hunk: `tbA35`, `cf31`, flag `Q31.M35_TBASK`.
- **Harness**: `tests/tour1_r31_fullreplay.js`, `lla_boot.js` and the r31 fixtures are unchanged from a94f8a8b in all four commits.
- **New dumps** (`--jobs 3`, detached, run from each build's own tree):
  - All 112 runs are valid in every dump.
  - `unmatched` ≠ 0 only in A_s01 and B_tB1z, as in BASEtoday.

| dump | build | dumped (UTC) |
|---|---|---|
| `D_stale35` | 0dbc9c58 | 12-24 17:10–18:30 |
| `D_take35` | bc49497b | 12-24 17:10–18:30 |
| `D_bind35` | 4494cc5f | 12-24 17:10–18:30 |
| `D_M35OFF` | 0550c4c6 with `LLA_Q31=M35_TBASK` | 12-24 18:30–19:50 |

- All three fixers branch from code a94f8a8b, so each fixer's own replay is `m35/BASEtoday` ⇒ `D_<fixer>`.
- The merge fix on its own is `D_M35OFF` ⇒ `m35/NEW112`.
- Each build's dist was deleted after its dump.

## 1. Method (same as merge34_filter)
- The method is `cls/cls2.js`, a copy of the merge34 classifier pointed at the merged tree's harness. Config: `cls/cfg_3.json`, output `cls/out3.json`.
- For every changed (run, turn, field) of BASEtoday ⇒ NEW112 (NONREPRO excluded), each removed or added item must be the same removal or addition at the same place in one fixer's own replay.
- The extra rules are the same as merge34's: chat windows checked against `d.msg`, a `d.sys` count sum, a token check for one line edited by two fixers, probe slices, and item order.
- Hand checks used the helper scripts:
  - `hunks.js` (token hunks);
  - `m3c.js` (character-level three-way merge);
  - `show.js`;
  - `sysdiff.js`: every sys line added or removed per run, for the main diff and for each fixer (`sys_*.txt`);
  - `tv.js` / `firstturn.js` (turn viewer).
- **Fix preservation** (`solo.js` → `solo3.json`): each of the 2,823 single-fixer cells keeps that fixer's own value in merge35, except 12:
  - 8 are the known drift cells A_s05 71/77/83 and D_tD2 11/20/23/25/27, where the fixer's dump drifted from base.
  - 4 are C_s23 133/138/150/159 `r.e`, where two same-minute dossier lines swap places in bind35's dump only.
  - **No fix was lost.**
- **Date drift**: the same build a94f8a8b was dumped on two days (`m34/m34/NEW112` 12-23 vs `m35/BASEtoday` 12-24) and used as an extra "env" pair (`cfg_3d.json`, `cfg_env.json`).

## 2. Counts per class (BASEtoday ⇒ NEW112, NONREPRO excluded: 1,108 turns, 2,968 changed fields, 39 runs)
| class | fields | turns |
|---|---|---|
| EXPLAINED-BY-bind35 | 2,386 | 759 |
| EXPLAINED-BY-stale35 | 224 | 116 |
| EXPLAINED-BY-take35 | 206 | 155 |
| EXPLAINED-BY-merge fix (M35_TBASK) | 0 | 0 |
| INTERACTION (≥ 2 fixers in the turn), all benign | 144 | 73 |
| ENVIRONMENT | 4 | 4 |
| DATE drift | 4 | 1 |
| **UNEXPLAINED** | **0** | **0** |
| **defective INTERACTION** | **0** | **0** |

Item credits: 6,431 exact items, 132 same-line merges, 1 probe slice. By source: bind35 3,885, stale35 1,636, take35 1,042.

- **Order-only fields (138 of them)**: A_tA1 `d.msg`/`r.m`, B_tB1, A_oA1 `r.m`.
  - Each is byte-equal (normalised) to bind35's own value, so it is EXPLAINED-BY-bind35.
  - Example, A_tA1 67: bind35's ⚠️ «پاسخِ آمده زیرِ برگهٔ #۱۰۲ … جواب نداد» line now comes after the coach's reply instead of before it. This is A34-31: the page no longer applies her «نه» before the model speaks.
- **ENVIRONMENT (4)**:
  - A_tA1 63, C_tC1 85 and C_tC1t 85 `r.e`: the only leftover hunk is the page path (`base.html` vs `new2.html`).
  - D_arD2 12 `r.e`: two items with the same date (22 آبان) swap places in NEW112 only. I replayed D_arD2 three more times on the merged build (md5 c7e2fb5f): all three give the base order. So this is nondeterministic.
- **DATE (B_s19 72/78/82/89 `r.e`)**: which pending 🎯 reminders are listed (REM/DL due 12-20 / 12-22 / 12-30). The three values swap between two dumps of the same build (BASEtoday vs `m34/NEW112`) and between my three fixer dumps. This is the same class merge34 found.
  - B_s19 93/98/104 `r.e` carry that drift plus take35's `t1` field on `coachRetr`, so they are take35.

## 3. The merge fix in the r31 tour
- `D_M35OFF` ⇒ NEW112 changes 15 turns with NONREPRO excluded (`cls/off_new.md`, `out_off.json`). All 15 are environment or proven-nondeterministic:
  - page path: A_tA1 63, C_tC1 85, C_tC1t 85;
  - D_tD2 11/20/23/25/27: the drift pair;
  - D_s31 39/45/46/47: which 3 due forecasts are shown, already proven nondeterministic in merge34;
  - C_pC2 21/39: card order only;
  - D_arD2 12: see above.
- So in r31 the path `tbA35` never changes the outcome. The A33-8 case lives in r34 A_s02 p21, and its two-sided check is `test_tour1_r35_take.js` `A_s02_M35_TBASK`.
- r31 A_s02 97 `r.e` equals take35's own value exactly.

## 4. INTERACTION turns (73), each checked
| run | fixers | turns | what |
|---|---|---|---|
| A_s05 | bind35+take35 | 104 | state probe: take35's `t1` ×2 + bind35 drops the redundant ✓ R3 line. 3-way merge = merged value (17,684/17,684) |
| A_s07 | stale35+take35 | 104 | state probe: stale35 `blk35` ×4 + take35 `t1` ×2. 3-way merge equal (20,858/20,858) |
| B_s19 | bind35+take35 | 83, 93, 98, 104 | take35 `t1` in `r.e` (+ DATE REM drift); bind35 removes the «… همان … بود؟ انجام شد؟» line in `d.msg` |
| C_aC3 | bind35+take35 | 95–115 | bind35 date/done lines + take35 take-back «۱ ⇒ ۳ نشانِ ⟳ کهنه». `r.e` 111: 3-way merge equal (6,655/6,655). `r.e` 114 LEN probe: 17,284 ⇒ 17,045 = take35 −72 + bind35 −167 |
| C_pwC1 | stale35+take35 | 96–112 | stale35 labels («۲٫۵ هکتاره», «۶») + take35 take-back «۳ نشان» |
| C_s23 | stale35+take35 | 163–191 | one line edited by both (63 token-checked pairs). Merged = stale35's «۱٫۷۵ ⇒ ۱ و ۴ یازدهم ≈ ۱٫۳۶» + take35's «سرانجامِ حدس: کنار رفت … (اصلاح شد ⇐ «نادرست بود»)», and nothing else (all four versions compared) |

## 5. Two-need-map judgement of what the person sees (every sys-line change, `cls/sys_main.txt`)
### Questions put to her: 259 ⇒ 256
- My count (`cls/qcount.js`, merge34 method) is 259 ⇒ 256.
- stale35 and take35 alone: 259 ⇒ 259. bind35 alone: 259 ⇒ 256, the same three removals.
- **A_aA4 t21** «امروز رفتم ۶ متر خریدم …» — همان «فردا صبح به بازار …» بود؟ removed.
  - The frozen reply carries `plan_done {pl1}`, so the model closed it; no Today row is left.
  - The ask was noise beside the model's close (A34-24, BD35_PD). **Intended.**
- **B_s19 t77** «دیروز یکشنبه رفتم باشگاه!» — همان … بود؟ removed. Same reason: the frozen reply has `plan_done {pl1}`. **Intended.**
- **A_s03 t153** «امروز برهانِ پنج نقطه رو بی‌نگاه نوشتم» — همان «پنجشنبه برهانِ کاملشو می‌نویسم» بود؟ removed.
  - No `plan_done` here. The model saw pl1 by id (BD35_SHOWN: a single seen plan is not suggested).
  - The Today row «… روزش (۳۰ مهر) گذشت — انجام شد؟ یا روزِ تازه؟» stays to the end in both builds, so she can still close it.
  - The base ask was never answered either (pl1 still open in base).
  - **Not a lost needed question.**
- **A_oA1** (6 ⇒ 6), BD35_R3 (C33-17 rule: R3 only answers a question she saw):
  - **t42**: base «همان «تا یکشنبه …» بود؟» is gone. The same as A_s03: the Today row stays, and base never got an answer either.
  - **t63**: base silently closed pl2 «پنج‌شنبه رسماً جواب می‌دم» with an R3 «✓ … «انجام شد»». The «روزش گذشت» row for it was made in that same turn and never shown to her.
  - New asks «پنج‌شنبه هم رسماً جواب دادم …» — همان … بود؟ انجام شد؟.
  - **t64**: her «باشه» then gets «❓ «باشه» ِ تو جوابِ کدام پرسش بود؟ … هیچ‌کدام را ثبت نکردم». pl2 stays open, with its Today row.
  - The frozen reply did send `plan_done`, but with id `pl3`. In this replay pl3 is the «تا جمعه …» plan, so this is an id mismatch of the replay.
  - Judged **intended** under §10.2 (the page does not close from a pattern; one closed question). See watch item W1.
- **C_aC3** (27 ⇒ 27), bind35:
  - **t80, C31-25**: base also booked «فردا به دکترم زنگ می‌زنم — ۸ آذر» from «آره، فردا و پس‌فردا», which answered the newer sister/son question. Now that question stays open. **Intended.**
  - **t91, C33-17 aC3 p41** «ماهِ پیش رفتم بانک.»: base silently closed «شنبه می‌رم بانک». New asks «همان «شنبه می‌رم بانک» و «… آزمایش» بود؟».
    - The «آزمایش» candidate was already asked in base, so it is pre-existing noise, not a regression.
  - **t34**: the recurring plan «از اولِ آبان هر ماه ۶ میلیون …». The first-instalment ask (t25) is gone because the model saw pl1. The second month is asked once instead of being silently closed.
    - This is bind35's recorded residual (one ask per instalment). Not a regression.

### Other changed lines
- **stale35 labels**: B_nB2, B_nB3, D_tD3, C_pwC1, A_s04, C_s23. «عددهای حساب‌شده از ⟨X⟩» now names the value that was replaced.
  - Each checked against her correction: «۱۸ هزار», «۲۷», «۱۹۰», «۲٫۵ هکتاره», «۶», «۵», «۱۱ میلیارد», «۶ نفریم», «۱۵», «۱۸», «۱۰ تیکه». All are the old values. **Correct.**
- **stale35 C_s23 numbers**:
  - «۱٫۷۵ ⇒ ≈۱٫۳۶» = 30/22, her own ratio after the pan correction 35 ⇒ 30. **Correct.** Base's 1.82 was wrong.
  - t167 «(۳ ⇒ ۳)»: 30 pieces ÷ 10 per cake = 3, so the number is right. Base's «۳ ⇒ ۲٫۴» was wrong.
- **take35**:
  - The take-back now lifts every ⟳ mark its correction placed: C_pwC1 t96 and C_aC3 «۱ ⇒ ۳ نشان», B34·D4.
  - The `t1` field appears in `coachRetr` probes.
  - These are the D-run `r.e` probes (D_s34–D_s38, D_aD3, D_oD1, …) and C_s22/C_s25 `r.e`. Field-only, no sys change.
- **bind35 A_s05 t88**: the «✓ … «انجام شد»» line is gone. The model's `plan_done {pl1}` closed the plan in both builds (pl1 `done:true`, no Today row). **Intended.**
- **bind35 D_s30 t52–59, 77–78 (R34-D-1)**: «مسئلهٔ دوم برگشت» is no longer bound to the closed packaging problem.
  - The session 📜 log now starts at her return message.
  - The packaging problem's lines (stmt, guess, retract, mind) stay complete under its own problem (`pb_l_…5bq`). No line is lost. **Intended.**
- **bind35 D_s31 t4–5, C_pwC2 t17**: `plShown35` in the state probe only.
- **bind35 A_s01**: 60 turns of `d.plans` (a `whenPend` field left on a plan record) and `plShown35` in state. Data only; no line, no Today row (bind35's own note).

## 6. UNEXPLAINED: none. Defective INTERACTION: none.

## 7. Watch items (not failing the bar; for the coordinator)
- **W1, A_oA1 t63–64 (bind35 BD35_R3 × take33 arbitration).**
  - One turn now holds two closed questions: the done ask, and the «تا جمعه» day question.
  - Her one-word «باشه» therefore binds to neither, and her clear done report for pl2 stays open until she answers in Today.
  - In base, «باشه» also failed (two days). Live, the model's `plan_done` with the right id closes pl2 before the ask.
  - Possible follow-up: when the model's `plan_done` id names no open plan, show the ask, not silence. That is the current behaviour, so no fix is needed for this round.
- **W2, C_s23 t163 (take35 TK35_GUESS, by design).**
  - The diameter edit 20 ⇒ 22 sets the guess «۳۵ ÷ ۲۰ = ۱٫۷۵» aside «با مقدارِ درست دوباره آزموده شود».
  - But she had refuted it by method (area, not length; t29–30 «یعنی اشتباه کردم که اول گفتم ۱.۷۵ برابر؟»).
  - The end state equals base, where the sugar/butter edit had already set it aside. Only the moment moves to an edit of a number that is in the guess.
  - A method-refuted guess should arguably not be revived by any datum edit. That is a §10.2 ruling for the next round, not a merge defect.
- **W3, pre-existing**: C_aC3 t91 still offers the «… ۱۵ دی می‌رم آزمایش» plan as a candidate for «رفتم بانک». It is in both builds.

## 8. Limits
- The frozen r31 replies cannot run the new model-driven paths. `plan_done` ids come from the live r31 run and can name a different plan in the replay (A_oA1).
- The merge fix was isolated by flag toggle only. In r31 its branch never changes the outcome, so its own proof stays the r34 test `A_s02_M35_TBASK`.
- Three order or state cells were proven nondeterministic by re-replay or same-build pairs, not by code reading: D_arD2 12, B_s19 REM, C_s23 133–159 in bind35's dump.
