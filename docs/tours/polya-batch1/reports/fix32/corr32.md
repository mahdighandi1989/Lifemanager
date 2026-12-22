# Round 32 fixer «corr32» — F8 corrections after the pilot (apply / recompute / take-back / closed-question quality)

## ▶ RESUME
- **Base:** 9afe1d36 (work branch claude/life-program-flow-diagram-q37jvr). Worktree branch of this fixer; not pushed, not on main.
- **State:** DONE (resumed 2026-12-22 after the owner's stop). Code head cc24aa08; whole-tour replay, diff, question count and gate list done — numbers below. Remaining step for the coordinator: verify, then bundle or merge into the work branch (not main).
- **If resumed:** nothing is pending in this card; the scratch evidence is `/tmp/claude-0/s/967059300564/scratchpad/corr32/FINAL` (112 dumps), `/tmp/claude-0/s/967059300564/scratchpad/corr32/diff_final.md`, `/tmp/claude-0/s/967059300564/scratchpad/corr32/gate_final/RESULTS` and `/tmp/claude-0/s/967059300564/scratchpad/corr32/final_tests.log`.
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
| 5503f710 | replay side effects: a third value counts only when no reply number is one of the question's values (A_s01 «درآمد همون ۶۰ بود …» stays «no»); the held note never quotes page-made text |
| 939da399 | a held stale line in the chat-only path is shown as «her line — stale note», not a text diff (B_nB1) |
| 99eab3f9 | both-values check also needs the fix's quantity word in the quoted record (bank R24 #81 «۱۲ نفر» vs «۱۵ صندلی») |
| cc24aa08 | the C32-12 check skips the correction that built the proposal (bank R27b c68) |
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

## Numbers (before = base 9afe1d36, after = this branch)
- **bind_oracle** (`test_tour1_r31_bind_oracle.js`): 373/373 ⇒ 373/373 (correction 119/0/36, lookalike_synthetic 69/0/27, second_correction 119/0/36, lookalike_natural 66/0/10).
- **Tests:** `test_tour1_r32_corr.js` has 23 replay checks over 18 round-32 fixtures. On base 9afe1d36 every id check is red and every look-alike is green; after the fix all are green. Gate list on the final build: r17/r18/r19b coach, f8_pilot, r23/r24/r25/r22 correction, banks r26–r29, r28 story/prior, r27b leftovers, r20 coach, r19b/r20/r21 live, r31 answer, r31 propagate — all green. r24 #81 and r27b c68 were red on the intermediate build and are fixed in 99eab3f9 / cc24aa08. Docs gate 14 passed.
- **Whole-tour replay** (`tour1_r31_fullreplay.js`, 112 runs / 8281 turns; base = `/tmp/claude-0/s/967059300564/scratchpad/f8/DUMP_MERGED`, the pilot's final dump with the same source as 9afe1d36; NONREPRO excluded, 199 turns). The new build was dumped at 6f52ce5e. The 18 runs that changed were dumped again at 5503f710, and B_nB1 at 939da399. Result: **268 turns changed in 13 runs. Unexplained: 0.**
  | Run | Turns | Class | Why |
  |---|---|---|---|
  | A_s01 | 22 | intended (+2 environment) | the second correction of «پولِ رنگ» reaches the chat record it already rewrote (record chain), with no «این‌جا هم عوض شود؟»; turns 232/261 have the same lines in another order |
  | A_s02, C_aC3, C_pwC1, D_tD1, D_tD3 | 5/22/21/31/42 | intended | the kept line that got «⟳ کهنه» is listed among the changes (R32-D-14 family); C_pwC1 and D_tD1 no longer say «چیزی ثبت نشده بود»; D_tD3 msg `corr.n` +1 |
  | B_nB1 | 33 | intended | same, chat-only path: «her line» — stale note |
  | B_nB3 | 21 | intended | B32·D22: the second and third corrections reach the same row, with no copy question |
  | B_s18 | 32 | intended | the model's rests include «solved» and the verdict is withdrawn ⇒ «حل شد» is set aside too (B26·D31 family) |
  | C_s23 | 28 | intended (+4 environment) | C32-12: «آره، همون ۳٫۷۵» after «۸ ⇒ ۱۰» is refused, and the page names the base; then the turns shift. Turns 133–159: same-minute dossier lines in another order |
  | D_s35 | 1 | intended | the API listing gains `liveCmp32` |
  | B_oB1 | 1 | environment | a millisecond timestamp (`ptsAt`) inside a recorded message |
  | B_s19 | 9 | environment | ids and ordering only; two dumps of the base differ in the same 9 turns |
  Environment candidates were checked against a second dump of the base (`/tmp/claude-0/s/967059300564/scratchpad/corr32/BASE2`): A_pwA1, C_pC2, C_pC3, D_s31 and D_tD2 differ only in order or ids, and they no longer differ in the final diff.
- **Page questions to her** (distinct lines in the replay): closed «❓» 16 ⇒ 16; «این‌جا هم عوض شود؟» 18 ⇒ 16 (A_s01 −1, B_nB3 −1: both were noise about a datum that had just been corrected); «کدام …؟» 1 ⇒ 1. **Total 35 ⇒ 33, and no new question.** The round-32 fixtures also lose 4 noise asks (A s09 p18, s03 p21, pA2 p10, tD3 p55), and C s23 p34 no longer stores a wrong «نه».
- **Tokens:** my own usage is not visible to me, so it is not reported.

## Open ruling requests
1. **B32·D18:** the pinned goal is the model's own summary. Should the page stop asking «این‌جا هم عوض شود؟» about it (the model re-emits `pinned`; this reopens the page-ask half of A23-30), or should it get a model field?
2. **Staleness engine (C32-5/7/17, A32-8, R32-D-4):** it treats «can be computed from» as «was computed from», and it uses stale operands. Proposal: its own family. Tier-4 implicit relations would stop proposing a number, and every operand would be taken at its current or accepted value.
