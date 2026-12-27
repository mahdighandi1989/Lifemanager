# REBUILD37 · engine37 — stale / retract / correction / take-back / proposal engine

## ▶ RESUME
- **State: DONE — hand-back sent.** Branch `rb37-engine37`, code head **5a20d5ed** (bundle `lla.9e9f2a9435.js`), worktree `S/wt_engine37`, base 6c809fa7 (code ceb2d851).
- Final runs, all on 5a20d5ed (`S/rb37e/head4.html`): suite `S/rb37e/suite_head.log` (NO ERRORS 28/28, kind-O open 4); base suite `S/rb37e/suite_base_final.log`
  (11/12 defect checks red; base build and test unchanged); whole-tour r31 dump `S/rb37e/NEW112` + diff `S/rb37e/diff.md`/`diff.json`; flag-on dump `S/rb37e/OFF`;
  re-dump `S/rb37e/RE`; pass-B 66/66 green `S/rb37e/pb/status.txt`; docs gate 14 passed; `build.py --check` in sync.
- **Next (coordinator):** merge37 with date37 / dossier37b; renumber docs (this branch uses WORKLOG 211 / PROGRESS 208 / HANDBOOK §12 146).
- History: three restarts. 9a7bf19b ⇒ r35_stale35 A34-16 red ⇒ fixed in cce32a30. cce32a30 diff ⇒ E6/E4 over-reach ⇒ fixed in 9220a81c. 9220a81c / 2ad35fc8
  pass-B ⇒ r26_correction_acd A26-34 red ⇒ bisected to E4 quoteClause ⇒ fixed in 5a20d5ed. Old outputs in `S/rb37e/old*`.
- Dev helpers (not needed to resume): `S/rb37e/snap.js` / `snap31.js` (store snapshot of a frozen run), `inv.py`/`mkinv.py`, `cls.js`/`mix.js`/`first.js`/`ord.js`, `qcount.js`.

## Root
The family decided where the code happened to be: from equal digits (the first clause holding the old digits), from the page's own relation
reader over the model's explicit report, or from a lookup that demanded the quote at the start of the message. Every rebuilt decision now reads a
record the page itself made (pending ask, refused note, the model's quoted clause, the event's recorded span, the evidence quote, the step's
derivation record) or a unit definition. One decision = one function in `APP.E37`; the old files call it at their existing entry points.

## Per id (blocking list of the brief) — suite `tests/test_tour1_r37_engine37.js`, head 5a20d5ed vs base 6c809fa7
| id | result | proof (suite check; base ⇒ head) | rule |
|---|---|---|---|
| A36-4 (A s06 p15–p16) | FIXED | p15 «↩ اصلاحِ «۸ تا» را پس گرفتی — هنوز ثبت نشده بود …؛ آن پرسش کنار رفت … چیزی عوض نشد.» (no new correction, no «۵۶ ⇒ ۴۹/۵۰ ⇒ ۴۳») red ⇒ green; p16 «همون ۸ درسته» lands 8, no «۴۲ ⇒ ۴۸» | E2, E2b, E4 |
| A35-4 (A s05 p28) | FIXED | «🎯 «جلسهٔ هفتگیِ شنبه ۹ آبان …» (⇐ شد): مدرکِ داوری‌اش همین جمله بود — اصلاحت («۸۰ دقیقه» به‌جای «یک ساعت و نیم») کنارِ مدرک ثبت شد …», never «چیزی ثبت نشده بود» red ⇒ green | E8 |
| R35-D-10 (D dp2 p9–p10) | FIXED | «۲۰۰ ⇒ ۱۲۰۰» (1 min), «۲۰۰ ⇒ ۶۰۰» (½ min), never 20/10 red ⇒ green | E1 |
| B36·D5 (B nB3 p12–p13) | FIXED | p13 «↩ اصلاحِ «۲۸ نفر» را پس گرفتی … («۲۷»)», no «اصلاحِ «۲۷» انجام نشد» red ⇒ green; p12 inexact quote still refused | E3 |
| B36·D4 (B nB2 p8, nB1 p4) | FIXED | nB2: no «دیگر برقرار نیست — بر «۱۸ هزار» بنا بود» red ⇒ green (450 ⇒ 600 kept); nB1: the 12.7 M mind event stays red ⇒ green | E6, E7 |
| A36-5 (A s01 p74–p75) | FIXED (residual OPEN) | ««کارِ پیشینِ تو»: گام‌های ۱، ۲ که با «۱۹ میلیون» بازنویسی کرده بودی کهنه شد — با «۱۸ میلیون» دوباره حساب شود», step 2 ⟳ red ⇒ green. Residual (kind O): her «با ۱۸ همون ۳۷ درصده» rebinds step 1 (prior rebind, a45 — same root as R36-D-17/18) | E10 |
| C s23 proposals (C36-10, C32-7) | PARTLY: the clitic FIXED (C36-10 «۱۵ تان» red ⇒ green, also B34·D8 «تومنه»); the recomputes OPEN | open (kind O): p17 «۳ ⇒ ۳٫۳۳» (right 3.75), p21 «۱۰ ⇒ ۱۶» (a datum proposed), p25 «۳٫۷۵ ⇒ ۳٫۳۳» — root: the class-(ج) implicit one-op relation of staleCore25 chooses operands from the message, not from her written derivation; not rebuilt | E11 |
| R36-D-28 shape (B nB3 p13, newly reached once B36·D5 lands) | FIXED | one value per number per turn («۱۰ میلیون و ۴۰۰ ⇒ ۱۲ میلیون و ۱۵۰» only) | E13 |

