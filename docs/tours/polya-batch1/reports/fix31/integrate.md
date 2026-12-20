# Round 31 — integration of the six fixer branches (Step 2)

Branch `integrate31` from merge31 23658823. Plan: `decisions/RULINGS_S10_2.md` + `reports/fix31/audit_s10_2.md` «What to merge».

## ▶ RESUME
- **All steps done** (head = the commit carrying this report; branch `integrate31`, not pushed, main untouched per RULINGS_S10_2 / owner rule 4b).
- Open after this step: the r17 rc4- regression from the stage merge (below); the reopened ids (HANDBOOK §12 row 127) — redone later through model reports, family by family (F8 pilot first).
- If resumed: nothing to redo; bundle the branch with `kit/save_branches.sh`. Dumps: `/tmp/claude-0/s/967059300564/scratchpad/int31/BASE|NEW`, `diff.json`, classifier `cls2.py` + `rules.tsv` (scratch, may be gone).

## Merges
| # | Branch | Commit | Conflicts → resolution |
|---|---|---|---|
| 1 | propagate | ceef77f6 | WORKLOG/PROGRESS/HANDBOOK/AUDIT_LOG (both kept, propagate → WL186/PR183/§12 122; AUDIT date raised to 12-20); `tour1_r31_fullreplay.js` return line (equivalent, ours); bundle (ours + rebuild) |
| 2 | loop (+ supervisor 79d95131) | 773f3a28 | docs (loop → WL188/PR185/§12 123; supervisor entry kept once as WL187/PR184, its WL180 refs in HANDBOOK §10 + AUDIT_LOG → 187; `docs/supervisor/RUNLOG.md` still says WORKLOG 180 — supervisor area, left); `experiences/model-reports-state-page-validates.md` both updates kept; replay harness line (ours); bundle |
| 3 | dates | 0c67ed9f | docs only (dates → WL189/PR186/§12 124); bundle |
| 4 | forecast | 55099fdc | docs (forecast → WL190/PR187/§12 125); bundle. Source auto-merged; `PR.dateAnswer` checked by hand: forecast's settled-🎯 filter on `left` (F7) runs after dates' gone31L/lapsed handling and touches pred items only |
| 5 | stage | 70aac19f | docs (stage → WL191/PR188/§12 126); experiences file keeps all updates; hashed copies rename/delete + bundle |
| 6 | surface (WIP) | 41a06e65 | docs: none of its own (the supervisor entry already kept once); bundle |

## Quarantines (all flags in `APP.Q31`, default `false`; code kept; each recorded in `docs/overhaul/REMOVAL_CANDIDATES.md` «Round-31 §10.2 quarantines»)
| Commit | Flag | Where | Reopens |
|---|---|---|---|
| f16af578 | `L3` | a44 `pickOther31` calls in `sysLines` | C31-12 no-report half |
| f16af578 | `L2` | a44 `tiePick`: `extCands` only with `opt.ext === true` (model-report sites: tieAnswer byQuote, sysLines `d.fit === true`, `qp31` routing) | C31-12 «کارگاهی» no-report path |
| e10fba78 | `T3` | a45 `notAns209` veto in `finOf`/`wholeRes` | B31·D6/B31·D11 model-overriding half |
| e10fba78 | `T5` | a45 `x209` store + a44 «ناتمام — اکتشافی» line | B31·D6 label half |
| e10fba78 | `T6` | a45 `roleplay31` in `onState`, a27 `unkBy` guard | B31·D4 |
| e10fba78 | `T13` | a45 `checked209` phrase branch (`chkText209` still selects questions) | C209 label, A aA2–aA4 |
| 58039953 | `F1 F2c F3 F4 F6 F9 F10 F14 F16 F17 F18` | a41 🎯 readers (FUT28 widened form kept as `FUT28_R31`, read through a wrapper) | A31-7, B31·D18 half, C31-40/D31-36, A31-9, C31-41 single, A30-14, D31-28 auto, C31-39, D31-27, tD4 p44, B31·D32 |
| 82208778 | `D6 D7 D9 D11b D12` | a41 `verbs28` re31; `putOff31` removal (ask kept); `dayless31` call; `pastLog30` relPast items; `fell31` move (ask + whenPend kept) | D31-22 half, C212/F6-031 removal, C213/F6-063/F6-042, C182/A31-5/C31-27/D31-35 label, A31-6/C203 move |

