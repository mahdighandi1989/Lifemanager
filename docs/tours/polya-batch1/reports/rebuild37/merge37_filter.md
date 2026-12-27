# merge37 (73ae11d3, code 0cdc1cc7) — merged-tree filter classification, stage 1 (Pólya tour, r31 whole-tour replay) — FILTER37

**Verdict: the r31 diff is clean by the bar: 0 UNEXPLAINED and 0 defective INTERACTION. All 118 engine37 × dossier37 turns are benign. The merged tree is NOT fully clean: there is 1 single-source defect, F37-1 (dossier37 alone, A36-2 qtyPair).** In A_s01 t243 the page tells her «ثبتِ «از گفت‌وگو»: «۱۸ میلیون» (اصلاح شد ⇐ «۲۱۶ هزار»)», which is a wrong value. The 3 rewritten suite checks are still real checks of the need. One could be tighter (§5).

S = `/tmp/claude-0/s/967059300564/scratchpad`. My files are all in `S/f37/`: scripts and outputs in `cls/`, probes in `probe/`, dumps in `D_*`. Nothing in the repo or in any worktree was edited. No model calls were made.

## 0. Builds and dumps
Every build is made from `git archive <commit>` (apps/learning-architecture, docs/supervisor, frontend/public/assets/lla, frontend/src) plus `build.py`, in `S/f37/b_<name>` (`build1.sh`). Each md5 matches the page the worker tested.

| build | commit | md5 | equals |
|---|---|---|---|
| base | ceb2d851 (with `docs/supervisor/ownership.json`) | 8c638b97… | `m37/base.html` |
| engine37 tip | 5a20d5ed | 08eae6cd… | `rb37e/head4.html` |
| date37b tip | 7cba836b | 9200ab7c… | `date37b/h5.html` |
| dossier37c tip (carries date37) | 27bbb4b0 | e466db4b… | `rb37d/c1.html` |
| merged | 0cdc1cc7 | 35a4bbc4… | `m37/merged.html` (bundle lla.c2e459333a.js) |

- The r31 harness and fixtures (`tour1_r31_fullreplay.js`, `fixtures/r31_tour`) are unchanged from ceb2d851 in every tip.
- Between 0cdc1cc7 and 73ae11d3 only the 3 suite files changed.
- Dumps: `--jobs 3`, detached, at most 3 at once, all today. A_s01 286 and B_tB1z 20 are unmatched, as in base.
  - **Whole-tour tip dumps** (112/112 valid), 18:25–19:45Z: `D_eng`, `D_dat`, `D_dos`.
  - **Merged tree with flags**, on the 27 runs that carry a multi-source turn or any engine-tip change (`flagruns.txt`):
    - `D_mEO` (RB37_ENGINE37_OLD);
    - `D_mDSO` (RB37_DOSSIER37_OLD);
    - `D_mEDS` (both flags);
    - `D_mDO` (RB37_DATE37_OLD).
  - **`D_base2`**: a same-day re-dump of the base build on 22 environment-suspect runs (`base2runs.txt`).
- Each build's dist was deleted once its dumps and probes were done.

## 1. Method (merge36_filter, adapted)
- `cls/cls2.js` is the merge36 classifier, with two changes:
  - (a) An item that both the date37b tip and the dossier37c tip made counts as date37's, because the dossier37c tip carries date37.
  - (b) d.sys counts as explained when some subset of the changed sources sums to the merged Δ.
- `cls/summ37b.js`: a field is credited to one tip when the merged field equals that tip's field exactly. Otherwise the item-level credit applies. The turn class is the union. Manual cells are listed with reasons in `cls/man37.json`.
- Main config `cls/cfg_main.json`: BASEtoday ⇒ NEW112, with fixers engine37 = BASEtoday⇒D_eng, date37 = BASEtoday⇒D_dat and dossier37 = BASEtoday⇒D_dos.
- **Fix preservation** (`cls/solo.js` → `solo_main.json`):
  - 5,603 single-source cells; the merged value equals the tip's own value in 5,599.
  - The 4 mismatches are C_s23 185/190 r.e (the benign interaction in §3) and D_tD2 25/27 r.e (environment, §2). **No fix was lost.**
