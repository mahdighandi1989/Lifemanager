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

## Per id (blocking list of the brief)
| id | result | proof |
|---|---|---|
| A36-4 (A s06 p15) | see suite table | E2 / E2b / E4 |
| A35-4 (A s05 p28) | see suite table | E8 |
| R35-D-10 (D dp2 p9–p10) | see suite table | E1 |
| B36·D5 (B nB3 p12–p13) | see suite table | E3 |
| B36·D4 (B nB2 p8, nB1 p4) | see suite table | E6, E7 |
| A36-5 (A s01 p74–p75) | see suite table | E10 |
| C s23 proposals (C36-10, C32-7) | OPEN | kind O in the suite |

(tables filled at hand-back)
