# Round 32 fixer «corr32» — F8 corrections after the pilot (apply / recompute / take-back / closed-question quality)

## ▶ RESUME
- **Base:** 9afe1d36 (work branch claude/life-program-flow-diagram-q37jvr). Worktree branch of this fixer; not pushed, not on main.
- **State: STOPPED by the owner (2026-12-21).** All code, tests and docs are committed on this worktree branch (not pushed, not merged). Code head for the replay = 6f52ce5e (later commits are docs only). Tested green so far: `test_tour1_r32_corr.js` (every id case red on base 9afe1d36 ⇒ green), `test_tour1_r31_f8_pilot.js`, `test_tour1_r23_correction.js`, `test_tour1_r17_coach.js`, r18/r19b coach; docs gate 14 passed.
- **Lost scratch results (must be re-run):** the whole-tour dump of the new build (stopped at 11/112 runs, `<S>/corr32/NEW` — discard), the diff against the pilot dump, the closed-question count, and the gate list `<S>/corr32/gate_list.txt` (bind_oracle 373/373, r31 answer/propagate, correction banks r22–r29, r28 story/prior, r27b leftovers, r19b/r20/r21 live). Nothing else is only in scratch.
- **Exact next step (S = /tmp/claude-0/s/967059300564/scratchpad; W = this worktree):**
  1. `cd W/apps/learning-architecture && python build.py && rm -rf S/corr32/newdist S/corr32/NEW && cp -r dist S/corr32/newdist`
  2. `LLA_FILE=S/corr32/newdist/learning-architecture.html LLA_BROWSER_TIMEOUT=3600 node tests/tour1_r31_fullreplay.js dump --out S/corr32/NEW --jobs 2` (≈1.5–3 h; at most 2 browser jobs machine-wide)
  3. `node tests/tour1_r31_fullreplay.js diff S/f8/DUMP_MERGED S/corr32/NEW --exclude tests/fixtures/r31_tour/NONREPRO.json --report S/corr32/diff.md` (DUMP_MERGED = pilot final dump, same src as base 9afe1d36; if it is gone, dump the base build `S/corr32/basetree` the same way first — recreate it with `git archive 9afe1d36 apps/learning-architecture frontend/public/assets/lla | tar -x -C S/corr32/basetree` + `build.py` there).
  4. Classify every changed run (intended / side effect / unexplained), count page closed questions («❓» sys lines) base ⇒ new, then run the gate list: for each file `LLA_FILE=S/corr32/newdist/learning-architecture.html LLA_BROWSER_TIMEOUT=3600 node tests/<file>` (list in S/corr32/gate_list.txt, or rebuild it from this card).
  5. Fill «Numbers», commit, hand back to the coordinator.
- **Base build for red-first:** `git archive 9afe1d36 apps/learning-architecture frontend/public/assets/lla | tar -x -C <S>/basetree` + `build.py` there; run tests with `LLA_FILE=<that dist>`.
- **If resumed:** `python apps/learning-architecture/build.py`; compare `git log` with the «Commits» table below; continue at the first id not marked.

## Commits
| Commit | What |
|---|---|
| 8349c358 | `tests/r32_pack.js`, fixtures `r32_tour/` (A s01 s03 s05 s07 s08 s09 tA1 pA2 · B s14 oB1 nB3 · C s23 pwC1 aC3 · D tD1 oD1 dp2 tD3), replay `LLA_FX_DIR` |
| f3f120a4 | take-back: A32-5 (arith keeps her line), B32·D14 + B26·D31 (verdict / «حل شد» from the result record + model rests), B32·D22 (record chain) |
| eb5637e3 | R32-D-14: a held line with a stale mark is a reported change |
| ac7e749d | A32-18: compound amount replaced whole in the chat statement (value check; magnitude from her source sentence) |
| 6dabfce6 | C32-12: proposal refused after another operand of its step was corrected |
| d7718cd2 | closed questions: both reported values in her sentence ⇒ no ask (A32-3, R32-D-7); third value ⇒ no «no» (C32-8, R32-D-6); word-number fix named (C32-11); flags C32_SIGN / C32_THIRD |
| 19edf7d4, 6f52ce5e | docs: WORKLOG 194, PROGRESS 191, HANDBOOK §12 row 129, AUDIT_LOG, experience, REMOVAL_CANDIDATES; docs gate 14 passed |