## Suite numbers (red-first)
- base 6c809fa7: **11/12 defect checks red** (the 12th, «no ۴۲ ⇒ ۴۸ at p16», cannot be red on base: base never reaches that shape), 10/10 look-alikes green, flag checks green (they assert the old path), kind-O open 4.
- head 5a20d5ed: **28/28 green** (12 defect, 10 look-alike, 6 flag two-sided) + kind-O open **4** (A36-5 residual, C s23 ×3).
- Remaining defect instances: base 15 (11 + 4) ⇒ head **4** (≤ ⅓: 4/15 = 0.27); 0 look-alikes broken.

## Whole-tour r31 replay — FINAL 5a20d5ed (BASE `S/fix36b/NEW112` = dump of the identical work-branch build, md5 of `final.html` = base build; NEW `S/rb37e/NEW112`; NONREPRO excluded)
`{"runs":112,"turns":8281,"changed":172,"excluded":199}` — 14 runs. Attribution: flag-on dump of the 14 runs (`S/rb37e/OFF`, `RB37_ENGINE37_OLD`), `cls.js` + `mix.js` (NEW vs OFF hunks: 315 clitic-only, 2 PID numbering), re-dump of B_s19 + A_s05 on the same build (`S/rb37e/RE`: 12 turns differ from NEW and 0 from BASE ⇒ nondeterministic).
| class | turns | runs |
|---|---|---|
| intended — E11 (her clitic off the reported value: «۱۰ متره ⇒ ۱۰ متر», «۱۴۰ ساعته ⇒ ۱۴۰ ساعت», «۲۸ دقیقه‌ست ⇒ ۲۸ دقیقه», «ثانیه‌ست» garbage gone, «۱۵ تان ⇒ ۱۵ تا»); no number changed | 150 | B_s18 32, C_aC3 17, C_oC1 34, C_s23 27, D_pwD1 40 |
| environment — row order with equal timestamps | 6 | A_pwA2 3, A_s01 2, D_arD2 1 |
| environment — nondeterministic (re-dump of the same build = BASE) | 12 | B_s19 9, A_s05 3 |
| environment — page path / drift (fix36b known) | 4 | C_tC1, C_tC1t, A_tA1, C_pC3 |
| **unexplained** | **0** | |
No changed turn carries a defect. The blocking shapes are round-36 shapes, absent from the r31 runs; the suite proves them.

## Closed questions to her
Whole-tour r31 (`S/fix36b/qcount.js`): **257 ⇒ 257** (two asks reworded by E11). Suite turns: A36-4 withdraws the pending ask (no new one); B36·D5 removes the later «❓ اصلاحِ «۲۸ نفر» به «۲۷»؟»; none added.



## Gates (final 5a20d5ed)
- pass-B page-test set (fix36b's 65 + `test_tour1_r36_fix36b.js`): **66/66 green** (LLA_BROWSER_TIMEOUT=3600, 3–5 lanes). Includes r36 take36/bind36/date36/merge36/fix36b, r35 take/stale35/bind35, r34_disp, r33 stale/take/fcast/bigint, r32 corr/ask/dates, bind_oracle 373/373, f8 pilot, r17_coach, every correction/arith/prior/story/date bank.
- Bank change: `tests/tour1_r23_correction_bank.js` #94 also accepts «۱۸۰ متر» (E11 drops her clitic «۱۸۰ متره»; the old form still passes). Ruled by me (her value without the verb is her value; the old form read «۱۸۰ متره هست»).
- New suite red-first on base / green on head (above); docs gate 14 passed; `build.py --check` in sync.
- Not run: repo-wide `python -m pytest tests/ -q`, `npm run build`, host e2e (merge gate); no live tour; no model calls (0 tokens).
