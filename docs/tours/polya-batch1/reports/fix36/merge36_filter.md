# merge36 (c49b580a) — merged-tree filter classification (Pólya tour, r31 whole-tour replay) — FILTER36

**Verdict: the r31 diff is clean (0 UNEXPLAINED, 0 defective INTERACTION), but the merged tree is NOT clean: 3 defects.**
- **D1 and D2 come from merge36's own fix `M36_RETRY` (C35-10, rulings36 §take36-2).** They show on the r35 pwC1 path (probes in `S/f36/probe/`). The frozen r31 replies cannot reach them.
  - D1: in the very next message after the refusal (pwC1 u29 «… ۶ نبود، ۷ میلی‌متره»), one of her two corrections is silently lost. Then «۱۰۰ ⇒ ۱۸۰» is **recorded as accepted** when the right value is 210.
  - D2: when the re-send lands, the «کارِ پیشینِ تو» ledger steps are not marked stale.
- **D3 is a need-map defect of bind36 alone (`BN36_STAGE`)**, and it is in the r31 diff (A_tA1). Her review lesson is no longer counted in «کارنامهٔ ذهن».
- The C35-10 watch question: «۱۰۰ ⇒ ۱۸۰» itself is right at the moment it first shows (3 ha × 6 mm = 180 m³). The three neighbours «۵۴ میلیون ⇒ ۶۰ میلیون، ۱۲ ⇒ ۱۸، ۵۲ ⇒ ۵۸» are wrong dependencies. They come from the stale engine and are pre-existing: the same line appears on the pre-take36 path. They are not caused by the merge.

S = `/tmp/claude-0/s/967059300564/scratchpad`. All my files are in `S/f36/`: scripts and outputs in `S/f36/cls/`, probes in `S/f36/probe/`. Nothing in the repo or in any worktree was edited.

## 0. Builds and dumps
Every build comes from `git archive <commit>` (apps/learning-architecture, docs/supervisor, frontend/public/assets/lla, frontend/src) plus `build.py`, in `S/f36/b_<name>`. Each md5 matches the page the fixer or merger tested.

| build | commit | md5 | equals |
|---|---|---|---|
| base | 682d62c7 (with `docs/supervisor/ownership.json`) | c7e2fb5f… | `m36/base.html` = `bind36/base.html` = `date36/base.html` |
| bind36 tip | ac891417 | af1b3cac… | `bind36/head2.html` = `wt_bind36` dist |
| date36 tip | 3ffe19ce | 795c3ce9… | `date36/final.html` = `wt_date36` dist |
| take36 tip | 1fc9d49e | e14e4e93… | `wt_take36` dist |
| merge36 | c49b580a | 1fd0a04f… | `m36/h5.html` (bundle `lla.66242b3870.js`; src = 3eadec08) |

