# merge34 (9902cc0c) — merged-tree filter classification (Pólya tour, r31 whole-tour replay)

**Verdict: 0 UNEXPLAINED, 0 defective INTERACTION. I found no regression in merge34.** No real date leaks into the replay.
The date-drift reading of A_aA3 t1–4 was wrong. Those turns are disp34's register change («تو» ⇒ «شما»), not the clock.

Everything is in `S/m34/m34/classify/` (S = `/tmp/claude-0/s/967059300564/scratchpad`). Nothing in the repo or in any worktree was edited.

## 0. Builds and dumps (all checked)
- **Builds made from `git archive <commit>` + `build.py`.** Each one is byte-identical to the page the fixer replayed (md5):
  - 7d3d9e05 = `fcast33/base.html` = take33 `basedist` = stale33 `basetree` (35a720d3…).
  - 9902cc0c = `wt_merge34/dist` (c6013651…).
  - fcast33 tip 433956b2 = `fcast33/final.html`.
  - stale33 tip 8b283787 = `wt_stale33/dist`.
  - take33: tip 9a50b12c = `take33/newdist2` (NEW2, 7 take-back runs). f2844d12 = `take33/newdist` (the other 105 runs of NEWF; the only difference to the tip is ad93485f's undo guard).
  - disp34 tip f56ab4b0 = `disp34/new9.html`.
- **merge34's src is exactly the automatic merge.** `git merge-tree` of f032374f + f56ab4b0 shows no src difference to 9902cc0c; the only hand-resolved conflict is the r33 fixture D_pwD1.json.
  - merge33's one src conflict (a27 `STATE_X` prompt text) keeps both sides: take33's `goal_update` and fcast33's `fcast {id,p}`.
- **New dumps** (merge34 harness `tests/tour1_r31_fullreplay.js`, `--jobs 3`, detached). All 112 runs are valid. In every dump, `unmatched` is 0 except A_s01 = 1 and B_tB1z = 1, as in BASE112.

| dump | build | dumped (UTC) |
|---|---|---|
| `BASEtoday` | 7d3d9e05 | 12-23 15:19–16:36 |
| `M33` | merge33 f032374f | 12-23 16:17–17:33 |
| `D34B` | disp34 base f4318b29 | 12-23 16:40–17:56 |
| `D34N` | disp34 tip f56ab4b0 | 12-23 16:22–17:38 |

- **disp34's own replay used r33 fixtures**, so there was nothing to compare against at r31 turn level. I made disp34's own r31 replay from its own base and tip: D34B ⇒ D34N.

## 1. Date drift: none
BASE112 (dumped 12-22 21:13 → 12-23 01:10, across UTC midnight) vs BASEtoday (12-23): same build 35a720d3.
- **Changed turns:** 67 without exclusions (`dd.md`); 6 with NONREPRO excluded (`dd_ex.md`): A_s05 245 r.e and D_tD2 11/20/23/25/27 r.e.
- **72 of the 81 changed fields are order only.** Their token multisets are equal: 🎯/card lists, the two options of B_dB2's «کدام؟» line, and so on.
- **The other 9 differ only in millisecond tails of timestamps or time-based ids,** or a fixed-length cut of a reordered list:
  - A_s01 315: `past30_20261202100621818` vs `…770`. The id is built in `src/app/a41_practice.js:4108` (`"past30_" + String(at).replace(/\D/g,"")`).
  - C_s22 29/39, D_s35 50, D_s37 47/49/52/55. These are already listed as raw-probe causes in `tour1_r31_fullreplay.js:326-327`.
  - D_s31 55.
- **No calendar date changed anywhere.**
- **Where the real clock comes in:** `tests/tour1_r31_fullreplay.js:93-95`. The page clock is `p.clock.install({time: T0})`, where T0 = `fx.t0` (A, D) or `fx.t0real` (B, C), both fixed by the fixture. `flowTo` fast-forwards to the recorded step times. Between fast-forwards, Playwright's installed clock runs at real wall speed. So only sub-second wall time reaches the page: millisecond fields, the order of events in the same second, and ms-stamped ids such as `past30_…`, which the normaliser does not mask. The day never moves.
- **A_aA3 t1–4 (`d.today` «… با فکرِ خودت» ⇒ «… خودتان», `r.x` «جای تو» ⇒ «جای شما») is disp34 (B32·D1).** The model's «شما» report is now taken without the word veto: a27 `regIn` `Q31.DS34_REG`, `a27_tour.js:3091-3094`, `3681`. disp34's own replay changes exactly these turns the same way, and base A_aA3 reaches «شما» by itself from t5 on (elder rule).

From here on the base is BASEtoday. BASEtoday vs NEW112, NONREPRO excluded: 8,281 turns, **2,114 changed** (BASE112 gave 2,113; the extra turn is the A_s05 245 order case).

## 2. Method
`cls2.js` classifies at item level. Items are array elements, (key, element) pairs and string lines, with ids and times normalised by the harness normaliser. For every changed (run, turn, field), each removed or added item must be the same removal or addition at the same run + turn + field in a fixer's own replay:
- fcast33: BASE112 ⇒ NEW112.
- take33: BASE ⇒ NEWF.
- stale33: BASE ⇒ NEW2.
- disp34: D34B ⇒ D34N.

Extra rules, each one mechanical:
- **Item-level order:** same token multiset.
- **Chat windows (`r.m`/`r.n`):** the item is also in that turn's full chat (`d.msg`), and the fixer added or removed it there.
- **`d.sys` count:** the new value minus the base equals the sum of the fixers' deltas.
- **Same-line merges:** the token edits base⇒merged are covered by the union of the fixers' token edits of that same base line.
- **`r.e`/`r.x` cut-off slices:** one item is a prefix or suffix of the other.

What was left was inspected by hand with the helper scripts:
- `hunks.js`: token hunks attributed to fixers.
- `m3c.js`: character-level `git merge-file` of the fixers' values.
- `show.js`.

Fixer bases:
- fcast33, take33 and stale33 all start from 7d3d9e05.
- disp34 starts from f4318b29 (= 7d3d9e05 + fcast33 + take33). Its items are matched as they appear on top of those two fixers. Where it edits a stale33 line, the same-line rule applies; none was needed.

Cross-checks:
1. BASEtoday ⇒ M33 against the three round-33 fixers (`m33_out.json`).
2. M33 ⇒ NEW112 against disp34's own replay (`m33n_out.json`).
3. **Fix preservation (`solo.js`):** every (run, turn, field) that exactly one fixer changed must hold that fixer's own NEW value in merge34.

## 3. Counts per class (BASEtoday ⇒ NEW112, NONREPRO excluded)
| class | changed (run, turn, field) | changed turns |
|---|---|---|
| EXPLAINED-BY-fcast33 | 4,908 | 557 |
| EXPLAINED-BY-take33 | 2,343 | 544 |
| EXPLAINED-BY-disp34 | 711 | 461 |
| EXPLAINED-BY-stale33 | 268 | 35 |
| INTERACTION (≥2 fixers in the turn) — all intended | 1,041 | 514 |
| ENVIRONMENT | 5 | 3 |
| **UNEXPLAINED** | **0** | **0** |
| total | 9,276 | 2,114 |

- **Item credits:** 26,918 exact items, 126 same-line merges, 10 window-from-chat, 15 probe slices, 7 item-level order. By source: fcast33 15,860, take33 5,921, disp34 3,485, stale33 1,795.
- **ENVIRONMENT, 5 fields:**
  - A_tA1 63 r.e, C_tC1 85 r.e, C_tC1t 85 r.e: the only hunk is the page file path a runner probe prints (`…/fcast33/base.html` vs `PAGEFILE`). This is the class fcast33 named.
  - C_aC3 51 r.e and D_tD1 61 r.a: order only, items equal as multisets. Both sit in turns whose other fields are explained.

**Fix preservation:**
| fixer | single-fixer cells | identical in merge34 |
|---|---|---|
| disp34 | 710 | 710 |
| take33 | 2,346 | 2,346 |
| stale33 | 268 | 267 |
| fcast33 | 4,919 | 4,907 |

The 13 that differ were all inspected:
- **Chat windows** (A_s05 212–217 r.m, B_nB2 26 r.m): another fixer's line shifted the window (take33's «✓ … انجام شد» line; stale33's removal of «۲ میلیون و ۸۵۰»). The full chat is the combination.
- **The window probes** A_s05 219/221 (see INTERACTION below).
- **The page-path probes** A_tA1, C_tC1, C_tC1t.
- **C_s29 105 r.e:** card order, stale33's own order-only class.

## 4. Per-run table (61 runs changed)
The other 51 runs did not change; their question counts are equal in both builds:
A_aA1, A_aA2, A_pA2, A_pA3, A_pwA1, A_pwA2, A_s08, B_aB1, B_aB2, B_aB2f, B_aB4, B_bp1, B_pwB2, B_pwB3, B_s12, B_s13, B_s14, B_s15, B_s20, B_tB1, B_tB1x, B_tB1y, B_tB1z, C_aC4, C_oC1, C_pC1, C_pC2, C_s21, C_s24, C_s27, C_s28, D_aD1, D_aD2, D_aD4, D_arD1, D_dp1, D_dp3, D_oD1b, D_oD1e, D_oD1e2, D_oD1f, D_oD1g, D_oD1n, D_oD1r, D_oD1t, D_oD1t2, D_oD1u, D_oD1x, D_s31, D_s32, D_s33.

| run | changed turns | turn classes | fixers seen | closed questions base ⇒ merge34 |
|---|---|---|---|---|
| A_aA3 | 103 | disp34 4, fcast33 99 | disp34+fcast33 | 1 ⇒ 1 |
| A_aA4 | 80 | fcast33 6, INT 74 | fcast33+take33 | 1 ⇒ 2 ▲ |
| A_oA1 | 91 | fcast33 9, INT 82 | fcast33+take33 | 6 ⇒ 6 |
| A_pA1 | 1 | disp34 1 | disp34 | 0 ⇒ 0 |
| A_s01 | 122 | disp34 2, fcast33 95, INT 25 | disp34+fcast33+stale33+take33 | 37 ⇒ 35 ▼ |
| A_s02 | 1 | take33 1 | take33 | 2 ⇒ 2 |
| A_s03 | 190 | INT 3, take33 187 | disp34+take33 | 3 ⇒ 4 ▲ |
| A_s04 | 34 | take33 34 | take33 | 2 ⇒ 2 |
| A_s05 | 161 | take33 115, INT 46 | disp34+fcast33+take33 | 8 ⇒ 2 ▼ |
| A_s06 | 1 | disp34 1 | disp34 | 0 ⇒ 0 |
| A_s07 | 2 | disp34 1, take33 1 | disp34+take33 | 3 ⇒ 3 |
| A_s09 | 153 | disp34 153 | disp34 | 2 ⇒ 2 |
| A_s10 | 7 | disp34 5, INT 2 | disp34+take33 | 5 ⇒ 5 |
| A_tA1 | 1 | ENV 1 | — | 0 ⇒ 0 |
| B_aB3 | 17 | disp34 3, fcast33 13, INT 1 | disp34+fcast33+take33 | 2 ⇒ 2 |
| B_aB3x | 3 | disp34 3 | disp34 | 0 ⇒ 0 |
| B_aB3y | 3 | disp34 3 | disp34 | 0 ⇒ 0 |
| B_bp2 | 11 | take33 4, INT 7 | fcast33+take33 | 3 ⇒ 2 ▼ |
| B_bp3 | 18 | disp34 18 | disp34 | 0 ⇒ 0 |
| B_dB1 | 27 | fcast33 27 | fcast33 | 14 ⇒ 12 ▼ |
| B_dB2 | 6 | fcast33 6 | fcast33 | 9 ⇒ 5 ▼ |
| B_dB3 | 29 | fcast33 7, INT 22 | fcast33+take33 | 16 ⇒ 12 ▼ |
| B_nB1 | 32 | fcast33 32 | fcast33 | 4 ⇒ 3 ▼ |
| B_nB2 | 23 | stale33 5, INT 18 | fcast33+stale33 | 2 ⇒ 2 |
| B_nB3 | 18 | take33 18 | take33 | 1 ⇒ 1 |
| B_oB1 | 2 | fcast33 2 | fcast33 | 3 ⇒ 3 |
| B_pwB1 | 10 | stale33 9, INT 1 | stale33+take33 | 1 ⇒ 0 ▼ |
| B_s11 | 2 | take33 2 | take33 | 1 ⇒ 1 |
| B_s16 | 1 | take33 1 | take33 | 0 ⇒ 0 |
| B_s17 | 3 | take33 3 | take33 | 2 ⇒ 2 |
| B_s18 | 32 | disp34 29, INT 3 | disp34+take33 | 1 ⇒ 1 |
| B_s19 | 61 | take33 1, disp34 2, fcast33 5, INT 53 | disp34+fcast33+stale33+take33 | 4 ⇒ 5 ▲ |
| C_aC1 | 71 | disp34 71 | disp34 | 0 ⇒ 0 |
| C_aC2 | 23 | disp34 23 | disp34 | 0 ⇒ 0 |
| C_aC3 | 95 | disp34 4, take33 91 | disp34+take33 | 25 ⇒ 27 ▲ |
| C_pC3 | 65 | disp34 65 | disp34 | 0 ⇒ 0 |
| C_pwC1 | 29 | stale33 12, INT 17 | stale33+take33 | 1 ⇒ 1 |
| C_pwC2 | 91 | fcast33 90, INT 1 | disp34+fcast33 | 6 ⇒ 2 ▼ |
| C_s22 | 11 | disp34 3, take33 8 | disp34+take33 | 9 ⇒ 9 |
| C_s23 | 94 | take33 8, disp34 65, INT 21 | disp34+take33 | 4 ⇒ 4 |
| C_s25 | 7 | disp34 3, take33 4 | disp34+take33 | 1 ⇒ 1 |
| C_s26 | 1 | disp34 1 | disp34 | 0 ⇒ 0 |
| C_s29 | 31 | disp34 1, stale33 1, INT 29 | disp34+stale33+take33 | 1 ⇒ 1 |
| C_tC1 | 1 | ENV 1 | — | 1 ⇒ 1 |
| C_tC1t | 1 | ENV 1 | — | 1 ⇒ 1 |
| D_aD3 | 6 | take33 6 | take33 | 0 ⇒ 0 |
| D_arD2 | 11 | fcast33 11 | fcast33 | 5 ⇒ 3 ▼ |
| D_dp2 | 3 | take33 3 | take33 | 1 ⇒ 1 |
| D_oD1 | 44 | fcast33 34, INT 10 | fcast33+take33 | 1 ⇒ 1 |
| D_pwD1 | 35 | take33 2, fcast33 3, INT 30 | fcast33+stale33+take33 | 3 ⇒ 2 ▼ |
| D_pwD2 | 16 | fcast33 16 | fcast33 | 0 ⇒ 0 |
| D_s30 | 2 | take33 2 | take33 | 1 ⇒ 1 |
| D_s34 | 16 | take33 16 | take33 | 2 ⇒ 2 |
| D_s35 | 10 | take33 10 | take33 | 4 ⇒ 4 |
| D_s36 | 10 | take33 10 | take33 | 2 ⇒ 2 |
| D_s37 | 6 | take33 6 | take33 | 1 ⇒ 1 |
| D_s38 | 10 | take33 10 | take33 | 2 ⇒ 2 |
| D_tD1 | 58 | fcast33 30, INT 28 | fcast33+take33 | 7 ⇒ 4 ▼ |
| D_tD2 | 40 | take33 1, fcast33 35, INT 4 | fcast33+take33 | 21 ⇒ 15 ▼ |
| D_tD3 | 45 | stale33 8, INT 37 | disp34+stale33+take33 | 1 ⇒ 1 |
| D_tD4 | 37 | fcast33 37 | fcast33 | 17 ⇒ 11 ▼ |

## 5. INTERACTION entries: 514 turns, all judged intended combinations
Every turn below has at least two fixers changing it. Every changed item in it is a change one of those fixers made in its own replay, or a mechanical combination of them. None of the fixers' own changes is lost (see the fix-preservation check in §3).

| run | fixers | turns | n | fields | same-line merges |
|---|---|---|---|---|---|
| A_aA4 | fcast33+take33 | 21–94 | 74 | r.m, d.msg, d.sys, d.log, d.fc, d.fcast, r.e | 1 |
| A_oA1 | fcast33+take33 | 42–73, 75, 77–105, 107, 109–126, 128 | 82 | r.m, d.msg, d.log, d.today, d.plans, d.fc, d.fcast, r.e, d.sys, r.x | 2 |
| A_s01 | disp34+fcast33 | 355–359 | 5 | r.m, r.rem, r.x, d.msg, d.sys, d.log, d.today, d.fc, d.fcast | 0 |
| A_s01 | disp34+fcast33+stale33+take33 | 365–379 | 15 | r.m, r.rem, r.x, d.msg, d.sys, d.log, d.today, d.fc, d.fcast, r.e | 0 |
| A_s01 | disp34+fcast33+take33 | 360–364 | 5 | r.m, r.rem, r.x, d.msg, d.sys, d.log, d.today, d.fc, d.fcast | 0 |
| A_s03 | disp34+take33 | 86, 102, 151 | 3 | r.e | 0 |
| A_s05 | disp34+fcast33+take33 | 71, 77, 83 | 3 | r.e | 0 |
| A_s05 | fcast33+take33 | 210, 212–222, 224, 226–255 | 43 | r.m, d.msg, d.sys, d.log, d.today, d.fc, d.fcast, r.rem, r.e, r.x | 0 |
| A_s10 | disp34+take33 | 83–84 | 2 | r.e | 0 |
| B_aB3 | fcast33+take33 | 21 | 1 | r.e, r.m, r.rem, r.x, d.msg, d.sys, d.log, d.fc, d.fcast | 0 |
| B_bp2 | fcast33+take33 | 29–35 | 7 | r.m, d.msg, d.sys, d.log, r.e | 0 |
| B_dB3 | fcast33+take33 | 10–13, 15–32 | 22 | r.m, r.rem, d.msg, d.sys, d.log, d.today, d.dates, d.fc, d.fcast, r.x | 0 |
| B_nB2 | fcast33+stale33 | 12–29 | 18 | r.m, d.msg, d.sys, d.fc, d.fcast, r.e, d.log | 0 |
| B_pwB1 | stale33+take33 | 30 | 1 | r.e, r.m, d.msg, d.log | 1 |
| B_s18 | disp34+take33 | 23, 32, 36 | 3 | r.e, d.log | 0 |
| B_s19 | disp34+fcast33 | 56–57, 59–62, 64–65, 67–71, 74–76 | 16 | r.m, d.msg, d.sys, d.log, d.fc, d.fcast, r.e | 0 |
| B_s19 | disp34+fcast33+stale33+take33 | 72 | 1 | r.e, d.msg, d.sys, d.log, d.fc, d.fcast | 0 |
| B_s19 | disp34+fcast33+take33 | 58, 63, 66, 73, 77–96, 98–100, 102–109 | 35 | r.e, r.m, d.msg, d.sys, d.log, d.fc, d.fcast | 0 |
| B_s19 | fcast33+take33 | 51 | 1 | r.e, r.m, d.msg, d.sys, d.log, d.fc, d.fcast | 0 |
| C_pwC1 | stale33+take33 | 96–112 | 17 | r.m, r.x, d.msg, d.log, d.route, r.e | 0 |
| C_pwC2 | disp34+fcast33 | 17 | 1 | r.e, d.msg, d.sys, d.log, d.fc, d.fcast | 0 |
| C_s23 | disp34+take33 | 107, 115, 123, 174–191 | 21 | r.e, d.log, r.m, d.msg | 0 |
| C_s29 | stale33+take33 | 107–109, 111–112, 114–118, 120–127, 129–137, 139–140 | 29 | r.m, d.msg, d.log, r.e | 53 |
| D_oD1 | fcast33+take33 | 25, 27, 31, 34, 37, 39, 41, 46, 49, 53 | 10 | r.e, d.msg, d.sys, d.log, d.today, d.fc, d.fcast, r.x | 5 |
| D_pwD1 | fcast33+stale33 | 17, 19, 21–36, 38–45 | 26 | r.n, d.msg, d.sys, d.log, d.fc, d.fcast, r.e, r.x | 0 |
| D_pwD1 | fcast33+stale33+take33 | 18, 20, 37 | 3 | r.e, d.msg, d.sys, d.log, d.fc, d.fcast, r.x | 0 |
| D_pwD1 | fcast33+take33 | 14 | 1 | r.e, d.msg, d.sys, d.log, d.fc, d.fcast | 1 |
| D_tD1 | fcast33+take33 | 53–80 | 28 | r.n, d.msg, d.sys, d.log, d.today, d.fc, d.fcast, r.e, r.a, r.x | 0 |
| D_tD2 | fcast33+take33 | 20, 23, 25, 27 | 4 | r.e, r.x, d.msg, d.sys, d.log, d.today, d.fc, d.fcast | 0 |
| D_tD3 | disp34+stale33 | 34–52 | 19 | r.n, r.x, d.msg, d.route, r.e | 0 |
| D_tD3 | disp34+stale33+take33 | 53–70 | 18 | r.n, r.x, d.msg, d.route, r.e | 0 |

### Evidence by kind
- **Different lines from different fixers in the same turn** (most rows). Examples:
  - A_aA4 / A_oA1 / B_dB3 / A_s05: fcast33 removes the page's own 🎯 booking, asks and verdicts; take33 adds the «… همان ⟨کار⟩ بود؟ انجام شد؟» ask or the R3 «✓ … انجام شد» line.
  - B_nB2 / D_pwD1: fcast33's 🎯 removals plus stale33's item removals («۲ میلیون و ۸۵۰», «گامِ ۴ کهنه — با ۸ دوباره»).
  - D_tD3: disp34's D30-9 line «۹۰ (⇐ ۸۰)، ۱۰۰ (⇐ ۹۰)» plus take33's undo line «↩ اصلاحِ «میزِ دوم ۸ تا آستین» را پس گرفتی …» plus stale33's c60 line. The last one is stale33's own documented pre-existing open shape: no new proposal for «۳۵».
  - C_s23: disp34 drops the fake «(اصلاح شد ⇐ same)» statement pair; take33 adds «↩ اصلاحِ «۹» را پس گرفتی …».
  - A_s01 355–379: disp34 A31-3 (the coach's first, all-«تو» reply is shown, because no rewrite is requested), fcast33's 🎯 removals, take33's take-back line, and stale33's «گامِ ۱ کهنه شد».
- **One line edited by two fixers** (126 lines, token-checked).
  - Main case, C_s29 107–140: the same «✓ اصلاح شد …» line. stale33 drops «۲۰ ⇒ ۲۲» (C_s29 «20» is not built on the edge length). take33 drops the cross-problem copy ask «داده (از گفت‌وگو)» (TK33_XPROB). merge34's line has both removals, and only those.
  - B_pwB1 30, D_oD1 25–37, D_pwD1 14: runner probes print `coach.retracts`. take33 adds the `t0`/`old` fields; stale33 or fcast33 remove their own items in the same object.
- **Window and state probes (`r.e`) that needed hand proof (11 of the 514 turns):**
  - **A_aA4 60, A_s05 219, A_s05 221** (fcast33 + take33). The probe is the last 2 sys lines of the chat. I checked that in both builds the probe equals the last 2 sys lines of `d.msg`, and `d.msg` at those turns is classified as fcast33 + take33. merge34 shows take33's new line next to the line that remains after fcast33's removals. **Intended.**
  - **C_s29 108** (stale33 + take33), **D_oD1 39/41/46/49/53** (fcast33 + take33), **D_pwD1 18/20** (fcast33 + stale33 + take33). These are fixed-length state probes.
    - Every token hunk from base to merged is a hunk of one fixer (`h_*.txt`): `t0` and `old` from take33, the 🎯 records from fcast33, «۲۰ ⇒ ۲۲» and «گامِ ۴ کهنه شد …» from stale33.
    - The character-level three-way merge of the fixers' values (`m3c.js`) equals merge34's value up to the first conflict. That conflict always sits in the probe's cut-off tail, where each build's cut falls at a different place. Common prefix:
      - D_oD1 41/46/49/53: 5,751–5,752 of 5,754 characters.
      - D_oD1 39: 5,610 of 5,745.
      - D_pwD1 18: 5,345 of 5,640; D_pwD1 20: 5,525 of 5,652.
      - C_s29 108: 8,460 of 9,211, cut inside a clipped string.
    - **Intended.**

**Defective INTERACTION: 0.**

**Side note on D_tD2.** The «❓ 🎯 … داوریِ «شد» را به «نشد» عوض کنم؟» ask disappears. fcast33's own whole-tour NEW112 lacks it too: there the 🎯 is never booked, because the frozen r31 reply has no `coach_state.fcast`. So it is EXPLAINED-BY-fcast33, not a merge effect. fcast33's six-run note («contest ask kept») is about r33 fixtures.

## 6. UNEXPLAINED: none
After the rules and the hand checks above, 0 (run, turn, field) remain.

## 7. Cross-checks
- **BASEtoday ⇒ M33 (merge33) against the three round-33 fixers.** 0 unexplained, beyond the same probe classes as above and D_s31 45–47.
  - D_s31 is which 2 of the 3 forecasts due at the same moment are shown. It is proven nondeterministic: stale33 NEW2 and NEW3, two dumps of one build, differ at D_s31 45 in exactly this way.
  - take33's 105 runs dumped at f2844d12 behave the same at the tip: every take33-only cell in M33 equals take33's own NEWF (2,379 of 2,379).
- **M33 ⇒ NEW112 (disp34 on the merged tree) against disp34's own replay D34B ⇒ D34N.** 841 cells explained, 7 order only, 11 environment:
  - B_s19 78/82/89/93/98/104: the pending 🎯 reminder dates (12-20/12-22 vs 12-22/12-30) differ between two dumps of the same base build (stale33 BASE vs BASE2).
  - D_s31 45–47: as above.
- So every cell merge34 changes relative to merge33 is a change disp34 makes in its own replay, or one of these two proven nondeterministic classes.

## 8. Closed questions to her
Count: distinct sys lines with «؟», «(بله», «بله / نه» or «کدام», over the whole chat (`d.msg`) of every turn, normalised (`qcount.js`, `q_main.json`). The windowed count (`r.m`, disp34's method) gives the same numbers.

**Total: 297 (BASEtoday) ⇒ 259 (merge34), −38.**
- **Removed 49 lines:**
  - 42 page 🎯 asks (fcast33).
  - 3 📅 date/plan asks.
  - 2 copy asks: C_s29 cross-problem (take33), and D_tD1 «نتیجه (از گفت‌وگو)», take33's listed side effect.
  - B_pwB1's «از … حساب شده بود؟» (stale33).
  - D_tD2's contest ask (fcast33, see §5).
- **Added 11 lines:**
  - 8 take33 asks «… همان ⟨کار⟩ بود؟ انجام شد؟», exactly take33's reported 0 ⇒ 8.
  - 1 fcast33 side effect: D_tD2 «📅 از حرفِ خودت: «حالا که فکر می‌کنم صاحبخونه …» … درست است؟».
  - 1 C_s29 line reworded by the two-fixer merge.
  - 1 B_dB2 line with its two options in the other order (environment).
- **Runs where the count went up (4).** All four are take33's «انجام شد؟» ask (its open ruling #1: noise unless the live model sends `plan_done`):
  - **A_aA4 1 ⇒ 2:** «امروز رفتم ۶ متر خریدم …» — همان «فردا صبح به بازار می‌روم و ۶ متر می‌خرم» بود؟ انجام شد؟
  - **A_s03 3 ⇒ 4:** «امروز برهانِ پنج نقطه رو بی‌نگاه نوشتم» — همان «پنجشنبه برهانِ کاملشو می‌نویسم» بود؟
  - **B_s19 4 ⇒ 5:** «دیروز یکشنبه رفتم باشگاه!» — همان «از یکشنبه هفته ای سه بار باشگاه می رم …» بود؟
  - **C_aC3 25 ⇒ 27:** «اولِ آبان ۶ میلیون رو گذاشتم کنار» — همان «از اولِ آبان هر ماه …» بود؟ and «ماهِ پیش رفتم بانک.» — همان «… ۱۵ دی می‌رم آزمایش» بود؟ The second one is the needed one: it stops base's wrong silent close.
- **Runs where the count went down (14):** A_s01 37⇒35, A_s05 8⇒2, B_bp2 3⇒2, B_dB1 14⇒12, B_dB2 9⇒5, B_dB3 16⇒12, B_nB1 4⇒3, B_pwB1 1⇒0, C_pwC2 6⇒2, D_arD2 5⇒3, D_pwD1 3⇒2, D_tD1 7⇒4, D_tD2 21⇒15, D_tD4 17⇒11.
- **disp34 adds no question.** Its register rewording replaces lines one for one.

## 9. Limits (stated plainly)
- disp34's "own replay" at r31 level is a replay I made (f4318b29 ⇒ f56ab4b0, same harness), not the one in its hand-back.
- Cells credited by a rule rather than by an exact item match (chat windows, probe cuts, same-line merges, item order: 158 item credits in all) are mechanical. The 14 probe cells left after the rules were each checked by hand (§5, §3).
- The frozen r31 coach replies have no `coach_state.fcast`, `plan_done` or `goal_update`. So this replay cannot exercise the fixers' new model-driven paths. It shows only that the old page paths are gone and that the merged tree adds nothing else.
