# merge36 — round-36 merge of bind36 + date36 + take36, bank rulings, whole-tour dump (resume card)

## ▶ RESUME
- Branch `merge36` (worktree S/wt_merge36, S = the session scratchpad), from work branch 3803ee67. Pushed: `merge36` only.
- **Step 1–2 DONE:** bind36 df4af41d, date36 7a70f254, take36 3b4d5637 (head 1fc9d49e; src merged automatically; docs renumbered take36 208/205/143, ruling docs 209/206/144).
- **Step 3 DONE:** (a) `M36_SHOWN`, (b) `M36_R3` (8bed7a85 + 3cf96476), (c) `kit/round36/D/tools/run36.js`; take36 items (c49b580a): rulings36 §take36-2 `M36_RETRY`, §take36-3 `M36_PSTMT`.
- **Final code = c49b580a**, build `S/m36/h5.html` (bundle `lla.66242b3870.js`).
- **Step 4 DONE: pass B on h5 (final code c49b580a) — 65/65 green** (table below; logs `S/m36/b1/`). Pass A (h1, without take36): 55/56, the red one fixed in 3cf96476.
- **Step 5 DONE.** Dumps, diffs and question counts below. **Next (coordinator):** the independent classifier on `S/m36/diff.md` (not classified here).
- **Next:** pass B all green ⇒ step 5 dumps (NEW from h5 into `S/m36/NEW112`, BASEtoday from `S/m36/base.html` = 682d62c7, md5 c7e2fb5f…), diff + question counts.

## take36 items (rulings36 §take36)
- (2) C35-10: the refusal reason did reach the next prompt (probe `S/m36/probe/ret.js`, out `ret_h3.out`), but told the coach to «ask her», and a re-send next turn was refused («مقدارِ درست در همین پیام نیامده بود», `ret_h3b.out`). Now: the prompt says re-send without asking; a27 `retry36` checks a re-send (previous message refused for this reason, same fix, other quote) against her correction message ⇒ lands (`ret_h4.out`). Flag `M36_RETRY`. Test `test_tour1_r36_merge36.js` (c): h3 red 2, h4 green.
- (3) r28_prior #221/#234 (red on base 682d62c7): base + flag families ⇒ S33/S35 on = green; single flags ⇒ `S35_ORPH` alone green (logs `S/m36/p28_*.log`, probe `S/m36/probe/p28.js` = the test + `LLA_Q31` init). Root: a45 `prop28` gave `A.livePriorStale` the ledger steps only, so the statement-given «۲۰۰» of «۱۵ × ۲۰۰ = ۳۰۰۰ هزار» was an orphan. Fix: pass pid/sid (as EN26 does). Flag `M36_PSTMT` (on ⇒ red again, `p28_h5_PSTMT.log`). Bank not edited. h4 red 2 ⇒ h5 PASS.