Test hook (no behaviour change): the flags are read at call time; `window.__llaQ31` presets them before load (tests only; `tour1_r31_fullreplay.js` `opt.q31` / `LLA_Q31`).
Note on D7/D12: the booked date now stays while the ask is open; for a plan-linked item her confirmation moves the plan, but for a no-plan deadline (D7) a confirmed new day would book a second deadline beside the kept one — part of the reopened ids, watch in the F6 family.

## Tests (step 4)
Expected-reopened = a case of quarantined behaviour, now run twice: flag ON ⇒ must pass (kept code still works), flag OFF (shipped) ⇒ the named checks must fail. Comment in each test cites RULINGS_S10_2.
| Test | Result |
|---|---|
| file, answer, bind_1, bind_2, bind_3, bind_oracle (373/373), prior, arith, propagate (13) | green, unchanged |
| loop_1 … loop_5 | green (L2/L3 quarantine reopens nothing these tests pin) |
| surface | green |
| stage | green; expected-reopened B_s15 (T6, B31·D4 p3), B_s20 (T5, B31·D6 label), B_s13 (T3, B31·D11) |
| forecast | green 14/14, 10 expected-reopened: B31_D18 F2c, A31_7 F1, A31_9 F4, FUT31 F3, C31_41 F6, D31_28 F10, A30_14 F9, C31_39 F14, COP31 F17, B31_D32 F18+F9 |
| forecast_replay | green; expected-reopened A_s01 F4, C_pwC2 F14+F3+F6, D_tD2 F16+F10, D_tD4 F3+F14+F17, A_s05 F9, A_aA4 F9, B_oB1 F18+F9. Runtime > 25 min (it exceeds the gate's default 900 s per file) |
| dates | green; expected-reopened blocks C211 lifecycle (D6), F6-031 s01 (D7), C213 tD4 (D9+D6), C213 F6-042 (D9+D6), C182 rel past (D11b), A31-6 s01 (D12). One flaky page-open timeout (A31-6 neg k=5) on the first run, not repeated |
| surface_replay | green after one test change: B_s12 B30·D1 expected «بازنگریِ خودتان»; after the stage merge an unchecked result's «مانده» is the neutral «وارسیِ نتیجه و بازنگری — نتیجه هنوز وارسی نشده» (stage F20/C209, also with T13 on — checked with `LLA_Q31=T13`). Merge interaction, not a quarantine; the «no خودت» rule is kept |

### Whole page suite (`python -m pytest tests/ -q -k "learning_architecture or lla"`, LLA_BROWSER_JOBS=4, LLA_BROWSER_TIMEOUT=3600, on 4838a8f6)
**4 failed, 261 passed** in 1 h 51 min. Each failure:
| Test | Cause | Action |
|---|---|---|
| `test_lla_boot_guard.js` | C218 static rule: `test_affect.js` (supervisor 79d95131) used `require('playwright')`; r31 `loop_3`/`loop_4` opened the page via the lib only — merge interaction | a696def6: both open through `lla_boot.js`; re-run: affect, loop_3, loop_4 green; boot_guard green alone (twice); one parallel run hit its «look-alike» self-test once (flake under load) |
| `test_tour1_r11_coach.js`, `test_tour1_r12_coach.js` | `prompt_tap.js` requires `apps/learning-architecture/node_modules/playwright`, absent in this environment (playwright is global here) — environment, unrelated to the merge | none |
| `test_tour1_r17_coach.js` rc4- | **regression from the stage merge**: the «abandoned answer» negative (she checked «۶», then «نه، جوابم عوض شد، ۸ است.») is now «verified». Bisected: green at 55099fdc (after forecast), red at 70aac19f (after stage), red at head; green on 23658823. Not a quarantine; the stage changes touching this are KEEP items (T10 `guessVerdicts22` `ck31`, T11 `chkVerdict` `page31`, T14 `sup31`). Not fixed here (no fixing of defects in this step) | **open** — for the stage family / coordinator |

### Docs gate
`python -m pytest -q tests/test_learning_architecture_handbook.py tests/test_supervisor_ownership.py` — 14 passed.

## Whole-tour filter (step 5)
`tour1_r31_fullreplay.js dump --jobs 3` on 23658823 (`int31/BASE`) and on a696def6 (`int31/NEW`), then `diff BASE NEW --exclude …/NONREPRO.json`:
**112 runs, 8281 turns; 3022 turns changed in 95 runs; 199 excluded; 0 invalid; unmatched replies 2 in both.**
Classification: each run's first changed turn and every changed line were matched to the merged KEEP changes (rules in `int31/rules.tsv`); later turns of a run carry the same change forward (messages accumulate) and `r.x`/`r.e` are cut at 1500/2500 chars, so later lines shift out — those are counted as cascade/clip, not causes.
- **Intended fixes: 95 runs.** Families (runs): loop L11 close-path hint B31·D30 (50), stage F20/C209 «مانده» (29), surface S3 «شما» pass (21), forecast F12 news line D31-20 (20), dates D4 gone31 row C211 (19), dates ask rows D2/D5/D12-ask (17), propagate P1–P7 (14), forecast F7/F8 (14), forecast F11 A31-29 (9), dates D10 A31-1 (9), loop L9/L12/L8/L1/L13 (6/6/5/4/1), forecast settle/ARB (4), forecast F15 (3), stage T11/T14 (3), stage T15 (2), stage T10/T12 (1 each), forecast F2(a) (1), supervisor affect tool / territory % (3). Reports: `reports/fix31/{loop,stage,surface,forecast,dates,propagate}.md`.
- **Quarantine reopenings: 0 runs.** BASE never had the quarantined behaviour, so switching it off shows no difference against BASE; where only the ask half was kept (D7, D12) the ask is the intended change (e.g. B_dB3 c16: «… افتاد سه‌شنبه‌ی هفته‌ی بعد، ۱۴ آبان» ⇒ one «کدام یکی؟» row, booked only after her «سه‌شنبه، ۱۲ آبان.»).
- **Unexplained: 0 runs.** Checked by hand: B_dB3 (D2/D12 ask), D_tD2/D_tD3 (D10, L11), C_pwC2 `[object Object]` (dump format, same in BASE).

Per run (changed turns, first changed turn, causes, residual lines that are cascade/clip of the same causes):
| run | turns | first | causes | residual |
|---|---|---|---|---|
| A_aA2 | 116 | 13 | stage F20 | 2 |
| A_aA3 | 108 | 5 | dates ask rows, forecast F11, forecast F12, stage F20, surface S3 | 2 |
| A_aA4 | 92 | 1 | dates ask rows, forecast F11, forecast F12, loop L11, surface S3 | 2 |
| A_oA1 | 116 | 8 | dates D4, dates ask rows, forecast F11, forecast F12, forecast F15, forecast F7/F8, loop L11, loop L12, surface S3 | 63 |
| A_pA3 | 38 | 38 | stage F20 | 0 |
| A_pwA1 | 53 | 5 | loop L11, propagate, stage F20 | 43 |
| A_s01 | 120 | 245 | dates D10, dates D4, dates ask rows, forecast F12, forecast F7/F8, forecast settle/ARB, loop L12, propagate | 382 |
| A_s02 | 2 | 88 | loop L11, stage T12 | 6 |
| A_s03 | 48 | 33 | dates D4, loop L11 | 30 |
| A_s04 | 14 | 45 | loop L11, propagate | 16 |
| A_s05 | 56 | 80 | dates D4, dates ask rows, forecast F11, forecast F12, forecast F15, forecast F7/F8, loop L11 | 4 |
| A_s06 | 112 | 28 | stage F20 | 0 |
| A_s07 | 5 | 104 | dates D10, dates D4, dates ask rows | 20 |
| A_s08 | 120 | 41 | stage F20 | 0 |
| A_s09 | 16 | 53 | loop L11 | 0 |
| A_s10 | 65 | 162 | dates D4, dates ask rows | 20 |
| A_tA1 | 126 | 3 | loop L1, loop L11, loop L8, loop L9, propagate, stage F20 | 11 |
| B_aB3 | 22 | 4 | forecast F11, forecast F12, loop L11, surface S3 | 0 |
| B_aB3x | 2 | 4 | surface S3 | 0 |
| B_aB3y | 2 | 4 | surface S3 | 0 |
| B_aB4 | 16 | 1 | stage T11/T14, surface S3 | 6 |
| B_bp1 | 3 | 22 | stage F20 | 0 |
| B_bp2 | 27 | 9 | forecast F2a, loop L11 | 1 |
| B_dB1 | 27 | 25 | dates D10, dates D4, dates ask rows, forecast F12, forecast F7/F8 | 4 |
| B_dB2 | 6 | 3 | forecast F12 | 0 |
| B_dB3 | 18 | 15 | dates D4, dates ask rows, forecast F12, forecast F7/F8, stage F20 | 70 |
| B_nB1 | 32 | 5 | forecast F11, forecast F12, forecast F7/F8, loop L11, stage F20 | 0 |
| B_nB2 | 28 | 2 | dates D10, dates ask rows, forecast F11, forecast F12, forecast F7/F8 | 0 |
| B_nB3 | 16 | 14 | propagate | 0 |
| B_oB1 | 2 | 6 | forecast F11, forecast F12, forecast F7/F8, stage T11/T14 | 2 |
| B_pwB1 | 5 | 12 | loop L11 | 0 |
| B_pwB2 | 20 | 13 | dates D4, dates ask rows, loop L11 | 4 |
| B_s12 | 13 | 1 | stage F20, surface S3 | 0 |
| B_s13 | 8 | 35 | dates D4, stage F20 | 2 |
| B_s14 | 18 | 30 | dates D4 | 30 |
| B_s15 | 2 | 7 | stage F20 | 3 |
| B_s16 | 4 | 5 | stage F20 | 0 |
| B_s17 | 42 | 3 | loop L11, propagate | 0 |
| B_s18 | 3 | 24 | loop L11 | 0 |
| B_s19 | 58 | 50 | dates D4, forecast F12, forecast F7/F8 | 11 |
| B_s20 | 7 | 3 | stage F20, stage T15 | 0 |
| B_tB1 | 27 | 8 | loop L1, loop L11, loop L8, loop L9, stage F20 | 71 |
| B_tB1x | 4 | 8 | loop L11 | 0 |
| B_tB1y | 8 | 8 | loop L11 | 2 |
| B_tB1z | 4 | 8 | loop L11 | 0 |
| C_aC1 | 3 | 21 | stage F20 | 0 |
| C_aC2 | 13 | 16 | loop L11, stage F20 | 0 |
| C_aC3 | 104 | 5 | dates D10, dates D4, dates ask rows, loop L11, propagate, surface S3 | 383 |
| C_aC4 | 44 | 4 | loop L11, loop L12, surface S3 | 0 |
| C_oC1 | 62 | 3 | forecast F7/F8, loop L11, loop L12, loop L13, propagate | 5 |
| C_pC1 | 6 | 5 | loop L11, stage F20, supervisor 79d95131 | 0 |
| C_pC2 | 8 | 3 | loop L11, propagate, supervisor 79d95131 | 24 |
| C_pC3 | 8 | 3 | loop L11, supervisor 79d95131, surface S3 | 31 |
| C_pwC1 | 101 | 4 | loop L11, loop L8, loop L9, propagate, surface S3 | 166 |
| C_pwC2 | 91 | 4 | dates ask rows, forecast F11, forecast F12, forecast F7/F8, forecast settle/ARB, loop L11, loop L12, propagate | 183 |
| C_s22 | 128 | 48 | dates D10, dates D4, dates ask rows, loop L12, stage F20 | 79 |
| C_s23 | 27 | 165 | propagate, stage T11/T14, surface S3 | 0 |
| C_s24 | 54 | 15 | loop L11, stage F20 | 3 |
| C_s25 | 19 | 2 | stage F20, surface S3 | 1 |
| C_s27 | 5 | 1 | surface S3 | 0 |
| C_s28 | 49 | 10 | loop L11, stage F20 | 3 |
| C_s29 | 8 | 1 | loop L11 | 0 |
| C_tC1 | 66 | 3 | loop L1, loop L11, loop L8, surface S3 | 46 |
| C_tC1t | 38 | 3 | loop L1, loop L11, loop L8 | 4 |
| D_aD1 | 9 | 13 | stage T10 | 28 |
| D_aD3 | 17 | 2 | surface S3 | 0 |
| D_aD4 | 9 | 4 | surface S3 | 0 |
| D_arD2 | 11 | 7 | dates D10, dates ask rows, forecast F12 | 0 |
| D_dp1 | 7 | 28 | stage F20 | 0 |
| D_dp2 | 2 | 10 | stage F20 | 0 |
| D_oD1 | 50 | 6 | forecast F12, loop L11 | 2 |
| D_oD1b | 7 | 6 | loop L11 | 0 |
| D_oD1e | 15 | 6 | loop L11, loop L9 | 0 |
| D_oD1e2 | 6 | 6 | loop L11 | 0 |
| D_oD1f | 6 | 6 | loop L11 | 0 |
| D_oD1g | 15 | 6 | loop L11, loop L9 | 0 |
| D_oD1n | 7 | 6 | loop L11 | 0 |
| D_oD1r | 6 | 6 | loop L11 | 0 |
| D_oD1t | 16 | 6 | loop L11, loop L9 | 0 |
| D_oD1t2 | 6 | 6 | loop L11 | 0 |
| D_oD1u | 7 | 6 | loop L11 | 0 |
| D_oD1x | 8 | 6 | loop L11 | 0 |
| D_pwD1 | 36 | 6 | forecast F12, loop L11, propagate | 8 |
| D_pwD2 | 21 | 7 | forecast F12, loop L11 | 5 |
| D_s31 | 6 | 15 | forecast F15, stage F20 | 0 |
| D_s32 | 14 | 32 | dates D10, dates D4, surface S3 | 4 |
| D_s33 | 2 | 13 | stage F20 | 0 |
| D_s34 | 17 | 15 | loop L11 | 0 |
| D_s35 | 27 | 2 | dates D4, surface S3 | 41 |
| D_s37 | 36 | 23 | stage F20, stage T15 | 1 |
| D_s38 | 31 | 28 | dates D4, stage F20 | 14 |
| D_tD1 | 36 | 6 | forecast F7/F8, forecast settle/ARB, loop L11 | 0 |
| D_tD2 | 39 | 2 | dates D10, dates D4, dates ask rows, forecast F12, forecast F7/F8, forecast settle/ARB, surface S3 | 4 |
| D_tD3 | 53 | 3 | loop L11, propagate | 132 |
| D_tD4 | 35 | 24 | dates D4, dates ask rows, forecast F12, forecast F7/F8 | 28 |
