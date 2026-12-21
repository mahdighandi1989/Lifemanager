# F8 pilot (corrections) — round 31, Step 3

## ▶ RESUME
- **Branch / base:** fixer worktree branch, base 16183e6d (integrate31 merged). Not pushed, not on main (owner rule 4b: a full live tour comes first).
- **State:** DONE — code, tests, docs and measurements committed; the last step is the coordinator's verify + bundle/merge into the work branch, then Step 4 (numbers to the owner).
- **If resumed after a stop:** run `python apps/learning-architecture/build.py`, then check the last commit of this branch against the «Commits» list below; anything missing from that list is the next step. Scratch evidence (dumps, logs) lives in the scratchpad and is not needed to resume: every number is below.

## Commits (in order)
| Commit | What |
|---|---|
| 1adbb93e | r17 rc4- fix: the page fallbacks (`page30`, `page31`) apply the existing abandoned-answer records check (`chkAbandoned31`) |
| 4ec1d92a | the model `retract` decides; F8-1/2/3/4/5/8 quarantined behind `APP.Q31.F8_*`; closed ask (`coach.corrAsk31`) + her answer via `A.ARB` kind `corr` |
| d137374c | key / unit checks only verify (key miss recorded, never asked; unit family of the old value as she named it; time/day/date one family); take-back ask wording |
| dd741741 | `test_tour1_r31_f8_pilot.js`, `tour1_r31_f8_pilot.js`, `fullreplay opt.reply`, situations; r20 #22 two-sided |
| c4951064 | 13 fresh replies frozen before any run; r22 #89 two-sided |
| 76bb4f45 | 📜 shows the page's closed question as a question (not «صفحه نپذیرفت») |
| e52608ba | F8-4 off: «جوابم غلط بود» asks «نتیجهٔ ⟨…⟩ را خودت رد کردی؟»; yes stores only her refutation |
| 6033e037 | a reply naming both values without yes/no closes the ask as `unclear` |
| 32404436 | WORKLOG (193), PROGRESS 190, HANDBOOK §12 row 128, AUDIT_LOG, experience update, this report |

## What each quarantine flag covers (all default `false` = new behaviour; `true` = the old refusal, code untouched)
| Flag | Where | Old (flag on) | New (flag off) |
|---|---|---|---|
| `F8_1` | a27 `retractCheck` `!CORR20.test(own)` | refuse «نشانهٔ اصلاح … ندارد» | closed question |
| `F8_2` | a27 `fixQ22(own, fix) && !CORR19b` | refuse «پرسش است» | closed question |
| `F8_3` | a27 `OTHER_ERR19b` | refuse «اشتباهِ دستیار یا دیگری» | closed question |
| `F8_4` | a27 `REJ29` | page stores `coachEv[].rej29` and refuses | model `guess_res refuted` ⇒ not a correction (no page store); else «نتیجهٔ ⟨…⟩ را خودت رد کردی؟» — yes stores her refutation only |
| `F8_5` | a27 `rooKon20(own, fix)` olds | refuse «منظورش روشن نیست» | only the model `old` is verified; absent ⇒ «کدام عدد را اصلاح می‌کنی؟» (nothing stored) |
| `F8_8` | a38 `A.liveRetractCheck` `selfCorr`/`contrastOld` | refuse | follows a27's decision for the same message (accepted, or her yes `_her31`), else asks |

