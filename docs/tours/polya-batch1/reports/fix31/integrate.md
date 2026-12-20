# Round 31 — integration of the six fixer branches (Step 2)

Branch `integrate31` from merge31 23658823. Plan: `decisions/RULINGS_S10_2.md` + `reports/fix31/audit_s10_2.md` «What to merge».

## ▶ RESUME
- Done: all six merges (propagate ceef77f6, loop 773f3a28, dates 0c67ed9f, forecast 55099fdc, stage 70aac19f, surface 41a06e65) and all quarantines (loop f16af578, stage e10fba78, forecast 58039953, dates 82208778; flags in `APP.Q31`, recorded in REMOVAL_CANDIDATES).
- Step 4 done (suite below). BASE dump done (`int31/BASE`, 112 runs). NEW dump running on a696def6 (`int31/NEW`). Next: `node apps/learning-architecture/tests/tour1_r31_fullreplay.js diff …/int31/BASE …/int31/NEW --exclude apps/learning-architecture/tests/fixtures/r31_tour/NONREPRO.json`, classify, docs gate, step 6 docs (WL192/PR189/§12 127).
- Doc conflict helper: `/tmp/claude-0/s/967059300564/scratchpad/int31/resolve_docs.py`; bundle helper `int31/bundle_fix.sh`.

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
