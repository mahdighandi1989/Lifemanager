# Round 33 fixer «stale33» — staleness engine at its root (FIX33)

## ▶ RESUME
- **State: DONE (second pass, 0 unexplained).** Branch `fix33-stale33`; code final at e05c9554 (bundle `lla.75922f3902.js`); later commits tests/docs only.
- Evidence: `/tmp/claude-0/s/967059300564/scratchpad/stale33/` — BASE, NEW2 (final whole-tour dumps), `diff2.md`, BASE2 (second base dump of 6 runs), BASE3/NEW3 (repeat dumps of D_s31), `seteq2.js` (order-only check), `tokdiff.js` (item-level token diff), batch `g8/RESULTS`.
- Nothing pending in this card.

## Whole-tour replay classification (BASE vs NEW2: 112 runs, 8281 turns, NONREPRO excluded; 200 changed turns in 11 runs; unexplained 0)
| Run | Turns | Class | Proof |
|---|---|---|---|
| C_pwC1 | 29 | intended | C33-15 / C32-17 (prior steps rewritten with 2.5 ha go stale through `der33`) |
| D_tD3 | 45 | intended (+ one explained side effect) | R33-D-15 («مانده: ۳ گام»: marks of «۱۸۵ ⇐ ۱۹۵» survive the take-back). c60 (bags «۳۰ هم نیست، ۳۵»): base proposed «۱۰ ⇒ ۱۰٫۵», new proposes nothing new; «۲۵ × ۰٫۴ = ۱۰» stays marked from c59 with the old (also wrong in base) «۱۰ ⇒ ۹». Both builds wrong here (should be 14); the mark stays, so she is still told it is stale — pre-existing defect, open |
| A_s01 | 15 | intended (improvement) | c361 now equal to base (step 1 «۱۸ × ۱٫۲۲ = ۲۱٫۹۶» is marked again: written after «اجاره الان ۱۸ میلیونه» in the same source message). c365–c378: after she rewrote step 1 to «همون ۲۳٫۱۸ درسته» (= 19 × 1.22) and then took the rent back to 18, new marks step 1 stale (`der33`, by:"der33") — correct, 23.18 was computed with 19; base left it unmarked. c378: the mind-card percentages follow from that one extra stale step |
| D_pwD1 | 29 | intended | c17: she rewrote step 4 IN the correcting message with the new value («۲۲۱ ضربدر ۸ میشه ۱۷۶۸»); base's «گامِ ۴ کهنه — با ۸ دوباره» (proposal 1768 ⇒ 1870) was wrong. The ledger mark from the chain (`stale25`, 1700 ⇒ 1360) is in both builds. Later turns: the dossier labels that change «بازنویسی» instead of «اصلاح» |
| B_nB2 | 23 | intended (item by item) | the only removed item is «۲ میلیون و ۸۵۰ ⇒ …» — her own wrong subtraction, which she corrected herself in the next message («۸ میلیون منهای ۶ میلیون و ۱۵۰ میشه ۱ میلیون و ۸۵۰»); 1,850 and the rest of the list are unchanged |
| B_pwB1 | 10 | intended (item by item) | removed «۱، ۱٫۵، ۳٫۰۶ (۳٫۰۶ ⇒ ۳٫۶۷۲) … حساب شده بود؟» after «اختلافِ ارتفاع ۱۸ نه ۱۵»: «۱» = step 16 «۱/۲ + ۱/۳ + ۱/۴», «۱٫۵» = step 17 hours, «۳٫۰۶» = step 18 «۱۸۰ × ۱٫۷ = ۳۰۶ وات‌ساعت» — none uses the height; one noise question fewer |
| C_s29 | 30 | intended (item by item) | 1 turn order-only (sample cards); 29 turns = removal of «۲۰ ⇒ ۲۲» only (tokdiff): «20» is the inner sum of her example «2(1+19) = 40», not built on the edge length |
| A_s05 | 4 | environment | `seteq2.js`: same items, other order (🎯 list) |
| C_pC2 | 2 | environment | `seteq2.js`: same items, other order (cards) |
| B_s19 | 9 | environment | a second base dump (BASE2) differs from BASE in exactly the same 9 turns |
| D_s31 | 4 | environment | two dumps of the new build (NEW2, NEW3) differ from each other in the same 4 turns (which of three predictions due at the same moment is shown first); base dumps BASE and BASE3 agree; stale33 does not touch 🎯 code |
Closed questions to her (distinct lines in the dumps): «از … حساب شده بود؟» 41 ⇒ 38; ❓ 113 ⇒ 113; «این‌جا هم عوض شود؟» 152 ⇒ 152; «کدام …؟» 474 ⇒ 474.

