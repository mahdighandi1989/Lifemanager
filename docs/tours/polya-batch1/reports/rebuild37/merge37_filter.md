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

---

# Stage 2a: engine37b on merge37 (5f45f6b5, merge commit 3f288fa7, code 90ecbbfc, bundle lla.065eb8a7d6.js)

**Verdict: the r31 diff is clean by the bar: 0 UNEXPLAINED and 0 defective INTERACTION. The engine flag restores the stage-1 engine-off tree exactly. C s23 shows no wrong recompute. But the engine37b change has 2 need-map defects on its own lines, so the merged tree is NOT clean:**
- **F37-2 (D_tD1, engine37b E9).** The withdrawn «۲۲٫۴ ⇒ ۲۴٫۶۴» was correct and needed. It was withdrawn on a false provenance match, and the reason shown to her is untrue. **Reopen it.**
- **F37-3 (A_s07, engine37 family, present since base, in engine37b's scope).** «۱ ⇒ ۳» is still offered, although her written relation «۱۶ − ۱۵» shows that 1 does not depend on the corrected 8.

## S2-0. Builds and dumps
| build | commit | md5 | equals |
|---|---|---|---|
| merged, stage 2 | 3f288fa7 | d0bfea7d… | `m37/merged_e37b.html` |
| engine37b tip | 90ecbbfc | 5b0f36d1… | `rb37e/g/head.html` |

- Three whole-tour dumps (112/112 valid, `--jobs 3`, detached, 04:30–05:49Z): `D_mrg2`, `D_e37b`, and `D_mrg2EO` (merged with RB37_ENGINE37_OLD).
- My `D_mrg2` reproduces the merge worker's `N_e37b`: 18 turns differ, all environment (A_tA1/C_tC1/C_tC1t page path, B_s19 ×9 REM pick, C_pC2 ×2, C_s23 ×4 order).
- engine37b's own delta (my `D_eng` ⇒ `D_e37b`): A_s07 3, C_pwC1 28, D_tD1 74; plus environment cells in A_s01 2, C_s29 1 and D_s31 4. D_s31 also differs on my same-base re-dump (`D_base2`), and C_s29 105 is the stage-1 order cell. This matches the hand-back.
- Dists were deleted after the dumps.

## S2-1. Classes (NEW112 ⇒ N_e37b, NONREPRO excluded: 123 turns; `cls/out_s2.json`)
| class | turns |
|---|---|
| EXPLAINED-BY-engine37b (E9): A_s07 215–217, C_pwC1 85–112, D_tD1 7–23 | 48 |
| INTERACTION engine37b × dossier37: D_tD1 24–80 | 57 |
| ENVIRONMENT: A_tA1 63, C_tC1 85, C_tC1t 85 (page path); C_s23 133/138/150/159, C_s29 105, D_arD2 12, D_tD2 11/20/23/25/27 (order, differs on `D_base2`); D_s31 39/45–47 (same) | 18 |
| UNEXPLAINED | 0 |

- **The 57 interaction turns.** Here dossier37's aggregated 📜 correction row carries engine37b's E9 change. The only text edits are that one change: «۲۲٫۴ ⇒ ۲۴٫۶۴ / ۲۴٫۶۴ ⇐ ۲۲٫۴» removed and «— «۲۲٫۴»: بی پیشنهاد — …» added. Everything else is timestamps and the clipped window.
  - As a merge, this is benign: both modules do what they say.
  - Its content is F37-2.
- **Fix preservation** (`solo_s2.json`): 143 of 176 cells match the tip exactly. The 33 others are whole-field mismatches (C_pwC1 d.log ×28, D_tD1 d.log ×3, two r.e). Each happens because the merged field also holds dossier37's rows. At item level, the engine37b rows equal the tip's rows. No fix was lost.
- **Closed questions to her:** 255 ⇒ 255 (`cls/q_s2.json`). There are two rewordings of the stale-numbers line (C_pwC1, D_tD1), and nothing is added or dropped.

## S2-2. Engine flag on the merged tree (old paths return)
- **On the 27 flag runs:** `D_mrg2EO` (stage-2 merged, RB37_ENGINE37_OLD) is identical to stage 1's `D_mEO` (0 changed turns).
- **On the other 85 runs:** `D_mrg2EO` equals NEW112 except 6 environment cells (C_s29 105, D_arD2 12, D_s31 ×4).
- So the flag restores exactly the engine-off stage-1 tree. The old «۵۴ میلیون ⇒ ۶۰ میلیون», «۱۶ ⇒ ۱۸» and «۲۲٫۴ ⇒ ۲۴٫۶۴» come back with it.

## S2-3. The three changes, judged by the two need maps
I checked these with my own replays, using an instrumented copy of the engine37b page (`probe/e9/`, which wraps `APP.E37.verifyItems` and logs the items in and out).

### D_tD1 t7 and t14: «۲۲٫۴ ⇒ ۲۴٫۶۴» is now «بی پیشنهاد». A needed, correct number is lost, so F37-2 is a defect.
- **The moment.** She accepted the page's step 2 «با ۱۲ درصد پرت، ۲۰ × ۱٫۱۲ = ۲۲٫۴» (t5), then corrected the length 5 ⇒ 5.5 m (t7).
  - Her need is to see what her accepted step 2 becomes: 22 × 1.12 = **24.64**, which is correct.
  - The page part (the stale recompute) must give every verifiable number, and say why when it can't.
- **What the line says now:**
  - «۲۰ ⇒ ۲۲، ۲۲ ⇒ ۲۴٫۶۴، … — «۲۲٫۴»: بی پیشنهاد — یکی از عددهای حسابش در هیچ نوشته‌ای خاستگاه ندارد؛ خودت … دوباره حساب کن».
  - 24.64 now appears only against «۲۲», the superseded 10 %-waste value that she has already replaced. Her current value is left without a number, with a reason that is not true.
- **Root, from the probe** (`probe/e9/out7.json`):
  - E9 (b) takes as the operands of the acc37 step «با ۱۲ درصد پرت، ۲۰ × ۱٫۱۲ = ۲۲٫۴» every number in the text: 12, 20 and 1.12.
  - 20 is a verified dependant (20 ⇒ 22, so it is correctly exempt).
  - **12 (the waste percent) matches `staleRes` of step 6**, whose "result" is taken as the last number of «اگه ۵ میلیون وام بگیرم با سودِ ۲۳ درصد و ۱۲ قسط، قسطش رو هنوز حساب نکردم». Step 6 has no result at all.
  - So it is a coincidental value match, not a stale operand. The comment in the code itself names «tD1 «۲۲٫۴ ⇒ ۲۴٫۶۴»» as a case that should stay.
- **Fix needed:**
  - Take the operands from the step's written relation only (rel «۲۰ × ۱٫۱۲», as `rel9` does), not from every number in the text.
  - Take a stale step's value only from its written result (after =/میشه); a step with no result contributes none.
  - When (b) truly fires, word it truthfully («عملوندِ «X» نتیجهٔ گامِ کهنهٔ N است»), not with the A34-5 «خاستگاه ندارد» text.
- **Red-first:** D_tD1 r31 up to 7 (and 14) must show «۲۲٫۴ ⇒ ۲۴٫۶۴».
- The look-alike «۲۲ ⇒ ۲۴٫۶۴» belongs to the superseded value. It should give way to 22.4's line, or at least not stand in for it.
- (Later turns are frozen. She goes on using 22.4 at t24 in both versions.)

### C_pwC1 t85: «۵۴ میلیون ⇒ ۶۰ میلیون» now shows no number. The old value was WRONG, so the change is correct.
- 54 M = 12 panels × 4.5 M. The panel count came from the 2.5 ha × 6 mm energy, and 60 M was the cost she had already accepted («آره، همون ۶۰ میلیون درسته»).
- At t85 (daily need 6 ⇒ 7 mm, area already 3 ha) the old «۵۴ ⇒ ۶۰» proposed the stale earlier value. It reflected neither 7 mm nor 3 ha: a wrong dependency, as in stage-1 W3 and FILTER36 §6.
- Now: «۱۰۰ ⇒ ۲۱۰» (3 ha × 7 mm = 210 m³ ✓) and «۵۴ میلیون، ۱۲، ۵۲: از «۶» حساب شده بود؟ (… عددی پیشنهاد نمی‌کند)». This is honest and meets her need: she sees that the cost line is stale and recomputes it.

### A_s07 t215: «۱۶ ⇒ ۱۸» is gone, which is correct. But «۱ ⇒ ۳» stays, and that is F37-3, a defect.
- Her heights are 4, 9, 13, 15, 16; she corrected pot 2 from 8 to 9.
- «۱۶» is the measured height of the 10-hour pot, a datum (dl:d4). Offering 18 was a wrong number, so its removal is right.
- **«۱ ⇒ ۳» is still offered.** The probe shows the item «۱» with her written relation **«۱۶ − ۱۵»** (msg u11 «۱۶ − ۱۵ = ۱»).
  - Neither operand is 8 or a dependant, so 1 does not depend on the correction at all. No difference involving pot 2 equals 3 either (9 − 4 = 5, 13 − 9 = 4).
  - E9 (c) returns early when no operand changes (`if (!A1.ch && !B1.ch) return`) and keeps the engine's guessed 3.
- It is present since base (BASEtoday, D_eng and NEW112 all show «۱۶ ⇒ ۱۸، ۱ ⇒ ۳»). It is not caused by the merge, but it is a wrong recompute in engine37b's own scope (ruling_engine37 §2: "if they can't be verified, offer no recomputation").
- **Fix needed:** when her written relation is known and none of its operands is the corrected value or a dependant, the number is not a dependant. Drop it from the list.
- **Red-first:** A_s07 r31 up to 215 must show no «۱ ⇒ ۳».

## S2-4. C s23 in the r31 tour: no wrong recompute
Every proposal on the merged stage-2 tree is right:
- 15 guests: 24 ⇒ 30 and 3 ⇒ 3.75 (30 ÷ 8).
- 8 ⇒ 10 pieces: 3 ⇒ 3 (30 ÷ 10).
- 18 guests: 24 ⇒ 36 and 3 ⇒ 3.6 (36 ÷ 10).
- 2 ⇒ 3 pieces each: 24 ⇒ 54, with the guard «پیشنهادِ دقیقِ جاری: ۲۴ ⇒ ۵۴».
- 16 guests: 24 ⇒ 48, and «۳» بی پیشنهاد (honest).
- Cake: 1.75 ⇒ 1.5 (30/20) and 1.75 ⇒ 1.36 (30/22).
- No datum is proposed as a result.

## S2-5. Defects, stage 2a
| id | run · turn | source | fix |
|---|---|---|---|
| F37-2 | r31 D_tD1 t7 and t14 (carried in the 📜 row t24–80) | engine37b E9 (b) `verifyItems`, a50_engine37.js | operands from the step's written relation only; stale value only from a stale step's written result; truthful reason text; red-first «۲۲٫۴ ⇒ ۲۴٫۶۴» at upto 7 |
| F37-3 | r31 A_s07 t215 | engine37 family (since base), engine37b scope, E9 (c) early return | a number whose written relation has no changed operand leaves the list; red-first: no «۱ ⇒ ۳» at upto 215 |

Stage-1 F37-1 (dossier37 qtyPair, A_s01 t243) is still open and is unchanged by engine37b.

---

# Stage 2b: dossier37d/e on merge37 (8d43eb2a, merge commit 12aca9ec, dossier code e00abd1d, bundle lla.8246c45fc7.js)

**Verdict: clean. 0 UNEXPLAINED, 0 defective INTERACTION, and no new defect.**
- **F37-1 is closed**, and so is its same-root case at t362.
- **W1 is closed.**
- **No correction pair or head in the tour is wrong.** The B181 bare-unit head is fixed.
- **The rewritten r28 B181 check is still a real check** of the need.
- **The dossier flag restores the old paths.**
- Still open from stage 2a: F37-2 and F37-3 (engine37b, which stage 2c addresses).

## S2b-0. Builds and dumps
| build | commit | md5 | equals |
|---|---|---|---|
| merged final | 12aca9ec | edeabda0… | `m37/final.html` |
| dossier37d/e tip (stage-1 merged + 37d/e, no engine37b) | e00abd1d | 03fb0262… | `rb37f/d4.html` |

- Whole-tour dumps (112/112, `--jobs 3`, detached, 07:26–08:45Z): `D_fin`, `D_dtip`, and `D_finDSO` (merged final with RB37_DOSSIER37_OLD). Dists were deleted afterwards.
- My `D_fin` reproduces `N_final`. 24 turns differ, all environment: page path ×3, B_s19 ×9 (REM pick), C_pC1, C_pC3, C_s23 ×4, C_s29, D_tD2 ×5 (order).
- The dossier tip against the merged final differs by exactly engine37b's part (A_s07 3, C_pwC1 28, D_tD1 74) plus environment. There is no hidden third effect.

## S2b-1. Classes (N_e37b ⇒ N_final, NONREPRO excluded: 780 turns; `cls/out_s2b.json`, `out_s2b2.json`)
Fixers: dossier37d = NEW112 ⇒ `rb37f/ND`; dossier37d+e = NEW112 ⇒ my `D_dtip`.

| class | turns |
|---|---|
| EXPLAINED-BY-dossier37d (F37-1 pair grown at the change; t362 her-fragment pair; W1 no-op said once) | 688 |
| INTERACTION dossier37d × engine37b (C_pwC1 85–112) | 28 |
| EXPLAINED-BY-dossier37e (eval dump only: the retract record gains `full37`; never shown to her) | 57 |
| ENVIRONMENT: A_tA1 63, C_tC1 85, C_tC1t 85 (page path); D_s31 39/45–47 (differs on the same-base re-dump `D_base2`) | 7 |
| UNEXPLAINED | 0 |

- **Runs:**
  - dossier37d: A_pwA1, A_s01, B_oB1, C_pwC1, C_s22, C_s23, C_s25, C_s29 (105, order), D_pwD1, D_s35, D_s37, D_s38.
  - dossier37e: A_s03, A_s04, A_s05, A_s07, A_s10, B_bp2, B_s17, B_s18, B_s19, C_s22, C_s25, D_s34, D_s36, D_s38. All are r.e state probes.
- **The 28 C_pwC1 turns (85–112), judged by the need maps:**
  - Each snapshot carries two things: dossier37d's W1 row from t49 («حکمِ اولت درست بود» به‌جای «پس دلیلم سرِ جاشه» — چیزی عوض نشد ¦ از آن تکه رکوردی ساخته نشده بود, with the no-op now said once), and engine37b's t85 row («۱۰۰ ⇒ ۲۱۰»; «۵۴ میلیون، ۱۲، ۵۲: از «۶» حساب شده بود؟»).
  - Each item comes from one source. They differ from the dossier tip only because the tip has no engine37b.
  - Both rows tell her what is true: nothing changed, and 210 m³ is right for 3 ha × 7 mm.
  - **Benign.**
- **Fix preservation:** at item level every dossier37d/e change is in the merged tree. The whole-field mismatches are the 28 C_pwC1 d.log cells (engine37b's row in the same field) and page-path cells.
- **Closed questions to her:** 255 ⇒ 255. The only "change" is B_dB2 t9, where the order of the two options flips. That is environment (the same flip appeared on the date37b tip in stage 1).
- **Chat lines that changed:** only A_s01 t243 and t362 (plus the B_dB2 order).

## S2b-2. The items to judge
- **F37-1, closed.**
  - A_s01 t243 now reads «✓ اصلاح شد: حسابِ تو: «۲۱۶ میلیون» (اصلاح شد ⇐ «۲۱۶ هزار») · ثبتِ «از گفت‌وگو»: «۲۱۶ میلیون» (اصلاح شد ⇐ «۲۱۶ هزار»)», and the session 📜 row says the same.
  - **t362** reads «داده به حرفِ خودت: «۱۹ میلیون» (اصلاح شد ⇐ «۱۸ میلیون و ۵۰۰»)». Her chain was 18 ⇒ 18.5 («یه اصلاح: … ۱۸ میلیون و ۵۰۰») ⇒ 19 («… ۱۹ میلیونه»), so this is right. Before, the pair cut it to «۱۸ میلیون».
  - The recompute «۲۱٫۹۶ ⇒ ۲۳٫۱۸» = 19 × 1.22 is right (21.96 came from her original 18).
- **W1, closed.** D_pwD1 t6 now reads «… — چیزی عوض نشد ¦ از آن تکه رکوردی ساخته نشده بود». The same collapse appears in A_pwA1, B_oB1, C_pwC1, C_s22, C_s23, C_s25, D_s35, D_s37 and D_s38, with no meaning lost.
- **Pairs and heads** (`cls/heads.py`, plus a pair-set diff at each run's end):
  - All pairs: 373 ⇒ 371. Exactly the two wrong A_s01 pairs left (their correct forms were already pairs in that run). None is new, and none changed elsewhere.
  - The per-turn new-pair scans (`pairs.py`, `pairs2.py`) find 0 new pairs.
  - 📜 heads with a pair: 149. 34 have no digit on either side (prose and day corrections). The 4 one-sided ones are day words or prose («۲ آذر» ⇐ «دوشنبه», «۲۴ آبان» ⇐ «پس‌فردا», «پس‌فردا صبح» ⇐ «فردا صبح ۲۰ دقیقه», a verdict sentence), all right. **0 bare-unit heads.**
  - The stage-1 scan had found only F37-1 among the rest, so no pair or head in the tour is wrong.
- **The rewritten r28 bank B181 check** (`test_tour1_r28_story_bank.js`, 0a130359):
  - It now asks the ✓ mark only of her record rows (the correction row has no page mark), and it asserts the whole pair «۴۸ میلیون» (اصلاح شد ⇐ «۴۸ هزار»).
  - On the merged final it passes (`probe/b181_test_tour1_r28_story_bank.out`).
  - `RT.every` would pass vacuously if no correction row existed. My strict copy adds `RT.length >= 1` (`tests/m37_b181strict.js` in my build) and passes on final and on the dossier tip, so the row really exists and carries the exact pair.
  - **It is still a real check.** Suggestion: add `RT.length >= 1` to it.
- **The dossier flag restores the old paths.**
  - `D_finDSO` (final + RB37_DOSSIER37_OLD) equals stage 1's `D_mDSO` on the 27 flag runs, apart from 13 environment cells (B_s19 ×9 REM pick, C_s23 133/138/150/159 order).
  - On A_s01 t243 the flag side shows the old «ثبتِ «از گفت‌وگو»: «میلیون» (اصلاح شد ⇐ «هزار»)», so the dossier37d change sits behind the same flag.

## S2b-3. Open defects after stage 2b
| id | status |
|---|---|
| F37-1 | **CLOSED** (dossier37d) |
| W1 | **CLOSED** |
| F37-2: D_tD1 «۲۲٫۴ ⇒ ۲۴٫۶۴» withdrawn on a false match | open, stage 2c (engine37c) |
| F37-3: A_s07 «۱ ⇒ ۳» against her written «۱۶ − ۱۵» | open, stage 2c (engine37c) |