- The fixers' base aaf3d561 has the same `src/` and `build.py` as 682d62c7. The harness, the r31 fixtures and `q31_legacy.json` are unchanged from 682d62c7 in all four tips. So each fixer's own replay is `m36/BASEtoday` ⇒ `D_<fixer>`.
- Dumps (`--jobs 3`, detached, run from each build's own tree, 112/112 valid; `unmatched` ≠ 0 only in A_s01 and B_tB1z, as in base):
  - `D_bind36`, `D_date36`, `D_take36`: 12-25, 19:33–20:52.
  - `D_M36OFF`: c49b580a with `LLA_Q31=M36_SHOWN,M36_R3,M36_RETRY,M36_PSTMT`, whole tour, from 20:53. It was killed at session shutdown at about 21:51 after **73 of 112 runs**.
    - The toggle check on those 73 runs (`cls/out_off.json`) changes only the merge36 cells: A_oA1 42+, A_s03 153+, C_aC3 91+.
    - Everything else is ENV or DATE: A_tA1 63 page path; B_s19 72–104, the known 🎯 REM drift; order only in A_s01 232/261, C_pC1 21 and C_s23 133/138/150/159.
  - `D_M36OFFq`: the same build and flags, only the changed runs, 21:07–21:45. It holds 17 of the 18 runs; D_s36 is missing, and D_s36 is fully take36 anyway.
- Each fixer build's dist was deleted after its dump.

## 1. Method (merge35_filter, unchanged)
- `cls/cls2.js` is the merge35 classifier pointed at the b_m36 harness. Its config is `cls/cfg_q.json`:
  - fixers = BASEtoday ⇒ D_<fixer>;
  - m36fix = D_M36OFFq ⇒ NEW112;
  - env = `m35/NEW112` ⇒ `m36/BASEtoday` (date drift).
- Outputs: `cls/out_q.json` (classifier), `cls/summ36.js` (turn classes), `solo.js` → `cls/solo.json` (fix preservation), `qcount.js` → `cls/q_*.json` (questions), `sysby.js` (per-turn added and removed chat lines, per source).
- Fix preservation: 1,300 single-fixer cells; the merged value equals that fixer's own value in 1,158. **No fix was lost.** The 142 mismatches:
  - cells whose cumulative chat also holds merge36's two asks or its R3 close (A_oA1 d.sys/d.msg, C_aC3);
  - order or PID numbering only in one fixer's own dump (A_pwA1 80–114, A_s01 232/261);
  - the known drift cells A_s05 71/77/83.

## 2. Counts per class (BASEtoday ⇒ NEW112, NONREPRO excluded: 855 turns, 1,934 fields, 18 runs)
| class | turns | fields |
|---|---|---|
| EXPLAINED-BY-take36 | 383 | 813 |
| EXPLAINED-BY-merge36 (M36_* + csRep36 state field) | 189 | 661 |
| EXPLAINED-BY-bind36 | 95 | 122 |
| EXPLAINED-BY-date36 | 65 | 200 |
| INTERACTION (≥ 2 sources in the turn), all benign | 118 | 110 |
| ENVIRONMENT | 4 | 27 |
| DATE drift | 1 | 1 |
| **UNEXPLAINED** | **0** | **0** |
| **defective INTERACTION** | **0** | **0** |

Per run:

| run | classes (turns) |
|---|---|
| A_oA1 | take36 9–41 · m36+take36 42–62 · date36+m36+take36 63–128 |
| A_s01 | m36 7 (csRep36) · take36 363–368 · date36+take36 369–379 |
| A_s03 | bind36 32–39, 44, 86, 102, 151 · m36 153–340 |
| A_s07 | take36 101–217 |
| A_tA1 | ENV 63 (page path) · bind36 76–150 |
| B_oB1 | date36 54 |
| B_s13 | bind36 35–43 |
| B_s19 | m36 46, 47, 57 (csRep36) |
| C_aC3 | date36 34–90 · date36+m36 91–115 |
| C_pwC2 | m36 17 (csRep36) |
| C_s22 | m36 51, 62 (csRep36) · date36 169–175 |
| C_s23 | take36 30–191 |
| C_s29 | DATE 105 (two sample cards with the same due date swap; listed in `m36/drift.md`) |
| C_tC1, C_tC1t | ENV 85 (page path) |
| D_arD2 | ENV 12 (order) |
| D_s31 | m36 4–5 (csRep36) |
| D_s36 | take36 6–76 |

- **ENVIRONMENT:** A_tA1 63, C_tC1 85 and C_tC1t 85: the only hunk is `m36/base.html` vs `m36/h5.html`. D_arD2 12: item order only, the same cell merge35 proved nondeterministic.
- **csRep36 cells** (A_s01 7, A_s03 154, B_s19 46/47/57, C_pwC2 17, C_s22 51/62, D_s31 4/5 `r.e`): the only hunk is the new key `coach.csRep36 = {at, plan}`. C_s22 51 is the localStorage length +57.
  - a27 `csExtra` writes this key whatever the flags are, so the flag toggle cannot remove it. It is merge36 step 3(a)'s own record, a state probe only.

## 3. INTERACTION turns (118), each checked
Every item of these turns is an exact item of one source's own replay, at the same run, turn and field. None of the lines was edited by two sources. They are cumulative lists (the chat, «امروز», d.sys) that carry one line from each source.
- A_oA1 42–128: take36's t9 line + merge36's t42 ask + date36's t63/t64 change. d.sys 64–66: base + date36 Δ + m36 Δ.
- A_s01 369–379: take36's t363 accept line + date36's A35-8, which removes the duplicate «↩ … «باشه، جمعه پیگیری کن»». The «تا جمعه امضاش می‌کنم» plan row stays in «امروز».
- C_aC3 91–115: date36's t34 removal + merge36's t91 change.

## 4. Two-need-map judgement of every changed line (`cls/sys_main.txt`; source isolated with `sysby.js` per dump)
### Closed questions to her: 256 ⇒ 257
My own `qcount.js` gives the same total.
- Per fixer: bind36 256 ⇒ 256 · date36 256 ⇒ 256 (C_s22 +2, A_oA1 −1, C_aC3 −1) · take36 256 ⇒ 255 (A_s01 −1).
- merge36 adds A_s03 +1 and A_oA1 +1. merge36's own table has no A_oA1 row because its net is 0.

The items:
- **A_s01 t363 (take36 TK36_ACC, −1).** Her «آره، همون ۲۳٫۱۸ درسته؛ سهمش هم حدودِ ۰٫۳۹ میشه» names both values. So «کدام پیشنهاد را پذیرفتی؟» was not needed.
  - Accepted: 21.96 ⇒ 23.18 (19 × 1.22) and 0.37 ⇒ 0.39 (23.18/60). Both correct.
- **A_s03 t153 (merge36 M36_SHOWN, +1).** «امروز برهانِ پنج نقطه رو بی‌نگاه نوشتم» — همان «پنجشنبه برهانِ کاملشو می‌نویسم» بود؟ انجام شد؟
  - The frozen reply carries no plan report, so the page asks and does not close from a pattern. This is the ruling (a). **Needed.**
- **A_oA1.**
  - **t42 (merge36, +1)** «با هر دو نفر حرف زدم و گزارش رو خوندم» — همان «تا یکشنبه با اون دو نفر …» بود؟ This exactly completes pl1, and no plan report came. **Needed.**
  - **t63 (date36 DT36_SEEN, −1):** the «پنج‌شنبه رسماً …» ask is gone. Frozen reply 22 does carry `plan_done {pl3}` (in the live run that was pl2), so this is the «seen, model reported» path.
    - pl2 stays open, and its «امروز» row «… روزش گذشت — انجام شد؟» stays to the end. Not a lost question. See watch W1.
  - **t64:** «باشه» now meets one question (pl3's ambiguous Friday) and asks for the day. That is needed.
  - **t9 (take36 TK36_GUESS):** the guess «۱۰۰» was refuted by method (10 × 10 counts each person with themself and every pair twice). 12 × 12 ≠ 66, so the guest-count edit does not revive it. **Correct.**
- **C_aC3.**
  - **t34 (date36 DT36_SEEN/REC, −1):** «ماهِ دوم هم ۶ میلیون کنار گذاشتم» is one occurrence of a monthly plan, not a done-candidate. **Correct.**
  - **t91 (merge36 M36_R3/SHOWN, −1 + 1):**
    - Base asked about «شنبه می‌رم بانک» and «… ۱۵ دی … آزمایش» together.
    - New closes «شنبه می‌رم بانک» with a visible ✓ line («✓ به «ماهِ پیش رفتم بانک.» ِ خودتان «انجام شد»…»): its «روزش گذشت — انجام شد؟» row was shown in «امروز» after her previous message, which is ruling (b).
    - The plan was said on 23 Aban; its day is 23 or 30 Aban, inside «ماهِ پیش». The coach's «برنامه‌های بانکِ پیشِ رو سرِ جایشان می‌مانند» refers to the plans still ahead («ماهِ دیگه …», the loan call). **Consistent.**
    - The remaining «۱۵ دی … آزمایش» ask is pre-existing noise (merge35 W3).
- **C_s22 t169/t171 (date36 C35-5, +2).** «۲۵ مهر دوباره می‌سنجمش — این روز گذشته — کدام روز؟» is needed: at t171 she asks why her edit of a past day «رفت سالِ بعد». The next-turn reminder names that question. «مهلتش تا پنجشنبه‌ست» stays in «امروز».

### Other changed lines
- **B_oB1 t28 (date36 B33·D21):** «اون رو فعلاً ثبت نکن» refers to the job offer she had just raised; the coach read it that way too. The base line «باشد — تاریخی ثبت نشد» wrongly closed the soup date question. **Correct.**
- **C_s23 t30, A_s07 t101+, D_s36 (take36):**
  - C_s23: the guess «زمان پخت … ۱۰۰ دقیقه» stays refuted under the egg-count edit, said plainly.
  - A_s07: «خطی، هر ۲ ساعت ۴ سانت» stays refuted; the differences after the edit are 4, 5, 2, 2, still not constant.
  - D_s36: the guess keeps only its own words. **Correct.**
- **B_s13 35–43 (bind36 BN36_STAGE):** base moved to «بازنگری» from word evidence, while she had only tested assumptions and the model said ph e. New shows «اجرای طرح». **Correct.**
- **A_s03 32–44 (bind36):** base jumped to «بازنگری» from «فکر کنم حل شد» (model ph c). New follows her live-problem forms (steps 32–38 plan and execution forms, 44 a boundary step, 45 closure). **Correct.**
- **A_tA1 76–150 (bind36): DEFECT D3** (below).

## 5. Defects
### D1 — run r35 C_pwC1, turns p29–p30 (u29 «و نیازِ روزانه هم ۶ نبود، ۷ میلی‌متره.», u30 «آره، همون ۱۸۰ درسته.»)
**Source:** merge36 `M36_RETRY` (a27 `retry36` in the `coach_state` wrapper), interacting with take36 `TK36_CUR`. This is a defective interaction.
- **What happens:** `retry36` replaces her current message by the refused one (u28) for the **whole** `retract` call. A27 accepts an array of up to three. It also reads the live `retNote`, which an earlier retract in the same turn overwrites.

| probe (`S/f36/probe`) | model sends at u29 | result |
|---|---|---|
| v5a / v7a | `[area re-send, depth 6⇒7]` | Depth is refused («مقدارِ درست در همین پیامِ او نیست») and not shown to her or to the model. At u30 the page writes «✓ پیشنهادِ صفحه را پذیرفتی — «۱۰۰ ⇒ ۱۸۰»». **A wrong value is recorded:** 3 ha × 7 mm = 210. |
| v7b (pre-take36 path, `TK36_CUR` on) | — | Both corrections land. At u30 the page warns: «… روی «۶ میلی‌متر» ِ کهنه … جاری: ۱۰۰ ⇒ ۲۱۰؛ صفحه چیزی را بازنویسی نکرد». |
| v8b | two coach_state actions `[depth]`, then `[area]` | Depth lands. The area re-send is refused silently, so her 3 ha correction is lost. |
| v5c | `[depth]` only | Same loss of 3 ha. |
| v8a | `[area]`, then `[depth]` | Only this order works. |

- **Needed fix:** decide the re-send per retract item, from a snapshot of the refused note taken at the start of the turn.
  - The item whose fix equals the refused fix (with another quote) is checked against the refused message.
  - Every other item is checked against her current message.
  - Any item refused while another landed must reach her (one plain line) and the next prompt's `retNote`.
  - Red-first case: r35 pwC1 upto 84 + u29 with `[A, D]` and with `[D],[A]`, then u30.

### D2 — run r35 C_pwC1, turn p29 (the re-send landing)
**Source:** merge36 `M36_RETRY`.
- **What happens:** the re-sent area correction lands («✓ اصلاح شد: … باغ ۳ هکتاره …»). But the «کارِ پیشینِ تو» ledger (`eprog_….solve.live.prior`) marks no step stale (probe v6a: steps 1–8 with no stale mark).
  - On the direct path, steps 1, 2, 3, 7 and 8 become `STALE(۳ هکتار)` and her line says «گام‌های ۳، ۷، ۸، ۱، ۲ کهنه شدند» (v6b, v4).
  - So after D1/C35-10's own fix, her old 2.5 ha steps still look valid.
- **Root:** a45 `onState` / prior-ledger update and the `prLast25` note read her current message (`lastUser` = u29 «باشه.» / the depth text), not the correction message `umR`.
- **Needed fix:** when `retry36` substituted `umR`, run the ledger propagation and the `prLast25` line against `umR` (its text and time).

### D3 — run r31 A_tA1, turn 77 (effect visible in `r.e` 84/88/103/107/119/123/137/141)
**Source:** bind36 `BN36_STAGE`, a single-fixer side effect. It fails the person's need map, not a written criterion.
- **What happens:** her lesson «درسم: ایدهٔ بزرگ رو به تکه‌های کوچیک بشکنم …» (frozen reply 16: `ph "b"`) is no longer counted «پاسخ به پرسشِ مرحله» in «کارنامهٔ ذهن».
  - The review row goes from ۸۰٪ (۳/۳) to ۷۵٪ (۲/۲).
  - The session mind event «بازنگری +» is replaced by «اجرا +» (the execution «pass»).
- **Why:** the stage stayed «اجرای طرح» at t76. That part is correct (model ph e). But at t77 only the finished stage is credited, although the model reported review for that very message.
- **Needed fix:** when the model's verified `ph` for her message is b and she answers the review content (lesson / «کدام پرسش کمک کرد»), credit the review answer even if the page's stage was still execution. Keep `BN36_STAGE` two-sided. Red-first case: A_tA1 upto 77 (r.e 84 review row 3/3).

## 6. The C35-10 watch: «۱۰۰ ⇒ ۱۸۰»
- On merge36, once the re-send lands (v1 = `m36/probe/ret_h4.out`), the page proposes «۱۰۰، ۵۴ میلیون، ۱۲، ۵۲ … (۱۰۰ ⇒ ۱۸۰، ۵۴ میلیون ⇒ ۶۰ میلیون، ۱۲ ⇒ ۱۸، ۵۲ ⇒ ۵۸)».
  - 180 = 3 ha × 6 mm × 10 m³ is correct at that moment.
  - 54 M ⇒ 60 M is only the price edit, already accepted earlier. 12 ⇒ 18 and 52 ⇒ 58 are the friction loss and total head, which come from the manufacturer table, not from the area. These are **wrong dependencies.**
  - The same line appears on the pre-take36 path (`TK36_CUR` on, v4, on both the take36 and merge36 builds), so they are **pre-existing, stale-engine family**. take36 lists the area recomputation as NOT-MINE.
- **A wrong value is recorded only through D1** (v7a: 180 accepted after her 7 mm).

## 7. Watch items (not failing)
- **W1, A_oA1 t63 (date36 DT36_SEEN), carried from merge35 W1.** A `plan_done` whose id names no open plan (here pl3, the live id of pl2) is read as «seen, not closed», so there is no ask. Unverifiable should take the old path (ask), as bind36 does for `prob`. The «امروز» row still asks her.
- **W2, C_aC3 t91 (pre-existing, merge35 W3).** The future «۱۵ دی … آزمایش» is still offered for «ماهِ پیش رفتم بانک».
- **W3, C_pwC1 stale engine (pre-existing).** The wrong-dependency proposals of §6 go to the stale family.

## 8. Limits
- The frozen r31 and r35 replies cannot exercise the model-driven paths. D1 and D2 are proven on injected replies (`ret36*.js`, the r35 pwC1 replay upto 84, her real u29/u30 texts).
- I did not toggle each M36 flag on its own. The t42/t153 asks and the t91 close are isolated as a group (M36OFFq ⇒ NEW112).
- `D_M36OFF` (whole tour, flags off) stopped at 73 of 112 runs when the session shut down. The other 39 runs were not toggle-checked.
  - Their BASEtoday ⇒ NEW112 diff is already fully classified: D_s31 csRep36, D_s36 take36, D_arD2 ENV, and the rest unchanged.
  - The focused `D_M36OFFq` covers every changed run except D_s36, which is take36-only.