## Numbers (before = 16183e6d, after = 6033e037)
- **ORACLE_R31_F8** (`test_tour1_r31_bind_oracle.js`): 373/373 ⇒ 373/373 (correction 119/0/36, lookalike_synthetic 69/0/27, second_correction 119/0/36, lookalike_natural 66/0/10 — green/red/skip). This oracle checks the pairing engine (`A.liveCoreDiff`), not the accept/ask decision, so it cannot move with this change.
- **Page tests** (68: every test touching retract, all r31, r17_coach, r30 prior/correction, r29 correction): before 1 red (r17 rc4-; 42 measured here on a copy of the base, the rest from integrate31's suite on identical src) ⇒ after 0 red. Two old bank cases became two-sided expected-reopened checks of `F8_2` (r20 #22, r22 #89: flag on ⇒ old refusal passes; off ⇒ the refusal assertion must fail and a closed question must appear). r24 B24·D5, r25 B25·D10 and r26 #46 went red with the first draft (key/unit verifiers asked too much) and are green after d137374c.
- **Fresh model replies** (13 situations from round-31 runs; replies written once from the captured real coach prompt and frozen in c4951064 before any run): BASE = NEW, line for line. Decision: 13 accepted, 0 asked, 0 dropped. By hand: 11 corrected right, 2 wrong stores — P01 (the quoted step line is not in the statement; the apply engine garbled the chat statement «میلیون و ۵۰۰.» ⇐ «× ۱٫۲۲ = ۲۱٫۹۶ میلیون.») and P06 (the shrub guess «۲ لیتر» was treated as the pump rate «دقیقه‌ای ۲ لیتر»). Both happen identically on BASE: apply-engine defects, outside F8-1…8 — open (HANDBOOK §12 row 128 (a)). Honest reading: these 13 sentences all pass the old gates too, so the fresh sample shows no gain; the gain shows on recorded runs whose phrasing was new.
- **Whole-tour replay** (`tour1_r31_fullreplay.js`; BASE = integrate31's `int31/NEW` dump, same src as 16183e6d; NEW = 2 one-job halves + the 4 ask runs re-dumped on the final code; NONREPRO excluded): 112 runs / 8281 turns ⇒ 283 turns changed in 8 runs, 199 excluded.
  | Run | Turns | Class | Why |
  |---|---|---|---|
  | A_s01 | 21 | intended | p67 «دقیق نمی‌دونم؛ یه چیزی بین ۵۸ تا ۶۲ میلیون» — refusal ⇒ closed question; her next recorded message «ببخشید، درآمد همون ۶۰ بود …» is read as «نه» (correct), echoed; rest = message-window shift |
  | A_s10 | 151 | intended (noise) | the model sent a retract for a plan sentence («جمعه دوباره با میزهای چهارنفره می‌شمرم …»); refusal ⇒ question «اصلاحِ «سه‌نفره» به «چهارنفره»؟»; lapsed; nothing stored; rest = shift |
  | C_aC3 | 15 | intended | «میزِ دوم ۸ تیکه می‌خواد.» and «پرده بین ۷۰۰ تا ۹۰۰ هزاره.» — refusals ⇒ closed questions |
  | C_s23 | 16 | intended | F8-5: «از ۴ تا ۶ … منظورش روشن نیست» ⇒ «… کدام عدد را اصلاح می‌کنی؟» |
  | D_s31 | 54 | intended | F8-4: no page `rej29`; «نتیجهٔ «۵×۵=۲۵» را خودت رد کردی؟» (reopens the page-stored half of C142 until she or the model answers) |
  | D_s35 | 1 | intended | API listing gains `liveUnitFams31` |
  | C_pwC1 | 21 | side effect | F8-8: the a38 session path now follows a27's accept of «پمپش ۱۲ نیست، ۹ …» ⇒ one stale line on her line reads «⟳ کهنه — «ساعتی ۱۲» اصلاح شد (⇒ «ساعتی ۹»)…» instead of the old ««۱۲، ۱۲، ۱۲» از «ساعتی ۱۲» حساب شده بود» (neutral; the old listing was wrong anyway) |
  | A_s05 | 4 | environment | 🎯 list order in a harness eval; the BASE code dumped alone at one job gives the same order as NEW ⇒ pool timing, not code |
  **Unexplained: 0.** (A first pass also showed C_pC2 card order and D_tD4 harness errors — both reproduced as BASE on re-dump: environment / a dump killed at its time limit.) «✓ اصلاح شد» lines 111 ⇒ 111; gate refusals 5 ⇒ 0.
- **Extra questions to her:** replay 0 ⇒ 6 in 8281 turns (5 closed questions in 4 runs + 1 «کدام عدد؟» replacing a refusal); 1 answered in the recorded next turn (correctly), 5 unanswered because the recorded runner never saw them. Judged 5 useful, 1 noise (A_s10). Fresh sample 0 ⇒ 0.
- **Tokens:** my own usage is not visible to me; not reported.

## Open ruling requests
1. **Key namespace.** `retract.key` is used both for record ids and for live-problem data ids (`deadline:d1` = datum d1 in round-25/26 banks). As a binding it cannot be trusted until the prompt and the page share one namespace (e.g. `datum:dN` for live data). Ruling asked: rename in the prompt + one-time mapping, or keep key informational.
2. **Bogus model retracts on non-corrections** (A_s10 plan sentence; r22 #89 hypothetical). With the gates quarantined they now produce a closed question instead of a silent refusal. Ruling asked: accept that cost (counted above), or add a model field (`retract.kind: "correction|hypothetical|plan"`) the page can verify, rather than reviving a wording veto.
3. **Apply-engine wrong stores** seen in the fresh sample (P01 statement garble, P06 digit collision across quantities) — not F8-1…8; next family or a separate fixer.

## Remaining F8 rows not in this pilot (unchanged, still pattern store/veto)
F8-13, F8-14, F8-15, F8-16 (pair/drop), F8-19, F8-21, F8-23 — see `audit_s10_2.md`.
