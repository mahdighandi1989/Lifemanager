# merge36 — round-36 merge of bind36 + date36 + take36, bank rulings, whole-tour dump (resume card)

## ▶ RESUME
- Branch `merge36` (worktree S/wt_merge36, S = the session scratchpad), from work branch 3803ee67. Pushed: `merge36` only.
- **Step 1–2 DONE:** bind36 df4af41d, date36 7a70f254, take36 3b4d5637 (head 1fc9d49e; src merged automatically; docs renumbered take36 208/205/143, ruling docs 209/206/144).
- **Step 3 DONE:** (a) `M36_SHOWN`, (b) `M36_R3` (8bed7a85 + 3cf96476), (c) `kit/round36/D/tools/run36.js`; take36 items (c49b580a): rulings36 §take36-2 `M36_RETRY`, §take36-3 `M36_PSTMT`.
- **Final code = c49b580a**, build `S/m36/h5.html` (bundle `lla.66242b3870.js`).
- **Step 4 pass B running** on h5 (3 lanes, `S/m36/b1/status.txt`); so far green: r36_take36, r32_corr, r35_take, r35_bind35, r35_stale35, r34_disp. (Origin tip d35eab60 already contains 3b4d5637, 3cf96476 and c49b580a — they are its ancestors.) Pass A (h1, without take36, 56 tests): 55 green; the one red (`test_tour1_r36_merge36`, flaky ms tie) was fixed in 3cf96476.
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
