# REBUILD37 · engine37 — stale / retract / correction / take-back / proposal engine

## ▶ RESUME
- **Branch / worktree:** `rb37-engine37` (pushed after every step), worktree `S/wt_engine37`, base 6c809fa7 (work-branch head, code ceb2d851).
- **Brief:** `runners/REBUILD37.md` (engine37 family). Docs numbers used: WORKLOG 211 / PROGRESS 208 / HANDBOOK §12 146 (as the brief gave).
- **Done:** inventory (`engine37_inventory.md`), spec (`engine37_spec.md`), fixtures `tests/fixtures/r36_tour/` (packer `tests/r36_pack.js`), module
  `src/app/a50_engine37.js` + call sites (a27, a38, build.py), suite `tests/test_tour1_r37_engine37.js`, docs (WORKLOG/PROGRESS/HANDBOOK/AUDIT_LOG/
  REMOVAL_CANDIDATES/experience). Code frozen at commit cce32a30 (bundle `lla.869a5fa002.js`; frozen page copy `S/rb37e/head.html`). Runs (re)started 18:03 UTC after E4-by-order / E13 / E11 «نفرن» / E6 under S35_ORDRES (the earlier 9a7bf19b runs showed r35_stale35 A34-16 red ⇒ fixed; their logs kept as `*_9a7*`).
- **Running (started 2026-12-26 18:03 UTC):** suite on head then base (`S/rb37e/suites.sh` ⇒ `suite_head.log`, `suite_base.log`); whole-tour r31 dump of the
  head (`S/rb37e/dump.sh` ⇒ `S/rb37e/NEW112`); pass-B page-test set 65 + fix36b in 3 lanes (`S/rb37e/lanes.sh` ⇒ `S/rb37e/pb/status.txt`).
- **2026-12-27 05:15 UTC resume (after the weekly-limit stop):** suites DONE (head NO ERRORS 28 checks, 4 kind-O open; base 11/12 defect checks red, look-alikes green); pass-B 4/66 green before the stop (take36, r32_corr, r35_take, r35_bind35), the other 62 re-queued (`S/rb37e/pb`, first four in `S/rb37e/pb_status_first4.txt`); dump 86/112 done, the 26 missing re-run (`S/rb37e/dump2.sh`).
- **2026-12-27 ~06:10 UTC:** the cce32a30 whole-tour diff (350 changed turns, 20 runs) showed E6 dropping results the stale run itself reached (B bp2 «۷.۵ متر مکعب …», r31 nB1/nB2/nB3) and E4 dropping an amount restated before her range (r31 nB3 «۱ میلیون و ۱۰۰»); fixed in 9220a81c (E6 `restAfter`, E4 bare small counts only). All runs restarted on 9220a81c (head.html), old outputs in `S/rb37e/old/`. Base suite result kept (`suite_base_final.log`, the base build and the test are unchanged).
- **2026-12-27 ~09:50 UTC:** pass-B on 9220a81c: 64/66 green + r23_correction green after its bank #94 accepted the E11 form; r26_correction_acd red (A26-34: E11 broke a parallel pair «۲ لیتره ⇒ ۱٫۶ لیتره» into «… لیتر» and a copy ask reached her other «۲ لیتر») ⇒ fixed in 2ad35fc8. FINAL runs on 2ad35fc8 (`S/rb37e/head3.html`): dump (`dump3.sh`), suite (`suite3.sh`), pass-B after fix36b ends. The tables below are from 9220a81c and are refreshed from the final runs.
- **2026-12-27 ~12:00 UTC (final 2ad35fc8):** suite NO ERRORS 28/28, kind-O 4; dump done; diff vs base 165 changed turns / 13 runs (E11 150: B_s18 32, C_aC3 17, C_oC1 34, C_s23 27, D_pwD1 40; environment 15: A_pwA2 3, A_s01 2, A_tA1 1, C_pC2 2, C_tC1 1, C_tC1t 1, D_arD2 1, D_s31 4); questions 257 ⇒ 257; OFF dump + pass-B running.
- **2026-12-27 ~13:20 UTC:** pass-B on 2ad35fc8: 59/60 done green, r26_correction_acd red again. Bisected: not E11 but E4 `quoteClause` (copy ask «حدس» for her other «۲ لیتر»). Fixed: quoteClause only acts when the old first clause does not already hold the quote, and copy asks keep the old clause. FINAL runs restarted on the new head (`S/rb37e/head4.html`).
- **Next:** when the dump ends: `node tests/tour1_r31_fullreplay.js diff` with BASE = `S/fix36b/NEW112` (dump of the identical work-branch build:
  md5 of `S/fix36b/final.html` = base build of 6c809fa7) and NEW = `S/rb37e/NEW112`; classify every changed turn; `S/fix36b/qcount.js BASE NEW out.json`
  for the closed-question count; fill the tables below; hand back.