## Per id (test = `apps/learning-architecture/tests/test_tour1_r32_corr.js`, red on base 9afe1d36 ⇒ green)
| Id | Result | Proof / why |
|---|---|---|
| A32-5 (S1, A s08 p14) | FIXED | arithmetic keep (a46 before ✓ / after ✗) ⇒ her line stays; page line says so; look-alike: «۹ + ۵ = ۱۴» recorded |
| B32·D14 (S1, B s14 p8) | FIXED | verdict withdrawn from the result record of the corrected message; «حل شد» set aside (model rests ∋ solved); look-alike p7 comparison keeps both |
| B26·D31 oB1 «حل شد» stays | FIXED | same path (rests ∋ solved, verdict withdrawn here); look-alike: other problem of the session untouched |
| B32·D22 (nB3 p9) | FIXED | record chain (`it.was[].corr` = same message) ⇒ applied, no ask; look-alike: her own «۱۸ + ۷ = ۲۵» stays |
| B32·D18 (oB1 p26) | RULING NEEDED | pinned goal is the model's own summary (`o.pinned`); the existing datum verifier (sameDatum26) reads «۵ روز» goal and «۵ روز از ۷» count as one datum — telling them apart is meaning. Options: (a) page stops asking about the model-owned pinned (model re-emits `pinned`; reopens the page-ask half of A23-30), (b) a model field. Not changed. |
| R32-D-14 (S2, tD1 p26) | FIXED (truthful line) | held stale line reported as a change; her line keeps her words + «⟳ کهنه». Still open inside: the stale line also lists «۱۵۰ هزار، ۲ میلیون و ۶۰۰» (install cost, not from 160) and gives no number for «۲ میلیون و ۸۸۰» (toman scale) — staleness engine, see C32-5 |
| A32-18 (S2, A s01 p73) | FIXED | compound pair by value in the chat statement; look-alike p72 «۱۹ میلیون» (not «۱۹ میلیون و ۵۰۰») |
| C32-12 (S2, C s23 p20) | FIXED | correction log (time + old value) vs the step's own numbers; look-alike p18 «همون ۳۰» still accepted |
| A32-3 noise (s09 p18, s03 p21, pA2 p10), R32-D-7 (tD3 p55) | FIXED | both reported values in her own sentence ⇒ no closed question, report applied |
| C32-8 (C s23 p34), R32-D-6 (tD3 p56) | FIXED (C32-8 tested; R32-D-6 shape no longer reached in tD3 because p55 no longer asks) | third value ⇒ question closed `third`, nothing stored, her words echoed; look-alike «آره.» stays yes |
| C32-11 (C s23 p33) | FIXED | word-number fix is a value ⇒ named in the question |
| C32-5, C32-7, C32-17, A32-8 | NOT FIXED | staleness engine (`a38 staleCore25` tier-4 implicit relations / prior-step operands): «can be computed from» taken as «was computed from» and operands not taken at their current (accepted) values. A32-8: «۲۴ ساعت نور فقط ۱۱ سانت شد» (her measured result, `coachEv res`) read as 17 − 6 via the session fallback added by propagate (ord31). Needs its own family; no safe local fix found. |
| A32-2 (S2, A s09 p20) | NOT FIXED | second correction of a value that the first correction wrote into live-problem records (statement, form datum) — `a38 retractOne`/`derivedSlots` select records by source message only; the chain fix done for chat records (B32·D22) is not there yet |
| A32-16, R32-D-2, C31-23, pilot P01/P06 | NOT FIXED (not reached) | apply-engine identity/statement-garble cases; not worked in this round |
| R32-D-3, R32-D-10, dp2 «۲۰۰ ⇒ ۱۰», tD3 bags «۱۰ ⇒ ۱۰٫۵», A32-7 | NOT FIXED (not reached) | units/scale family; A32-7 is a date ask on a past report ⇒ belongs to «dates32» |
| R32-D-4 (coincidental number), R32-D-5 (chat «بله» to «این‌جا هم عوض شود؟» ignored), A32-6 | NOT FIXED | R32-D-5 is answer routing of the copy ask (→ «ask32»); R32-D-4 is the staleness engine (same as C32-5) |
