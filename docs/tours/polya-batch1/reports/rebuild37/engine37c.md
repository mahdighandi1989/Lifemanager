# engine37c — FILTER37 stage 2a defects F37-2, F37-3 (ruling_filter37s2a)

Branch `rb37-engine37c` from 680c96a2 (engine37b). Flag `Q31.RB37_ENGINE37_OLD`. Worktree `S/wt_engine37`.

## What changed (a50 `E37.verifyItems`, one line of a38 `blkF35`)
- **F37-2 (E9 b):** the operands of a page-rewritten step are those of its WRITTEN relation only (the engine's rel, or her «a op b = X»), never every number of the text; a stale step's value is its written result only (after «=، میشه، ≈», or the single number of a text that states a value, «آره، همون ۳۰ درسته»); a step with no result gives none. When (b) fires, the line says the true reason: «عددِ «X» در حسابش نتیجهٔ گامِ N است که خودش کهنه شد؛ اول آن گام را دوباره حساب کن، بعد این را» (`E37.opLine`, called from a38 `blkF35`).
- **F37-3 (E9 d):** a proposed number whose written relation is known, of plain numbers, and none of whose operands is the corrected value or a dependant of this correction leaves the list. Operands with a unit or magnitude are left to the engine (C_pwC1 «۲۰۰۰۰ متر مربع × ۰٫۰۰۵ متر»: corrected in ha / mm). A number only asked about stays asked.

## ▶ RESUME (PAUSED 2026-12-28 by the owner's order)
- **Code head: c9f10dae** (bundle in git, `build.py --check` in sync). Docs after it: engine37_spec engine37c section + 2 REMOVAL_CANDIDATES rows (this commit). Not yet written: LLA WORKLOG/PROGRESS/HANDBOOK rows, AUDIT_LOG (write after the final numbers, only verified claims).
- **Proven on c9f10dae:**
  - Suite `tests/test_tour1_r37_engine37.js` head: **NO ERRORS (46 checks: 23 defect, 16 look-alike, 7 flag)**; kind-O open 3 (R33-D-5, R36-D-17, R36-D-18 — unchanged from engine37b).
  - Red-first on the engine37b page 90ecbbfc (`S/rb37e/i/suite_base.log`, 44 checks): F37-2 t7, F37-2 t14, F37-3 t215 and C36-10 p25 (true reason) red; all other checks green. The two new `lastErr` checks were added later and are not run on base.
  - F37-2 FIXED: D_tD1 t7 and t14 show «۲۲٫۴ ⇒ ۲۴٫۶۴», no «خاستگاه ندارد». F37-3 FIXED: A_s07 t215 has no «۱ ⇒ ۳». C_pwC1 «۱۰۰ ⇒ ۲۱۰» holds; C s23 full list holds (p17 3 ⇒ 3.75, p19, p21, p23, p25 with the true reason).
  - The p17 regression on c8f7c5bf is CLOSED: root = a `//` comment in E9(d) swallowed the rest of its line (the `a + a` guard and `var v9 = …`), so verifyItems threw on every recompute and returned the engine items unverified. Fixed in c9f10dae; the suite now asserts `APP.E37.lastErr` is empty (C s23, D_tD1).
- **Interrupted, re-run from scratch (never patch):** whole-tour dump `S/rb37e/j/NEW112` (89/112 when stopped), pass-B `S/rb37e/j/pb` (4/66 green when stopped: take36, r32_corr, r35_take, bind35). Earlier runs on c8f7c5bf (`S/rb37e/i/`) are void (the build threw).
- **Gates still to do:** whole-tour r31 dump + diff vs `S/rb37e/g/NEW112` (90ecbbfc) with attribution, qcount, pass-B 66/66, docs gate 14, then the remaining docs and the hand-back.
- **Next command (from `S/wt_engine37`, after `df -h /tmp/claude-0` ≥ 3 GB):**
  `git checkout rb37-engine37c && git pull --ff-only && cd apps/learning-architecture && python3 build.py --check && R=/tmp/claude-0/s/967059300564/scratchpad/rb37e K=$R/k && rm -rf $K && mkdir -p $K && cp dist/learning-architecture.html $K/head.html && (LLA_BROWSER_TIMEOUT=3600 LLA_FILE=$K/head.html nohup node tests/tour1_r31_fullreplay.js dump --out $K/NEW112 --jobs 2 > $K/NEW112.log 2>&1 &) && (nohup $R/lanes.sh $K/head.html $K/pb 3 $(cat /tmp/claude-0/s/967059300564/scratchpad/fix36b/tests.txt | tr '\n' ' ') test_tour1_r36_fix36b.js > $K/pb_lanes.out 2>&1 &)`
  then `node tests/tour1_r31_fullreplay.js diff $R/g/NEW112 $K/NEW112 --exclude tests/fixtures/r31_tour/NONREPRO.json --json $K/diff.json`. If the scratchpad is gone, the 90ecbbfc reference dump must be re-made first with the same `dump` command on a build of 90ecbbfc.