## Bank rulings (step 3) — red-first
| bank | h0 (before) | h1 (after) | log |
|---|---|---|---|
| r28_dates_bank ONLY=16,18 | red 2 (#16, #18, TK33_DONE old-path mode) | NO ERRORS | `S/m36/rf_h{0,1}_r28.log` |
| r29_dates_bank ONLY=3,23 | red 28 (#3, #23 over 7 weekdays) | NO ERRORS | `S/m36/rf_h{0,1}_r29.log` |
| r31_dates ONLY=C211 | red («C211 «فرستادم» ⇒ ردیف بسته», D6 run) | NO ERRORS | `S/m36/rf_h{0,1}_r31.log` |
| new `test_tour1_r36_merge36.js` (8 checks) | 4 red (both id checks of each ruling) | NO ERRORS | `S/m36/t36m_h{0,1}.log` |
- (a) a27 `csExtra` sets `coach.csRep36 = {at, plan}` (plan = the turn's coach_state has plan / plan_done / past / step); a41 `doneFromHer28` uses bind35's `sh35` («seen and not closed») only when `csRep36.plan` is true for this message. The ruling said «no coach_state at all»; the bank stubs actually send an empty coach_state (`__cs({})`: ph/said only), so the criterion is «no report about her plans» — same intent. dB1 p14 and aC3 p42 carry `past`, so bind35's verdict stays there.
- (b) a41: the «روزش گذشت» rows that `A.dueList` builds (home «کارهای موعددار», mind view) record which user message was her last when they were shown (`PR.shown36`, localStorage `lla.shown36`, keyed by session|plan|what|gone31.at, no S.put while listing); `seen35` also accepts a row shown while her previous message was the last one (`PR.today36`). `gone36` (date36's C35-9 rule) unchanged.
- (b) fix (second commit): the first version compared clock times and was flaky (pass A `test_tour1_r36_merge36` red once: the display and her message fell in the same ms under the fake clock — probe `S/m36/probe/b1.js`); now it compares message identity. Build `S/m36/h2.html` (bundle `lla.09b0ab696c.js`); rerun of the focused banks + merge36 test ×3 in `S/m36/rf2*.log`.
- (c) `kit/round36/D/tools/` = copy of round35's tools; `run36.js` = run35.js + `bind36_run35_pid.patch` (+ one header line). `queue.sh` in the copy still names round35D/run35.js — LAUNCH36 must point it at run36.js.
## Merges (each `--no-ff --no-commit`, then committed)
| commit | merged | conflicts |
|---|---|---|
| df4af41d | fix36-bind36 (ac891417) | none |
| 7a70f254 | fix36-date36 (3ffe19ce) | a27 STATE_X, docs ×6, hashed lla assets, llaBundle.js |

## Hand-resolved hunks
- **a27 `STATE_X` («# گزارشِ وضع» contract), one line:** ours (bind36) added the `prob "شناسه"` clause before `defer`; theirs (date36) added the `every {unit,n,quote}` clause inside `plan`. Resolved = date36's line + bind36's `prob` clause inserted at the same place (before `؛ defer {`). Both fields appear; nothing else in the line differs.
- `tests/r35_pack.js`: identical blob (955c8420) on all three fixer branches ⇒ one packer, no conflict.
- `tests/fixtures/r35_tour/`: union; the only shared run A_s01 (.json + .ref.json.gz) is byte-identical on all three branches.
- Docs (WORKLOG/PROGRESS/HANDBOOK §12/AUDIT_LOG/REMOVAL_CANDIDATES/experiences): union, ours first; date36 side renumbered 206⇒207 / 203⇒204 / §12 141⇒142 (script `S/m36_union.py`). bind36 stays 206/203/141.
- Hashed lla assets: conflicting ones `git rm --cached`, llaBundle.js `--ours`, `build.py`. `--check` in sync; docs gate (handbook + supervisor_ownership) 14 passed.
- Rulings docs (8bed7a85): WORKLOG/PROGRESS/§12/REMOVAL_CANDIDATES/AUDIT_LOG/experiences appended (see RESUME for the numbering).

## Page tests — pass B (build h5 = c49b580a, `LLA_BROWSER_TIMEOUT=3600`, 3 lanes)
| test | result | time |
|---|---|---|
| test_tour1_r36_take36.js | green | 3915s |
| test_tour1_r32_corr.js | green | 4027s |
| test_tour1_r35_take.js | green | 4391s |
| test_tour1_r35_bind35.js | green | 1698s |
| test_tour1_r35_stale35.js | green | 2588s |
| test_tour1_r34_disp.js | green | 2878s |
| test_tour1_r36_bind36.js | green | 1635s |
| test_tour1_r36_date36.js | green | 1696s |
| test_tour1_r36_merge36.js | green | 466s |
| test_tour1_r33_stale.js | green | 2442s |
| test_tour1_r33_bigint.js | green | 3s |
| test_tour1_r33_fcast.js | green | 853s |
| test_tour1_r33_take.js | green | 2337s |
| test_tour1_r31_dates.js | green | 268s |
| test_tour1_r32_ask.js | green | 1092s |
| test_tour1_r31_bind_oracle.js | green | 2s |
| test_tour1_r31_f8_pilot.js | green | 18s |
| test_tour1_r32_dates.js | green | 1070s |
| test_tour1_r17_coach.js | green | 81s |
| test_tour1_r26_today.js | green | 43s |
| test_live_problem.js | green | 37s |
| test_tour1_r27_dates_bank.js | green | 21s |
| test_tour1_r28_dates_bank.js | green | 80s |
| test_tour1_r31_stage.js | green | 594s |
| test_tour1_r23_story.js | green | 18s |
| test_tour1_r31_answer.js | green | 757s |
| test_tour1_r25_story.js | green | 26s |
| test_tour1_r26_story.js | green | 21s |
| test_tour1_r27_classify.js | green | 18s |
| test_tour1_r26_story_bank.js | green | 29s |
| test_tour1_r22_correction.js | green | 58s |
| test_tour1_r23_correction.js | green | 68s |
| test_tour1_r24_correction.js | green | 30s |
| test_tour1_r25_correction.js | green | 41s |
| test_tour1_r29_dates_bank.js | green | 541s |
| test_tour1_r26_correction.js | green | 216s |
| test_tour1_r26_correction_acd.js | green | 267s |
| test_tour1_r28_correction.js | green | 121s |
| test_tour1_r27_correction.js | green | 286s |
| test_tour1_r26_correction_bank.js | green | 33s |
| test_tour1_r30_correction.js | green | 175s |
| test_tour1_r27_correction_bank.js | green | 35s |
| test_tour1_r28_correction_bank.js | green | 35s |
| test_tour1_r25_arith.js | green | 6s |
| test_tour1_r26_arith.js | green | 9s |
| test_tour1_r27_arith.js | green | 8s |
| test_tour1_r28_arith.js | green | 8s |
| test_tour1_r29_correction_bank.js | green | 45s |
| test_tour1_r29_arith.js | green | 3s |
| test_tour1_r30_arith.js | green | 3s |
| test_tour1_r31_arith.js | green | 1s |
| test_tour1_r28_arith_replay.js | green | 100s |
| test_tour1_r29_correction.js | green | 426s |
| test_tour1_r29_arith_replay.js | green | 233s |
| test_tour1_r31_arith_replay.js | green | 270s |
| test_tour1_r25_prior.js | green | 24s |
| test_tour1_r26_prior.js | green | 53s |
| test_tour1_r27_prior.js | green | 33s |
| test_tour1_r30_arith_replay.js | green | 456s |
| test_tour1_r28_prior.js | green | 44s |
| test_tour1_r29_prior.js | green | 129s |
| test_tour1_r31_arith_replay_b.js | green | 642s |
| test_tour1_r30_prior.js | green | 330s |
| test_tour1_r31_prior.js | green | 452s |
| test_tour1_r31_propagate.js | green | 851s |

## Step 5 — whole-tour dumps (r31, 112 runs, harness unchanged since 682d62c7)
| dump | build | dumped (UTC) | runs | unmatched ≠ 0 |
|---|---|---|---|---|
| `S/m36/NEW112` | merge36 c49b580a (`S/m36/h5.html`, bundle `lla.66242b3870.js`) | 12-25 16:10–19:00, `--jobs 2` | 112/112 | A_s01 1, B_tB1z 1 (as base) |
| `S/m36/BASEtoday` | 682d62c7 (`S/m36/base.html`, md5 c7e2fb5f… = merge35 new2.html; tree `S/m36/basetree`) | 12-25 16:25–19:25 | 112/112 | A_s01 1, B_tB1z 1 |
| `S/m35/NEW112` (BASE of 12-24) | 682d62c7 | 12-24 | 112/112 | same |
- BASEtoday was dumped in three processes (one `--jobs 1` over A–C + D_aD…D_arD2, then `--only` halves for the rest, files merged into one dir; each run dumped once; log `S/m36/dumps.log`).
- **Date/ms drift** (same build, two days: `S/m35/NEW112` ⇒ `S/m36/BASEtoday`, NONREPRO excluded): **13 turns**, all `r.e` probes — A_tA1 63, C_tC1 85, C_tC1t 85 (page path), B_s19 72/73/78/82/83/89/93/98/104 (pending 🎯 REM list), C_s29 105 (`S/m36/drift.md`).
- **Main diff BASEtoday ⇒ NEW112:** **855 changed turns of 8,281 in 18 runs** with NONREPRO excluded (199 excluded) — `S/m36/diff.md`, json `S/m36/diff.json`; 969 without exclusions (`S/m36/diff_all.md`). Per run (`S/m36/diff_runs.md`):

| run | changed turns | turns | fields (count) |
|---|---|---|---|
| A_oA1 | 115 | 9–73, 75, 77–105, 107, 109–126, 128 | d.msg 115, r.m 68, d.sys 24, r.e 1 |
| A_s01 | 18 | 7, 363–379 | d.msg 17, d.today 11, r.m 7, r.x 5, r.e 1 |
| A_s03 | 192 | 32–39, 44, 86, 102, 151, 153–169, 171–186, 188–203, 205–230, 232–257, 259–284, 286–316, 318–338, 340 | d.msg 180, d.sys 180, r.m 178, d.route 9, r.x 8, r.e 4 |
| A_s07 | 111 | 101–128, 130–140, 142–155, 157–170, 172–185, 187–204, 206–217 | d.msg 111, d.log 111, r.e 8 |
| A_tA1 | 76 | 63, 76–150 | d.log 74, r.e 9, d.route 1, r.x 1 |
| B_oB1 | 1 | 54 | d.msg 1, d.sys 1, d.today 1 |
| B_s13 | 8 | 35–37, 39–43 | d.route 8, r.x 6, r.e 4 |
| B_s19 | 3 | 46–47, 57 | r.e 3 |
| C_aC3 | 82 | 34–115 | d.msg 82, d.sys 57, r.m 25, d.log 25, d.today 25, d.plans 25, r.e 5 |
| C_pwC2 | 1 | 17 | r.e 1 |
| C_s22 | 9 | 51, 62, 169–175 | d.msg 7, d.sys 7, d.today 7, r.e 5, r.m 5, r.x 1 |
| C_s23 | 162 | 30–191 | d.msg 162, d.log 162, r.m 63, r.e 16, r.x 3 |
| C_s29 | 1 | 105 | r.e 1 |
| C_tC1 | 1 | 85 | r.e 1 |
| C_tC1t | 1 | 85 | r.e 1 |
| D_arD2 | 1 | 12 | r.e 1 |
| D_s31 | 2 | 4–5 | r.e 2 |
| D_s36 | 71 | 6–76 | d.msg 71, d.log 17, r.e 10 |

- Hints for the classifier (not a classification): A_tA1 63, C_tC1 85, C_tC1t 85 and C_s29 105 / B_s19 `r.e` are the drift cells above.

## Closed questions to her (merge35 `qcount.js` method, `S/m36/qcount.js`, `S/m36/q.json`)
**256 (BASEtoday) ⇒ 257 (NEW112)**, window and full chat. Base 256 = merge35's NEW112 total.
| run | base ⇒ new | removed | added |
|---|---|---|---|
| A_s01 | 35 ⇒ 34 | «؟ کدام پیشنهاد را پذیرفتی؟ «۲۱٫۹۶ میلیون ⇒ ۲۳٫۱۸ میلیون» …» | — |
| A_s03 | 3 ⇒ 4 | — | «📅 «امروز برهانِ پنج نقطه رو بی‌نگاه نوشتم» — همان «پنجشنبه برهانِ کاملشو می‌نویسم» بود؟ انجام شد؟» (the merge35 removal of this ask came from bind35 BD35_SHOWN; ruling (a) brings it back when the turn's report says nothing about her plans) |
| C_aC3 | 27 ⇒ 26 | «ماهِ دوم هم ۶ میلیون …» — همان «از اولِ آبان هر ماه …» بود؟; «ماهِ پیش رفتم بانک.» — همان «شنبه می‌رم بانک» و «… ۱۵ دی …» بود؟ | «ماهِ پیش رفتم بانک.» — همان «… ۱۵ دی می‌رم آزمایش» بود؟ |
| C_s22 | 9 ⇒ 11 | — | «📅 «۲۵ مهر دوباره می‌سنجمش» — این روز (۲۵ مهر ۱۴۰۵) گذشته — کدام روز؟» and its next-turn reminder line (date36 C35-5) |
