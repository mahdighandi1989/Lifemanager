# Round 33 fixer «stale33» — staleness engine at its root (FIX33)

## ▶ RESUME
- **State: second pass (coordinator: 0 unexplained).** a45 restores the stale mark on a prior step written after the datum in its source message (A_s01) — commit e05c9554. Running: NEW2 dump (`stale33/NEW2`, `dumpbase.sh <worktree dist> NEW2`), batch `stale33/g8/RESULTS`. Done: base-vs-base dump `stale33/BASE2` (6 runs) + `stale33/seteq2.js` / `stale33/tokdiff.js` checks. Next: diff BASE vs NEW2, classify with tokdiff, hand back.
- **Earlier state: DONE — handed back.** Worktree `/tmp/claude-0/s/967059300564/scratchpad/wt_stale33`, branch `fix33-stale33` (not pushed). Code final at cdd429b1 (bundle lla.573ccf5b7c.js); later commits are tests/docs only.
- Evidence (scratch): base/new dumps `/tmp/claude-0/s/967059300564/scratchpad/stale33/BASE`, `/tmp/claude-0/s/967059300564/scratchpad/stale33/NEW`, diff `/tmp/claude-0/s/967059300564/scratchpad/stale33/diff.md`, test batches `stale33/g6/RESULTS`, `stale33/g7/RESULTS`, red-first log `stale33/t_stale_base_final.log`.
- If resumed: nothing pending in this card; the coordinator verifies and merges. Open items below.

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
| A31-33 | NOT FIXED | «۱۶ ⇒ ۱۸، ۱ ⇒ ۳» is tier ج; quarantining it broke 7 bank cases — RULING NEEDED |
| R33-D-5 | PARTLY (the wrong «۴۰ ⇒ ۵۲» and «۱۰، ۴۰» are gone; remaining list not verified item by item) | probe only |
| R33-D-3 | FIXED in probe (8 L trial no longer listed); the «۱۰، ۳، ۱، ۴: از ۲۰ لیتر؟» ask remains (noise) | probe only, no test |
| A33-15, A33-10 | NOT FIXED | the ask comes from a27 results path (`liveRestsOn` «unknown» ⇒ ask) — asking is allowed by §10.2 but is noise; needs `computed_from` from the model |
| C32-5, C32-7 | NOT FIXED | an operand that is the result of an accepted proposal still enters with its old value in the chat path |
| R33-D-11, R33-D-12, R33-D-17, A33-17, A33-20, A31-39, R32-D-2 | NOT FIXED | not reached in this cycle (R33-D-12/17: an old value in her NEW message is meaning — needs a model report) |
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