- **Flag isolation** (`cls/out_{mEO,mDSO,mEDS,mDO,EO,DSO,DO}.json`), all with 0 unexplained:
  - base ⇒ mEDS is date37 only.
  - base ⇒ mEO is dossier37 or date37 only.
  - base ⇒ mDSO is engine37 or date37 only.
  - base ⇒ mDO is dossier37 or engine37 only.
  - What a module adds on the merged tree beyond its own tip (mEO⇒NEW, mDSO⇒NEW, mDO⇒NEW) is only:
    - E11's clitic strip inside dossier-formatted rows («هزاره⇒هزار», «دقیقه‌ست⇒دقیقه», «تان⇒تا»);
    - dossier's head or label on a row that carries engine37's or date37's value;
    - localStorage LEN sums;
    - the page path.
  - So there is no hidden E37 × D37 × DS37 interaction.

## 2. Counts per class (BASEtoday ⇒ NEW112, NONREPRO excluded: 3,494 turns, 5,772 fields, 82 runs)
| class | turns |
|---|---|
| EXPLAINED-BY-dossier37 | 2,969 |
| EXPLAINED-BY-engine37 (E11, B_s18 22–55) | 32 |
| EXPLAINED-BY-date37 | 19 |
| INTERACTION dossier37 × engine37, all benign | 118 |
| INTERACTION date37 × dossier37 (inside the dossier37c tip, cumulative), all benign | 352 |
| ENVIRONMENT | 4 |
| DATE drift | 0 |
| **UNEXPLAINED** | **0** |
| **defective INTERACTION** | **0** |

Notes on the table:
- **date37 turns:** C_pwC2 90–92/94 (a past-due plan stays open), D_tD2 36–37, 39–46, 51–55.
- **date37 × dossier37 runs:** A_s01, A_s03, B_dB1, B_nB1, C_pwC2, C_s22, D_aD2, D_s34, D_s35, D_s38, D_tD2, D_tD4.
- **ENVIRONMENT turns:**
  - C_s29 105 (order);
  - D_tD2 11/20/23 (r.e card order; D_base2 of the same base build differs the same way).
- **Environment cells inside explained turns:**
  - A_tA1 63, C_tC1 85, C_tC1t 85: page path.
  - A_s05 71/77/83 r.e: D_base2 differs too.
  - D_tD2 25/27 r.e.
  - D_arD2 12, C_s23 149/150, C_s24 59/60: order.
  - B_s19 72, 78, 82, 89, 93, 98, 104 r.e: the 🎯 REM notification pick, which flips on the same build. rb37e/NEW112 and rb37e/RE of the one engine build give both forms, and the base dumps give both too.
- **Date drift:** every dump was made today on the fixture clock, so there is none.
- The merge worker's list of 118 turns (C_aC3 99–115, C_oC1 31–64, C_s23 165–191, D_pwD1 6–45) is reproduced exactly.
  - Its extra "A_s05 ×3" are environment, as above.
  - Its D_tD2 "engine37 3" (11/20/23) is environment: the base re-dump differs the same way.

## 3. The 118 INTERACTION turns (dossier37 × engine37), checked line by line (`cls/inter.py`, `cls/sysall.js`)
- **Chat lines she sees.** In these 4 runs the only change is engine37's E11: her value is quoted without the verb clitic. No number changed, and each line equals the engine37 tip's line.
  - C_oC1 t31: «۱۴۰ ساعت» ⇐ «۱۲۰»; the ask «این‌جا هم عوض شود؟» stays.
  - C_aC3 t99: «۱۰ متر / ۱۴ متر … (۲۲ ⇒ ۲۶)». 22 = 12 + 10 and 26 = 12 + 14, so this is right.
  - C_aC3 t105: the ask «اصلاحِ «۸۰۰ هزار» به «بین ۷۰۰ تا ۹۰۰ هزار»؟».
  - C_s23 t165/169/172: «… تولدم ۱۵/۱۸/۱۶ تا …».
  - D_pwD1 t30: «۴۵ ثانیه» (1190⇒1530 = 34 × 45, 1330⇒1710 = 38 × 45, 55⇒62 = 29 + 33).