- **If scratch is lost:** base build = `git archive 6c809fa7 apps/learning-architecture docs/supervisor | tar -x` + `build.py`; head = this branch's `build.py`.
  Dev helpers (not needed to resume): `S/rb37e/snap.js` (save/run a store snapshot of a frozen run), `inv.py`/`mkinv.py` (inventory).

## Root
The family decided where the code happened to be: from equal digits (the first clause holding the old digits), from the page's own relation
reader over the model's explicit report, or from a lookup that demanded the quote at the start of the message. Every rebuilt decision now reads a
record the page itself made (pending ask, refused note, the model's quoted clause, the event's recorded span, the evidence quote, the step's
derivation record) or a unit definition. One decision = one function in `APP.E37`; the old files call it at their existing entry points.

## Per id (blocking list of the brief) — suite `tests/test_tour1_r37_engine37.js`, head 9220a81c vs base 6c809fa7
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
- head 9220a81c: **28/28 green** (12 defect, 10 look-alike, 6 flag two-sided) + kind-O open **4** (A36-5 residual, C s23 ×3).
- Remaining defect instances: base 15 (11 + 4) ⇒ head **4** (≤ ⅓: 4/15 = 0.27); 0 look-alikes broken.

## Whole-tour r31 replay — FINAL 2ad35fc8 (BASE `S/fix36b/NEW112` = dump of the identical work-branch build; NEW `S/rb37e/NEW112`; NONREPRO excluded)
`{"runs":112,"turns":8281,"changed":165,"excluded":199}` — 13 runs. Attribution: flag-on dump of the 13 runs (`S/rb37e/OFF`, `RB37_ENGINE37_OLD`), `S/rb37e/cls.js` + `mix.js` (NEW vs OFF hunks: 312 clitic-only, 0 other), re-dump of C_pC2 + D_s31 (`S/rb37e/RE`: the same build gives 6 changed turns against itself ⇒ nondeterministic order).
| class | turns | runs |
|---|---|---|
| intended — E11 (her clitic off the reported value: «۱۰ متره ⇒ ۱۰ متر», «۱۴۰ ساعته ⇒ ۱۴۰ ساعت», «۲۸ دقیقه‌ست ⇒ ۲۸ دقیقه», «ثانیه‌ست» garbage gone, «۱۵ تان ⇒ ۱۵ تا»); no number changed | 150 | B_s18 32, C_aC3 17, C_oC1 34, C_s23 27, D_pwD1 40 |
| environment — row order with equal timestamps | 6 | A_pwA2 3, A_s01 2, D_arD2 1 |
| environment — nondeterministic order (re-dump of the same build differs) | 6 | C_pC2 2, D_s31 4 |
| environment — page path / url in the dump | 3 | C_tC1, C_tC1t, A_tA1 |
| **unexplained** | **0** | |
No changed turn carries a defect. (The 9220a81c round had 257 changed turns; 2ad35fc8 leaves a parallel clitic pair as written, so B_aB3/B_pwB1 and part of C_s23 are back to base.) The blocking shapes are round-36 shapes, absent from the r31 runs — proven by the suite.

## Closed questions to her
Whole-tour r31 (`S/fix36b/qcount.js`): **257 ⇒ 257** (two asks reworded by E11). Suite turns: A36-4 withdraws the pending ask (no new one); B36·D5 removes the later «❓ اصلاحِ «۲۸ نفر» به «۲۷»؟»; none added.