## Per id
| Id | Result | Test / why |
|---|---|---|
| C33-15 (S1) | FIXED | `test_tour1_r33_stale.js` C_pwC1 p36 (red on base, green; two-sided with S33_*; look-alikes p10, p24) |
| A33-16 | FIXED (proposal «۲٫۷۵ میلیارد ⇒ ۲ / ۲٫۴», no «⇒ ۳ میلیارد») · «۲ ⇒ ۳» of «دو سال خیلی دیره» OPEN | A_s04 p23/p24; «۲ ⇒ ۳» comes from tier ج across records — RULING NEEDED |
| R33-D-14 | FIXED (only «۴۲ ⇒ ۴۳») | D_tD3 p39 |
| R33-D-15 | FIXED | D_tD3 p15 (prior marks of «۱۸۵ ⇐ ۱۹۵» survive the take-back of 130) |
| A33-6 | FIXED | A_s02 p20 |
| C32-17 | FIXED (steps rewritten with 2.5 ha go stale via der33; label «از ۲ هکتاره» A30-10 display stays) | C_pwC1 p32 |
| A32-8 | FIXED | A_s07 p12 (measured «۱۱» not asked) |
| A31-33 | OPEN (coordinator ruling) | tier ج stays; root fix = the model's `calc {inputs, result}` provenance (ml2) |
| R33-D-5 | PARTLY (the wrong «۴۰ ⇒ ۵۲» and «۱۰، ۴۰» are gone; remaining list not verified item by item) | probe only |
| R33-D-3 | FIXED in probe (8 L trial no longer listed); the «۱۰، ۳، ۱، ۴: از ۲۰ لیتر؟» ask remains (noise) | probe only, no test |
| A33-15, A33-10 | NOT FIXED | the ask comes from a27 results path (`liveRestsOn` «unknown» ⇒ ask) — asking is allowed by §10.2 but is noise; needs `computed_from` from the model |
| C32-5, C32-7 | NOT FIXED | an operand that is the result of an accepted proposal still enters with its old value in the chat path |
| R33-D-11, R33-D-12, R33-D-17, A33-17, A33-20, A31-39, R32-D-2 | NOT FIXED | not reached in this cycle (R33-D-12/17: an old value in her NEW message is meaning — needs a model report) |
| A_s01 c361 / D_pwD1 c17 (replay side effects) | FIXED / intended | `test_tour1_r33_stale.js` A_s01_r31, D_pwD1_r31 (+ two-sided with all S33_*) |
| B31·D37 (assigned late by the coordinator) | OPEN for round 34 | needs a model staleness report for a range correction vs her separately stated price; no model field was added in this cycle |

## Family root (what decided meaning, and what replaced it)
The staleness engine decided «this number IS the corrected datum» and «this number WAS computed from it» by equal digits (+ vetoes). Replaced by records checks only, each behind an `APP.Q31.S33_*` opt-back flag (REMOVAL_CANDIDATES):
| Flag | Where | Old deciding path (now off) | New rule |
|---|---|---|---|
| S33_RX | a45 retract ⇒ prior step | step picked by «all digits + one shared word», rewritten as «her» fix | only the datum's home (holds the model's verified quote) is rewritten; others only marked by the engine |
| S33_UNIT | a38 `pairs25` | unit read from the cut core pair («۱۲ متر») | unit read in her source sentence at the pair's own position («۱۲ متر مکعب») |
| S33_ORD | a38 `liveSessStale`, `ord27Of`, `livePriorStale` | chat path without a live problem had no writing order; no key ⇒ no order | writing order always; key from the datum's own clause (counter words take the counted noun); inside the source message, a number before the datum's clause is not the datum; order cuts only the corrected datum's roots |
| S33_IMPL | a38 `staleCore25` tier (د) | guessed one-op relation between two numbers anywhere in the problem | no mark, no question (tier ج inside her own message stays) |
| S33_CUR | a38 `props29` | one intermediate value per datum | every value in the correction log is the datum inside its own time window ⇒ recompute with current inputs |
| S33_BACK | a38 `staleMark1` | a take-back cleared every prior-step mark | only the marks of its own chain (`c29`) |
| S33_DER | a45 `applyFix` + retract | a step she rewrote from a stale mark lost its link to the datum | `der33` stores the link; the next correction of that datum marks the step (no number) |
Entry point for take33 (unchanged, documented): `APP.liveRetractSessApply(sid, ref, o)` / `APP.retractMsg(sid, ref, newText, opts)` run the whole engine (`staleMark` ⇒ `staleMark1` ⇒ `chain29` + `props29`); a take-back is a correction whose chain entry has `back: true` (`chain29`), and `staleMark1` then withdraws exactly that chain's prior-step marks (S33_BACK). For a stale-mark refresh without a new correction: `APP.liveChain29(sid, D, ctx)` + `APP.liveStaleRecs(pid, sid)`.