- **📜 rows written by both modules:** only 2 distinct texts (each in the problem and the session 📜, repeated in every later snapshot).
  - C_aC3 t105: «بین ۷۰۰ تا ۹۰۰ هزار» به‌جای «۸۰۰ هزار» — پیشنهادِ اصلاح (هنوز عوض نشد). This is dossier's not-landed head (D5) with engine's clean value. It is right: nothing changed until she answers.
  - D_pwD1 t6: «۱۷۰۰ ثانیه حدودِ ۲۸ دقیقه» به‌جای «… ۱۷ دقیقه» — چیزی عوض نشد. 1700 s ≈ 28.3 min. "Nothing changed" is true, because no record was made from that piece (base says the same).
- **Every other changed row** is an exact row of one tip (C_oC1 d.log ×34, C_s23 d.log/r.x, C_aC3 99–104).
- **r.e / r.x cells:**
  - C_oC1 61/63 and C_aC3 114: LEN = base + Δeng + Δdos (8532 − 2 + 32 = 8562; 17115 − 5 + 520 = 17630).
  - D_pwD1 27: the clipped view window shifts.
  - C_s23 185/190: dossier's move row names the problem by its corrected statement, and engine37's E11 makes that statement clean: «۱۶ تا مهمون». The dossier tip alone shows «۱۶ تان تا». The merge is better than either tip here.
- **Verdict:** both modules do what their hand-backs say on the same turn. No need is broken. 0 defective.

## 4. Closed questions to her: 257 ⇒ 255 (`cls/q_*.json`)
- Per source: engine37 257 ⇒ 257 (2 rewordings) · date37b tip 257 ⇒ 255 · dossier37c tip 257 ⇒ 255. Both drops are date37's.
- **A_s03 t153, −1 (date37 A36-3, `D37.filedElse`).** The ask «همان «پنجشنبه برهانِ کاملشو می‌نویسم» بود؟ انجام شد؟» is gone.
  - The frozen reply files her message as `practice_log` (45 %, ok:false). It is a retrieval practice, not the plan's complete proof.
  - pl1 stays open, and its «امروز» row «📅 … روزش (۳۰ مهر) گذشت — انجام شد؟ یا روزِ تازه؟» stays, in base and new alike.
  - So the question still reaches her. **Not a lost needed question.**
  - Note: FILTER36 had called the merge36 ask «needed». The accepted round-36 ruling A36-3 now covers it through a verified model record.
- **D_aD2 t11, −1 (date37 R36-D-22 / D31-2).**
  - Her «آره آخر آبان یادم بنداز» answers the open ask (pl1, 30 Aban). The page books pl1 for 2026-11-21.
  - Base re-asked a new «شنبه ۳۰ آبان … درست است؟» and later called it «بی‌جواب». **The re-ask was not needed.**
  - The other open ask («ریاضی پنجشنبه صبح») is kept and reported as unanswered.
- **Rewordings:**
  - C_aC3 and C_oC1 (E11).
  - C_s22 and D_s35: the date ask now quotes her corrected words («مهلتش تا شنبه‌ست», «۲۰ آبانه»), matching the day it proposes.
- **Kept, needed:** D_tD2 t34+. The unanswered «یکشنبه می‌رم بنگاه …» date ask no longer drops out of «امروز». At t55 it becomes «روزش گذشت — انجام شد؟».

