# ML2B5 hand-back — the FC defects of the ML2FC live mini-tour, and the FC switch (builder ml2-b5, 2026-12-25)

Brief `runners/ML2B5.md` (coordinator c2c2404f). Branch `ml2-b5` from `ml2fc-run` b5bf8567. Every rule is behind its own flag, OFF by
default, red-first and two-sided. The live re-run is NOT done here (the coordinator schedules it with a separate labeller).

## Where the guards belong (decision, design §3)
The page verifies and asks; meaning stays the model's. Each defect got: (a) the context fact the model lacked, (b) a boundary line in the
extractor prompt (`X48.GUIDE_B5`, only with its flag), (c) a page check reading only closed classes (punctuation, numerals, the percent unit,
the calendar grammar, provenance recorded on a record). No output field was added (contract stays `ml2.x6`): a new required field would
invalidate every recorded set, and the fields the schema has (`uncertain[]`, `retract.target.id`, `retract.when`) were enough.

## Per item
| # | item | status | evidence (red ⇒ green) |
|---|---|---|---|
| 1 | A11 after-due dead (a52 ctx rows lacked `due`) | **FIXED** — `ML2_FCDUE` | `test_ml2_b5` fcdue: 4 red on b5bf8567 ⇒ green. s20 t7: the row carries 2027-01-20, A11 refuses the hit on «یکیش» after the due (one question) instead of «may still be open». Probe: the model, seeing the due, gives **miss** «دومی هفتهٔ بعد میره» (= hand count) |
| 2 | settling from non-outcomes | **FIXED** — `ML2_FCSURE` | fcsure: 4 red ⇒ green. s01 t11 question «…درست درومد دیگه؟»: no settle (page check `V50.askedIn`, clause-level punctuation); dB2 3b «آره شد دیگه!» before the due of «هر دو …»: quiet hold; every other recorded verdict of the 12 scenarios unchanged (look-alike check). tD2 t9 hedge «فکر کنم…»: the page cannot see a hedge without a word list — the prompt line makes the model report it as `uncertain` (probe: uncertain ⇒ held); on the OLD recorded output the miss is still booked, and `ML2_FCEV` reopens it at t11 |
| 3 | calendar / FCKEEP | **FIXED** (claim span: display only) — `ML2_FCCAL` | fccal: 7 red ⇒ green. oA1 t3 page day 2027-01-20 booked (was dropped), oA1 t4 «هفتهٔ دیگه» 2027-01-05 (A.willWhen's +7), s32 t1 «این ماه» 2027-01-20 (Jalali month end, was Gregorian 12-31), dB2 t1 / s32 t4 «این هفته» 2027-01-01 (Friday). Only those five dues move in the 121 turns. **Claim span** (oA1 t4 «رشد نشون میده», pwC2 t3 «قبول می‌کنه»): the model keeps the short span even with the new context (probe); the span cannot hold her subject because `p_span` must stay outside it. Under `ML2_FC` the 🎯 row shows her own sentence beside the claim (a31) — OPEN as a contract question (x8: a claim span may contain p_span?) |
| 4 | page question when the coach already asks | **FIXED** — `ML2_FCASK` | Cause: the `uncertain[]` path never consulted the «coach's reply asks» rule (A11 / FCKEEP / Q3 do). fcask: 2 red ⇒ green: oA1 t2 and dB3 t6 ask nothing; dB3 t5 / t8, s31 t10, s32 t6 still ask |
| 5 | her explicit tolerance refused | **FIXED** — `ML2_FCTOL` | fctol: 3 red ⇒ green. dB3 t9 «اون ۲۴ دقیقه هم یعنی شد»: 24 is the number the page's hit / miss question asked about ⇒ her ruling, booked hit, that question closed (Q51.close); look-alike with no such question still refused |
| 6 | omitted forecasts / verdicts | **FIXED** — `ML2_FCOMIT` (+ prompt) | Cause found: the model filed the second forecast as `others[]` «narration» / «aside» (s20 t2, s32 t1), and read the old line about approximate forecasts as «another number ⇒ no verdict» (oA1 t8, bounded «دست‌کم ۲۰»). Page: a percent no booking item reads, beside stated forecasts, is held (a Hold in `context.held`), quiet, shown on the 🎯 page — never silently lost (fcomit 5 red ⇒ green; only s20 t2 and s32 t1 hold in the 121 turns). A retract naming the held id with her confidence completes it (held 6 green). Probe: s20 t2 / s32 t1 ⇒ uncertain ⇒ completed at t3 (z3 p60 due 01-20, r3 p50) ⇒ settled miss at t8 (= hand); oA1 t8 j2 **hit**; oC1 t4ب **miss** |
| 7 | TK36_FCEV equivalent | **FIXED** — `ML2_FCEV` | fcev: 3 red ⇒ green. tD2 t11: the miss taken from «فکر کنم ثبت‌نام نشد» is reopened (outcomeHist kept), one hit / miss question; an Undo of the fix restores it exactly (= the fold without it); a fix of words no verdict came from changes nothing. take36's code read on origin/merge36 (`fcEv36`), not merged |
| 8 | the switch | **BUILT** — `APP.Q31.ML2_FC` | `test_ml2_fcswitch.js` 19 green, 12 red on the base build; «off» section two-sided. Store ⇒ 🎯 records (`SH.applyFC`; a hand-set verdict is never overwritten), store FC question / news as chat lines (`SH.fcLines` + a41 `PR.fcNews`), 🎯 page reads the store (`SH.syncFC`, «⏳ نگه‌داشته — ثبت نشده»), `STATE_X_NOFC`, `OLD_FC_BOOK/VERDICT/READ/NEWS/ASK/STATE` (each brings its decider back alone). Flags off ⇒ unchanged: see «Full replay» |
| 9 | replay of the 121 turns | **DONE** (one per-scenario rise, below) | `tests/ml2_fc_replay.js` reproduces the live run exactly (7 FC questions, the 14 defects). Table below; changed turns listed by `ml2b5_tools/changes.js` (23, each one of the fixes above: 0 unexplained) |

## Replay table (`ml2b5_tools/table.js`, `ml2b5_table.json`)
run = the run's NEW set on the recorded outputs; b5 = the switch set on the recorded outputs; b5p = the switch set with the real-model probe
in place of the 21 probed turns (`kit/ml2fc/probe_b5`). Calibration = store vs hand count: right / open / WRONG.

| sid | BASE q | run q | b5 q | b5p q | run | b5 | b5p |
|---|---|---|---|---|---|---|---|
| s01 | 1 | 0 | 0 | 0 | 1/0/1 | 1/1/0 | 1/1/0 |
| pwC2 | 1 | 0 | 0 | 0 | 3/0/0 | 3/0/0 | 3/0/0 |
| tD2 | 4 | 0 | 1 | 0 | 4/0/1 | 4/1/0 | 5/0/0 |
| oA1 | 2 | 1 | 0 | 0 | 3/1/0 | 3/1/0 | 4/0/0 |
| dB2 | 0 | 0 | 0 | 0 | 2/0/1 | 2/1/0 | 3/0/0 |
| s20 | 1 | 0 | 1 | 0 | 1/2/0 | 1/2/0 | 3/0/0 |
| s31 | 1 | 1 | 1 | 1 | 2/0/0 | 2/0/0 | 2/0/0 |
| s28 | 0 | 0 | 0 | 0 | 1/0/0 | 1/0/0 | 1/0/0 |
| s32 | 1 | 1 | 1 | 1 | 4/0/0 | 4/0/0 | 4/0/0 |
| oC1 | 1 | 0 | 0 | 0 | 0/1/0 | 0/1/0 | 1/0/0 |
| dB3 | 1 | 4 | 2 | 2 | 2/1/0 | 3/0/0 | 3/0/0 |
| nB1 | 0 | 0 | 0 | 0 | 1/0/0 | 1/0/0 | 1/0/0 |
| **total** | **13** | 7 | 6 | **4** | 24/5/**3** | 25/7/**0** | **31/1/0** (hand 32) |

- **0 wrong verdicts** in b5 and b5p (run: 3 — s01 f2 hit, tD2 m3 miss, dB2 e1 hit, all irreversible).
- **Questions per scenario ≤ BASE except dB3: 2 vs 1** — both are the F10 asks the label requires (t5 «۲۴ دقیقه», t8 «۷۶ شد»: ONE hit / miss
  question each, never a pick); dB3 was 4 in the run. Total 4 vs BASE 13. Flag for the coordinator (rule change or accept).
- The one open in b5p: s01 f2 — the model reported her «…پس درست درومد دیگه؟» as uncertain (held, no page question: the coach asks);
  in an earlier probe round with the same prompt it gave «miss» on «ودیعه هنوز نیومده» — model variance, reversible (the forecast stays open
  after its due; the «امروز» line «🎯 … به موعد رسیده — شد یا نشد؟» and the 🎯 page show it).
- b5 (recorded only) leaves the model-dependent defects open but never wrong: the old outputs lack what the new prompt asks.

## Flags (all OFF by default; the switch set for the live re-run)
`ML2`, `ML2_SHADOW`, `ML2_LIVE`, `ML2_FC`, `ML2_A11`, `ML2_A13`, `ML2_FCKEEP`, `ML2_FCDUE`, `ML2_FCSURE`, `ML2_FCCAL`, `ML2_FCASK`, `ML2_FCTOL`,
`ML2_FCOMIT`, `ML2_FCEV`. `OLD_FC_BOOK / OLD_FC_VERDICT / OLD_FC_READ / OLD_FC_NEWS / OLD_FC_ASK / OLD_FC_STATE` = true only to bring one old
decider back beside the switch (two-sided tests).

## Real tokens (gemini-3.5-flash through the proxy, dummy header only; usageMetadata of every call, all HTTP 200)
Final probe set (21 turns, 21 calls, 0 retries, every output validates): **122 905** total = prompt 65 386 + output 11 485 + thoughts 46 034.
Earlier probe rounds superseded by prompt refinements: 31 calls, 187 477 total (per-call totals from the run logs; their split is not kept).
All rounds: **52 calls, 310 382 tokens**.

## Gates (all on the final build of this branch)
- `tests/test_ml2_*.js`: every one NO ERRORS — b5 53, b4 68, b3 61, b2 48, b1 32, store 6692, verify 630, ask 126, score 125, eval_schema,
  extract 53, real_arm 45; page: fcswitch 19, shadow 76, coachctx 41 (flag-off prompts unchanged), replay 88.
- `tests/ml2_rec.js check`: 34 runs / 663 records / **0 bad**; the 121 kit records and the 21 probe outputs validate (0 bad).
- `build.py` + `--check`: in sync. Docs gate 14: 14 passed.
- **`tests/tour1_r31_fullreplay.js`, flags off, base b5bf8567 vs ml2-b5** (all 112 runs, 8 081 turns, NONREPRO excluded; tool
  `ml2b5_tools/fullreplay.sh`, reports `ml2b5_fullreplay/`): **0 changed** in 102 runs; 10 changed turns, both explained: B_s19 (9 turns —
  the base against ITSELF gives the same 9 turns, `det.md`: forecast records of one turn ordered by their clock ids) and D_arD2 t12 (1 turn
  — rerun alone, base ×3 and ml2-b5 all identical: a flake of the 12-browser load). ⇒ with the flags off the page is unchanged.
  (A first pass was discarded: its base build lacked `docs/supervisor/ownership.json`, which build.py bundles.)

## Known limits / open (honest)
- The hedge («فکر کنم», «انگار») is caught by the model only (prompt); the page has no closed-class sign for it.
- Claim spans stay short when her subject precedes the confidence words (contract question; display mitigation under ML2_FC).
- A held percent that she later books as a NEW forecast (instead of naming the held id) stays listed as held on the 🎯 page.
- x7 `fcasts_settled` (her objection to a settled verdict, tD2 t13 / nB1 t4) is still the known gap; FCEV covers a fix of the verdict's own words.
- The probe is one sample per turn; the live re-run with a separate labeller is the real test.