## 5. The 3 rewritten suite checks (73ae11d3 versions, run myself on the merged build)
| check | result on merged | two-sided? | verdict |
|---|---|---|---|
| engine37 [F] A36-4 flag side (`/اصلاح شد: (?:شرط به حرفِ خودت\|حسابِ تو): «۷»/`) | `probe/rw_eng.out`: NO ERRORS | yes (see below) | **Real check.** |
| dossier37 [L] s06 (`/«[۷۸]» \(اصلاح شد ⇐ «[۸۷]»\)/`) | `probe/rw_dos.out`: PASS | — | **Real check of D4, but loose.** |
| date37 [L] C31-47~nothing-moved-line | `probe/rw_date.out`: OK | yes (see below) | **Real check.** |

- **engine37 A36-4** (`probe/a364_mrg.out`, my own replay of A_s06 r36):
  - With E_OLD alone, p15 shows «✓ اصلاح شد: حسابِ تو: «۷» (اصلاح شد ⇐ «۸»)» plus the stale proposals. This is the old engine path, under dossier's label.
  - **Both flags:** «✓ اصلاح شد: شرط به حرفِ خودت: «۷» …». The old label returns.
  - No flag: p15 shows «↩ … هنوز ثبت نشده بود … چیزی عوض نشد» and p16 shows «حسابِ تو: «۸» (اصلاح شد ⇐ «۷»)».
  - The label is dossier's domain, and its own A36-2 s06 instance still guards it.
  - Suggestion: E_OLD ⇒ expect exactly «حسابِ تو», and E_OLD + DS_OLD ⇒ «شرط به حرفِ خودت».
- **dossier37 s06:**
  - On merged, p15 no longer lands (A36-4). The landed pair is p16's «۸» (اصلاح شد ⇐ «۷»), which is whole.
  - The character classes would also accept the identity pairs «۷»⇐«۷» and «۸»⇐«۸». Tighten it to `«۷» \(اصلاح شد ⇐ «۸»\)|«۸» \(اصلاح شد ⇐ «۷»\)`.
- **date37 C31-47:**
  - The new form passes on merged, where the line is engine37's A35-4 «✓ اصلاح شد: 🎯 … اصلاحت («۸۰ دقیقه» به‌جای «یک ساعت و نیم») کنارِ مدرک ثبت شد؛ داوری همان ماند».
  - The old form passes on merged with E_OLD (`probe/c3147_mrg_RB37_ENGINE37_OLD.out`), which proves the interaction.
  - **With RB37_DATE37_OLD** (`probe/rw_date_DOLD.out`), the new form is **BROKEN**: the old date path asks «📅 «جلسهٔ شنبه یک ساعت و نیم نبود» — شنبه ۷ آذر — درست است؟».
  - 80 min > 1 h, so the 🎯 judgement «شد» rightly stays.
  - Its C31-47 premise (a genuine no-op retract) no longer arises on this turn. A no-op look-alike elsewhere would keep that protected. date37b's movedAsk was reverted, so nothing is lost now.

## 6. A34-8/C35-1 s02: the stale ask is really gone (`probe/s02_{base,dos,dat,mrg}.json`, A_s02 of `fixtures/r37_dossier37`, full replay)
- **Base and the dossier37c tip (no date37b):**
  - pl1 «بارگیری هم ۱۴۰۵/۹/۱۲ ـه» keeps `whenPend 2026-12-03`.
  - «امروز» keeps «📅 … ۱۲ آذر — هنوز تأیید نشده؛ درست است؟».
  - The dossier37c tip's 📜 reads «روزش پرسیده شد، هنوز تأیید نشده».
  - Her later «بارگیری افتاد شنبه ۱۴ آذر» is booked as a separate row.
- **Merged = date37b tip:**
  - There is ONE plan, pl1 «بارگیری افتاد شنبه ۱۴ آذر», `when 2026-12-05`. `textHist` keeps the 12 Azar text (why fell37).
  - No `whenPend`, no `datePends`, and no stale row in «امروز».
  - 📜 shows «موعد: ۱۴ آذر ۱۴۰۵».
  - She saw «(به‌جای ۱۲ آذر)» in the ask, said «آره», and got «✓ … ۱۴ آذر ۱۴۰۵».
- **Conclusion:** the stale question is resolved in the state itself, not hidden in the display. The 57th instance correctly does not arise.

## 7. Defects
### F37-1: run r31 A_s01, turn 243 (her «آهان، ۲۱۶ میلیون، هزار رو اشتباه نوشتم.»); visible in the chat line and in the session 📜 retract row from t243 to the end
**Source:** dossier37 alone, A36-2 / D4 `DS37.qtyPair`, called from a38_live.js:5941. It is not an interaction: merged = dossier37c tip, and DS_OLD gives the base form.
- **What she sees:** «✓ اصلاح شد: حسابِ تو: «۲۱۶ میلیون» (اصلاح شد ⇐ «۲۱۶ هزار») · ثبتِ «از گفت‌وگو»: «۱۸ میلیون» (اصلاح شد ⇐ «۲۱۶ هزار»)».
- **Why it is wrong:**
  - The record «اجارهٔ یک سال هم ۱۸ میلیون × ۱۲ = ۲۱۶ هزار» became «… = ۲۱۶ میلیون».
  - The page says 216 thousand was replaced by 18 million. That is a wrong value, shown to her and kept in her dossier.
  - Base showed the bare «میلیون» ⇐ «هزار» (the A36-2 defect). The fix turned an unclear pair into a false one.
- **Root:** `grow(T, tok)` in a52_dossier37.js takes `s.indexOf(k)`, the first «میلیون» in the new text, which is «۱۸ میلیون». It should take the occurrence at the position of the changed token, inside «= ۲۱۶ میلیون».
- **Suite gap:** `test_tour1_r37_dossier37.js` «A36-2 s01 p19 (cut value)» only checks that «میلیون» ⇐ «هزار» is absent, so it passes on the wrong pair.
- **Scan:** I checked every new «X» (اصلاح شد ⇐ «Y») and «X» به‌جای «Y» pair in the merged r31 tour against base (`cls/pairs.py`, `pairs2.py`: 30 + 24 distinct). This is the only wrong pair.
- **Needed fix:**
  - grow both sides at the offset of the minimal diff (pass the diff position from a38 `note()` / a27), so the grown n and o are the same quantity;
  - if the two grown sides do not share that position, keep the context form (no pair).
- **Red-first:**
  - A_s01 r31 upto 243 must show «ثبتِ «از گفت‌وگو»: «۲۱۶ میلیون» (اصلاح شد ⇐ «۲۱۶ هزار»)».
  - Make the suite check assert the value («۲۱۶ میلیون» ⇐ «۲۱۶ هزار»), not just the absence of the bare form.

## 8. Watch items (not failing)
- **W1, D_pwD1 t6 📜 (dossier37 D5, also in the dossier tip alone):** «… — چیزی عوض نشد ¦ چیزی عوض نشد — از آن تکه رکوردی ساخته نشده بود». The no-op is said twice in one row. Cosmetic.
- **W2, C_s23 (pre-existing, ruled to engine37b):** «۳ ⇒ ۳٫۶» (18 guests) and «۳ ⇒ ۳٫۷۵» are the same in base and merged. They are engine37b's class-ج recompute, not the merge's.
- **W3, D_aD2:** date37's new row «امشب بهش میگم …» carries «موعد: روزی برایش ثبت نشده — پیگیری در جلسهٔ بعد» (dossier NODAY label). «امروز» shows «قولِ بی‌تاریخ». This is acceptable for a same-evening promise, followed up next session.
- **W4:** the two rewritten checks could be tightened (§5).

## 9. Limits
- The frozen r31 replies cannot reach model-driven paths that the replies do not carry.
- I did not toggle flags on the 55 single-source runs. There the merged field equals that tip's field exactly (the fix-preservation and whole-field equality above).
- I did not toggle each date37b fix alone. date37b's own r31 delta over date37 is environment only (its hand-back), and my s02 probe covers A33-7.
- The 2,969 dossier37 turns were checked by changed-line pattern, not one by one: every changed chat line (`cls/sys_main.txt`), every new correction pair (§7), and the ownership moves (`cls/own_dos.txt`). The moves are her corrections and plans filed under the problem they belong to.
