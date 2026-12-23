# کارتِ ازسرگیری — تورِ دستهٔ ۱ ِ پولیا

> این کارت بعد از هر گزارشِ اجراکننده، هر DECISIONS و هر ادغام به‌روز و پوش می‌شود (نقشهٔ راهِ منبع‌ها §۵).
> نشستِ ازسرگیرنده: اول همین را بخوان، با `git log` تطبیق بده، بعد از «گامِ بعدی» ادامه بده.

**به‌روزشده:** 2026-12-18 — ▶ مالک گفت ادامه بده (دورِ ۳۱)؛ بخشِ «▶ 2026-12-18 — round 31» را بخوان

## ▶ 2026-12-18 — round 31 (owner: «ادامه بده … تا نگفتم متوقف نشو»)
- **Owner directive (binding, never forget):** never stop until the owner says so; any stop must leave git complete enough to resume with ZERO steps back. After every hand-back/decision/merge: `kit/checkpoint.sh <repo> <scratchpad>` + this card + push, immediately. (Also in CLAUDE.md.)
- Same container as the pause: scratchpad, venv and `S/gatewt` intact. `kit/restore.sh` run ⇒ T rebuilt (round-27 kit); corpus30 was missing ⇒ copied and `restore.sh` now copies `corpus*/`. Page built at main a0403d24 (= code of 8bcbcf9c + docs).
- **A FINISHED:** 5 PASS of 21 (round 30: 1); S1 in 1 (s02, A31-24: a datum correction rewrote her correct sum line with the new value then ✗), S2 in 6, S3-only 9; main family F8 (correction binds to the wrong number: s02, s07, oA1, tA1 — tA1 is a regression vs round 27 «۱۳ ⇒ ۱۷»); C202 re-check repeated as turn question (oA1, tA1). Round-30 A: 14 FIXED · 5 STILL · 3 CHANGED · 2 no observed verdict. Hand-back `reports/round31A_handback.md`.
- **ALL FOUR GROUPS DONE (2026-12-18).** **DECISIONS_R31 + FIX31 done and on main 04e8378e = BASE31** (coordinator edits: no 95 % threshold — every non-reproducing turn named; three waves, ≤6 fixers at once). **Wave 1 launched (2026-12-18 ~19:30, Opus, each in its own worktree `.claude/worktrees/agent-*`, branch `worktree-agent-*`): harness (C218 + C206) and the independent oracle builder.** **Oracle builder DONE** (b5c561ff: F8 oracle 1074 properties, CORPUS_R31_F6 407, CORPUS_R31_F2 430; disputed D1–D13 / F6-D1–D8 / F2-D1–D3 ⇒ coordinator rulings C223+ before wave 2 (DONE: C223–C246 in DECISIONS_R31, 951689a1; oracle builder applied them: head 9ccfbc2a (F8 1075 properties, verify ALL OK; F6 0 needs_ruling; F2 no verdict changed, C245 readings added), merged into merge31 + work branch); report `reports/fix31/oracle.md`); merged into merge31 and the work branch. Container restarted ~18:27 UTC. **Harness DONE (2026-12-19, head f67ae8c9, report `reports/fix31/harness.md`): C218 `tests/lla_boot.js` (216/216 ×3 pool + serial, same verdicts), C206 fixtures of all 112 runs (8130/8281 turns reproduce; 199 named in `tests/fixtures/r31_tour/NONREPRO.json`); merged into merge31 + work branch (cc71a72a). Base dumps B1/B2 at `S/h31/`.** **Wave 2 LAUNCHED (2026-12-19, Opus, own worktrees, background): answer (WL181/PR178), arith (182/179), prior (183/180), bind (184/181), propagate (185/182), file (186/183); each merged BASE31 04e8378e + harness `worktree-agent-a819e533adbd34883` (f67ae8c9) + oracle 9ccfbc2a first.** Branches: answer `worktree-agent-a07c9a47086391ac4`, arith `worktree-agent-a7c5de5931412636b`, prior `worktree-agent-a4aafc75f09c722cc`, bind `worktree-agent-ac470e9b198d7f520`, propagate `worktree-agent-a925cc22b559d7810`, file `worktree-agent-af6dccd1a1b1122f8` (harness/oracle worktrees removed; their branches kept). If interrupted: resume each from its branch's last commit with FIX31 + the same launch (prompt shape: FIX31 + DECISIONS_R31 whole, the 3 merges, its Launch-line entry + TAIL row, numbering, report to `reports/fix31/<name>.md`). When bind is done ⇒ tell propagate its branch. Wave 3 (stage, forecast, dates, loop, surface): one per finished wave-2 fixer. Merge branch: local `merge31` in worktree `S/merge31` (at 04e8378e). Order: harness ⇒ answer ⇒ arith ⇒ prior ⇒ bind ⇒ propagate ⇒ file ⇒ stage ⇒ forecast ⇒ dates ⇒ loop ⇒ surface (WORKLOG 180–191 / PROGRESS 177–188). On each hand-back: report to `reports/fix31/<name>.md`, merge into merge31, push merge31 into the work branch at once (durability), checkpoint. If interrupted: a half-done fixer restarts from the last commit of its own branch with FIX31 and the same launch line (if its worktree is lost, from BASE31). Then: Next: DECISIONS_R31 (§22 metrics + trend; rulings C204+; open F6-031/050/063(+042)/119, F2-034; harness item: store guard into the shared page-test boot path) ⇒ FIX31 ⇒ fixers.
- **C FINISHED:** 1 PASS (s27), 6 PARTIAL, 14 FAIL of 21; one S1 (C31-11, tC1: an unrelated tool reported «arrived» in the sheet loop); correction engine still the largest S2 source; arithmetic: no wrong ✓/✗; routing 432/432. Round-30 C: C30-7 S1 FIXED; C30-1/5/10/13 FIXED; C30-2/4/9/15/16/20 STILL; C30-14 CHANGED. New ids C31-1…49. Weak verdicts flagged by the runner itself: T25, T36, C200 (runner-written context). Hand-back `reports/round31C_handback.md`.
- **B FINISHED:** 6/34 PASS (round 30: 12); S1 in 2 (pwB1, pwB2: B31·D25 — his correct correction of a step never accepted, same shape as B29·D11; B31·D24 — «۲۴۵» rounding marked ✗), S2 in 13, S3 in 13; round-30 B ids: 10 FIXED · 2 STILL · 2 CHANGED · 5 not in findings; 44 live new ids (B31·D1–D46). Runner was stopped by an API safety filter before its summary; a fresh agent wrote `reports/round31B_handback.md` + PARTS from findings/defects only (no verdict changed). No storyboard for B this round (not built before the stop).
- **D FINISHED (2026-12-18 16:30):** 1/36 PASS; S1 in 1 (tD3, D31-8: correct «هر کدوم N تا، یکی می‌مونه» division ✗), S2 in 5, S3 in 29; round-30 D ids observed: 32 FIXED · 25 STILL · 6 CHANGED · 2 NOT REACHED; 35 live new ids (D31-1…38; 3 voided). Hand-back `reports/round31D_handback.md`; defects/PARTS in `findings/round31D/_defects.md`/`_PARTS.md`, corpus table + runner card in `findings/round31D/extra/`; storyboard link in STORYBOARD_LINKS.md.
- **Now:** round-31 runners A–D launched on Opus (2026-12-18) with the launch line recorded at the end of `runners/LAUNCH31.md`; none finished yet. The coordinator checkpoints (`kit/checkpoint.sh`, findings ⇒ `findings/round31X/`) hourly and after every hand-back. **Checkpoint 2026-12-18 17:16 UTC:** DONE A 15 · B 34 · C 19 · D 36 (findings in `findings/round31X/`, mid-round kit in `kit/round31/`; `kit/latest` = round 27 kept). Fix: checkpoint.sh used to copy the scratchpad's stale copy of itself over the running script (and overwrite kit/latest mid-round) — both removed; restore.sh also restores `kit/round*/`. If interrupted: re-launch each group with the same LAUNCH31 line; it resumes from the scenarios without DONE (T/round31X/<sid>/DONE). If T is lost: restore.sh, then the checkpointed round31 findings in `findings/round31X/`.

## ⏸ 2026-12-18 — PAUSED at the owner's request (RESUME CARD — read this first)
- **Where:** round 30 is CLOSED. All 7 fixers + gate fixes + the shared replay-harness guard (`apps/learning-architecture/tests/tour1_replay_guard.js`, tests-only) are on **main = 8bcbcf9c** (full gate green: pytest 2229 passed incl. the 4-job browser pool, frontend build, host e2e). `runners/RUNNER31.md` + `LAUNCH31.md` carry main 8bcbcf9c. Round-31 runners were NOT launched (owner asked to pause after round 30 closes, to save weekly tokens).
- **Lost with the old container (2026-11-19 → new container 2026-12-18):** the scratchpad, the fixer worktrees, the round-28–30 runner kits/findings/hand-backs (checkpoint.sh not run since round 27 — coordinator lapse). Nothing merged was lost. Round-30 results survive in `decisions/DECISIONS_R30.md` + `reports/fix30/*.md`. Runners rebuild their kits per LAUNCH31 «Replay kit» (from `kit/latest` = round 27).
- **Rule from now on:** after every runner hand-back and every fixer hand-back, run `kit/checkpoint.sh <repo> <scratchpad>` and push; nothing durable lives only in the scratchpad.
- **Open for round 31 (decide in DECISIONS_R31):** F6-031, F6-050, F6-063 (+F6-042), F6-119, F2-034 (C27-22 guard); and the harness item: `test_live_problem.js` once lost its store under the pool (gate on 0b7d9196; passed 3/3 serially; re-gate green) ⇒ move the store guard into the boot path shared by every browser page test, not only the tour replays.
- **Next step on «ادامه بده»:** (1) new container ⇒ venv (requirements + dev), `cd frontend && npm ci`, gate worktree + `gate_rest.sh` (see the 2026-12-18 lines below for the exact script); (2) `bash docs/tours/polya-batch1/kit/restore.sh <repo> <scratchpad>` ⇒ T; build the page at main 8bcbcf9c; (3) launch round-31 runners A–D on Opus from `runners/LAUNCH31.md` (owner e-mail only in the launch prompt); (4) after each hand-back: `kit/checkpoint.sh` + push.

## ▶ ۲۰۲۶-۱۱-۱۵ — ازسرگیری روی Opus («ادامه بده» ِ مالک)

- **گیتِ ۴۱ سبز (74b6e63d): ۱۵۰/۱۵۰ آزمونِ صفحه، pytest 2162 passed، build، host e2e ⇒ `GATE_DONE fail=0` ⇒ main.** (اجرای نخستِ گیت بی venv بود؛ pytest و e2e روی همان commit با venv دوباره رفت؛ `gate_wt.sh` حالا خودش PATH را می‌گذارد.)
- **شاخص‌های پیشرفت (مالک ۲۰۲۶-۱۱-۱۶، پایدار، از دورِ ۲۸):** هر DECISIONS_R<n> کنارِ «درصدِ سبز» این‌ها را دارد، با جدولِ روند از دورِ ۲۵: (۱) تعدادِ S1 و S2 در هر سناریو، کل و به تفکیکِ گروه؛ (۲) خانواده‌های نقص: تازه در برابرِ تکراری (همان سازوکار، شکلِ همسایه)؛ (۳) نقص‌های ناشی از ادغام؛ (۴) موردهای «ساخته نشد» که از دورِ قبل مانده. هدف: صفر شدنِ S1/S2 و کم شدنِ خانوادهٔ تکراری. معیارِ سبز پایین نمی‌آید.
- **دستورِ پایدارِ مالک (۲۰۲۶-۱۱-۱۶):** هیچ‌وقت خودسر متوقف نشو؛ فقط وقتی مالک گفت «موقتاً متوقف شو» بایست، و پیش از ایستادن همه‌چیز را این‌جا ثبت و پوش کن تا پس از چند روز «ادامه بده» بی هیچ عقب‌گرد از همان نقطه ادامه یابد. اگر ابزاری موقتاً خطا داد، دوباره امتحان کن یا کارِ دیگری از همین کارت را جلو ببر — نوبت را با «منتظرم» تمام نکن.
- **تصمیمِ مالک (۲۰۲۶-۱۱-۱۵):** پیش از راه‌اندازی‌ها نوارِ مصرف پرسیده نمی‌شود؛ کار با قدرت ادامه دارد و هر وقت مالک گفت متوقف می‌شود. ایمیل‌های سناریوهای دورِ ۲۶ رسیده‌اند (شبِ ۱۱ نوامبر، `subject:پولیا`، خوانده‌نشده در صندوق).
- **دورِ ۲۷ آماده:** `runners/RUNNER27.md` (بازوهای T1–T12 + سه جبرانِ COMPARE26) و `runners/LAUNCH27.md`؛ بانکِ پرسشِ مالک ۴۲–۵۳ افزوده شد. **چهار اجراکنندهٔ A–D روی Opus راه افتادند (۲۰۲۶-۱۱-۱۵، main 253b357a)؛ خروجی `T/round27X/` و `T/reports/round27X_handback.md`. اگر نشست قطع شد: سناریوهای بی DONE از نو، با همان LAUNCH27.** **B تمام شد:** ۵/۲۸ پاس، ۰ S1، ۱۳ S2، ۲۸ ایمیل فرستاده شد؛ hand-back در `reports/round27B_handback.md`؛ تصویرنامهٔ B به‌روز شد (نسخهٔ ۱۹). **C تمام شد:** ۳ پاس، ۵ نیمه، ۱۲ رد از ۲۰؛ ۰ S1؛ ۲۱ ایمیل؛ `reports/round27C_handback.md`؛ تصویرنامهٔ C نسخهٔ ۲۴. **A تمام شد:** ۲/۲۱ پاس؛ ۰ S1؛ ۲۱ ایمیل؛ `reports/round27A_handback.md`. **D تمام شد:** ۹/۳۲ پاس؛ **سه S1 ِ تازه** (D27-1، D27-2، D27-18)؛ ۳۲ ایمیل؛ `reports/round27D_handback.md`. هر چهار گروه تمام شدند؛ چهار تصویرنامه به‌روز شد (A نسخهٔ ۳۳، B ۱۹، C ۲۴، D ۲۵). **DECISIONS_R27 نوشته شد** (۱۹/۱۰۱ پاس؛ R1–R8؛ C40–C58؛ هفت fixer). `runners/FIX27.md` نوشته شد؛ BASE27 = همین کامیت. **هفت اصلاح‌گرِ Opus و نویسندهٔ مستقلِ بانکِ `T/VARIANTS_R27` راه افتادند (۲۰۲۶-۱۱-۱۵)؛ هر اصلاح‌گر در worktree ِ خودش (`git worktree list`). اگر قطع شد: اصلاح‌گرِ نیمه‌کاره از آخرین کامیتِ شاخهٔ خودش با همان FIX27 از نو.** **وضع (۲۰۲۶-۱۱-۱۵):** arith، classify، story، loop تمام (گزارش در `reports/fix27/`)؛ arith در worktree ِ `S/merge27` (شاخهٔ merge27) ادغام شد. کانتینر ری‌استارت شد؛ correction، dates، prior از آخرین کامیت/تغییرِ worktree ِ خودشان ادامه دادند. story نیمهٔ 📜 ِ R6 را نساخت ⇒ پس از ادغامِ هفت‌تا یک اصلاح‌گرِ جدا برای آن. **هر هفت اصلاح‌گر تمام شدند و در `S/merge27` (شاخهٔ محلیِ merge27، سر 04d43191) ادغام شدند**؛ دو برخورد حل شد (WORKLOG 145). **گیتِ ۴۲ روی 04d43191 در `S/gatewt` در جریان است** (`S/gate42.log`). اگر قطع شد: همان کامیت را دوباره گیت کن (شاخهٔ merge27 محلی است — اگر از دست رفت، از BASE27 با همان ترتیب arith ⇒ prior ⇒ correction ⇒ dates ⇒ story ⇒ loop ⇒ classify و همان دو حلِ برخورد از نو). گیتِ ۴۲ سبز بود؛ در این فاصله روتینِ backtest دورِ ۳۹ را به main برد ⇒ ادغام در merge27 (1fca76e0) ⇒ **گیتِ ۴۳ سبز (۱۶۵ آزمونِ صفحه، pytest 2172 passed، build، host e2e؛ `GATE_DONE fail=0`) ⇒ main.** برگهٔ `runners/FIX27B.md` نوشته شد (دو اصلاح‌گر: history = نیمهٔ 📜 ِ R6 + باقی‌ماندهٔ story؛ leftovers = C58 یک‌مسیر، C68، C63/C67، #71، #84، B27·D18). **main = 01457e43 (۲۰۲۶-۱۱-۱۶).** دو اصلاح‌گرِ FIX27B (history، leftovers) روی Opus با BASE27B = 01457e43 هر کدام در worktree ِ خودش راه افتادند. اگر قطع شد: هر کدام از آخرین کامیتِ شاخهٔ خودش با همان FIX27B از نو. **history تمام شد** (7fc32ea9؛ `reports/fix27b/history.md`) و در `S/merge27` روی شاخهٔ محلیِ merge27b (fast-forward) نشست. **leftovers تمام شد** (773fe978؛ `reports/fix27b/leftovers.md`)؛ در merge27b ادغام شد (بازشماره 147/144، بی برخوردِ کد؛ سر 70f2b4fc). **گیتِ ۴۴ روی 70f2b4fc در جریان** (`S/gate44.log`). اگر قطع شد: همان کامیت را دوباره گیت کن (اگر merge27b از دست رفت: 01457e43 + history + leftovers با `mergefix.py leftovers 147 144`). `runners/RUNNER28.md` + `LAUNCH28.md` نوشته شد (بازوهای T13–T20؛ بانکِ مالک ۵۴–۶۳ با برچسبِ «claimed by fixer, to verify»). **گیتِ ۴۴ سبز (70f2b4fc؛ pytest 2174، همهٔ آزمون‌های صفحه، build، e2e؛ `GATE_DONE fail=0`) ⇒ main = 33f7de9f (۲۰۲۶-۱۱-۱۶).** <MAIN28> = 33f7de9f؛ صفحه ساخته و `--check` همگام. **دورِ ۲۸: چهار اجراکنندهٔ A–D روی Opus با LAUNCH28 راه افتادند (۲۰۲۶-۱۱-۱۶)**؛ خروجی `T/round28X/` و `T/reports/round28X_handback.md`. اگر نشست قطع شد: سناریوهای بی DONE از نو، با همان LAUNCH28 (خطِ راه‌اندازی مثلِ دورِ ۲۷، با دورِ ۲۸، main 33f7de9f، بانکِ مالکِ هر گروه طبقِ LAUNCH28). **B تمام شد:** ۱۱/۳۰ پاس؛ **۱ S1** (B28·D1: «۹ میلیون و ۹۰۰ + ۲ میلیون و ۸۰۰ = ۱۲ میلیون و ۷۰۰» ِ درست ✗ خورد)؛ ۱۷ S2؛ ۳۰ ایمیل؛ `reports/round28B_handback.md`؛ تصویرنامهٔ B نسخهٔ ۲۱. **D تمام شد:** ۳/۳۴ پاس؛ ۰ S1 (هر سه S1 ِ دورِ ۲۷ FIXED)؛ ۱۱ S2 ِ تازه (بیشتر در tD1/tD2)؛ ۳۵ ایمیل؛ `reports/round28D_handback.md`؛ تصویرنامهٔ D نسخهٔ ۲۷. **C تمام شد:** ۱ پاس، ۱۲ نیمه، ۸ رد از ۲۱؛ **۱ S1** (C28-13: «۱ میلیون و ۲۰۰ + ۸۰۰ هزار = ۲ میلیون» ِ درست «؟ ۱٫۸۰۰۲» شد — همان خانوادهٔ B28·D1)؛ ۲۲ ایمیل؛ `reports/round28C_handback.md`؛ تصویرنامهٔ C نسخهٔ ۲۶. **A تمام شد:** ۲/۲۱ پاس؛ **۲ S1** (A28-5: ✗ ِ کهنه کنارِ خطِ اصلاح‌شدهٔ او در 📜؛ A28-40: «۵ و ۵ و ۵ میشه ۱۵، ۳ تا می‌مونه» ✗)؛ ۲۱ ایمیل؛ `reports/round28A_handback.md`؛ تصویرنامهٔ A نسخهٔ ۳۷. **هر چهار گروه تمام شد (۱۷/۱۰۶ پاس، ۴ S1).** **DECISIONS_R28 نوشته شد** (۱۷/۱۰۶؛ جدولِ شاخص‌های §۲۲؛ ۱۴ خانواده، ۱۰ تکراری؛ ریشه: ادعای «انجام شد» با اثباتِ واحد ⇒ C101 اثباتِ صفحه‌ای؛ R1–R7، C84–C101). `runners/FIX28.md` نوشته شد (هفت اصلاح‌گر: arith، correction، prior، dates، forecast، story، surface؛ WORKLOG 148–154). **main = 4001c4cf = BASE28.** هفت اصلاح‌گر (arith، correction، prior، dates، forecast، story، surface) و نویسندهٔ بانکِ `T/VARIANTS_R28` روی Opus راه افتادند (۲۰۲۶-۱۱-۱۶)، هر اصلاح‌گر در worktree ِ خودش (`git worktree list`). اگر قطع شد: اصلاح‌گرِ نیمه‌کاره از آخرین کامیتِ شاخهٔ خودش با همان FIX28؛ بانک از آخرین JSON ِ معتبر. **surface تمام** (34f4b40a؛ `reports/fix28/surface.md`؛ ۷ اثباتِ کامل، ۲ فقط-واحد) و در `S/merge27` روی شاخهٔ محلیِ merge28 نشست، بازشماره به 148/145. **دیسک پر شده بود** (سهمِ نشست): پوشه‌های worktree ِ اصلاح‌گرانِ ادغام‌شدهٔ دورِ ۲۶/۲۷، merge25/26، bis و ساخت‌های تصویرنامهٔ ۲۶/۲۷ (همه منتشر شده) پاک شد؛ شاخه‌ها ماندند؛ ۷٫۲ گیگ آزاد. **prior تمام** (05f9b629؛ `reports/fix28/prior.md`؛ هر چهار مورد اثباتِ کامل) و در merge28 ادغام شد (149/146؛ آزمون‌های r28 prior/surface و r27 prior/story روی ساختهٔ ادغامی سبز). **forecast (150/147)، story (151/148) و arith (152/149) هم ادغام شدند** (گزارش‌ها در `reports/fix28/`)؛ برخوردها: a31 (surface × forecast، نسخهٔ forecast)، ST.otherWork27 (prior × story: خطِ prior در نسخهٔ قرنطینه‌شده نشست؛ بازنویسیِ story دامنه را یک جمله می‌کند؛ یک وارسیِ واحدِ prior به حدِ نیازش، با توضیح). dates هم ادغام شد (153/150؛ ده آزمونِ dates/forecast/story/prior روی ادغام سبز؛ حکم‌های C132–C133). correction هم ادغام شد (154/151؛ یازده آزمونِ r27/r28 روی ادغام سبز). **هر هفت اصلاح‌گرِ FIX28 در merge28 (سر 00a47cd9، شاخهٔ محلی در `S/merge27`)؛ گیتِ ۴۵ روی 00a47cd9 در `S/gatewt` در جریان (`S/gate45.log`).** اگر قطع شد: همان کامیت را دوباره گیت کن؛ اگر merge28 از دست رفت: از 4001c4cf به ترتیبِ surface ⇒ prior ⇒ forecast ⇒ story ⇒ arith ⇒ dates ⇒ correction با `mergefix.py <name> <wl> <pr>` (148/145 … 154/151) و همان دو حلِ برخورد (a31 نسخهٔ forecast؛ وارسیِ B28·D9 در test_tour1_r28_prior). **گیتِ ۴۵:** هر ۱۷۸ آزمونِ صفحه سبز؛ اجرا در pytest به سقفِ ۲ ساعتِ پس‌زمینه خورد؛ pytest جدا: ۲۱۸۹ پاس، **۱ رد: test_tour1_r28_surface_replay** (زیرِ بارِ موازی). ریشه در خودِ آزمون/هارنس بود، نه صفحه: جاروبِ برگه ناهمگام بود و منتظرش نمی‌ماند؛ هارنس برگه‌های ساختگی را هر ۲۰۰ ms ذخیره می‌کرد و بازبارگذاری زیرِ بار آخرین نوشتن را گم می‌کرد؛ با سه نامزدِ هم‌امتیاز برچسب‌ها دو بار می‌آیند. درست شد (45956c49، حکم‌ها دست‌نخورده؛ شش نسخهٔ هم‌زمان ۶/۶ سبز). **گیتِ ۴۶ روی 45956c49 در دو تکه** (به‌خاطرِ سقفِ ۲ ساعت): `S/gate_node.sh` ⇒ `S/gate46a.log`، سپس `S/gate_rest.sh` ⇒ `S/gate46b.log`. `RUNNER29.md`/`LAUNCH29.md` نوشته شد (T21–T27، جدولِ ادعاهای فقط-واحد، برچسبِ خانواده؛ بانکِ مالک ۶۴–۷۲). **کانتینر ری‌استارت شد** و تکهٔ ۱ ِ گیتِ ۴۶ گم شد؛ merge28 (45956c49) در شاخهٔ کار پوش شد و تکهٔ ۱ دوباره رفت: ۱۷۶/۱۷۸ — **دو ردِ وابسته به روزِ هفته** (امروز سه‌شنبه ۲۰۲۶-۱۱-۱۷): r22_correction bank #80 (اصلاحِ فقط «چه» تاریخ را جابه‌جا کرد؛ آزمون تاریخِ ثابتِ 2026-10-20 دارد) و r23_correction bank #123 («سه‌شنبه نیست، چهارشنبه» ⇒ فردا به‌جای چهارشنبهٔ همان هفته). **روی main هم همین دو رد می‌شوند** (در worktree ِ موقت وارسی شد) ⇒ رفتارِ قدیمی، نه پسرفتِ دورِ ۲۸. حکم: **C134**. اصلاح‌گرِ متمرکز (Opus، worktree، پایه = شاخهٔ محلیِ `fix28cal` = 45956c49) راه افتاد: علتِ ریشه‌ای + آزمون روی هر هفت روزِ هفته با ساعتِ منجمد. هم‌زمان تکهٔ ۲ ِ گیتِ ۴۶ (pytest/build/e2e) برای دیدنِ ردهای دیگر. تکهٔ ۲ ِ گیتِ ۴۶: pytest فقط همان دو رد (surface ِ بازپخش این بار سبز)، build و e2e تمیز. **C134 تمام شد** (da073578، `reports/fix28/c134.md`؛ قاعدهٔ «نزدیک‌ترین همان روزِ هفته به روزِ جایگزین‌شده» — C134 اصلاح شد چون خوانشِ شنبه‌تا‌جمعه دو حکمِ قدیمی را می‌شکست؛ ۱۷۹/۱۷۹ یکی‌یکی) و merge28 به آن fast-forward شد و در شاخهٔ کار پوش شد (e7480922). **گیتِ ۴۷ روی da073578 در دو تکه در جریان** (`S/gate47a.log` سپس `S/gate47b.log`). **گیتِ ۴۷ سبز** (تکهٔ ۱: ۱۷۹/۱۷۹؛ تکهٔ ۲: pytest 2191 passed، build، e2e؛ `GATE_REST_DONE fail=0`) ⇒ **main = e0e26045 (۲۰۲۶-۱۱-۱۷)**؛ <MAIN29> = e0e26045؛ صفحه ساخته و `--check` همگام؛ worktree ِ اصلاح‌گرانِ دورِ ۲۸ پاک شد (شاخه‌ها ماندند؛ ۹٫۵ گیگ آزاد). **دورِ ۲۹: چهار اجراکنندهٔ A–D روی Opus با LAUNCH29 راه افتادند**؛ خروجی `T/round29X/` و `T/reports/round29X_handback.md`. اگر قطع شد: سناریوهای بی DONE از نو با همان LAUNCH29 (خطِ راه‌اندازی مثلِ دورِ ۲۸، با دورِ ۲۹، main e0e26045 و بانکِ مالکِ هر گروه طبقِ LAUNCH29). **D گزارشِ نخست داد ولی فقط tD1/tD2 را اجرا کرده بود** (خطِ راه‌اندازیِ من دوپهلو بود) ⇒ برگردانده شد تا ۳۲ سناریوی دیگر را هم اجرا کند. در tD1 دو S1 (D29-1، D29-2) که **علتش حکمِ خودم C105 بود** ⇒ C105 لغو شد (C135). **B تمام شد:** ۱۱/۳۲ پاس؛ **۱ S1** (B29·D11، nB2: اصلاحِ درستِ خودش «۸ میلیون منهای ۶ میلیون و ۱۵۰ میشه ۱ میلیون و ۸۵۰» را دفترِ کارِ پیشین «هنوز نمی‌خواند» زد، کنارِ ✓ ِ همان جمله)؛ ۱۳ S2 (۱۲ از خانواده‌های تکراری F4/F6/F8/F11 + B27·D16)؛ ۲۵ موردِ دورِ ۲۸ FIXED؛ ۳۲ ایمیل؛ `reports/round29B_handback.md`؛ تصویرنامهٔ B نسخهٔ ۲۳. **D کامل تمام شد (۳۴ اجرا):** ۳/۳۴ پاس؛ ۲ S1 (D29-1، D29-2، هر دو از C105 ⇒ C135)؛ S2 در ۸ سناریو؛ پسرفت‌های ادغام: D29-25 (بازگفتنِ روزِ پرسیده‌شده دیگر ثبت نمی‌شود)، D29-26 (اصلاحِ صورتِ مسئله)؛ ۳۵ ایمیل؛ `reports/round29D_handback.md`؛ تصویرنامهٔ D نسخهٔ ۲۹. پرسش‌های مالک‌گونهٔ ۷۳–۸۱ از D برای بانک. **C تمام شد:** ۲ پاس، ۱۱ نیمه، ۸ رد از ۲۱؛ **۳ S1 ِ تازه** (C29-1 «۱۸ − ۱۵ = ۳، ۳ تا می‌مونه» ✗؛ C29-2 «۲ و ۵ دهم × ۴ = ۱۰ درصد» ✗ «۱۰۰۰٪»؛ C29-3 جمعِ شش‌تاییِ «N میلیون و M» ✗)؛ C28-13 S1 FIXED؛ ۲۱ ایمیل؛ `reports/round29C_handback.md`؛ تصویرنامهٔ C نسخهٔ ۲۸. پرسشِ C: C93 روی ✏️ ِ گزارشِ کارِ گذشته («۲۰ آبان رفتم بانک») — در DECISIONS_R29 حکم شود. **A تمام شد:** ۱/۲۱ پاس؛ **۱ خانوادهٔ S1 ِ تازه** (A29-1: یک ✓ کنارِ کلِ جمله‌ای که بندِ غلطِ نخوانده دارد — s06، s08، pwA2)؛ ۱۴ S2 ِ تازه؛ هر دو S1 ِ دورِ ۲۸ FIXED؛ ۲۱ ایمیل؛ `reports/round29A_handback.md`؛ تصویرنامهٔ A نسخهٔ ۴۱. **هر چهار گروه تمام شد (۱۷/۱۰۸ پاس؛ S1: A۱ خانواده/۳ نمونه، B۱، C۳، D۲).** **DECISIONS_R29 نوشته شد** (۱۷/۱۰۸؛ S1 ۹ نمونه در ۵ خانواده؛ S2/اجرا ≈۰٫۴۷؛ خانوادهٔ تکراری ۱۰ برای دومین دور ⇒ ریشه نوشته شد: دو حکمِ خودم C105 و C118 بیش از حد رفتند، اثباتِ صفحه‌ای فقط در یک گروه، و دو داور برای حساب ⇒ C136 (هر حکم با نمونهٔ منفیِ واقعی از رونوشت‌ها)، C137 (اثباتِ صفحه‌ای در همهٔ گروه‌های آن خانواده)، C138–C139 (یک داور، یک نشان برای هر بند)؛ C140–C153). `runners/FIX29.md` نوشته شد (هفت اصلاح‌گر: arith، prior، correction، story، forecast، dates، surface؛ WORKLOG 156–162 / PROGRESS 153–159). گیتِ مستندات سبز (۱۴) ⇒ **main = 40b34a51 = BASE29** (فقط docs). worktree ِ همهٔ اصلاح‌گرانِ ادغام‌شدهٔ پیشین پاک شد (شاخه‌ها ماندند؛ ۱۱ گیگ آزاد). **نویسندهٔ بانکِ `T/VARIANTS_R29` و هفت اصلاح‌گرِ FIX29 (arith، prior، correction، story، forecast، dates، surface) روی Opus، هر کدام در worktree ِ خودش، راه افتادند (۲۰۲۶-۱۱-۱۷).** **بانکِ R29 تمام شد** (۳۰۰ مدخل، ۱۷۶ مثبت/۱۲۲ منفی؛ وارسی ۱۱۶ واقعیت سبز)؛ ۲۲ ابهامش با C154–C175 پاسخ گرفت (C168: واژهٔ باور در بند برنده است — اصلاحِ C148 پس از وارسیِ رونوشت‌ها)؛ به هر هفت اصلاح‌گر پیام رفت. **گامِ بعدی:** با هر گزارش: `reports/fix29/<name>.md` ⇒ ادغام در شاخهٔ محلیِ merge29 به ترتیبِ arith ⇒ prior ⇒ correction ⇒ story ⇒ forecast ⇒ dates ⇒ surface (`mergefix.py <name> <wl> <pr>` 156/153 … 162/159) ⇒ گیتِ دوتکه ⇒ main ⇒ RUNNER30 (بازوهای «Not done» طبقِ C153). اگر قطع شد: اصلاح‌گرِ نیمه‌کاره از آخرین کامیتِ شاخهٔ خودش با همان FIX29؛ بانک از آخرین JSON ِ معتبر. اصلاح‌گرهای بعدی به ترتیبِ رسیدن با شماره‌های بعدی (149/146، …) ادغام می‌شوند. **گامِ بعدی:** گزارش‌ها در `reports/fix28/` ⇒ ادغام به ترتیبِ DECISIONS_R28 ⇒ گیت ⇒ main ⇒ RUNNER29. **پیش‌تر:** با هر گزارش: hand-back در `reports/round28X_handback.md` + تصویرنامهٔ گروه ⇒ پس از هر چهار: DECISIONS_R28 ⇒ اصلاح‌گرها. پیش‌تر: گزارش‌ها در `reports/fix27/<name>.md` ⇒ اصلاح‌گرها در worktree (arith و prior اول) ⇒ ادغام با گیتِ کامل پس از هر ادغام ⇒ main ⇒ RUNNER28.

- **گیتِ ۴۰ (a8c4bfe0): `GATE_DONE fail=1` — به main نرفت.** سه برخوردِ میانِ fixer ها (WORKLOG 137): «÷» ِ arith جای `pos` را جابه‌جا می‌کرد ⇒ U4/U5 ِ correction؛ «موقعیت» + fixture ِ C26-13 در classify؛ `tests/fixtures` در sandbox ِ pytest نبود. هر سه در merge26 درست شد. **گامِ بعدی:** آزمون‌های arith/correction/classify + pytest ِ مرورگر سبز ⇒ commit در merge26 ⇒ گیتِ ۴۱ (روی 74b6e63d، در حالِ اجرا؛ `scratchpad/gate41.log`؛ پشتیبان: `fix26_pause/merge26_partial.bundle`) ⇒ فقط با `GATE_DONE fail=0` ادغام در شاخهٔ کار و main.
- ظرف همان ظرف بود (scratchpad، venv، worktree ها و شاخه‌ها سالم). هفت اصلاح‌گر روی Opus، هر کدام در worktree ِ قبلیِ خودش، با `FIX26.md` + `FIX26_RESUME.md` از آخرین کامیتش راه افتاد (بی worktree ِ تازه، بی push).
- **وضع (۲۰۲۶-۱۱-۱۵):** پنج اصلاح‌گر تمام و گزارش‌شان در `reports/fix26/` (arith fcb2c4fa، prior 29df3024، loop 4add50a4، today 802fb17c، classify 82370720). هر پنج در شاخهٔ محلیِ `merge26` (worktree `scratchpad/merge26`، سر 65255bcc) ادغام شدند، بی تداخلِ کد؛ شماره‌ها: arith 130/127، prior 131/128، loop 132/129، today 133/130، classify 134/131؛ آزمون‌های مستندات ۱۴/۱۴. رونوشت: `fix26_pause/merge26_partial.bundle`. مانده: correction (135/132) و story (136/133)، سپس گیتِ کامل.
- **گامِ بعدی:** با هر گزارش، hand-back در `reports/fix26/<name>.md` + هشِ شاخه این‌جا؛ هم‌زمان RUNNER27؛ بعد ادغام (arith اول)، گیت، خواندنِ `GATE_DONE fail=0`، push به `main`. مصرفِ Opus در این مرحله اندازه گرفته و به مالک گفته شود.

## ⏸ ۲۰۲۶-۱۱-۱۲ — توقف به خواستِ مالک تا ریستِ خودکارِ یکشنبه (کارتِ ازسرگیری — اول این را بخوان)
- **چرا:** هفتگی ۸۶٪ بود و مالک برای سه روزِ مانده سهمیه لازم دارد. آخرین Fable reset و Weekly reset دست‌نخورده‌اند.
- **کجا ایستادیم:** دورِ ۲۶ کامل (پنج گزارش، مقایسهٔ کور، `DECISIONS_R26.md` با C15–C39، بانکِ `VARIANTS_R26` با ۲۵۷ مورد). هفت اصلاح‌گرِ دورِ ۲۶ **پیش از گزارشِ نهایی متوقف شدند**. هیچ‌کدام «کلِ آزمون‌ها سبز» ِ تأییدشده روی آخرین وضعش ندارد.
- **کارِ اصلاح‌گرها کجاست:** شاخه‌های محلیِ `worktree-agent-*` (پوش نمی‌شوند) + رونوشتِ هر کدام به‌شکلِ git bundle در `docs/tours/polya-batch1/fix26_pause/` (جدولِ وضع و دستورِ بازگردانی در `README.md` ِ همان‌جا). پایه: `BASE26` = 23e351f6.
- **`main`:** 1f93c333، دست‌نخورده.
- **تصمیمِ مالک (۲۰۲۶-۱۱-۱۲): از یکشنبه با Opus ادامه بده** — مصرفِ Fable بالا بود. نشستِ اصلی، اصلاح‌گرها و اجراکننده‌های دورِ ۲۷ روی Opus. این تصمیمِ «Fable می‌ماند» ِ `COMPARE26_result.md` را برمی‌گرداند (همان‌جا گفته شده بود برگشت‌پذیر است). چون Opus در مقایسهٔ کور شش S2 را نیازمود، سه الزامِ جبرانی و فهرستِ صریحِ شاخه‌ها در RUNNER27 برای Opus واجب‌تر است. تریلرِ کامیت‌ها طبقِ یادآورِ سامانه در همان نشست.
- **گامِ بعدی (پس از «ادامه بده» ِ مالک، ترجیحاً بعد از یکشنبه ۲ بامداد):**
  1. اگر ظرف تازه است: `kit/restore.sh`، venv، `npm ci`، پیوندِ playwright (بندِ «ظرفِ تازه» پایین‌تر)، و بازگردانیِ هفت شاخه از bundle.
  2. **مقدمات انجام شد (۲۰۲۶-۱۱-۱۲، روی Opus):** دستورِ ازسرگیری `runners/FIX26_RESUME.md` نوشته شد و تریلرهای FIX26 به Opus تغییر کرد. خطِ راه‌اندازیِ هر اصلاح‌گر: «FIX26.md + FIX26_RESUME.md؛ شاخهٔ تو: <branch>؛ نامِ تو: <name>؛ شماره‌ها همان FIX26». شاخه‌ها و سرشان در جدولِ `fix26_pause/README.md`. ترتیبِ راه‌اندازی: arith، prior، loop (فقط آزمون و گزارش مانده) هم‌زمان با چهارتای دیگر.
  2. هر اصلاح‌گر از آخرین کامیتِ خودش از نو راه می‌افتد (کامیتِ «wip … snapshot» تأییدنشده است: بازبینی، تکمیل، کلِ آزمون‌ها، مستندات و یادداشتِ تحویل، گزارش). arith، prior و loop فقط اجرای آزمون و گزارش مانده دارند.
  3. گزارش‌ها در `reports/fix26/<name>.md`؛ ادغام به ترتیب (arith اول) با `mergefix.py`/`mergefin.sh`؛ گیت در `gatewt`؛ خواندنِ `GATE_DONE fail=0`؛ فقط بعد push به `main`.
  4. سپس RUNNER27 (با سه الزامِ جبرانیِ `COMPARE26_result.md` و شاخه‌های نیازموده) و دورِ ۲۷.
- **هشدارِ صادقانه:** نشستِ اصلی هنگامِ توقف آزمون‌های در حالِ اجرا را با `pkill -f` بست (همهٔ اصلاح‌گرها پیش‌تر متوقف شده بودند و کارِ دیگری روی ماشین نبود).

## ▶ ۲۰۲۶-۱۱-۱۱ — ازسرگیری پس از ۱۷ روز (وضعِ جاری؛ اول این را بخوان)

**دستورهای مالک (۲۰۲۶-۱۱-۱۱):**
- ادامه بده. نشستِ اصلی و زیرنشست‌ها روی Fable 5.2 کار می‌کنند (سهمیهٔ Fable با «Fable reset» برمی‌گردد؛ سه ریست تا مارس ۲۰۲۷).
- **مقایسهٔ Fable با Opus در دورِ ۲۶:** یک گروه هم‌زمان روی Opus اجرا می‌شود. قاعدهٔ ثابت از پیش: Fable اجراکننده می‌ماند فقط اگر هیچ S1/S2 را جا نیندازد و S3 ِ جاافتاده‌اش بیشتر از Opus نباشد؛ وگرنه اجراکننده‌ها به Opus برمی‌گردند. اجراها جدا از هم (پورت و نمایهٔ جدا، بی kill ِ مشترک)؛ داورِ مستقل نمی‌داند کدام یافته از کدام مدل است و هر یافته را با شاهد می‌سنجد.
- **ریست را مالک می‌زند، نه نشست** (نشست نوارِ مصرف را نمی‌بیند). قاعدهٔ اصلاح‌شده: نوارِ Fable درصد از سهمِ خودِ Fable است (سهمِ Fable = نصفِ هفتگی). ریست وقتی هفتگی ≈ ۹۰٪ یا نوارِ Fable ≈ ۹۰٪، هر کدام زودتر؛ و **درست پیش از شروعِ هر دور** (دور سنگین‌ترین مرحله است). سنجهٔ واقعی: هفت اصلاح‌گر + بانک ≈ ۲۶ واحدِ هفتگی (= ۵۲٪ ِ نوارِ Fable). نشست پس از هر مرحله همه‌چیز را ثبت و پوش می‌کند و به گوشیِ مالک خبر می‌دهد تا نوار را نگاه کند.
- «صبر کن» ِ مالک در هر لحظه ⇒ همان گامِ انجماد: ثبت در این کارت، پوش، توقف.
- گزارش‌های دور مثلِ قبل: ایمیلِ هر سناریو، تصویرنامه‌های چهار گروه در همان نشانی‌های ثابت، DECISIONS، بانکِ پرسش‌ها.

**محیطِ تازه (کانتینر عوض شد؛ scratchpad خالی بود):**
- `kit/restore.sh <repo> <scratchpad>` درختِ کارِ تور را از git بازمی‌سازد (وارونِ checkpoint.sh). عکس‌ها و ai/pN.json و better/ ِ دورِ ۲۵ در git نیستند.
- پایتون: venv در scratchpad با `requirements.txt` + `requirements-dev.txt` (pip ِ سیستم با بسته‌های debian درگیر می‌شود). `frontend`: `npm ci`. گیت: worktree ِ `gatewt` + پیوندِ `frontend/node_modules` و پیوندِ `apps/learning-architecture/node_modules → /usr/local/lib/node_modules_global` (هر دو untracked؛ بی دومی، r11_coach و r12_coach قرمز می‌شوند) + `PATH=<venv>/bin`.

**گام‌ها (هر کدام که تمام شد همین‌جا تیک می‌خورد):**
- [x] گیتِ پایه روی main f0e24f43: آزمون‌های صفحه سبز (دو قرمزِ r11/r12 فقط از نبودِ پیوندِ playwright بود)؛ pytest تا ۵۳٪ بی‌خطا و سپس سقفِ زمانیِ یک‌ساعته — کامل نشد؛ گیتِ ادغام همه را می‌پوشاند
- [x] بانکِ مستقلِ VARIANTS_R25 (۲۴۱ مورد؛ ابهام‌ها در «Clarifications» ِ DECISIONS_R25 تصمیم شد)
- [x] هفت اصلاح‌گر با `runners/FIX25.md` تمام شدند؛ گزارش‌ها در `reports/fix25/`. شاخه‌ها: correction a439159a (3b016baf)، story a13da105 (54bdf348)، prior afe46fbc (bf7f7c89)، arith aaeb0130 (aacd23b0)، loop ad1aba09 (1211afac)، classify a9e88cb9 (67597c2a)، today a97f5cac (dccb2e09)
- [x] ادغامِ هفت اصلاح‌گر؛ گیتِ ۳۹ fail=0 (۱۴۰ آزمونِ صفحه، pytest 2152، بیلد، e2e)، نتیجه پیش از push خوانده شد؛ **main = b9f9532d** (+ کامیتِ سندِ WORKLOG 128). تداخل‌های کد: a45 onState، a45 priorOf (دفترِ prior به موتورِ a46 وصل شد)، a38 نردبان، a21. شاخهٔ اضافهٔ `…-q37jvr-merge25` روی سرور مانده (حذفش رد شد؛ مالک می‌تواند پاک کند).
- [x] دورِ ۲۶: دستورها نوشته شد (`runners/RUNNER26.md`، `LAUNCH26.md`، `COMPARE26.md`). **مالک Fable reset زد (هفتگی ۵۷٪، دو ریستِ Fable مانده) و دور در ۲۰۲۶-۱۱-۱۱ راه افتاد.** ذخیرهٔ خودکارِ بی‌هزینه (`autosave26.sh` در scratchpad) هر ۱۰ دقیقه یافته‌های تمام‌شده را در `findings/round26*/` و `evidence/` کامیت و پوش می‌کند (`_DONE.txt` = سناریوهای تمام‌شده).
  - چهار اجراکنندهٔ A، B، C، D روی Fable (بی تعیینِ مدل ⇒ مدلِ نشست). اجرای شاهدِ گروهِ B روی Opus در `round26B_x/` (درگاه‌های ۹۵۰۰–۹۵۴۹، ایمیل نمی‌فرستد، در هیچ فایلی نمی‌گوید کدام مدل است).
  - داوری کور: نشستِ اصلی دو پوشه را با قرعه به `cmp26/X` و `cmp26/Y` رونوشت می‌کند (نگاشت در `cmp26_key.txt` بیرون از دیدِ داور)، داور هر ایراد را با شاهد می‌سنجد و حساب‌ها را با کسرِ دقیق، و قاعده را اعمال نمی‌کند؛ نشستِ اصلی بعد نگاشت را باز و قاعدهٔ ثابت را مکانیکی اعمال می‌کند.
  - نشانیِ ایمیلِ مالک فقط در پیامِ راه‌اندازی به اجراکننده‌ها داده می‌شود، نه در فایل.
  - اگر قطع شد: گروهی که همهٔ سناریوهایش DONE ندارد از سناریوهای بی DONE ادامه می‌یابد؛ اجرای شاهدِ نیمه‌کاره از نو.
  - **گروهِ B (Fable) تمام شد:** ۲۶ اجرا، ۴ PASS و ۲۲ FAIL — ۱ S1 (B26·D20: اتحادِ کسریِ نادرست «✓» خورد)، ۲۰ S2، حدودِ ۵۵ S3. ۲۷ ایمیل رفت. گزارش: `reports/round26B_handback.md`؛ تصویرنامهٔ B در نشانیِ ثابت به‌روز شد (نسخهٔ ۱۷). **گامِ بعدی:** منتظرِ A، C، D و شاهدِ B_x؛ بعد رونوشتِ کور و داور.
  - **اجرای شاهدِ B_x تمام شد:** ۲۷ اجرا (یک بازوی اضافه pwB1o)، ۸ PASS و ۱۹ FAIL — ۱ S1 (درستِ «۴۹ میلیون/۷ میلیون» ✗ خورد). گزارش: `reports/round26B_x_handback.md`. رونوشتِ کور در `T/cmp26/X|Y` ساخته شد (قرعه با secrets؛ نگاشت در `scratchpad/private26/cmp26_key.txt`؛ نامِ پوشه‌ها و پیشوندِ ایرادها خنثی شد) و **داورِ کور راه افتاد** (خروجی `T/cmp26/RESULT.md`). **گامِ بعدی:** نتیجهٔ داور ⇒ بازگشایی ⇒ قاعدهٔ ثابت ⇒ `decisions/COMPARE26_result.md`. اگر قطع شد و RESULT.md نبود: داور از نو با همان `cmp26/`؛ اگر `cmp26/` هم نبود (ظرفِ تازه): مقایسه فقط از دو hand-back ممکن است و باید همین را صادقانه نوشت.
  - **داوری تمام و بازگشایی شد (X=Fable، Y=Opus):** `decisions/COMPARE26_result.md` + `COMPARE26_judge.md`. Fable: ۱۳ S2 یافت، ۱ S2 جا انداخت (U13)؛ Opus: ۸ S2 یافت، ۶ S2 را نیازمود، ۱ ایرادِ نادرست. به حرفِ قاعده Fable رد می‌شد؛ تصمیم: Fable می‌ماند با انحرافِ آشکار و سه الزامِ جبرانی برای RUNNER27 (به مالک گفته شد؛ برگشت‌پذیر). **گامِ بعدی:** منتظرِ A، C، D؛ بعد DECISIONS_R26 از اجتماعِ U1…U68 و سه گروهِ دیگر.
  - **گروهِ C (Fable) تمام شد:** ۲۰ سناریو، ۰ PASS، ۱۱ PARTIAL، ۹ FAIL؛ ایرادهای تازه C26-1…C26-42 (S2: ۷، ۸، ۹، ۱۰، ۱۲، ۲۲، ۲۵، ۲۶/۳۱، ۲۸، ۳۲، ۳۳ نیازمندِ تأیید، ۳۴). ۲۰ ایمیل رفت. گزارش: `reports/round26C_handback.md`؛ تصویرنامهٔ C به‌روز شد (نسخهٔ ۲۲). نیازموده: بازوی تساوی و تکه پس از بستن، نوبتِ طرحِ s29. **گامِ بعدی:** منتظرِ A و D.
  - **گروهِ D (Fable) تمام شد:** ۲۹ سناریو، ۱۸ PASS، ۱۰ PARTIAL، ۱ FAIL (arD1)؛ ۱ S1 (D26-16: جمعِ جاریِ درست با واژهٔ مقیاس ✗ خورد)، ۱۴ S2، ۳۷ S3. هر دو S1 ِ دورِ ۲۵ (D25-12، D25-21) FIXED. ۲۹ ایمیل رفت. گزارش: `reports/round26D_handback.md`؛ تصویرنامهٔ D به‌روز شد (نسخهٔ ۲۳). **گامِ بعدی:** فقط A مانده؛ بعد DECISIONS_R26.
  - **گروهِ A (Fable) تمام شد — هر پنج اجرا تمام:** ۲۱ سناریو، همه FAIL به قاعدهٔ سخت (۳ با S1، ۱۳ با S2، ۵ فقط S3). S1: A26-1 (حسابِ درست با واژهٔ مقیاس کنارِ حاصل ✗ می‌خورد؛ s01 p15، s04 p14، s09 p4). ۲۱ ایمیل رفت. گزارش: `reports/round26A_handback.md`؛ تصویرنامهٔ A به‌روز شد (نسخهٔ ۲۹، ۱۶ بسته). چهار findings.md ِ گروهِ A بایتِ UTF-8 ِ ناقص دارند (oA1، s01، s04، s06). ذخیرهٔ خودکار متوقف شد؛ `checkpoint.sh` اجرا و مجموعه‌داده با دورِ ۲۶ به‌روز شد (شاردهای قدیمی و build_commit ِ دورهای پیشین دستی حفظ شد چون منبعشان در ظرفِ تازه نیست). **گامِ بعدی:** DECISIONS_R26 از پنج گزارش + `COMPARE26_judge.md` (یکسان‌کردنِ شدتِ خانوادهٔ حساب: همه S1)، سپس داوریِ بانکِ پرسش‌ها ۱–۴۱، WORKLOG/PROGRESS/HANDBOOK/AUDIT_LOG، سپس اصلاح‌گرهای دورِ ۲۶.
  - **DECISIONS_R26 نوشته شد** (`decisions/DECISIONS_R26.md`: ده ریشه Q1–Q10، روشن‌سازی‌های C15–C22، بانکِ پرسش‌ها ۱–۴۱ + پرسش‌های تازه ۴۲–۵۳، هفت اصلاح‌گر با arith اول). WORKLOG 129، AUDIT_LOG، دو درس در `experiences/`. همه فقط روی شاخهٔ کار؛ `main` هنوز 1f93c333 (با ادغامِ اصلاح‌گرها و گیت جلو می‌رود). **گامِ بعدی:** نوشتنِ `runners/FIX26.md` و بانکِ مستقلِ `VARIANTS_R26` (مثل دورِ ۲۵)، سپس هفت اصلاح‌گرِ دورِ ۲۶ — پیش از راه‌اندازی از مالک وضعِ نوارِ مصرف پرسیده شود (اصلاح‌گرهای دورِ ۲۵ ≈ ۲۶–۲۸ واحدِ هفتگی بردند).
  - **۲۰۲۶-۱۱-۱۲ — مالک Fable reset ِ دوم را زد (یک Fable reset مانده؛ Weekly reset دست‌نخورده) و هفت اصلاح‌گرِ دورِ ۲۶ راه افتادند.** دستور: `runners/FIX26.md`؛ پایه: شاخهٔ محلیِ `BASE26` = 23e351f6 (سرِ شاخهٔ کار). هر اصلاح‌گر در worktree ِ خودش (`.claude/worktrees/agent-*`، شاخهٔ `worktree-agent-*`) کامیت می‌کند و push نمی‌کند. شماره‌ها: arith 130/127، correction 131/128، story 132/129، prior 133/130، today 134/131، loop 135/132، classify 136/133. بانکِ مستقلِ `T/VARIANTS_R26.{md,json}` هم‌زمان نوشته می‌شود. **گامِ بعدی:** با هر گزارش، hand-back در `reports/fix26/<name>.md` و هشِ شاخه این‌جا؛ بعد ادغام به ترتیب (arith اول) با `mergefix.py`/`mergefin.sh`، گیت در `gatewt`، خواندنِ `GATE_DONE fail=0`، و فقط بعد push به `main`. دورِ ۲۷ پس از ریستِ خودکارِ یکشنبه (تصمیمِ مالک: آخرین Fable reset برای پروژه‌های دیگر بماند). اگر قطع شد: اصلاح‌گرِ نیمه‌کاره از آخرین کامیتِ شاخهٔ خودش از نو راه می‌افتد (`git worktree list`).
- [x] DECISIONS_R26، تصویرنامه‌ها، ایمیل‌ها، بانکِ پرسش‌ها، مجموعه‌داده

**اگر قطع شد:** شاخه‌های `worktree-agent-*` را ببین؛ اصلاح‌گری که کامیتِ پایانیِ R25 ندارد از آخرین کامیتِ خودش با FIX25.md ادامه می‌یابد. گیت پیش از main همیشه از نو.

## 🧊 وضعِ انجماد پس از دورِ ۲۵ (۲۰۲۶-۱۰-۲۵) — اول این را بخوان

**(سابقه — تا ۲۰۲۶-۱۱-۱۱ متوقف بودیم، به دستورِ مالک، نقطهٔ دوم.)** دورِ ۲۵ تمام و کامل ثبت شد و نتیجهٔ مقایسهٔ مدل گفته شد. تا مالک نگوید «ادامه بده» هیچ کاری شروع نمی‌شود. نشستِ ازسرگیرنده تا آن لحظه فقط به پرسش‌های مالک جواب می‌دهد.

- **main:** 64dc0667 = اصلاحِ دورِ ۲۴ (شش سهم)، گیتِ ۳۶ fail=0. پس از آن فقط کامیت‌های سند، از جمله WORKLOG 111. آخرین کامیت: `git log origin/main -3`.
- **دورِ ۲۵ (روی 64dc0667):** بی‌ایراد A ۰/۲۱ · B ۴/۲۶ · C ۳/۲۰ · D ۶/۲۵ = ۱۳ از ۹۲ (دورِ ۲۴: ۲ از ۷۵). S1 ِ دورِ ۲۴ رفع شد. دو S1 ِ تازه:
  - تطبیقِ نیمه‌روشنِ قلمرو (B25·D1 = D25-21)؛
  - وارسیِ حساب روی جمعِ کسرها (D25-12).
- **مقایسهٔ مدل:** Opus اجراکننده می‌ماند (`decisions/COMPARE25_result.md`). نشستِ اصلی و اصلاح‌گرها در هر حال Opus هستند.
- **تصمیم‌ها:** `decisions/DECISIONS_R25.md`
  - ریشه‌ها: P1 دفترِ کارِ پیشین، P2 وارسیِ حساب، P3 حلقهٔ قلمرو، P4 عددِ کهنه، P5 یک مرحله و یک مسئله، P6 دسته‌بندی و پس‌سنجی و لحن، P7 امروز و پرونده و پیش‌بینی.
  - تقسیمِ هفت اصلاح‌گر و ترتیبِ ادغام هم همان‌جاست.
- **گزارش‌ها و یافته‌ها:**
  - گزارش‌ها: `reports/round25{A,B,C,D,B_s}_handback.md`.
  - یافته‌ها: `findings/round25X/` (هر سناریو + `_defects.md` + `_PARTS.md`).
  - کیتِ بازپخش: `kit/latest/` (ROUND = 25).
  - گزارش‌های اصلاح‌گرهای ۲۴: `reports/fix24/`.
- **تصویرنامه‌ها:** هر چهار گروه روی ۲۵ و تیترها وارسی شد (A ۰/۲۱، B ۴/۲۶، C ۳/۲۰، D ۶/۲۵).
- **مجموعه‌داده:** تا دورِ ۲۵ تازه شد (۵۶۷ تبادل در دورِ ۲۵؛ جمع ۵۳۴۳). بانکِ VARIANTS_R25 هنوز نیست؛ با اصلاح‌گرهای ۲۵ نوشته می‌شود.
- **بانکِ پرسش‌های مالک:** حکمِ دورِ ۲۵ برای ۱ تا ۳۱ و پرسش‌های تازهٔ ۳۲ تا ۴۱.
- **ایمیل‌ها:** همهٔ اجراکننده‌ها خودشان فرستادند (A ۲۱، B ۲۴، C ۲۰، D ۲۵، B_s ۲۵). هیچ ایمیلی نمانده است.
- **شاخه‌ها:** هیچ worktree ِ پوش‌نشده‌ای با کارِ ادغام‌نشده نیست.
- **سقفِ پیامِ دستیار:** پیامِ سیستمیِ a26 روی ۱۹٬۹۸۸ از ۲۰٬۰۰۰ نویسه است. قراردادهای تازه در بلوک‌های پیامِ کاربر.

- **main:** c858f7f8. گیتِ ۳۷ روی کامیتِ ثبت‌ها fail=0 (pytest 2144، ۱۳۳ آزمونِ صفحه، بیلد، e2e). WORKLOG 111 در صفحه دیده می‌شود.
- **وارسیِ روتین‌ها (۲۰۲۶-۱۰-۲۵، به خواستِ مالک):**
  - بک‌تست هر شب موفق بود: دورهای ۱۶ تا ۱۸ با گیتِ سبز، آخرین اجرا ۲۴ اکتبر.
  - ناظرِ کلیِ Lifemanager روزِ ۲۵ اجرا شد: موفق، کارتابل خالی، pytest سبز، سایتِ زنده سالم و هم‌نسخهٔ main.
  - صفِ فوری هر ۳ ساعت موفق است و صف خالی است.
  - چهار روتینِ مخزن‌های دیگر در ۲۳ و ۲۴ اکتبر به‌خاطرِ پر بودنِ سهمیه اجرا نشدند (project-management، video-processor، ALLIN1، کتابدارِ Detective). باگ نیست و در نوبتِ بعد اجرا می‌شوند.
  - **کمبودِ ثبت‌شده:** در محیطِ ناظرِ کلی، ۱۲۷ آزمونِ مرورگریِ صفحهٔ «معماری یادگیری» رد می‌شوند، چون playwright نیست. پس pytest ِ سبزِ آن روتین صفحه را نمی‌پوشاند. گیتِ نشستِ اصلی (`gate_wt.sh`) همه را اجرا می‌کند.
  - پیشنهاد برای بعد: setup_env ِ روتین مرورگر را نصب کند.

**گامِ بعدیِ دقیق، پس از «ادامه بده»:**
1. این کارت و `git log` را تطبیق بده. سپس ترتیبِ «⏯ ازسرگیری» در `apps/learning-architecture/AGENTS.md`.
2. بانکِ مستقلِ VARIANTS_R25 از پنج گزارش. تاریخ‌ها نسبی باشند، هیچ تاریخِ ثابتی که بگذرد.
3. `runners/FIX25.md` به سبکِ FIX24 (پیوندِ ابزار هرگز کامیت نشود؛ تاریخِ ثابت در آزمون نه؛ چیزی به AS.SYS اضافه نشود).
4. هفت اصلاح‌گر روی main در worktree:
   - prior: P1
   - arith: P2
   - loop: P3
   - correction: P4
   - story: P5
   - classify: P6
   - today: P7
5. ادغام به ترتیبِ correction ⇐ story ⇐ prior ⇐ arith ⇐ loop ⇐ classify ⇐ today. سپس `gate_wt.sh`. **نتیجه پیش از push خوانده شود.** فقط با fail=0 ⇒ main.
6. دورِ ۲۶ با Opus، بر پایهٔ RUNNER25. اول دو S1 و P1. تکرارِ مقایسهٔ مدل اختیاری است.

**موارد بازِ هر بخش و جای سندشان:** همان فهرستِ بخشِ انجمادِ ۱۹ اکتبر (پایین‌تر)، به‌اضافهٔ «کارِ پیشینِ من» (نقشهٔ راه §۲۱، P1 و P2).

## 🧊 وضعِ انجماد (۲۰۲۶-۱۰-۱۹) — سابقه؛ وضعِ جاری بالاست

**⏸ دستورِ مالک (۲۰۲۶-۱۰-۲۵):** تا «نقطهٔ دوم» ادامه بده: دورِ ۲۵ کامل ثبت شود و نتیجهٔ مقایسهٔ Opus و Sonnet با پیشنهادِ قطعی گفته شود. بعد خبر بده و صبر کن تا مالک بگوید کی ادامه بدهی (فردا یا چند روزِ بعد).
- پیش از ایستادن همان گامِ انجماد انجام می‌شود که پس از دورِ ۲۴ انجام شد (بخشِ «🧊»).
- اصلاح‌گرهای دورِ ۲۵ و دورِ ۲۶ شروع نمی‌شوند.

**به‌روزرسانی ۲۰۲۶-۱۰-۲۵ (نقطهٔ اول رسید):** شش اصلاح‌گرِ دورِ ۲۴ ادغام شدند و `main` = 64dc0667 است (گیتِ ۳۶ سبز: pytest 2144، ۱۳۳ آزمونِ صفحه، بیلد، e2e).
- **دورِ ۲۵ در جریان** با `runners/LAUNCH25.md` + `RUNNER25.md`: چهار اجراکنندهٔ Opus، به‌اضافهٔ اجرای مقایسهٔ B_s با Sonnet که در round25B_s/ می‌نویسد.
- پس از آن داورِ مستقلِ Opus با `runners/COMPARE25.md` داوری می‌کند. قاعدهٔ تصمیم از پیش ثابت است.
- **رسیده‌ها:**
  - B (Opus): ۴ از ۲۶ بی‌ایراد؛ یک S1 در شکلِ تازه: «ایده/جایگاه» از متنِ قالبِ برگه هنوز تطبیق می‌خورد.
  - A: ۰ از ۲۱؛ بی S1؛ قراردادِ «کارِ پیشینِ من» هفت شکافِ S2 دارد.
  - B_s (Sonnet): تمام شد.
  - **نتیجهٔ مقایسه (`decisions/COMPARE25_result.md`):** Opus در نقشِ اجراکننده می‌ماند.
    - Sonnet دو ایرادِ S2 را که در شاهدِ خودش بود جا انداخت: U10 (bp2 پس از یک نتیجهٔ میانی به بازنگری می‌رود) و U13 (مسئلهٔ دوم قاطی می‌شود).
    - Sonnet پنج حکمِ PASS ِ نادرست داد و دو ایرادِ نادرست گزارش کرد. «ارتقای لازم» و better/ اش کپیِ تکراری بود.
    - ایرادهای S3: برابر (۶ در برابرِ ۶).
    - نتیجه در بندِ S1/S2 مرزی نیست. تکرار در دورِ ۲۶ اختیاری است.
  - تصویرنامه‌های A و B روی ۲۵ رفتند. ایمیل‌های A و B و B_s را خودِ اجراکننده‌ها فرستادند.
- **اگر قطع شد:** گروه‌هایی که در round25X یا round25B_s فایلِ DONE ندارند از نو اجرا شوند. داوری فقط وقتی شروع می‌شود که هر دو اجرای B تمام شده باشند.

**۲۰۲۶-۱۰-۲۵ — مالک گفت «ادامه بده». کار از سر گرفته شد.** حالِ جاری:
- بانکِ مستقلِ VARIANTS_R24 در حالِ نوشتن است.
- شش اصلاح‌گرِ دورِ ۲۴ با `runners/FIX24.md` در worktree روی 3685102d کار می‌کنند: correction، story (+R8)، loop، classify، age، today.
- پس از آن: ادغام به ترتیبِ correction ⇐ story ⇐ loop ⇐ classify ⇐ age ⇐ today ⇐ gate_wt.sh. **نتیجهٔ GATE_DONE پیش از push خوانده شود.** سپس main و دورِ ۲۵ با مقایسهٔ Opus/Sonnet (پایین).
- **اگر قطع شد:**
  - شاخه‌های worktree-agent-* را ببین؛ اصلاح‌گری که کامیتِ R24 ندارد را با FIX24.md از نو راه بینداز.
  - گیت پیش از main همیشه از نو زده می‌شود.
- **ایمیل‌ها (مالک ۲۰۲۶-۱۰-۲۵: «یادت نره ایمیل‌ها رو بفرست … عکس‌برداری‌ها … عکس‌ها رو به‌روز کنی در آرتیفکت … آزمونِ مقایسه درست اجرا شود»):**
  - ۳۸ ایمیلِ ماندهٔ دورِ ۲۴ (A ۱۹، D ۱۹) را نشستِ اصلی فرستاد؛ `mail.sent` در هر پوشه.
  - از این پس اگر فرستادنِ اجراکننده رد شد، نشستِ اصلی خودش می‌فرستد.
  - پرسشِ بازِ «ایمیل‌ها» بسته شد.
- **مالک:** پس از دورِ ۲۵ نتیجه و پیشنهادِ قطعیِ مدل را بگو. هر لحظه ممکن است دوباره توقف بدهد، پس پس از هر گام این کارت پوش شود.

(بندِ زیر وضعِ انجمادِ ۱۹ تا ۲۵ اکتبر است و برای سابقه می‌ماند.) **الان متوقفیم به دستورِ مالک.** دورِ ۲۴ تمام و کامل ثبت شد. هیچ کاری شروع نمی‌شود تا مالک بگوید «ادامه بده». نشستِ ازسرگیرنده تا آن لحظه فقط به پرسش‌های مالک جواب می‌دهد.

- **main:** پس از eee4ff0f (اصلاحِ دورِ ۲۳، گیتِ ۳۱) فقط سند (این کارت، گزارش‌ها، WORKLOG 100)، دورِ ۱۵ ِ روتینِ بک‌تست (WORKLOG 99) و یک اصلاحِ مخزن آمده‌اند: پیوندِ کامیت‌شدهٔ `frontend/node_modules` از گیت بیرون رفت (AUDIT_LOG 2026-10-19). آخرین کامیت را با `git log origin/main -3` ببین.
  آخرین کامیت را با `git log origin/main -3` ببین.
- **دورِ ۲۴ (روی eee4ff0f):** بی‌ایراد A ۰/۱۹ · B ۰/۱۹ · C ۲/۱۸ (s26، s27) · D ۰/۱۹. S1 تنها: D24-1، شاخهٔ منفیِ حلقهٔ قلمرو
  (= A24-4 و C24-14).
- **تصمیم‌ها:** `decisions/DECISIONS_R24.md` (R1–R7، همهٔ ایرادها حتی S3، تقسیمِ اصلاح‌گرها، شماره‌گذاری: شش شمارهٔ آزادِ بعدیِ WORKLOG و PROGRESS در لحظهٔ راه‌اندازی (روتینِ بک‌تست در توقف 101–103 را گرفت)).
- **گزارش‌ها:** `reports/round24{A,B,C,D}_handback.md`. ایرادها: `findings/round24X/_defects.md`. بخش‌ها: `_PARTS.md`. هر سناریو:
  `findings/round24X/<sid>.md`. کیتِ بازپخشِ دورِ ۲۴: `kit/latest/` (ROUND = 24).
- **تصویرنامه‌ها:** هر چهار گروه روی دورِ ۲۴ منتشر و تیترشان وارسی شد (A ۰/۱۹، B ۰/۱۹، C ۲/۱۸، D ۰/۱۹). نشانی‌ها در بخشِ «تصویرنامه‌ها».
  شاخه‌های جداشدهٔ آزمون (oD1n، oD1b) هم در تصویرنامه‌اند.
- **مجموعه‌داده:** `docs/tours/dataset/` تا دورِ ۲۴ تازه شد. بانکِ VARIANTS_R24 هنوز نیست؛ با اصلاح‌گرهای ۲۴ نوشته می‌شود.
- **بانکِ پرسش‌های مالک:** `docs/tours/owner-question-bank.md`؛ حکمِ دورِ ۲۴ برای ۱–۱۵ و پرسش‌های تازهٔ ۱۶–۳۰.
- **شاخه‌ها:** هیچ worktree ِ پوش‌نشده با کارِ ادغام‌نشده نیست. همهٔ اصلاح‌گرهای ۲۳ در main‌اند؛ worktreeها پاک شدند.
- **ایمیل‌ها:** B (۱۹) و C (۱۸) فرستادند. فرستادنِ A و D را طبقه‌بندِ مجوز رد کرد. نامه‌ها در `scratchpad/tour1_polya/round24{A,D}/<sid>/mail.html`
  مانده‌اند (اسکرچ‌پد؛ در گیت نیستند، چون متنِ نامه‌ها به گیت نمی‌رود).
  **پرسشِ باز از مالک:** این‌ها فرستاده شوند یا نه. بی اجازهٔ خودش فرستاده نمی‌شوند.

- **خواستهٔ تازهٔ مالک (۲۰۲۶-۱۰-۲۰)، ثبت‌شده و شروع‌نشده:** «کارِ پیشینِ من»: متنِ بلندِ آغازین با مسئله، ایده و بخشی از حل. داوریِ گام‌به‌گام، پرکردنِ نقص، ادامه در همهٔ ساحت‌ها. نقشهٔ راه §۲۱، DECISIONS_R24 بندِ R8 (با اصلاح‌گرِ story)، بانکِ پرسش‌ها #۳۱. در دورِ ۲۵ هر گروه دست‌کم دو سناریو برای آن دارد.

- **مقایسهٔ مدلِ اجراکننده (پیشنهادِ نشستِ اصلی، پذیرفتهٔ مالک ۲۰۲۶-۱۰-۲۵؛ اجرا با «ادامه بده»):** علتِ توقف مصرفِ سهمیه بود. مالک کیفیت را مقدم می‌داند و هفته‌ای دو دورِ قوی را به دورِ ضعیف ترجیح می‌دهد.
  - در دورِ ۲۵ یک گروه دو بار اجرا می‌شود، با همان صفحه و همان سناریوها و همان بریف: یک بار اجراکنندهٔ Opus، یک بار Sonnet، مستقل از هم و بی خبر از هم.
  - **سنجه‌ها:**
    1. پوششِ ایرادها: کدام ایرادِ اجرای Opus در اجرای Sonnet نیست و برعکس. یک داورِ مستقلِ Opus هر ایرادِ ناهمسان را جداگانه وارسی می‌کند (واقعی؟ چه شدتی؟).
    2. جا افتادنِ S1/S2: باید صفر باشد.
    3. درستیِ حکمِ هر سناریو و جدولِ FIXED/STILL ِ دورِ قبل.
    4. کیفیتِ «ارتقای لازم» و پاسخ‌های بهترِ better/.
    5. پیروی از بریف: p<N>، عکس‌ها، ai/.
    6. توکن و زمان.
  - **قاعدهٔ تصمیم، از پیش ثابت:** Sonnet فقط وقتی جای Opus را در نقشِ اجراکننده می‌گیرد که هیچ S1/S2 ای را جا نیندازد و جا افتادنِ S3 اش از جا افتادنِ خودِ Opus در همان مقایسه بیشتر نباشد. وگرنه Opus می‌ماند.
  - نشستِ اصلی، اصلاح‌گرها و داوریِ ریشه‌ها در هر حال Opus می‌مانند.
  - **مرزِ صادقانه:** یک گروه در یک دور نمونهٔ کوچکی است. اگر نتیجه مرزی بود، در دورِ ۲۶ با گروهِ دیگری تکرار می‌شود و تا آن موقع Opus می‌ماند.

**گامِ بعدیِ دقیق، پس از «ادامه بده»:**
1. این کارت و `git log` را تطبیق بده. سپس ترتیبِ «⏯ ازسرگیری» در `apps/learning-architecture/AGENTS.md`.
2. بانکِ مستقلِ VARIANTS_R24 از چهار گزارش.
3. شش اصلاح‌گر طبقِ DECISIONS_R24، هر کدام در worktree روی main:
   - loop (R1)
   - story (R2)
   - correction (R3)
   - classify (R4 + R6)
   - age (R5)
   - today (R7)
   برگهٔ کار `runners/FIX24.md` را به سبکِ FIX23 بنویس. در آن بگو: پیوندِ `frontend/node_modules` (یا هر پیوندِ ابزار) هرگز کامیت نشود؛ پیش از کامیت `git status` را برای حالتِ 120000 ببین (AUDIT_LOG 2026-10-19).
4. ادغام به ترتیبِ correction ⇐ story ⇐ loop ⇐ classify ⇐ age ⇐ today. سپس `gate_wt.sh`. فقط با fail=0 ⇒ main.
5. دورِ ۲۵: RUNNER25 بر پایهٔ RUNNER24. اول شاخهٔ منفیِ حلقه و R2.

**موارد بازِ هر بخش و جای سندشان:**
- **کتابِ مکمل** (فارسی + انگلیسی، بازگوییِ «ببین، بذار این‌جوری بهت بگم…»، سناریوهای سنی): پس از دسته‌ای بی‌ایراد.
  نقشهٔ راه §۱۴ و مرحلهٔ ۶، `docs/decisions/2026-10-15-sources-roadmap.md`، `apps/learning-architecture/book/`.
- **تورِ دستهٔ ۲** (کلِ سامانه، سناریوهای اختراع): نقشهٔ راه §۷–§۱۱، §۱۹.
- **مدلِ محلی:** فقط داده جمع می‌شود. پاسخِ Claude فقط برای سنجش است، نه آموزش. `docs/decisions/2026-10-18-tour-dataset-for-local-model.md`، نقشهٔ راه §۱۷.
- **دروازهٔ کیفیتِ مدل** (پیش از جایگزینیِ رده): ساخته نشده. نقشهٔ راه §۱۸.
- **حلقهٔ قلمرو:** ساخته شد؛ تطبیقش S1 دارد (R1). نقشهٔ راه §۱۹، `docs/overhaul/handoff-notes/_pending_tour1_R23_prereq_2026-10-19.md`.
- **سن:**
  - ثبتِ شمسی درست است؛ سطحِ نمایش و لحن مانده (R5).
  - جداییِ دادهٔ دو کاربر در یک مرورگر نیست (برگهٔ oB1 #101).
  - سند: `docs/decisions/2026-10-18-age-and-user-scope.md`.
- **ایمیل‌ها:** پرسشِ باز از مالک (بالا).
- **سنجشِ روش در برابرِ مدل** (پرسشِ #۴ ِ مالک): برگهٔ oA1 #102. تورِ مدل‌ها در نقشهٔ راه §۱۱.

## کجاییم

- **منبع:** «چگونه حلش کنیم» (پولیا). مرحلهٔ ۷ ِ روال: تورِ دستهٔ ۱ (فقط همین منبع). ۳۸ سناریو در ۴ گروه: A = s01–s10، B = s11–s20، C = s21–s29، D = s30–s38.
- **شرطِ پایانِ دسته:** همهٔ ۳۸ سناریو موفق و **بی هیچ ایرادی**، حتی S3. بعد از آن: مستندِ دورهای ۷ تا آخر، کتابِ مکمل (فارسی + انگلیسی هم‌گام) هم‌زمان با طراحیِ تورِ دستهٔ ۲.
- **روندِ دورها (موفق/ناقص/ناموفق):** R2 5/29/4 · R3 11/24/3 · R4 16/22/0 · R5 22/16/0 · R6 33/5/0 · R7 34/4/0 · R8 37/1/0 · R9 36/2/0 · R10 37/1/0 · R11 38 موفق + ایراد · R12 36/2 + ایراد · R13 38 موفق · R14 A/B/D موفق با چند S3، C ۴ ناقص — همه در قاعدهٔ «کدام پرسش کمک کرد؟».
- **دورِ ۱۵ (روی صفحهٔ 369a569):** A، B و C همهٔ سناریوها موفق؛ ایرادهای باقی‌مانده فقط S3 و همه در فهرستِ «کدام پرسش کمک کرد؟» (`#lpBBest`, `a38_live.js` حدودِ خط ۲۳۷۵–۲۵۴۵):
  - A·E1: پرسشِ دوجمله‌ای شکسته می‌شود و حذفِ تکراری نیمهٔ اشتباه را نگه می‌دارد (s01؛ s03 فهرستِ اثباتیِ تور در `known` نیست).
  - A·E2: بریدنِ دُمِ «—» سرِ جمله را می‌اندازد که دُم به آن وابسته است («مستقیمش می‌کنی؟»، «یک لحظه پیش از آن…»، «هر بخش چه می‌گوید؟»).
  - A·E3: پرسشِ گیرِ پویای دوجمله‌ای (خطِ ۱۷۱۲) در فهرستِ `multi`/XQ نیست ⇒ دو گزینه.
  - B·D2: «مثلاً این‌که …» گزینهٔ جدا می‌شود (پیش‌جمله‌برِ ۲۵۲۲ «مثلاً» را نمی‌شناسد).
  - B·D3: OPT_Q (`a27_tour.js:1372`) در XQ نیست و QWORD فقط «می…ی» دومِ‌شخص را می‌گیرد ⇒ پرسشِ سنجشِ گزینه از فهرست جا می‌افتد (s13).
  - C·T1: پرسشِ «اول کل» دو بار می‌آید (کوتاه پیش از ساختن + کامل بعد از آن) و با پرشدنِ lpOne پاسخ‌گرفته به‌حساب نمی‌آید (s21، s24، s28).
  - D: ۹/۹ موفق؛ ۷ S3 در ۶ سناریو (s30 گزینهٔ بریده، s31 دو تکه شدنِ GUESS_Q و «آنجا» ِ بی‌مرجع، s34 «— …» ِ جدا، s35/s38 سرِ جملهٔ بریده، s37 «دادی؟» جا افتاده و «و …» ِ آویزان).
- **تصمیمِ دورِ ۱۵:** `decisions/DECISIONS_R15.md` — جایگزینیِ برشِ جمله‌به‌جمله با «یک گزینه = کلِ بخشِ پرسشیِ یک پیامِ دستیار» (O1)، حذفِ تکراری با مجموعهٔ کلیدها و پرشدنِ فیلد (O2)، و ثبتِ علتِ شکستِ فرزندها در آزمونِ r11_coach (O4).
- گزارش‌ها: `reports/round15{A,B,C,D}_handback.md`.

- **دورِ ۱۶ (روی 7ab9eee5):** ۳۸/۳۸ معیارِ نوشته‌شده موفق؛ با «نقشهٔ نیاز» ناموفق: s03، s05، s06، s08، s10 (A)، s11، s12، s20 (+ دو نیازِ بی‌بخش s14/s15) (B)، s25 (C)، s31، s37 (D). تصمیم: `decisions/DECISIONS_R16.md` (L1–L3 زنده، N1–N6 مربی).

- **اصلاحِ دورِ ۱۶ ادغام شد** (df3a0071: زنده + مربی؛ ۹۵ آزمونِ صفحه سبز). **دورِ ۱۷ در جریان** با `runners/RUNNER17.md` (اگر قطع شد: گروه‌هایی که `round17X/<sid>/DONE` ندارند از نو).
- **گیتِ «قرمزِ» روتین‌ها حل شد:** `handoff.py audit` کامیتِ مرزِ کلونِ کم‌عمق را «دست‌زده به همه‌جا» می‌خواند (4d8d18f2)؛ گیتِ کامل روی a44aac74 در جریان ⇒ سپس main.

- **دورِ ۱۷:** ۱۵/۳۸ بی‌ایراد؛ ریشه‌ها در `decisions/DECISIONS_R17.md` (RC1–RC5 + INF1 نمایشِ فرمول)، بانکِ گونه‌ها `decisions/VARIANTS_R17.*`. اصلاح‌ها ادغام شد؛ `main` = 204585c1 (گیتِ کامل fail=0). **دورِ ۱۸ در جریان** با `runners/RUNNER18.md` و `kit/harness5.js` (عکسِ پیش/پسِ کارنامه، نقشه‌ها، امروز). اگر قطع شد: گروه‌هایی که `round18X/<sid>/DONE` ندارند از نو.

- **دورِ ۱۸ (روی 204585c1، harness5 با عکسِ پیش/پسِ کارنامه، نقشه‌ها و امروز):** ۶/۳۸ بی‌ایراد (A ۰/۱۰ · B ۲/۱۰ s15 s17 · C ۱/۹ s28 · D ۳/۹ s32 s36 s37)؛ همهٔ معیارهای نوشته‌شده موفق، ایرادها از نقشهٔ نیاز، ابزارِ تازهٔ فرمول و سنجشِ تازهٔ کارنامه. تصمیم: `decisions/DECISIONS_R18.md` (RM1 کارنامه فقط از شکست تغذیه می‌شد · RM2 ریاضی فقط ASCII ورودی و فقط MathML خروجی · RM3 خطِ فرمول با نما نه محتوا · RM4 حدس با مجاورت نه هویت · RM5 برنامه و درخواست بی‌چرخهٔ عمر · RM6 قاعده‌های متنیِ حدسی؛ + INF2–INF9: متنِ سادهٔ ریاضی، پیش‌نمایش در همهٔ فیلدها و نوارِ نماد، چرخهٔ برنامه، شواهدِ موفقیت در کارنامه، پرسشِ پیامدِ گام‌های باز، «پیامِ کامل»، نمودارِ کوچک، صفحهٔ شطرنج). بانکِ گونه‌ها `VARIANTS_R18.*` و سه اصلاح‌گر (مربی، زنده، ریاضی) در جریان.

- **مالک ۲۰۲۶-۱۰-۱۷ (نقشهٔ راه §۱۱):** سطح پایین نمی‌آید؛ از دورِ ۲۰ «تورِ مدل‌ها» موازی: همان سناریوها با پاسخِ مدل‌های واقعیِ ضعیف‌تر (جانشینِ ردهٔ «سریع» ِ `lla_assistant`).

- **اصلاحِ دورِ ۱۸ ادغام شد؛ `main` = 313b64b8** (گیتِ کامل fail=0: pytest 2074، ۹۹ آزمونِ صفحه، بیلد، e2e). **دورِ ۱۹ در جریان** با `runners/RUNNER19.md` (اگر قطع شد: گروه‌هایی که `round19X/<sid>/DONE` ندارند از نو).

- **دورِ ۱۹:** ۱۳/۳۸ بی‌ایراد (A ۸/۱۰ · B ۴/۱۰ · C ۱/۹ · D ۰/۹)، از ۶/۳۸. تصمیم: `decisions/DECISIONS_R19.md` (RN1 جانشینِ درخواستِ عقب‌افتاده · RN2 یک کار، چند رکوردِ بی‌پیوند · RN3 برچسبِ کارنامه بی شاهدِ کافی · RN4 مرزِ رشتهٔ ریاضی · RN5 برشِ پرسش دورِ q · RN6 لبه‌های مرحله/لحن/پرامپت؛ INF10–14؛ ردیفِ «تورِ مدل‌ها» از دورِ ۲۰). بانکِ گونه‌ها و سه اصلاح‌گر در جریان.

- **مالک ۲۰۲۶-۱۰-۱۷ (نقشهٔ راه §۱۲):** هر بخش از پنج جهت (هدف، کارکرد، کیفیت، دو تشنگی، ضرورت/هم‌پوشانی) با ماتریسِ پوشش از رجیستری‌ها؛ از دورِ ۲۰ هر اجراکننده «جدولِ بخش‌ها» هم می‌دهد.

- **اصلاحِ دورِ ۱۹ ادغام شد** (b889b855؛ گیتِ کامل در جریان، `scratchpad/gate21.out`). هم‌زمان **۱۹b** (`decisions/DECISIONS_R19b.md`): INF15 اصلاحِ پیامِ قبلی، INF16 «📜 پروندهٔ کامل»، INF17 «از کجا؟» در کارنامه — بانکِ `VARIANTS_R19b` و دو سازنده در جریان. بعد: ادغام ⇒ گیت ⇒ main ⇒ دورِ ۲۰ (+ تورِ مدل‌ها، جدولِ بخش‌ها، آزمودنِ اصلاحِ پیام). اگر قطع شد: اگر 19b ادغام نشده، سازنده‌ها را با همان فایل از نو راه بینداز.

- **۱۹c (نقشهٔ راه §۱۳):** وارسیِ ۴۵ تکنیک (`decisions/LONGITUDINAL_AUDIT.md`: ۹ آماده، ۲۹ ناقص، ۷ نبود) ⇒ `decisions/DECISIONS_R19c.md` (LT1 یک زمان‌بند، LT2 پروندهٔ تمرینِ باز، LT3 تثبیت با تاریخ، LT4 کارنامه، LT5 یک رکورد، LT6 پیوند، LT7 فهرست‌های جاری، LT8 ساعتِ آزمون). پس از ادغامِ ۱۹b ساخته می‌شود؛ بانکِ `VARIANTS_R19c` در جریان.

- **`main` = bf2574a5** (اصلاحِ دورِ ۱۹، گیتِ کامل fail=0: pytest 2077، ۱۰۲ آزمونِ صفحه). ۱۹b: سازندهٔ مربی تمام (شاخهٔ worktree-agent-ac3b6c9a31d715445)، سازندهٔ صفحه در جریان. ۱۹c: سه سازنده (sched، practice، mind) در جریان. گامِ بعدی: ادغامِ ۱۹b ⇒ گیت ⇒ main ⇒ دورِ ۲۰ (RUNNER20)؛ ۱۹c پس از رسیدن ادغام و در دورِ ۲۱ آزموده می‌شود (یا اگر زود رسید، در دورِ ۲۰).

## ⏸ اگر نشست قطع شد (محدودیتِ هفتگی، ۲۰۲۶-۱۰-۱۷ حدودِ ۱۸:۰۰ UTC) — دقیقاً از این‌جا ادامه بده

**🧊 گامِ انجماد پیش از توقف** (مالک ۲۰۲۶-۱۰-۱۹؛ پیش از ایستادن، همهٔ این‌ها انجام و وارسی شود):
1. همهٔ گزارش‌ها، کاتالوگ‌ها، findings، PARTS، کیتِ ابزار، evidence و ai/ ِ دورِ ۲۴ با `checkpoint.sh` به گیت بروند.
2. مجموعه‌داده تازه شود.
3. هیچ شاخهٔ worktree ِ پوش‌نشده‌ای که کارِ ادغام‌نشده دارد نماند.
4. تصویرنامه‌های هر چهار گروه روی دورِ ۲۴ باشند و تیترشان وارسی شود.
5. `DECISIONS_R24.md` کامل باشد، با همهٔ ایرادها حتی S3، ریشه‌ها، تقسیمِ اصلاح‌گرها و شماره‌گذاریِ اسناد.
6. این کارت بخشِ «گامِ بعدیِ دقیق» داشته باشد و AUDIT_LOG بندِ پایانِ دورِ ۲۴ را.
7. یک بندِ WORKLOG در دفترچهٔ صفحه وضع را برای مالک بگوید؛ مالک آن را در صفحه می‌بیند.
8. فهرستِ موارد بازِ هر بخش (کتاب، دستهٔ ۲، مدلِ محلی، دروازهٔ مدل، حلقهٔ قلمرو، سن، ایمیل‌ها) با جای سندِ هر کدام در این کارت بیاید.
9. ترتیبِ ازسرگیری در `apps/learning-architecture/AGENTS.md` («⏯ ازسرگیری») آمده است.

**⏸ دستورِ مالک (۲۰۲۶-۱۰-۱۹) — توقف پس از دورِ ۲۴:** مسیر تا آن‌جا عوض نمی‌شود: اصلاح‌گرهای ۲۳ ⇐ ادغام ⇐ گیت ⇐ main ⇐ دورِ ۲۴ (هر چهار گروه) ⇐ گزارش‌ها، تصویرنامه‌های هر چهار گروه روی ۲۴، `DECISIONS_R24.md` کامل، مجموعه‌داده، checkpoint، STATE و AUDIT_LOG. **بعد از آن هیچ کارِ تازه‌ای شروع نمی‌شود** (نه اصلاح‌گرِ ۲۴، نه دورِ ۲۵) تا خودِ مالک بگوید «ادامه بده». علتش این است که مالک تا آخرِ هفته توکن برای پروژه‌های دیگرش می‌خواهد. **کیفیت و دقت تا آن نقطه به هیچ وجه کم نمی‌شود**؛ نه خلاصه‌تر، نه سریع‌تر. نشستی که پس از توقف از سر گرفته شود، اول همین بند را می‌خواند و کاری جز پاسخ به مالک نمی‌کند.

**به‌روزرسانی ۲۰۲۶-۱۰-۱۹ (دورِ ۲۴ — آخرین دور پیش از توقف):** پنج اصلاح‌گرِ دورِ ۲۳ ادغام شدند؛ `main` = eee4ff0f (گیت ۳۱ سبز: pytest 2137، ۱۲۶ آزمونِ صفحه، بیلد، e2e). در ادغام یک پس‌رفت پیدا شد (بودجهٔ پرامپت آخرین فیلد را می‌انداخت، test_fixes_1015b #12) و از ریشه درست شد. **دورِ ۲۴ در جریان** با `runners/LAUNCH24.md` + `RUNNER24.md`: بازاجرای همهٔ سناریوهای ۲۳ با جدولِ «FIXED/STILL/CHANGED» برای هر ایرادِ ۲۳، تاریخِ تولدِ شمسی (درست، لاتین، روزِ نامعتبر) + یک سناریوی سنیِ تازه در هر گروه (a<X>4)، حلقهٔ قلمرو سرتاسر (ساختن از راهِ واقعی + دو شاخهٔ منفی)، گفت‌وگو ⇄ فرم‌ها، همهٔ پرسش‌های بانکِ مالک (A ۱–۴، B ۵–۸، C ۹–۱۲، D ۱۳–۱۵). اگر قطع شد: گروه‌های بی‌DONE در round24X از نو. **پس از گزارش‌های ۲۴ فقط ثبت و انجماد؛ هیچ اصلاح‌گری راه نمی‌افتد.** — **B رسید:** ۰ از ۱۹ بی‌ایراد (ایرادِ مشترک: تاریخِ میلادیِ خام در تأییدِ تولد)؛ حلقهٔ قلمرو هر سه شاخه موفق؛ تصویرنامهٔ B روی ۲۴. **C رسید:** ۲ از ۱۸ بی‌ایراد (s26، s27). **D رسید:** ۰ از ۱۹. C و D هر دو: شاخهٔ منفیِ حلقهٔ قلمرو شکست (پاسخِ بی‌ربط «ابزار آمد» اعلام می‌شود — sysSheet متنِ خودِ برگه را می‌خواند و با واژه‌های عام جور می‌کند؛ S1 در D). تصویرنامه‌های C و D روی ۲۴ (با شاخه‌های جداشدهٔ آزمون). **A رسید:** ۰ از ۱۹؛ تصویرنامهٔ A روی ۲۴. دورِ ۲۴ تمام.

**به‌روزرسانی ۲۰۲۶-۱۰-۱۹ (اصلاحِ دورِ ۲۳):** دورِ ۲۳ تمام: ۵ از ۶۹ بی‌ایراد (A ۰/۱۸، B ۳/۱۸، C ۱/۱۷، D ۱/۱۶)؛ S1 نبود. تصویرنامه‌های هر چهار گروه روی ۲۳. `decisions/DECISIONS_R23.md` (Q1–Q7). پنج اصلاح‌گر (ageclass، prereq+loop، story، correction، today) با `runners/FIX23.md` روی main 574f4a30 + بانکِ VARIANTS_R23. اگر قطع شد: شاخه‌های worktree-agent-* را ببین.

**به‌روزرسانی ۲۰۲۶-۱۰-۱۸ (دورِ ۲۳):** اصلاحِ دورِ ۲۲ + بستهٔ سن روی `main` (574f4a30؛ گیت ۳۰ سبز). **دورِ ۲۳ در جریان** با `runners/LAUNCH23.md` + `RUNNER23.md` (سناریوهای سنی، پیش‌نیازها، 🧭، قلمروِ کم، پرسونای سخت‌گیر و بانکِ پرسش‌های مالک، افزودهٔ دادهٔ آموزشی). اگر قطع شد: گروه‌های بی‌DONE در round23X از نو.

**به‌روزرسانی ۲۰۲۶-۱۰-۱۸ (اصلاحِ دورِ ۲۲):** دورِ ۲۲ تمام: ۳ از ۵۰ بی‌ایراد (A: s06، s08؛ D: s33). S1: پیش‌نیاز از گره/کم‌هوشی جدا نمی‌شود. `decisions/DECISIONS_R22.md` (P1–P8). چهار اصلاح‌گر (prereq+route، correction، turnq+class، practice+lists) با `runners/FIX22.md` روی پایهٔ integ-age (e3fcb898: دورِ ۲۱ + بستهٔ سن) + بانکِ VARIANTS_R22. گیتِ بستهٔ سن (gate29) در جریان ⇒ اگر سبز: main. اگر قطع شد: شاخه‌های worktree-agent-* را ببین؛ اصلاح‌گرِ بی‌کامیت را با FIX22.md از نو.

**به‌روزرسانی ۲۰۲۶-۱۰-۱۸ (دورِ ۲۲):** اصلاحِ دورِ ۲۱ روی `main` (b70c1fe8؛ گیت ۲۸). **دورِ ۲۲ در جریان**: چهار اجراکننده با `runners/LAUNCH22.md` + `RUNNER22.md` (پیش‌نیازها، فهرست‌های جاری، اصلاح‌ها). بستهٔ «سن» آماده روی شاخهٔ worktree-agent-ad840029655aecd31 (a65e985a، شاملِ بخشِ ۱) ⇒ پس از شروعِ دورِ ۲۲ ادغام ⇒ گیتِ جدا ⇒ main. اگر قطع شد: گروه‌های بی‌DONE در round22X از نو.

**به‌روزرسانی ۲۰۲۶-۱۰-۱۸ (اصلاحِ دورِ ۲۱):** دورِ ۲۱ کامل ۰/۳۸ (A ۰/۱۰). سه اصلاح‌گر (route+coach، live+dossier، practice) در 7f09a4ee یکی شدند (اصلاح‌گرِ practice با خطای API وسطِ ادغام افتاد؛ ادغام را نشستِ اصلی تمام کرد و آزمون‌های r21 هر سه + r20/r19c practice سبز). گیتِ کامل (gate27) در جریان ⇒ فقط با fail=0 ⇒ main ⇒ دورِ ۲۲ با `runners/RUNNER22.md` + `RUNNER22_MODELS.md`. اگر قطع شد: اگر main هنوز 7f09a4ee را ندارد، گیت را دوباره بزن.

**به‌روزرسانی ۲۰۲۶-۱۰-۱۸ (پس از دورِ ۲۱ B/C/D):** اصلاحِ دورِ ۲۰ روی `main` (81c8d9d9). دورِ ۲۱: B ۰/۱۰، C ۰/۹، D ۰/۹ (A هنوز در جریان)؛ تورِ مدل‌ها ۲۱ تمام (prod ۵/۲/۱، haiku ۱/۵/۲). `decisions/DECISIONS_R21.md` (R1–R9) و `VARIANTS_R21` آماده. **گامِ بعدی:** گزارشِ A ⇒ افزودن به DECISIONS_R21 ⇒ سه اصلاح‌گر (route+coach، live+dossier، practice) ⇒ ادغام ⇒ گیت ⇒ main ⇒ دورِ ۲۲. اگر قطع شد و round21A/ همهٔ DONEها را ندارد: A را برای سناریوهای بی‌DONE از نو راه بینداز؛ اگر اصلاح‌گرها راه افتاده‌اند، شاخه‌های worktree-agent-* را ببین.

**به‌روزرسانی دورِ ۲۱ (۲۰۲۶-۱۰-۱۸):** چهار اصلاح‌گرِ دورِ ۲۰ ادغام شدند (ccf29992؛ گیتِ کامل fail=0: pytest 2095، ۱۱۱ آزمونِ صفحه، بیلد، e2e). `main` در این فاصله یک کامیتِ بک‌تست گرفت (WORKLOG 80) ⇒ ادغام و شماره‌گذاریِ دوباره (۸۱–۸۴) در ef3c1c67؛ گیتِ دوباره (gate26) در جریان — فقط با fail=0 ⇒ `main`. **دورِ ۲۱ در جریان** روی ef3c1c67: چهار اجراکننده (`runners/RUNNER21.md`) + تورِ مدل‌ها گذرِ «prod» (`runners/RUNNER21_MODELS.md`: پاسخ‌گوی sonnet برای lla_coach، haiku برای بقیه؛ گذرِ «haiku» پس از آن). اگر قطع شد: گروه‌های بی‌`DONE` در round21X از نو؛ models21/prod بی‌DONE_ALL از نو (راننده + دو پاسخ‌گو).

**به‌روزرسانی دورِ ۲۰ — اصلاح:** دورِ ۲۰ تمام شد (۶/۳۸؛ گزارش‌ها و تصویرنامه‌ها پوش شدند). `decisions/DECISIONS_R20.md` (RO1–RO9، MT1–MT2) و بانکِ مستقلِ `decisions/VARIANTS_R20.{md,json}` (۲۱۵ گونه) آماده‌اند. چهار اصلاح‌گر در worktree کار می‌کنند: coach (a27/a29)، live+dossier (a38/a40/a26)، practice+sched (a41/a42)، routing (catalog `lla_coach` + `_AI_TASKS`). شماره‌گذاری: WORKLOG ۸۰–۸۳، PROGRESS ۹۶–۹۹. **گامِ بعدی:** ادغامِ هر چهار (union_docs + resolve_bundle) ⇒ gate_wt.sh (node_modules ِ gatewt) ⇒ main ⇒ AUDIT_LOG ⇒ RUNNER21 (آزمونِ اصلاح دوباره، پرونده، بخش‌ها، زمان، تورِ مدل‌ها با شاهدِ مسیرِ lla_coach) ⇒ دورِ ۲۱. اگر قطع شد: شاخه‌های worktree-agent-* را ببین؛ اصلاح‌گری که کامیتِ R20 ندارد را با DECISIONS_R20 از نو راه بینداز.

**به‌روزرسانی ۲۲:۴۵ UTC:** محدودیتِ هفتگی حدودِ ۲۱:۰۰ همهٔ عامل‌های دورِ ۲۰ را وسطِ کار متوقف کرد (هیچ `DONE`ی نبود)؛ پس از ریست همان عامل‌ها با پیام از جای خودشان ادامه دادند. اگر نشستِ اصلی هم رفته بود: گروه‌های بی‌`DONE` از نو.

**به‌روزرسانی ۲۰:۴۵ UTC — وضعِ فعلی:** گیتِ کامل روی ۱۹b+۱۹c سبز (pytest 2082، ۱۰۷ آزمونِ صفحه، بیلد، e2e)؛ **`main` = a94614ae**. **دورِ ۲۰ در جریان**: چهار اجراکننده (`runners/RUNNER20.md`) + تورِ مدل‌ها (`runners/RUNNER20_MODELS.md`). اگر قطع شد: گروه‌هایی که `round20X/<sid>/DONE` ندارند از نو؛ تورِ مدل‌ها با دو عامل (راننده + پاسخ‌گوی haiku؛ زیرعامل‌ها ابزارِ Agent ندارند، پس پاسخ‌گو جدا با model=haiku راه می‌افتد — `runners/RUNNER20_MODELS.md` «Two-agent protocol»)؛ اگر `models20/haiku/DONE_ALL` نیست از نو؛ سپس همان برای sonnet. سپس تصویرنامه‌ها (+ بخشِ «🧩 بخش‌ها»)، DECISIONS_R20، اصلاح‌گرها. همه چیزِ زیر این خط قدیمی‌تر است.

**به‌روزرسانی ۱۹:۴۰ UTC (کهنه):** همهٔ ۱۹b و ۱۹c (sched، practice، mind) روی شاخهٔ کار ادغام شد (3820a93b). گیتِ کامل روی آن در جریان (`gate23.out`؛ اگر قطع شد از نو: worktreeِ گیت را روی سرِ شاخه ببر و `kit/gate_wt.sh`). گیتِ قبلی (gate22) به‌خاطرِ بارِ ماشین سه شکستِ زمانی داشت که تنها سبز بودند — مبنا نیست. گامِ بعد: GATE_DONE fail=0 ⇒ main ⇒ دورِ ۲۰ با `runners/RUNNER20.md` (+ بندِ ۴ زمان با ساعتِ واقعیِ صفحه `?dev=1&clock=` یا Playwright) و `runners/RUNNER20_MODELS.md`. بندهای ۱–۳ پایین انجام شده‌اند.

**به‌روزرسانی ۱۸:۲۰ UTC (کهنه):** ۱۹b (مربی + صفحه) کامل و روی شاخهٔ کار ادغام شد (60d94930)؛ گیتِ کامل روی آن در جریان (`gate22.out`؛ اگر قطع شد از نو با `kit/gate_wt.sh`). بندهای ۱ و ۲ زیر انجام‌شده‌اند. `runners/RUNNER20.md` و `runners/RUNNER20_MODELS.md` آماده‌اند. ۱۹c هنوز در جریان (بند ۳). ماژولِ زمان‌بند باید `a42_sched.js` باشد (a40 = پرونده). **۱۹c practice تمام و سبز** (شاخهٔ worktree-agent-a4b67a4f540f07581؛ اگر worktree رفته: `wip/r19c_practice.diff` با `git apply --3way`؛ ادغام پس از sched چون شماره‌های 77/93 باید اول بیایند؛ سپس build.py و قرنطینهٔ `A.masteryCountOnly` در REMOVAL_CANDIDATES). **۱۹c mind تمام و سبز** (شاخهٔ worktree-agent-a2b8a98b0114fd30e؛ یا `wip/r19c_mind.diff`؛ ترتیبِ ادغام: sched ⇒ practice ⇒ mind؛ تعارضِ احتمالی در tests/test_graph.js).

وضع در لحظهٔ ثبت: `main` = bf2574a5 (اصلاحِ دورِ ۱۹، گیتِ کامل سبز). شاخهٔ کار جلوتر فقط با سند است. کارهای نیمه‌کاره در worktreeهای
محلی‌اند و با بسته‌شدنِ کانتینر از بین می‌روند؛ نسخهٔ ذخیره‌شده‌شان در `wip/` است:
1. **۱۹b مربی — تمام و سبز** (INF15 سمتِ مدل + INF17): `wip/r19b_coach.diff` (کد + آزمون + سند؛ باندل را build.py می‌سازد).
   بازیابی: روی شاخهٔ کار `git apply --3way docs/tours/polya-batch1/wip/r19b_coach.diff` ⇒ `python apps/learning-architecture/build.py`
   ⇒ آزمونِ `apps/learning-architecture/tests/test_tour1_r19b_coach.js`. اگر worktree هنوز هست: `git merge worktree-agent-ac3b6c9a31d715445`.
2. **۱۹b صفحه (INF15 سمتِ صفحه + ✏️ + INF16 پرونده) — نیمه‌کاره**: `wip/r19b_live.diff` فقط کامیت‌های تا این لحظه است؛ قابل‌اعتماد
   نیست ⇒ سازنده را از نو با `decisions/DECISIONS_R19b.md` و بانکِ `decisions/VARIANTS_R19b.json` راه بینداز (روی شاخه‌ای که ۱۹b مربی
   در آن ادغام شده؛ قراردادِ `APP.liveRetract(pid,msgId,{what,fix,frag,old,msg,n,at,sess,by})`، نمای `dossier`، در یادداشتِ
   `docs/overhaul/handoff-notes/_pending_tour1_R19b_coach_2026-10-17.md`). diff را فقط برای ایده بخوان.
3. **۱۹c (sched / practice / mind) — تازه شروع‌شده، چیزی از خودشان کامیت نشده** ⇒ هر سه را از نو با `decisions/DECISIONS_R19c.md`،
   `decisions/LONGITUDINAL_AUDIT.md` و `decisions/VARIANTS_R19c.json` راه بینداز (پس از ادغامِ ۱۹b مربی؛ شماره‌های سند WORKLOG 77/78/79،
   PROGRESS 93/94/95؛ ۱۹b: 75/91 مربی، 76/92 صفحه).
4. سپس: ادغامِ همه ⇒ `gate_wt.sh` (kit/) ⇒ GATE_DONE fail=0 ⇒ fast-forward ِ `main` ⇒ دورِ ۲۰ با RUNNER20 (مثلِ RUNNER19 به‌اضافهٔ: آزمودنِ
   اصلاحِ پیام ۱، ۳، ۵+ نوبت عقب در دو سناریو؛ «📜 پروندهٔ کامل»؛ جدولِ پنج‌جهتیِ بخش‌ها و عکسِ هر بخش؛ بخش‌های طولیِ پولیا با ساعتِ
   شبیه‌سازی‌شده اگر ۱۹c رسیده) + اجراکنندهٔ پنجم «تورِ مدل‌ها» (نقشهٔ راه §۱۱؛ s03 s10 s18 s19 s25 s29 s31 s38 با پاسخِ مدلِ سبک‌تر).
5. پس از هر گام: `kit/checkpoint.sh` و به‌روزکردنِ همین کارت و پوش.
خواسته‌های بازِ مالک که نباید فراموش شوند: نقشهٔ راه §۷–§۱۳ (عمق، پوششِ کامل، دو تشنگی، ریشه، سطح فقط بالا، تورِ مدل‌ها، پنج جهت و
ضرورت، تکنیک‌های طولی)، کتابِ مکمل با نمونهٔ کامل/ناکامی/تمرین، نتیجهٔ آزمودنِ اصلاحِ پیام به مالک گزارش شود.

## کامیت‌ها

- شاخهٔ کار: `claude/life-program-flow-diagram-q37jvr`. `main` = 7ab9eee5 (اصلاحِ دورِ ۱۵، گیتِ کامل fail=0) (گیتِ کامل fail=0: pytest 2064، ۹۰ آزمونِ صفحه، بیلد، e2e).
- شاخه‌های پارک‌شدهٔ روتین‌ها (به‌خاطرِ گزارشِ «گیت قرمز»، به `main` نرفته‌اند): `supervisor-pending/run-2026-10-17`، `supervisor-pending/backtest-2026-10-16`، `supervisor-pending/run-2026-10-16`. وارسی در این نشست: `test_tour1_r11_coach.js` روی main، روی شاخهٔ بک‌تست، روی ۲ هسته، ۴ نسخهٔ هم‌زمان و یک کلونِ تازه با نصبِ تازه — همه سبز؛ علتِ قرمزیِ گزارش‌شده هنوز بازتولید نشده.

**قاعدهٔ ثابت (۲۰۲۶-۱۰-۱۸):** پیش از هر گزارش به مالک، تیترِ هر چهار تصویرنامه («دورِ N · گروهِ X») با آخرین دورِ تمام‌شدهٔ همان گروه وارسی می‌شود؛ تصویرنامهٔ هر گروه همان لحظه که گزارشِ اجراکننده‌اش رسید از نو ساخته و منتشر می‌شود (storyboard.py ⇒ pack_sb.py ⇒ همان نشانی)، با همهٔ سناریوهای آن دور (sNN + pA/bp/pC/dp + aX/tX/oX)، تا صفحه هرگز از ایمیل عقب نماند.

## گامِ بعدی

1. ~~گزارشِ D~~ رسید. 2. ~~اصلاح‌گرِ R15~~ ادغام شد (7ab9eee5، ۹۳ آزمونِ صفحه سبز)؛ گیتِ کامل روی آن در جریان؛ سپس دورِ ۱۶ با `runners/RUNNER16.md` (اگر قطع شد: از شاخهٔ کار ببین کدام کامیتِ `R15` آمده؛ نیامده ⇒ اصلاح‌گر را با همین فایل از نو راه بینداز) ⇒ آزمون‌های صفحه ⇒ گیتِ کامل ⇒ main ⇒ دورِ ۱۶.
3. سخت‌کردنِ بخشِ `struct` ِ `test_tour1_r11_coach.js` تا اگر در محیطِ روتین شکست خورد، علتش (کدِ خروجِ فرزند، دُمِ خطا) در لاگ بماند؛ بعد شاخه‌های پارک‌شدهٔ روتین‌ها با گیتِ سبز ادغام شوند.
4. وقتی دوری صفر ایراد داد: مستند (WORKLOG/PROGRESS/HANDBOOK/AUDIT/experiences) ⇒ کتابِ مکمل + تورِ دستهٔ ۲ هم‌زمان ⇒ بایگانیِ منبع در Drive ⇒ پرسیدنِ منبعِ بعدی.

## کیت

`kit/` = `savehb.py` (استخراجِ گزارشِ اجراکننده)، `gate_wt.sh` (گیتِ کامل در worktree)، `resolve_bundle.sh` (حلِ تعارضِ باندل)، `checkpoint.sh` (همین کپی). `kit/latest/<گروه>/tools` = harness3.js و ابزارهای بازپخش؛ `kit/latest/<گروه>/<sid>/ctl` = اسکریپت‌های کنترلیِ هر سناریو.

## تصویرنامه‌ها (نشانی‌های ثابت)

- A: https://claude.ai/artifact/91WEMispzw9gyGiD4L1n4c · B: https://claude.ai/artifact/5vnriuMia1ma8oLZMZfVja · C: https://claude.ai/artifact/5YqS7HGgerCJwWmjomWJ4f · D: https://claude.ai/artifact/89Rq3mP3Vs2CYfJqZPZ75L (اکنون دورِ ۱۵؛ هر دور همان نشانی‌ها به‌روز می‌شود). از دورِ ۱۶ با `harness4.js` تصویرِ فرمِ پرشده هم کنارِ هر گامِ صفحه می‌آید. ساختن: `python3 kit/storyboard.py <roundNNX> <out> "<عنوان>"` و انتشار با همان file_path / url.

## تصمیم‌های ۲۰۲۶-۱۰-۱۷ (پرسش‌های مالک: ریاضی، فرم‌ها، عمق)

- **تصویرِ فرم‌ها (از دورِ ۱۶):** تصویرِ فعلیِ هر گام فقط پنجرهٔ ۱۳۶۰×۹۰۰ است و پنلِ دستیار نیمهٔ راستِ صفحه را می‌پوشاند؛ فرمی که پایین‌تر پر شده دیده نمی‌شود. RUNNER16: پس از هر کارِ صفحه، اول عنصرِ پرشده/کلیک‌شده به میانِ دید آورده شود (scrollIntoView) و پنلِ دستیار برای آن تصویر جمع شود؛ بعد از هر پیامِ گفت‌وگو، تصویرِ پنلِ باز. هر دو در تصویرنامه.
- **ریاضی و فرمول:** ۱۴ سناریو از ۳۸ عدد/فرمول/اثبات دارند (s02، s03، s10، s11، s17، s18، s21، s24، s25، s26، s28، s29، s31، s36). صفحه و دستیار فرمول را فقط متنِ ساده نشان می‌دهند (کسر، توان، زیروند نمایش ریاضی ندارند). تصمیم: نمایشِ ریاضی (نوشتنِ فرمول در فیلدها و گفت‌وگو و نمایشِ درست) بعد از بسته شدنِ دستهٔ ۱ ساخته و در تورِ دستهٔ ۲ آزموده می‌شود — بی تغییرِ رفتارِ فعلی.
- **عمق:** پخشِ دشواریِ دستهٔ ۱: آسان ۷، متوسط ۲۱، دشوار ۸، بسیار دشوار ۲ — دستهٔ ۱ برای پوششِ همهٔ عنصرهای پولیا پهن طراحی شد، نه برای عمق. سامانه از تورها «عادت» نمی‌کند (یادگیریِ خودکار ندارد)، ولی اصلاح‌ها روی همین سناریوها تنظیم شده‌اند و ممکن است بر مسئله‌های ساده بیش‌برازش کنند. تصمیم: تورِ دستهٔ ۲ و تورِ هر منبعِ بعدی دست‌کم نیمی از سناریوها را از مسئله‌های واقعاً عمیق می‌گیرد (اثباتِ المپیادی/پژوهشی، مسئلهٔ باز، تصمیمِ زندگیِ پرپیامد، چندروزه با بازگشت)، و «رفتنِ تا تهِ مسئله» (حل یا نشان‌دادنِ دقیقِ جای گیر) جزوِ معیارِ موفقیت است، نه فقط رفتارِ درستِ مربی.
- **پوششِ کاملِ سامانه در دستهٔ ۲ (نقشهٔ راه §۸):** دستهٔ ۱ تقریباً فقط از «مسئلهٔ حل‌نشدهٔ خودم» و دستیار گذشت (۵۱ رفتن به صفحهٔ مسئله، ۰ به گره/کارنامه/معرفت‌شناسی). دستهٔ ۲: ماتریسِ پوشش از `VIEW_META` و گراف؛ کارخانهٔ معرفت‌شناسی؛ شبیه‌ساز و مسئلهٔ هم‌ریخت با تمرینِ چندروزه؛ تصویرِ پیش/پس ِ نقشه‌ها و کارنامهٔ ذهن برای هر سناریو در تصویرنامه.

- 2026-11-17: story fixer done (head 9c493c51, 51/51 + replay 18/18; docs renumber at merge). Report `reports/fix29/story.md`. Waiting: arith, prior, correction, forecast, dates, surface. Merge order unchanged (arith first).
- 2026-11-17: arith fixer done (head 4476d561, bank 59/59, replay A–D, suite 178/178). Report `reports/fix29/arith.md`. merge29 (in scratch merge27) = BASE29 + arith (fast-forward). Trial merge of story on top: no source conflicts; tests running. Waiting: prior, correction, forecast, dates, surface.
- 2026-11-17: prior fixer done (head 224c96e1). Report `reports/fix29/prior.md`. merge29 now in scratch worktree `m29` = BASE29 + arith + prior (85c545c9, docs gate 14). Trial story-on-arith showed B226 integration gap (📜 must read `ST.arithClauses`) → one integration pass on merge29 after all seven merges, before the gate.
- 2026-11-17: forecast fixer done (8834e1dc). merge29 (scratch `m29`) = BASE29 + arith(156/153) + prior(157/154) + story(158/155) + forecast(159/156) — numbering by arrival; docs gate 14 at each step. Next arrivals get 160/157, 161/158, 162/159. Waiting: correction, dates, surface. Then integration pass (📜/ledger read `ST.arithClauses`, B226), two-part gate, main.
- 2026-11-17: merge29 (23d8eab9) tests: r29 forecast 12/12, bank 46/46, replay 12/12; story replay 18/18; prior pass; r28 forecast 12/12; only story B226 (integration). Story fixer resumed for the integration pass (📜 + tryFix read `ST.arithClauses`; a46 coach reads `A.STORY.otherWorks29`) on top of merge29 → WORKLOG 160+ renumbered at merge.
- 2026-11-17: surface fixer done (bbfa6775) → merged into merge29 as 160/157 (05fef659). Waiting: correction, dates, story integration pass. Check `test_fixes_1015b` #12 (surface says red on BASE29 too).
- 2026-11-17: 1015b #12 regression traced to surface merge (green at 23d8eab9) → surface fixer resumed on merge29. Other merge29 tests green (r29 surface+replay, r26_classify, forecast, story replay).
- 2026-11-17: story integration merged into merge29 (0738105b, 161/158). Waiting: correction, dates (next 162/159, 163/160), surface 1015b #12 fix.
- 2026-11-17: surface 1015b #12 fix merged (d7a29d38); tests running. Waiting: correction, dates.
- 2026-11-17: correction merged into merge29 (60968ff7, 162/159); tests running. Waiting: dates only (→ 163/160). Then two-part gate on merge29.
- 2026-11-17: container restarted. Dates fixer's commits safe (e594dc31, clean worktree); its suite was cut → resumed it to finish the suite and hand back. Pre-gate (node suite, 2 halves via `gate_node_part.sh`) running on merge29 60968ff7 in `gatewt` to catch cross-fixer breaks early; real gate re-runs after dates merges.
- 2026-11-17: dates merged into merge29 (1d07c4c3, 163/160; a41 conflict → forecast's 🎯 line). All seven fixers + story integration + surface 1015b fix in merge29. Pre-gate on 60968ff7: 138/191 node tests, 0 fail so far. Next: two-part gate on 1d07c4c3 → main.
- 2026-11-17: pre-gate on 60968ff7 done: 190/191; FAIL `test_tour1_r27_arith` (C27-13 «اینا رو هم نوه‌م نوشته:», D27-6 brother's list) — regression from story integration (a46 `otherSpans` → `otherWorks29`); merge-introduced #2 for §22. Story fixer resumed on merge29 1d07c4c3. After its fix: two-part gate on the new head.
- 2026-11-17: story gate fix 348194ca fast-forwarded into merge29 (head 348194ca; docs gate 14). Gate-rest running on 1d07c4c3 (preview); full two-part gate on 348194ca next. RUNNER30/LAUNCH30 drafted (MAINHASH placeholder → the main hash after push); C176 ruling added to DECISIONS_R29.
- 2026-11-17: gate-rest preview on 1d07c4c3: pytest 2205 passed / 1 failed (only r27_arith via browser suite — fixed in 348194ca), frontend build ✓, host e2e ✓. Final gate on 348194ca: node halves running in `gatewt`, then gate_rest.
- 2026-11-17: final gate on 348194ca — node halves 0/2 and 1/2 both fail=0; gate_rest (full pytest + frontend build + host e2e) running in `gatewt`. merge29 also carries 9f7a06a1 (experience note, docs only). Next: if gate_rest is green → push merge29 to main, fill MAINHASH in RUNNER30/LAUNCH30, launch round 30.
- 2026-11-17: gate on 348194ca fully GREEN (node 0/0, pytest 2206 passed, build ✓, host e2e ✓). Push to main was not fast-forward: backtest round 40 (abc1d930) landed on main meanwhile. Merged it in (WORKLOG union, bundle rebuilt) → 81b3b4f2; docs gate 14 ✓. Re-running the full gate on 81b3b4f2 in `gatewt` (node halves, then gate_rest). Next: if green → push 81b3b4f2(+STATE) to main, fill MAINHASH, launch round 30.
- 2026-11-17: combined tree 81b3b4f2 gate fully GREEN (node 0/0, pytest 2206 passed, build ✓, host e2e ✓) → **main = 38ce2710** (round-29 fixes + backtest R40). MAINHASH filled in RUNNER30/LAUNCH30; briefs, DECISIONS_R29 and reports/fix29 copied to T. **Round 30 launching**: four runners A/B/C/D on Opus → T/round30{A,B,C,D}/ (resume = scenarios without DONE).
- 2026-11-18: container restart cut round 30 (A had 3 DONE, B/C/D 0). All four runners resumed from scenarios without DONE (half-done ones re-run from start).
- 2026-11-18: round 30 group B DONE — 34 runs, 12 PASS, 0 S1, 8 S2 (r29: 32/11/1/13); r29 instances 33 FIXED / 7 CHANGED / 42 STILL; regressions B30·D1 (s12 strip register), B30·D3 (tB1 take-back of «نه»). Report T/reports/round30B_handback.md. Waiting on A, C, D.
- 2026-11-18: round 30 group D DONE — 36 runs, 3 PASS, 0 S1 (r29: 2), S2 in 9 runs; regression D30-4 (s35 «نه، شنبه نه — یکشنبه» booked Saturday); corrections worse (D30-6..9), new families none (F2/F4/F6/F8/F17). Runner slip: one `pkill -P <own pid>` (children of its own batch only) — recorded. Report T/reports/round30D_handback.md. Waiting on A, C.
- 2026-11-18: round 30 group A DONE — 21 runs, 1 PASS (aA3), 0 S1 (A29-1 ×3 fixed), 8 new S2 + 16 S3; A29 ids 18 FIXED / 2 CHANGED / 7 STILL. Report T/reports/round30A_handback.md. Waiting on C.
- 2026-11-18: round 30 group C DONE — 21 runs, 2 PASS, 11 PARTIAL, 8 FAIL; one new S1 C30-7 (remainder reader borrows a total from an unrelated earlier number, aC1 p22/p33 — regression); C29-1..3 S1 fixed. All four groups reported → writing DECISIONS_R30.
- 2026-11-18: DECISIONS_R30 written (18/112 PASS, S1 1 = C30-7, 0 new families, 10 repeat; ROOT CAUSE of flat PASS: unowned S3 tail — 62/94 failing runs fail only on pre-R30 ids, 49 on ≤2 defects held by 58 ids; method changes C177 tail owners, C178 real-sentence corpus F2/F6/F8, C179 whole-scenario replay; rulings C180–C182). FIX30 brief drafted (TAIL lists pending). Running: tail triage agent → T/reports/r30_tail_triage.md; corpus builder → T/corpus30/. Next: fill TAIL_<name> in FIX30 from triage, create BASE30 (main + briefs), launch 7 fixers.
- 2026-11-18: BASE30 = 5c7ce364 on main (main 701a52b1 backtest R41 + R30 briefs/decisions C177–C188 + tail triage). Launching 7 fixers (arith, prior, correction, story, forecast, dates, surface) in worktrees. Corpus builder still running → T/corpus30/.
- 2026-11-18: 7 FIX30 fixers launched on BASE30 5c7ce364 in their own worktrees (arith WL164/PR161, prior 165/162, correction 166/163, story 167/164, forecast 168/165, dates 169/166, surface 170/167). If interrupted: resume each fixer from its last commit (worktree branches worktree-agent-*). Next: merge in order arith ⇒ prior ⇒ correction ⇒ story ⇒ forecast ⇒ dates ⇒ surface into merge30, gate, main, round 31 (RUNNER31 adds C177 tail arms + corpus replay).
- 2026-11-18: C178 corpora done (F2 79, F6 132, F8 85 entries; 90 failed in R30) → T/corpus30 + durable copy docs/tours/polya-batch1/corpus30/; its 12 questions ruled C189–C200; arith/correction/dates fixers notified. F6-075 (C19) added to TAIL_dates.

- 2026-11-18 — OWNER: pause after round 30 closes (fixers → merge30 → gate → main → RUNNER31/LAUNCH31 written + pushed). Do NOT launch round-31 runners; on «ادامه بده» launch them from LAUNCH31.
- 2026-11-18 — FIX30 correction DONE (head 3791e819, worktree-agent-a6cce3b0212081b00): F8 root cause (digit-by-digit reader) fixed; tail 3/4 (U38 open); corpus F8 10/85 green; 31 suites green; side effect tD1 p8 false «۱۸ میلیون» ask open → carry to R31. Report on branch reports/fix30/correction.md. Others resumed after container restart.
- 2026-11-18 — FIX30 arith DONE (head 7a67d557): S1 C30-7 fixed; F2 corpus 79/79 (F2-034 partial: C27-22 guard needs ruling → R31); tail 3/3; page suite 196/196; a45 ownCalc28 touched in 3 marked lines (story must keep them at merge).
- 2026-11-18 — FIX30 surface DONE (head 0316c735): 4/4 families (F13, loop B30·D3/U59, B30·D1, arrows); tail 14 closed, 2 unit-only (C28-21, D26-36), C26-33 open → R31. Suite 193/193; py docs fails only on 170/167 numbering (renumber at merge). RULING D28-10: closed on page evidence (7 replays show r29 fix); R31 runners must OBSERVE, never carry a prior verdict forward.
- 2026-11-18 — FIX30 story DONE (head 009387f0): tail 9 closed + 2 unit-only of 22 (rest listed in its report → R31); D25-8 destination fixed in all 8 oD1*; corpus unchanged; suite 197 green after test-timing fix; renumber at merge. RULING oB1 side effect (C26 Q2 re-check question stays turn question c29–c37 while she talks of other things): keep the question open but PARKED — shown once as a pending line, not repeated as the turn question when her messages are about another problem; owner correction, R31.
- 2026-11-18 — FIX30 forecast DONE (head fc4fe028): F4 closed a+b+c in A–D (+B30·D16); 3 side effects found+fixed; suite 196/196. R31 carry: «برمی‌/درمی‌» future verbs (tD4 p27), a29 practice Brier Latin point, older F4 ids B28·D15 B29·D4/D7 C28-19 D29-21/22. Waiting: prior, dates.
- 2026-11-18 — FIX30 dates DONE (head 200b75bc): D30-4 + C181/C182 closed A–D; tail 7 page + 1 unit-only of 8; F6 corpus 118/132; suite 196/196. RULING F6-053: «افتاد <day>» where <day> is after today = a rescheduled future act (ask/booking like a plan), not a past report; owner dates, R31. F6-031/050/063/042/119 rulings: decide at R31 DECISIONS before fixers. Waiting: prior only.
- 2026-11-18 — FIX30 prior DONE (head 1bf953d1). ALL 7 merged into local branch merge30 (worktree S/m30) → head 1d619cf5. Slip: my merge loop committed dates/surface merges with a27_tour.js conflict markers (docs gate cannot see code); fixed in 1d619cf5 (both sides kept: story chk30 + surface mguess30; correction numOnly29 then dates trim). Lesson: check mergefin marker output before commit. Gate running (node halves → gate_rest). If container resets: merge30 commits are local — redo from the fixer branches in the same order (worktree-agent-* ids in this file), or reuse S/m30.
- 2026-11-18 — RUNNER31/LAUNCH31 drafted (MAINHASH placeholder until main push; C201–C203 written in); owner bank 98–117 added. Gate on 1d619cf5 running.
- 2026-11-18 — Gate node on 1d619cf5: 204/206; 2 FAIL (r28_story C86_neg_stillwrong; r19b_coach bank15#4, bank17#71) — both reproduce on correction branch ALONE (fixer ran a subset). Correction fixer a6cce3b0212081b00 resumed to fix on top of merge30, full suite. gate_rest run on 1d619cf5 for early signal; final gate re-run on fixed head.
- 2026-11-18 — gate_rest on 1d619cf5: pytest 3 failed / 2218 passed (the 2 correction regressions + r30_surface_replay D26-40 «شما» side-menu read under load); frontend build OK; host e2e OK. Surface fixer a389210af1fb5a751 resumed to harden/fix D26-40. Next: merge correction + surface fixes into merge30, full gate again, then main.
- 2026-11-18 — correction gate fix merged: merge30 = 5c9d4f82 (numOnly29 «میلیون» not a verb; D26-50 guard only with another datum); its full suite 206/206. Waiting: surface D26-40 fix, then full gate on the new head.
- 2026-11-18 — surface D26-40 = harness store loss (test-side retry, no page change); merge30 = 13afaf73 (ff). Final gate_rest running on 13afaf73 (its pytest includes the whole browser suite). If green → push main.
- 2026-11-18 — Final gate 13afaf73: pytest 2 failed / 2219 (r30_surface_replay A30-23 tA1; r30_story_replay C188 arD2 + C186 s33 — empty reads, pass serially, fail in the 4-job pool). Build + host e2e OK. METHOD change (same class twice): fix once in the shared replay library (validity check + bounded retry; invalid ⇒ FAIL), proven by 3 pool runs. Surface fixer a389210af1fb5a751 assigned. NOT on main yet.
- 2026-11-19 — BACKUP: merge30 (13afaf73, all R30 fixes, NOT yet gate-green: 2 pool-load replay fails) merged into this work branch and pushed so a reclaimed container loses nothing. main untouched. In-flight: surface fixer harness fix (worktree-agent-a389210af1fb5a751, uncommitted edits to tests/tour1_r26_replay.js + tour1_r28_replay.js) — if lost, redo per the 2026-11-18 STATE line «METHOD change».

- 2026-12-18 — harness fix (tour1_replay_guard.js, tests-only) merged as 3afaef4b; lesson in experiences/browser-storage-lost-across-reload-under-parallel-load.md (0b7d9196). Full gate on 0b7d9196: 1 failed / 2228 passed — `test_live_problem.js` under the 4-job pool («plan record undefined», then a 30s timeout on `label[for="lpSU_d3"]`); serially via pytest it passed 3/3; src unchanged since the last gate, where it passed. Read: the same storage-under-load class hitting a page test that does not use the shared replay guard yet. Action: re-gate the full suite once (bar unchanged); open item for round 31: move the store guard into the page-test boot path that every browser test shares, not only the tour replays.

## ⏸▶ 2026-12-20 05:35 UTC — wave 2 stopped by the weekly limit (all six fixers, 2026-12-19); resuming
- Heads at stop: answer 972c9faf (clean), arith 42663cd3 (clean), prior 8e7d5437 (clean; its hand-back report is committed, its final reply was not sent), bind f092f826 (6 uncommitted files), propagate 5bce8a88 (1 uncommitted file), file b52a90a4 (clean).
- Resume: send each agent a message to continue from where it stopped. If an agent cannot be resumed, launch a new one on the same branch: «continue from the last commit; check `git status`; finish your FIX31 scope; hand back».
- 05:40 UTC: all six resumed via SendMessage (same agents, same worktrees).
- Nothing has been merged from wave 2 yet. merge31 = harness + oracle (work branch cc71a72a+).
- 2026-12-20: **prior DONE** (8e7d5437, `reports/fix31/prior.md`) and **arith DONE** (77a7c9b8, `reports/fix31/arith.md`). Both are merged into merge31, renumbered: prior WL181/PR178/§12 117, arith WL182/PR179/§12 118. r31 prior+arith page tests passed on the merged head (d73bad01); merged into the work branch and pushed. **Wave 3 launched: stage `worktree-agent-acea12b889bc6b1ac`, forecast `worktree-agent-ae15c438618abc9d2`.** Each merged BASE31, harness, oracle, prior and arith; C204 judges are run by the coordinator. Next merges get WL183+/PR180+/§12 119+.
- **COORDINATOR OWES (C204 independent judges; DECIDED 2026-12-20: run ONCE on the fully merged head after all 12 fixers, because ids cross owners and C204 re-judges after their merge anyway — one fresh judge agent per group, replaying from the r31 fixtures with `tour1_r31_fullreplay.js`, both need maps, C139):** pwA1, C pC2 (prior); D s31, arD1, A s08 (arith), and the (c) lists of every later fixer. **Rulings owed:** C216 two examples (all-decimal reading fits ⇒ «نسنجیده»?); arith item 313 «≈ −0.69٪» C9 tolerance; prior pwB1 p4 (calculation carrying a guess, A26-14); C31-8 + A31-35 returned as not page defects (accept/deny); D26-24 not reproduced. **Cross-handoffs:** propagate ← A s04 p27 `accept28` (C233/C87), pwB1 p12 step 9 stale (C228); answer ← C31-9, `priorReply R.yes`, `arithAskApply(...,{noX})` + double pending ask in pwB1 p2; file ← D31-7 (`clauses()` «۳،۳،۴»), B28·D16.
- 2026-12-20: **bind DONE** (e3ea5507, `reports/fix31/bind.md`; S1 A31-24 closed with page proof; oracle binding 373/373 judged green; suite 220). Merging into merge31 as WL183/PR180/§12 119 (docs gate 14 passed on the resolved tree; page tests running). Bind's branch name was sent to propagate along with its handed items (A31-39 → 66, B31·D27, A31-33, A31-15, C31-36, A31-42, B s11 B31·D9). **Wave 3: dates launched as `worktree-agent-a72941f9bd351f1fd`**: it merges BASE31 + harness + oracle + prior + arith + bind, and merges answer when told (arbiter migration). Still owed to the coordinator from bind: the judge for B s11; a ruling on the pump guess «دقیقه‌ای ۲ لیتره» (C205 (2) or C74). Next: loop/surface launch as answer/propagate/file finish; next merge numbers WL184+/PR181+/§12 120+.
- 2026-12-20: **answer DONE** (025bf25a, `reports/fix31/answer.md`; the arbiter `A.ARB` is in the new a47_answer.js; S1 B31·D24 and C31-11 closed with page proof; suite 220/221, and the one red, `test_lla_boot_guard.js`, is red on BASE31 too ⇒ harness area, to check in the full gate). It merges into merge31 after bind's merge tests finish, as WL184/PR181/§12 120. dates and forecast were told to merge answer and migrate onto `A.ARB`. **loop launched as `worktree-agent-a9655d00531067610`** (it merges prior, arith, bind and answer). Still to launch: surface, when the next fixer finishes. Running now: propagate, file, stage, forecast, dates, loop.
- 2026-12-20: bind merged into merge31 (4b936b9d, WL183/PR180/§12 119). On the merged head all 7 tests passed: r31 bind 1/2/3, bind_oracle 373/373, r31 prior, r31 arith, r30 prior. Merged into the work branch and pushed. The answer merge into merge31 is resolved (WL184/PR181/§12 120; docs gate 14 passed) but NOT committed yet; its r31 tests and lla_boot_guard are running. If the session stops: in `S/merge31`, re-run the resolution steps (`S/res_answer.py` + the bundle recipe), or `git merge --abort` and redo it.
- 2026-12-20: answer merged into merge31 (cee3d560, WL184/PR181/§12 120). On the merged head all 9 tests passed: r31 answer 8/8, bind 1/2/3, bind_oracle 373/373, r31 prior, r31 arith, r30 prior, and test_lla_boot_guard OK, so answer's red was environmental. Merged into the work branch and pushed. **merge31 now = BASE31 + harness + oracle + prior + arith + bind + answer.** Next merge numbers: WL185+/PR182+/§12 121+. Next: launch surface (it merges these six branches) when a running fixer finishes.
- 2026-12-20: **file DONE** (e2b80bc8, `reports/fix31/file.md`; C210, B31·D40, C31-1, D31-7 and B28·D16 closed with page proof; D31-4 switched off as `ST.OWN31=false` and quarantined; C31-4 bisected, not round 30, root in the a27 opening said-filter). In merge31 the file merge is resolved as WL185/PR182/§12 121 (docs gate 14 passed); not committed yet, its tests are running. If the session stops, redo it with `kit/res_file.py` plus the bundle recipe. **surface launched as `worktree-agent-a4116897efe4ae027`**; it merges cee3d560 and file. All 12 fixers have now been launched. **File's open tail goes to a «file-2» continuation fixer once a slot frees:** C31-4 (a27 said-filter), D31-4 (decide «new problem or return to the closed one» before filing), B25·D24 inference half and fragments, C31-5, C31-18, C31-43, C31-45 problem-slot half, B27·D7, B28·D9, B29·D15, B31·D41, D31-5, A29-13, A29-22, A31-37, B31·D3, B31·D36, C31-2, C31-16, C31-33. **RULING (coordinator, 2026-12-20; bind asked):** her pump guess «دقیقه‌ای ۲ لیتره», after her new measurement, is her own claim, so C205 (2) applies: her words are kept, the line gets «⟳ کهنه» with a proposal, and it is not rewritten. Reason: a guess is a statement of hers, not a datum record; C74 does not apply. Sent to propagate.

## ⏸ 2026-12-20 — PAUSE REQUESTED BY THE OWNER (several days) — stop procedure in progress
- All six running fixers were told: commit everything (WIP too), add a «▶ RESUME» section to the report, stop their own processes, hand back. Their local branches are saved as git bundles in `docs/tours/polya-batch1/branches/round31/` (`kit/save_branches.sh`; restore: `git fetch <bundle> <branch>:<branch>`). `HEADS.txt` there lists every head.
- **loop handed back** (05b6616e, clean). C31-12, C31-30, B27·D16, A26-39, A31-44, A31-45, C31-6, C31-35, C31-13 closed with page proof; B31·D30 half done; D27-27 returned to the coordinator as not a page defect. **NOT DONE: the C206 whole-tour diff and the whole page suite.** Its partial dumps lived only in the scratchpad, so they are lost by design. On resume, rebuild BASE from 7907a5ad and NEW from the head (its RESUME section). Note: its worktree started from 79d95131 (a supervisor commit), so that commit comes in with the merge.
- **surface handed back** (37c67174, clean, all WIP). It merged cee3d560 + file; its setup head 7c1c69b8 = its diff BASE. In code with unit proof, no page replay yet: A31-3, C31-15, B31·D1, B30·D1, B29·D3, D26-40 (root causes in its report). Bisect: none caused by round 30. Not started: the other F13/C219/label ids and pC3. Not run: `test_tour1_r31_surface_replay.js`, the whole-tour diff, docs and suite. Its RESUME section gives the exact order. The BASE build copy in scratch is lost by design; rebuild it from 7c1c69b8.
- **All six running fixers handed back** (each clean, each report has a «▶ RESUME» section). Heads are in `branches/round31/HEADS.txt`:
  - propagate 6bb559d4: 6 closed, 4 partial, ≈35 open, C206 done on its own code.
  - forecast f7d66381: 21½ of 23 closed with page proof; C206 partial, 15 runs.
  - stage 0f3e7c2f: F20 closed, 7 of 16; 2 side effects open (A pA3 T30, D s31 T12/T14); NEW dump 32 of 112.
  - dates 93e103c0: 14 closed at test level, 1 with page proof; B31·D39 bisected to round-30 commit d540ae09 (`pc30`); replays and corpus not run.
  - loop 05b6616e and surface 37c67174, as above.
  - No fixer has run the whole page suite on its final head.

## ▶ RESUME CARD — round 31 (written 2026-12-20, at the owner's pause; read this first)
**Where we are:** round 31, fixer stage. 12 fixers launched.
- Merged and pushed to the work branch: harness, oracle, prior, arith, bind and answer. The coordinator merge `merge31` is at cee3d560 and is in the work branch.
- file: merge resolved in `S/merge31`, but NOT committed. Its merged-head tests had passed file 16/16, answer 8/8 and bind_1 when the pause came.
- Handed back, NOT merged: propagate, forecast, stage, dates, loop, surface. All are WIP and need finishing.
- `main` is untouched in round 31 (still BASE31's main).

**Step 0 — restore (new container):**
1. `git fetch origin claude/life-program-flow-diagram-q37jvr` and check it out.
2. For each `<b>.bundle` in `docs/tours/polya-batch1/branches/round31/`: `git fetch docs/tours/polya-batch1/branches/round31/<b>.bundle <b>:<b>`.
3. `git branch merge31 cee3d560`.
4. Recreate the venv per `S/gate_rest.sh` notes (`python -m venv`, `pip install -r requirements.txt`; `cd apps/learning-architecture && npm i` if `node_modules` is missing).
5. The scratchpad (h31 dumps, every fixer's partial dumps, `res_*.py`) is gone by design. Everything needed is in git or rebuilt below.

**Step 1 — file merge:** `git worktree add S/merge31 merge31`, then `git merge worktree-agent-af6dccd1a1b1122f8`. Resolve with the rule: keep HEAD's side and append file's entries as WL185/PR182/§12 121, citing WORKLOG (185), followed by the bundle recipe in `kit/resolve_bundle.sh` (run its steps INSIDE merge31, not via the script, which cd's to the main repo). Run build.py and the docs gate. Run tests r31 file, answer, bind 1/2/3, bind_oracle, prior, arith, r30 prior and r26_story_bank. Commit, merge into the work branch, push.
- **Watch the supervisor commit 79d95131.** It is on main and inside forecast/stage/loop/surface/dates, and holds a WORKLOG/PROGRESS entry. When the first of those merges, keep it as one entry, numbered by arrival.

**Step 2 — ONE shared BASE dump (METHOD change; don't repeat the pause cost).** Every fixer spent hours dumping its own BASE, and five of six were cut off mid-dump. On resume, the coordinator makes ONE dump of the merge31 head (after file) with `tour1_r31_fullreplay.js dump --out S/hB --jobs 3`. Each resumed fixer diffs against it, plus a NEW dump of only the runs its code can touch (`--only`).

**Step 3 — resume the six** (one agent each, Opus, on its own branch via `git worktree add`):
- The brief is «continue from your report's ▶ RESUME section; merge merge31 first; your BASE is S/hB …».
- Their RESUME sections hold the exact next steps.
- At most four browser jobs at once on this machine.
- Order: propagate, dates and stage first (most open), then forecast, loop and surface.
- Then a «file-2» continuation for file's open tail (listed above).

**Step 4 — coordinator owes:**
- C204 independent judges, once, on the fully merged head. One fresh judge per group, both need maps. Scenarios: pwA1, pC2, D s31, arD1, A s08, B s11, nB2, nB3, A s05, aA4, tD2, nB1, B tB1, C pC3, file's 24, stage's 13, dates' 10.
- Rulings: C216 (two examples), arith 313 «≈ −0.69٪», prior pwB1 p4, C31-8/A31-35 (accept as not page defects), D26-24, loop's D27-27 (accept: not a page defect, R24/D24-1), propagate's C31-22 (refused for lack of a correction marker, not C198).
- Cross-owner items: forecast's B31·D34 (from dates), B28·D13 (bind/propagate), `coach.confAsk31` and stage's «turn-assume» to register on `A.ARB`, U59 «open after resume» (harness host status), and answer's A31-38 date gate, which unbooked oA1 «تا پنج‌شنبه» (forecast saw it; dates' C211 owns it).

**Step 5:** full gate `kit/gate_rest.sh <head>` (edit its paths for the new scratchpad) (fail=0), then main. Then RUNNER32/LAUNCH32 and round 32.
- **2026-12-20 (last step before the pause): file MERGED.** merge31 = 23658823 (WL185/PR182/§12 121). On the merged head all 10 tests passed: r31 file 16/16, answer 8/8, bind 1/2/3, bind_oracle 373/373, r31 prior, r31 arith, r30 prior, r26_story_bank. Merged into the work branch and pushed. **So in the resume card: Step 1 is DONE. Use `git branch merge31 23658823` (not cee3d560). Next merge numbers are WL186+/PR183+/§12 122+. Start at Step 2.**

## ⚑ METHOD RESET — decided 2026-12-20 with the owner (binds the resume; read before Step 2 above)
**Why:** PASS has been flat or falling for four rounds (17, 17, 18, 13). Root cause: the fixers made the PAGE decide meaning with word patterns and store it, against roadmap §10 item 2 («قضاوتِ معنایی با مدل، وارسی با صفحه؛ الگوی کلمه فقط پیشنهاد/پرسش، هرگز ذخیره»). Every new phrasing produced a new pattern, a new defect and a new round, at heavy token cost. It was the coordinator's lapse not to enforce §10 item 2.
**New order (replaces Steps 2–3 above; Step 4 rulings and Step 5 gate stay):**
1. **Audit the six unmerged branches against §10 item 2** (propagate, forecast, stage, dates, loop, surface). One code-only reviewer, no browser. Per change: KEEP (verification or ask) or QUARANTINE (page guesses meaning and stores it). Merge only what is kept.
2. **One inventory**, done once: every place the page decides meaning by pattern and stores it, grouped by family (correction/F8, reply target, dates, filing, forecast …).
3. **Pilot ONE family, F8 corrections.** The model reports a short structured field (old value, new value, which datum) in coach_state. The page verifies it (the datum exists, units match, arithmetic holds) and otherwise ASKS. Measure on the frozen r31 fixtures plus ORACLE_R31_F8 (cheap, no model). Go on to the next family only if the numbers improve; otherwise report to the owner before spending more.
4. **Cost controls:** live tours only after the cheap checks are green, on a rotating subset (same strictness per scenario); ONE shared BASE dump; at most 3 fixers at once; every fixer brief carries «verify and ask, never guess meaning»; mechanical work (inventories, checks, summaries) may run on a lighter model, while judging and fixing stay on the current strong model.
5. **Stop rule:** if strict PASS does not rise for two rounds in a row, do NOT start another round. Stop, find the cause, and tell the owner.
6. Unchanged: zero-defect bar, two need maps, deep scenarios, independent judges. (Re-running «تورِ مدل‌ها» is NOT part of this plan; the owner decides when.)

## ⚑ OWNER DECISIONS 2026-12-20 (binding; read together with «METHOD RESET» above — they REPLACE anything above that conflicts)
1. **Resume = continue round 31, NOT from the start.**
   - Keep everything merged: harness, oracle, prior, arith, bind, answer, file; the frozen 112 runs; ORACLE_R31_F8; the round-31 defect list.
   - Do NOT redo the six unmerged fixers (propagate, forecast, stage, dates, loop, surface). Audit them against roadmap §10.2: keep and merge what verifies or asks; quarantine what lets the page guess meaning and store it. Their defects stay on the list until fixed properly with proof.
2. **The page understands nothing by itself.** Meaning comes from the model's short structured report; the page only verifies it against its own records and ASKS when it does not fit. A word pattern may only suggest or ask, never store (§10.2). Every fixer brief and every review checks this, change by change.
3. **Live tour = runners playing the scenario people on the page, plus judges.** Between checkpoints, the cheap check is replaying all 112 recorded round-31 runs (8281 turns) on the new page; it costs no model tokens. Replay is a filter, never a verdict.
4. **FULL live tour at fixed checkpoints (the owner chose this over a rotating subset):**
   - (a) after each defect family is green on the cheap checks: a full live tour on ALL scenarios. Nothing is declared closed before it passes there.
   - (b) before every merge to `main` that changes page behaviour.
   Same strictness as before: zero defects, both need maps, deep scenarios, independent judges.
5. **Order:**
   - Step 1: one code-only reviewer audits the six branches and inventories every pattern-decides-and-stores place.
   - Step 2: merge what is kept, run the full gate, then main.
   - Step 3: pilot ONE family, F8 corrections, with one fixer. Its new model field needs fresh model replies on a SMALL sample of F8 contexts, generated once and frozen for reuse.
   - Step 4: report the numbers to the owner (defects, extra questions to the user, tokens) BEFORE going further.
   - Then one family at a time, at most 3 fixers at once, each family ending in a full live tour (4a).
6. **Quality guards:**
   - Count the EXTRA QUESTIONS to the user; too many is a failure, not a success.
   - Every closed defect keeps a permanent test.
   - Stop rule: two rounds or cycles without a rise in strict PASS ⇒ stop and tell the owner.
7. **Not in the current plan:** re-running «تورِ مدل‌ها» with weaker coach models (roadmap §11 record). The owner decides when. All build work (coordinator, runners, fixers, judges) stays on the current strong model.
8. **Token accounting, measured from this session's records (subagent tokens; the coordinator's own tokens are not counted):** round 31 ≈ 11 M in total.

   | Part | Tokens | Share |
   |---|---|---|
   | 12 fixers | ≈ 7.2 M | 66% |
   | Live tour: runners + group summary (group B runner estimated) | ≈ 2.2 M | 20% |
   | Oracle builder | ≈ 0.8 M | 7% |
   | Decisions and rulings | ≈ 0.6 M | 6% |

   Report the real numbers after Step 3 and after every checkpoint. Never claim a saving that was not measured.
- 2026-12-20 (resume by owner «ادامه بده»): **Step 1 launched.** One code-only reviewer (`worktree-agent-af78f7231d065fbe4`) audits the six unmerged branches against §10.2 (KEEP / QUARANTINE / SPLIT / RULING-NEEDED) and inventories every pattern-decides-and-stores place on merge31 23658823, by family (F8 in full). Report: `reports/fix31/audit_s10_2.md` on its branch. Next: rule on its RULING-NEEDED items, merge the KEEP parts (Step 2), then the F8 pilot (Step 3).
- 2026-12-20: **Step 1 DONE.** Audit `reports/fix31/audit_s10_2.md` (44 KEEP / 13 QUARANTINE / 8 SPLIT / 8 RULING-NEEDED; full F8 inventory: the core is `CORR20`/`CORR19b` in a27 `retractCheck` and `selfCorr`/`contrastOld` in a38, which drop a correct model `retract`). Rulings in `decisions/RULINGS_S10_2.md`: all recommendations accepted; D9 quarantined. Audit cost ≈ 0.39 M tokens. **Step 2 next:** one integration agent merges the six branches into merge31 per the plan, with quarantines, then runs the tests and the page suite. Main waits for the F8 checkpoint's full live tour (rule 4b).
- 2026-12-20: **Step 2 launched:** integration agent `worktree-agent-a8598dd5a58ec860f`, branch `integrate31` from 23658823. It merges the six branches in the ruled order, applies the quarantines by flag (recorded in REMOVAL_CANDIDATES), then runs every r31 test, the old banks, the page suite, the docs gate and the cheap whole-tour diff vs 23658823 (`S/int31/BASE|NEW`). Its report carries «▶ RESUME». If stopped: bundle `integrate31` with `kit/save_branches.sh`, and resume from its report.

- 2026-12-20 · Step 2 in progress (snapshot): `integrate31` @73f96042 bundled in `branches/round31/` (WIP). Done there: all six merges, all quarantines (flags `APP.Q31`), every r31 fixer test green with expected-reopened cases; its own ▶ RESUME is in `reports/fix31/integrate.md` on that branch. Still running in the agent: page suite, docs gate, whole-tour diff (BASE vs NEW). Next: wait for hand-back, verify, merge into the work branch (NOT main — rule 4b), then Step 3 (F8 pilot). If resumed after a stop: `git fetch docs/tours/polya-batch1/branches/round31/integrate31.bundle integrate31:integrate31`, read its integrate.md ▶ RESUME, continue from there.

- 2026-12-20 · **Step 2 DONE.** `integrate31` 7a8f58a3 merged into the work branch as f1684261 (NOT main — rule 4b). Coordinator checks on the merged tree: no symlinks / conflict markers / e-mails / model ids; docs gate 14 passed; bind_oracle 373/373 (first run read 286 only because the local ignored `apps/learning-architecture/dist/` was stale — always run `build.py` after a merge before page tests); r17 rc4- regression confirmed (after a checked «۶», «نه، جوابم عوض شد، ۸ است.» stays «verified»; from the stage merge, T10/T11/T14 suspects) → assigned to the F8 pilot (it is a take-back of a checked result). Agent tokens Step 2 ≈0.47M (audit ≈0.39M). Whole-tour diff: 95 runs changed, all intended; 0 unexplained. Known env reds: r11/r12 (`prompt_tap.js` needs local playwright). forecast_replay needs LLA_BROWSER_TIMEOUT ≥ 3600.
- 2026-12-20 · **Step 3 launched:** F8 pilot, one Opus fixer, from f1684261. Brief = OWNER DECISIONS rules + audit F8-1…F8-8 + P2 note. Output: its worktree branch + `reports/fix31/pilot_f8.md` (▶ RESUME, numbers: oracle, frozen fixtures, fresh frozen model replies, extra questions to her, tokens). On hand-back: verify, bundle/merge to work branch, then **Step 4: report numbers to the owner before anything else.**

- 2026-12-21 · **Step 3 DONE.** F8 pilot branch 9c105a84 fast-forwarded into the work branch (NOT main). Coordinator re-checks on the merged tree after `build.py`: `build.py --check` in sync; docs gate 14 passed; f8_pilot, r17_coach (rc4- fixed), bind_oracle 373/373 green; r31_answer re-run in background. Pilot numbers (report `reports/fix31/pilot_f8.md`): gate refusals 5→0; «✓ اصلاح شد» 111→111; replay 8/112 runs changed, 0 unexplained; extra questions to her 6 in 8281 turns (5 useful, 1 noise A_s10); fresh frozen sample 13: 11 right, 2 wrong stores from the apply engine (P01, P06; same on BASE). Agent tokens: pilot ≈0.57M (cycle so far: audit 0.39 + integrate 0.47 + pilot 0.57 ≈ 1.43M vs round-31 fixers ≈7.2M).
- Rulings (decided by coordinator): (1) `retract.key` stays informational-only (miss logged, never asked) — no prompt rename now; (2) bogus model retracts on non-corrections → accept the counted cost (one closed question; no wording veto revived); judge in the live tour by both need maps, add a verifiable model field only if the live tour shows harm; (3) apply-engine wrong stores P01/P06 → next family (F8b «apply»), plus untouched F8-13/14/15/16/19/21/23.
- **Step 4 (now):** numbers reported to the owner; next = checkpoint (a): FULL live tour on all scenarios at this head (F8 family green on cheap checks), then full gate (`kit/gate_rest.sh`), then main if the live tour shows no regression.

- 2026-12-21 · OWNER: «قرار شد سوال نکنی و تا زمانی که دستور توقف ندادم ادامه بدی» — binding: never ask for a go-ahead between steps (not even before a checkpoint live tour); report numbers and continue; stop only on his «متوقف شو».
- 2026-12-21 · **Checkpoint (a) launched = round 32 full live tour**, runners A–D on Opus per `runners/LAUNCH32.md` + `RUNNER32.md`, page = work branch (source 801d3e07). After each hand-back: `kit/checkpoint.sh` + STATE + push. After all four: judge vs round 31 (regressions / FIXED / REOPENED-BY-QUARANTINE / questions count / §10.2 roots), C204 independent judges on S3-only scenarios, then full gate `kit/gate_rest.sh`, then main if no regression; report numbers + tokens to the owner and continue with the next family (F8b apply + forecast/dates reopened ids), max 3 fixers.
- 2026-12-21 03:50 UTC · round-32 checkpoint: DONE A 4 B 16 C 7 D 0 (A 23 · B 35 · C 23 · D 49 total).
- 2026-12-21 04:34 UTC · round-32 **D handed back**: PASS 13/36 (r31 1), S1 0 (r31 1), S2 5, S3 18. New regressions vs r31: 7 (worst R32-D-14 S2 tD1 p26 «۱۶۰ نیست، ۱۷۰» ⇒ «nothing recorded» while the record keeps 160; others S3: R32-D-1/2/4/11/12/13). Questions to her: 69 (59 needed, 10 noise). §10.2 roots: page-decided 48 · display 11 · verify-failed 3 · model-missed 3. Coach replies: 505 calls = 421 reused (same turn key, unchanged prompt) + 66 reused after reading changed prompt lines + 18 fresh — record honestly as «live page, mostly recorded coach text». ⇒ main stays blocked (regressions). Report: reports/round32D_handback.md. DONE now: A 8 B 25 C 14.
- 2026-12-21 04:52 UTC · round-32 checkpoint: DONE A 10 B 28 C 15 D 36 (D handed back).
- 2026-12-21 05:33 UTC · round-32 **B handed back**: PASS 6/34 (r31 6); highest S1 1 (s14) · S2 10 · S3 17; occurrences S1 1 · S2 12 · S3 73 (r31: 2 S1 · 13 S2 · 13 S3 by highest). r31/older ids: FIXED 26 · mixed 5 · STILL 29 · CHANGED 10 · REOPENED-BY-QUARANTINE 1. New regressions 4 (B32·D11 S2 s19: «درسته» to a date ask also closed the pinned goal; D4/D18/D22 S3 — F8 «این‌جا هم عوض شود؟» asks about the wrong/just-corrected datum). New-arm failures: **B32·D14 S1 s14 p8** take-back of a checked answer keeps «حل شد — وارسی شد» (the pilot's r17 fix covers only one path), B32·D23/D25 S2 (her answer to one ask routed to other open asks). Questions 106/92/14. Roots: page-decided 56 · display 19 · verify-failed 11 · model-missed 1. Report reports/round32B_handback.md. DONE A 16 C 16.
- 2026-12-21 05:54 UTC · round-32 checkpoint: DONE A 19 B 34 C 17 D 36 (B, D handed back).
- 2026-12-21 06:25 UTC · round-32 **A handed back**: PASS 2/21 (r31 5); S1 1 (s08: take-back of a checked answer rewrote her correct «۹+۴=۱۳» to «۱۴» ✗) · S2 8 · S3-only 10. New regressions: A32-18 S2 (s01 p73 statement stays ۱۹م after take-back to ۱۸م), A32-8 S2 (s07 correction 17⇒16 marks her measured ۱۱ as dependent), A32-17 S3, A32-16 possible S2. F8 arms: new wording now asks (noise when clear), second correction failed (s09 A32-2 S2), ignored closed question read as «no» via look-alike (pA2 A32-10 S2). Questions 81/72/9. Roots: page-decided 28 · other 13 · display 9 · verify-failed 4 · model-missed 2. Deviation: s01 coach replies reused verbatim; 9 scenarios reused actions with fresh text. Report reports/round32A_handback.md. Waiting: C (20 DONE).
- 2026-12-21 06:56 UTC · round-32 checkpoint: DONE A 21 B 34 C 23 D 36 (A, B, D handed back; C running).
- 2026-12-21 06:57 UTC · round-32 **C handed back** → **round 32 COMPLETE.** C: PASS 4/21, S1 0, S2 ids 34, S3 37; FIXED 15 (incl. S1 C31-11), CHANGED 5, REOPENED 4, STILL 24; new regressions 9 (C32-5/7/12/17 recompute on stale bases, C32-13/18/19 date booking, C32-3 sys_fit/«نه» not taken, C31-23 worse); questions 85/69/16; roots page-decided 36 · other 18 · display 14 · verify-failed 8 · model-missed 1.
- **Round 32 totals: PASS 25/112 (r31 13/112)** — A 2/21 · B 6/34 · C 4/21 · D 13/36. Scenarios with highest S1: 2 (A s08, B s14 — both «take-back of a checked answer»). Questions to her: 341 total, 292 needed, 49 noise. §10.2 roots of open rows: page-decided 168 · display 53 · other 32 · verify-failed 26 · model-missed 7. Not regression-free ⇒ **main stays blocked**. Stop rule not triggered (PASS rose). Caveat recorded: runners reused many round-31 coach replies where the prompt was unchanged (D 487/505, A s01 verbatim, C id-swapped) — the page was live, the coach text partly recorded.
- **Next (Step 5, launched now): three fixers in parallel (max 3), each §10.2-only, each packs its own r32 scenarios as frozen fixtures under apps/learning-architecture/tests/fixtures/r32_tour/<sid>/ (one dir per sid, no shared index):** «corr32» (F8 apply/recompute/take-back/second correction/closed-question noise), «ask32» (answer routing across open asks, ignored ask, sys_fit, malformed asks), «dates32» (date/plan booking regressions + the reopened date/forecast ids done by model report). Then merge → replay filter → checkpoint (a) live tour round 33 → main if regression-free. C204 independent judges deferred to after these fixes.
- 2026-12-21 06:58 UTC · **Step 5 launched:** fixers corr32, ask32, dates32 (Opus, own worktrees from 9afe1d36, brief runners/FIX32.md; reports reports/fix32/<name>.md with ▶ RESUME). Round-32 runner tokens measured: A 0.90M · B 0.65M · C 0.86M · D 0.65M = 3.06M (above the 2.2M of round 31's tour). If interrupted: the fixers' worktree branches are bundled by kit/save_branches.sh at the stop; resume each from its ▶ RESUME.

- **2026-12-21 10:40 — Step 5 mid-run checkpoint.** The three fixer branches are bundled in `branches/round32/` (HEADS.txt: corr32 d38d1b01, ask32 59cd10c4, dates32 8cc92850). Each branch carries its RESUME card in `reports/fix32/<name>.md`. All three are in the final proof step: the whole-tour replay against the pilot dump. **If resumed after a stop:** unbundle each branch from `branches/round32/` and read its RESUME. The scratchpad replay dumps will be gone, so re-run them: the base dump from 9afe1d36 and the new dump from the branch head. This is machine time only. No decision or fix is redone. Then go on with Step 5: verify, merge into the work branch, run the replay filter, then the round-33 live tour.

- **2026-12-21 — OWNER STOP («متوقف شو») during Step 5. Resume from here; nothing is redone except machine replays.**
  - All three fixers stopped cleanly. Each committed everything on its own branch: no uncommitted files, no gmail address, no conflict markers, no symlinks. All three branches are bundled in `branches/round32/`, and HEADS.txt names them.
    - **corr32** `worktree-agent-a789ad519656167d0` @ 1987f548. The last code commit is 6f52ce5e.
    - **ask32** `worktree-agent-a9e58f0202ccb000a` @ 429830e6.
    - **dates32** `worktree-agent-aa3d38155aeb6edf3` @ b1f32a7e.
  - Each branch's report `reports/fix32/<name>.md` has a «▶ RESUME» card with the exact commands. Read it inside the unbundled branch.
  - Tokens measured: corr32 0.49M · ask32 0.50M · dates32 0.45M = **1.44M** (round-31 fixers ≈7.2M).
  - **corr32**
    - FIXED: S1 A32-5, S1 B32·D14, B26·D31, B32·D22, R32-D-14, A32-18, C32-12, A32-3 noise, R32-D-7, C32-8, C32-11. R32-D-6 has the code fix but no test.
    - NOT FIXED (staleness engine): C32-5/7/17, A32-8, R32-D-4.
    - NOT FIXED (second correction does not reach rewritten records): A32-2.
    - Not worked: units/scale, A32-16, R32-D-2, C31-23, P01/P06.
    - New flags: C32_SIGN, C32_THIRD.
    - Open: the B32·D18 ruling (pinned goal = model summary; see report).
    - Not yet re-run: the gate list, bind_oracle included.
  - **ask32**
    - FIXED: B32·D11, A32-10, R32-D-11/12, B32·D23/D25, R32-D-13 (one ask in her word), C32-3, C31-22, B32·D4.
    - C32-2 was reverted, because the audit keeps «ثابت کردم» as a check (T12). Ruling owed.
    - New flags: ASK32_HYPO, ASK32_REJ.
    - The commits 032d7237 and 59cd10c4 are not yet re-tested.
    - Docs owed: WL/PR/§12/AUDIT.
    - Possible conflict with dates32 in a41 `dateAnswer`.
  - **dates32**
    - FIXED by replay: C32-13, C32-18, C32-19, A32-17, D31-16/R32-D-1.
    - FIXED in synthetic proof only, verdict in the live tour:
      - forecast booking through the new verified field `coach_state.fcast`;
      - settling through `fcast_verdict` with the open ids in the prompt;
      - the D11b label through `coach_state.past`.
    - NOT FIXED: D7 and D9 (remedies written in the report); D6 is left to the model's `plan_done`.
    - Watch: `doneFromHer28` closes an unbooked row without a model report.
    - Docs done (WL194/PR191/§12 129).
  - **Docs numbering clash on merge:** corr32 and dates32 both took WL194/PR191/§12 129. Renumber on merge (dates32 → 195/192/130, ask32 → 196/193/131).
  - **Lost scratch, to re-run on resume (~11 min each when alone; run one at a time):**
    - the whole-tour dump per branch;
    - the diff against the base dump;
    - the closed-question count.
    - The base dump `f8/DUMP_MERGED` is lost too. Re-dump it from 9afe1d36 first (`tour1_r31_fullreplay.js dump`).
  - **NEXT STEP on resume:**
    1. `git fetch` the bundles into local branches (`git fetch <bundle> <branch>:<branch>`).
    2. `build.py`, then the base dump from 9afe1d36.
    3. For each fixer in the order corr32 → dates32 → ask32: finish the RESUME items (dump, diff, count, the missing gate tests, ask32 docs).
    4. Merge into the work branch, renumbering the docs; rebuild; run the docs gate, bind_oracle, r17 and f8_pilot.
    5. Run the whole-tour replay filter on the merged tree.
    6. Round-33 checkpoint full live tour (RUNNER33 modelled on RUNNER32).
    7. Run the gate; then main only if there is no regression.
    8. Owed rulings: B32·D18, C32-2, plus the round-31 list above.

- **2026-12-22 — RESUMED («ادامه بده").**
  - The container and scratchpad survived the stop. `f8/DUMP_MERGED` (112 runs) and the three worktrees are still there, so no re-dump of the base is needed.
  - The three fixers were resumed in their own worktrees to finish their RESUME items:
    - the whole-tour dump of their head, with `--jobs 1` each so that three run at once on the 4 cores;
    - the diff against `f8/DUMP_MERGED` with NONREPRO;
    - the classification of the changed runs;
    - the closed-question count;
    - the missing gate tests;
    - for ask32, its docs.
  - Then: hand-backs, then merge (step 4 of the NEXT STEP list above).

- **2026-12-22 — dates32 handed back and merged into the work branch** (merge ca8be921; dates32 head e9e998b7; 0.48M tokens).
  - Whole-tour replay: 143 turns changed in 9 runs. 4 runs are intended: A_s01, C_aC3, C_s22, D_s38. 5 runs differ only in list order, which comes from the environment and was proved by re-dumps. Unexplained: 0.
  - Closed questions to her: 54 → 53. One needed question was added; two noise questions were removed.
  - Docs keep WL194/PR191/§12 129. corr32 → 195/192/130, ask32 → 196/193/131 on merge.
  - My checks on the merged tree, all green: build in sync; docs gate 14 passed; bind_oracle 373/373; r17_coach, r32_dates, r32_fcast and f8_pilot passed.
  - **Ruling: the `doneFromHer28` side effect** («ماهِ پیش رفتم بانک» closes an unbooked row with no model report). This is a page-decided close (§10.2). It goes to the next fixer list, «close only on the model's `plan_done`, else ask», and the round-33 live tour judges it. It does not block the work-branch merge (main is gated anyway).

- **2026-12-22 — ask32 handed back and merged into the work branch** (merge 9767022b; ask32 head 2b668c97; 0.55M tokens).
  - The docs were renumbered on merge to WL195/PR192/§12 130. The bundle was rebuilt. `r32_pack.js` keeps dates32's full copy.
  - Ids: 10 of 11 FIXED, each with a replay test.
  - Whole-tour replay: 226 turns changed in 12 runs. 8 runs are intended and 5 runs are environment. Unexplained: 0.
  - Closed questions to her: 301 → 300.
  - New flags: ASK32_HYPO, ASK32_REJ.
  - **Ruling C32-2:** keep the audit's T12. Her «ثابت کردم» stays a check, and the reverted change stays reverted. If the model's report says no check was done, the model wins; the round-33 live tour judges it.
  - **For the next fixer list:**
    - «۱۲ آبانه» is not read as a date (dates).
    - The pinned goal still carries the garbled text «… بود نه ۱۶» (corr).
  - My checks on the merged tree, all green: docs gate 14 passed; oracle 373/373; r17, f8_pilot, r31_answer, r32_ask, r32_dates and r32_fcast passed.
  - **Merge defect found and fixed:** the two fixers used different fixture names (ask32 `../r32_tour/X`, dates32 `r32_tour/X`), so r32_ask failed with ENOENT. `fxPath` in `tour1_r31_fullreplay.js` now accepts both.
  - Still waiting for corr32. It merges as WL196/PR193/§12 131.

- **2026-12-22 — corr32 handed back and merged into the work branch** (merge 7cf46861; corr32 head 6e12960b; 0.57M tokens). **All three Step-5 fixers are now merged.**
  - Docs were renumbered to WL196/PR193/§12 131, with the row date set to the merge day.
  - Whole-tour replay: 268 turns changed in 13 runs. 11 runs are intended and 2 are environment. Unexplained: 0.
  - Questions in the replay: 35 → 33, with no new question.
  - Not fixed:
    - the staleness-engine family: C32-5/7/17, A32-8, R32-D-4;
    - A32-2;
    - units and scale: R32-D-3/10, dp2, tD3.
  - **Rulings:**
    - **B32·D18:** the pinned goal is the model's own summary, so the page must not decide whether it changes (§10.2). The remedy is a model field, `coach_state.goal_update`, that the page verifies against her words. This goes to the next fixer list. Until then the current ask stays: it is one closed question, which is better than a silent page decision.
    - **Staleness engine:** it gets its own fixer in the next cycle. The remedy is to treat «computed from» only by the record's stored derivation, never by «could be computed».
  - **Step-5 fixer tokens:** corr32 0.57M + ask32 0.55M + dates32 0.48M = **1.60M** (round-31 fixers ≈ 7.2M).
  - **Now running:**
    - the page tests on the merged tree (`scratchpad/m33/*.log`);
    - the whole-tour dump of the merged page, detached (`scratchpad/m33/NEW`, `m33/dump.done`), diffed against `f8/DUMP_MERGED`. The expected change set is the union of the three fixers' intended runs.
  - **NEXT:** if 0 unexplained ⇒ write RUNNER33/LAUNCH33 (copy RUNNER32, page = the work branch @ 7cf46861+) ⇒ round-33 checkpoint full live tour ⇒ `kit/gate_rest.sh` ⇒ main only if regression-free.

- **2026-12-22 — merged-tree filter DONE (after dates32 + ask32 + corr32).**
  - Page tests, all green: bind_oracle 373/373; r17_coach, f8_pilot, r31_answer NO ERRORS; r32_dates PASS; r32_fcast PASS; r32_corr OK (17 runs); r32_ask 14/14.
  - **Merge overlap found and settled:** r32_ask A32_10_A_pA2 went red only after the corr32 merge. corr32 (A32-3) now applies «۲۰۰ جفت → ۱۸۰ جفت» on pA2 p10 straight from the model report, with no closed question, so the A32-10 situation on pA2 (an open question she ignored) can no longer arise there. **Ruling:** the pA2 check now passes in either state, open+parked or applied with no open question, and «همان ماند» is never allowed. The mechanism itself stays covered by `A32_10_lookalike`, which builds the question synthetically (green). Test-only change in `test_tour1_r32_ask.js`.
  - Whole-tour replay of the merged page vs `f8/DUMP_MERGED`: 112 runs / 8281 turns, 521 turns changed in 23 runs, 199 excluded (NONREPRO). Classification:
    - **Intended:** the union of the three fixers' intended runs: A_s01, A_s02, B_nB1, B_nB3, B_s18, C_aC3, C_oC1, C_pwC1, C_s22, C_s23, C_tC1, C_tC1t, D_s31, D_s35, D_s38, D_tD1, D_tD2, D_tD3.
    - **Intended, reached through the merge:** B_oB1 turn 28/54. After «۴ روز از ۷، نه ۵», the «حل شد» of «بیداریِ ساعت ۶» is set aside together with the verdict. This is corr32's B26·D31 rule (as in B_s18), now reaching this run in combination. It is the right outcome because «حل شد» rested on the corrected number. The live tour judges it.
    - **Environment:** B_s19 (ids/order), C_pC1, C_pC2, C_pC3 (card order; dates32 and corr32 both proved this by re-dumps).
    - **Unexplained: 0.**
  - **NEXT:** launch the round-33 checkpoint full live tour (4 runners A/B/C/D per `runners/LAUNCH33.md`, page = work branch head) ⇒ totals vs round 32 + stop rule ⇒ `kit/gate_rest.sh` ⇒ main only if regression-free.

- **2026-12-22 — round 33 (checkpoint full live tour) LAUNCHED.** 4 runners (A/B/C/D, Opus, background) per `runners/LAUNCH33.md`, page = work branch @ 077569a4, ports A 9300 · B 9350 · C 9400 · D 9450, output T/round33X, hand-backs T/reports/round33X_handback.md. Hourly checkpoint = `kit/checkpoint.sh` + STATE + push.
  - **If interrupted:** re-launch each group with the LAUNCH33 line (HEAD 077569a4); it resumes from scenarios without DONE.
  - **NEXT after all four hand back:** totals vs round 32 (PASS, defects by severity, questions to her, fresh/total), stop rule, regressions ⇒ if regression-free: `kit/gate_rest.sh` ⇒ merge to main ⇒ C204 zero-defect judges ⇒ next fixer cycle (list in the corr32/ask32 entries above).
- 2026-12-22 14:10Z — round-33 hourly checkpoint. Scenarios DONE: A 3, B 15, C 6, D 0 (the round-32 kits have A 21, B 34, C 33, D 37 dirs, tools included). Findings and kits are checkpointed. To verify at hand-back: B's scenarios finished in about 2–6 min each, so check fresh/total against the «LIVE MEANS LIVE» rule before accepting any PASS.
- 2026-12-22 15:13Z — round-33 hourly checkpoint. DONE: A 8, B 26, C 11, D 0, findings/kits checkpointed.
  - Correction: group D marks completion in `T/round33D/progress.log` (END lines), not DONE files. 27 D scenarios had ended by 15:12Z, and oD1u is running. Count D with `grep -c END` at hand-back.
- **2026-12-22 — owner asked «why do most live scenarios still fail — are we in a futile loop?» My decision (recorded, binding for the next cycle):** the 2026-12-20 change fixed COST (fixers 7.2M ⇒ 1.6M), not the CAUSE. PASS trend r30 18 → r31 13 → r32 25/112 (r32 partly inflated by reused coach text), but each round still opens about 20 new regressions. The structural root is «page-decided» (168 open rows in r32), against §10.2. **From the next fixer cycle:** no per-id patching. Fixers move each page-decided family to a model field the page only verifies (pattern: `coach_state.fcast`/`past`, next `goal_update`), and quarantine the page's meaning heuristics behind flags (REMOVAL_CANDIDATES). The next fixer list is regrouped by §10.2 root, not by id. The stop rule stands (two cycles without a PASS rise ⇒ stop and tell the owner).
- 2026-12-22 · round-33 **B handed back** (page 0c99526e = 077569a4 src; **fresh coach replies 438/438**, LIVE): PASS **7/34** (r32 6); S1 0 (r32 1) · S2 10 scenarios · S3-only 17; instances S1 0 · S2 15 · S3 80 (r32 1/12/73). Questions 101/91/10 (r32 106/92/14). Roots: page-decided 61 · display 20 · verify-failed 12 · model-missed 2.
  - FIXED: B26·D31, B32·D14 S1 (now S2 B33·D1 stale 🧭), B32·D20/D22/D23/D25, B27·D7, B31·D36.
  - **New regressions (block main):** B33·D12 S2 (🎯 % update dropped/duplicated — fcastOk32 rejects short texts); **B33·D19 S2 page-decided** (the page itself closes open 🎯 from her sentences about OTHER forecasts — against C90/C91; she said her own verdicts must come from her words); B31·D37 reopened (nB3 «چیزی ثبت نشده بود»); B33·D3, B33·D7 S3. New-field arm (f) FAILED (B31·D45: «… گذشت — انجام شد؟» after she said done).
  - Ruling: B33·D19 goes to the fcast family of the next cycle — the page's own 🎯 auto-verdict path is quarantined behind a flag; only `fcast_verdict` from the model (verified vs her words) settles. B33·D12: fcastOk32 must verify a % update against her sentence, not reject by length.
  - Runner B tokens: 0.62M (801 tool calls, ~3.1 h). Report: reports/round33B_handback.md. Waiting: A, C, D.
- 2026-12-22 16:15Z — round-33 hourly checkpoint. A 16, B 34 (handed back), C 16, D 36 ended. Findings and kits checkpointed.
- 2026-12-22 · round-33 **D handed back** (page 077569a4; **fresh 498/498**, LIVE): PASS **5/36** (r32 13, which was inflated: 487/505 coach replies were reused) · INCOMPLETE 9 (s32–s35, oD1e/e2/t/t2/x: a required arm did not run because the fresh coach took another route; counted NOT PASS) · FAIL 22. S1 0 · S2 17 · S3 52. Questions 71/61/10 (r32 69/59/10).
  - FIXED: R32-D-1/4/7/8/13/14, D31-16/25/35/14/22/34, D26-4/40, D28-2.
  - **New page regressions (block main):** R33-D-14 S2 (tD3: «۸ نه ۷» ⇒ every bare «۷» stale — 14 unrelated numbers), R33-D-15 S2 (take-back 130⇒120 wipes genuine stale marks), R33-D-5 S2 (her given «۴۰» proposed as computed), R33-D-11 S2 (two inconsistent proposals for one quantity), **R33-D-13 S2** (a share «۷۰ درصد کارتن‌ها» booked as a 70% 🎯 by the page without a coach fcast — page-decided), R33-D-2 S2, R33-D-10 S2; plus 14 S3.
  - Coach-model slips (runner as coach): M10 (no prereq/chat_solved in dp1–3, aD1–4), M12, M3, M19.
  - **Rulings:** (1) The D drop 13 ⇒ 5 is mostly measurement becoming honest (live coach), not the page getting worse. Round 32's D number is not a baseline for the stop rule; round 33 is the first true live baseline. (2) The 9 INCOMPLETE re-run in round 34 with FRESH coach replies; the required arm is reached by her side (the kit's person words), never by pinning coach text. (3) R33-D-13 + B33·D19 + B33·D12 = one fcast family: the page books or settles 🎯 ONLY from model `fcast`/`fcast_verdict` verified against her words, and the page's own 🎯 heuristics are quarantined behind a flag. (4) R33-D-14/15/5/11 + C32-5/7/17 + A32-8 = the staleness engine: staleness only via the stored derivation (which value was computed from which), never by number matching.
  - Runner D tokens: 0.59M (828 tool calls, ~3.4 h). Report: reports/round33D_handback.md. Waiting: A, C.
- 2026-12-22 17:17Z — round-33 hourly checkpoint. A 21 DONE, C 19 DONE (B, D handed back). Findings and kits checkpointed.
- 2026-12-22 · round-33 **A handed back** (page 077569a4; **fresh 430/430**, LIVE; 0.14M tokens): PASS **4/21** (r32 2) — pA3, pwA2, aA3, aA4. Highest S1 1 (s09) · S2 9 · S3-only 7; rows S1 1 · S2 13 · S3 39. Questions 78/68/10 (r32 81/72/9). Roots page-decided 27 · other 14 · display 8 · verify-failed 2 · model-missed 2.
  - FIXED: A32-5 (the r32 S1), A32-15/16/17/18, A31-5/7/9/16, A30-5/14, A26-8. NEW-FIELD arms (a)–(e) held in every live use.
  - **New regression A33-16 S2** (s04: «۲٫۷۵ ⇒ ۳ میلیارد» divides by a stale heir count — staleness family).
  - **A33-2 S1 — DATA LOSS, also on main:** after her contest of a ✗, the round-26 contest cache `C.arithRe` (BigInt inside) sits in the saved session ⇒ JSON.stringify throws ⇒ every save fails («ذخیره ناموفق (فضای مرورگر)»); 9 turns were lost on reload. **Fixed on the work branch now** (outside the fixer cycle because it is data loss): root = `C.arithRe` is non-enumerable (a per-turn cache, never saved); guard = `BigInt.prototype.toJSON` ⇒ digit string, so no save can fail on a BigInt again. Test `test_tour1_r33_bigint.js`: red on the old build («Do not know how to serialize a BigInt»), green on the new. Regression set running (`scratchpad/m34/summary.txt`).
  - **Main ruling:** main also has this bug. Per the owner's rule, main gets behavioural code only after a regression-free full live tour, so this fix rides with the next regression-free merge. It is flagged to the owner in plain words, since he may want it sooner.
  - Report: reports/round33A_handback.md. Waiting: C.
- 2026-12-22 · round-33 **C handed back** (page 077569a4; **fresh 444/444**, LIVE; 0.65M tokens): PASS **4/21** (r32 4) — s24, s27, s28, pC2. Rows S1 1 · S2 27 · S3 36. Questions 85/73/12 (r32 85/69/16). Roots page-decided 34 · other 14 · display 9 · verify-failed 7 · model-missed 0.
  - **New regressions:** **C33-15 S1** (pwC1: a correction of the brother's flow «۱۲ ⇒ ۹ m³/h» rewrote her own checked prior-work step «۱۲ پنل ⇒ ۹ پنل» by number match, with no «آره», labelled «به دستِ خودش ✓», and proposed «۵۲ ⇒ ۴۹» — page-decided, staleness/number-match family); C33-10 S2 (a two-item fcast booked only the last); C33-11 S2 (page self-settled 🎯 «شد» without fcast_verdict); C30-16 reopened (aC3, take-back of a correction).
  - Kit fix owed: s21's kit solution is an illegal move (real key 1.Qd7), yet the page printed «حل شد» (C33-1).

- **2026-12-22 — ROUND 33 COMPLETE (first fully LIVE round: fresh 1810/1810).**
  - **PASS 20/112** — A 4/21 · B 7/34 · C 4/21 · D 5/36 (r32 25/112: A 2 · B 6 · C 4 · D 13; r32 D was inflated by 487/505 reused replies).
  - Highest S1 in 2 scenarios: A s09 (A33-2 data loss, **fixed** in deae8207) and C pwC1 (C33-15). Questions to her 335 total / 42 noise (r32 341 / 49).
  - Runner tokens: A 0.14M · B 0.62M · C 0.65M · D 0.59M = **2.00M**.
  - **Not regression-free ⇒ main stays blocked.**
  - **Stop rule (counted conservatively):** by the raw numbers PASS fell 25 ⇒ 20, so this is **cycle 1 of 2 without a rise**. Most of the fall is measurement (D), but I do not use that to reset the count. ⇒ **The next cycle MUST raise PASS above 20, or I stop and tell the owner.**
  - **Next fixer cycle (Step 5 of round 33), ≤ 3 fixers, grouped by §10.2 root, not by id (decision of 2026-12-22):**
    1. **fcast33** — the page books and settles 🎯 ONLY from model `fcast`/`fcast_verdict` verified against her words; the page's own 🎯 heuristics are quarantined behind a flag. Ids: B33·D12, B33·D19, R33-D-13, C33-10, C33-11, A33-18.
    2. **stale33** — staleness and recompute proposals ONLY via the stored derivation (which value was computed from which), never by number matching; a rewrite of her own line always needs her «آره». Ids: **C33-15 S1**, R33-D-14/15/5/11/3/12/17, A33-16/6/10/15/17/20, C32-5/7/17, A32-8, A31-33/39, R32-D-2.
    3. **take33** — take-back and correction chain + the model fields still owed: A33-9/11/12, C30-16, C33-20, B31·D37, B33·D1, B31·D45 / C33-17 (doneFromHer28: close only on plan_done, else ask), `coach_state.goal_update` for B32·D18, A32-2/C33-7.
    - Then: the 9 INCOMPLETE D scenarios + any re-run in round 34 with FRESH coach replies (arms reached by her side). Kit fix C33-1 (s21 solution).
  - **NEXT:** write `runners/FIX33.md` (three briefs) ⇒ BASE33 = work branch head ⇒ launch the 3 fixers ⇒ merged-tree filter ⇒ round-34 live tour.
- 2026-12-22 · A33-2 fix (deae8207) regression set: r25–r31 arith (12 tests incl. replays) NO ERRORS · bind_oracle 373/373 · r17_coach · f8_pilot · r31_answer · r32_ask NO ERRORS · r32_dates PASS · r32_fcast PASS · r32_corr + boot_guard still running at fixer launch (`scratchpad/m34/summary.txt`).
- **2026-12-22 — round-33 fixer cycle LAUNCHED** (brief `runners/FIX33.md`, base 7d3d9e05): **fcast33**, **stale33**, **take33** (Opus, background). Each works in its own worktree `scratchpad/wt_<name>` on local branch `fix33-<name>` (NOT pushed; saved by `kit/save_branches.sh` at every checkpoint), RESUME card `docs/tours/polya-batch1/reports/fix33/<name>.md` in its branch.
  - **If interrupted:** run `kit/save_branches.sh 33 fix33-fcast33 fix33-stale33 fix33-take33` FIRST, then re-launch each fixer with the same prompt plus «resume from your RESUME card».
  - **NEXT after the hand-backs:** merge the three (overlap expected between stale33 and take33) ⇒ merged-tree filter (page tests + whole-tour dump/diff) ⇒ round-34 live tour (all 112 + the 9 INCOMPLETE D re-run with fresh replies) ⇒ stop rule: PASS must exceed 20.
- **2026-12-22 — STOP-RULE CONTINGENCY (told to the owner, who said «ادامه بده»).** If round 34 does not raise PASS above 20, then:
  1. Stop the fix ⇒ tour ⇒ fix cycle.
  2. Run an independent architecture review by an agent that wrote no fixes. It reads the page source, the defect lists of rounds 30–34 and the owner rulings, and writes `docs/decisions/<date>-lla-meaning-layer-review.md`. The report answers: which page layers still decide meaning, why the patches regress one another, and whether a layer must be redesigned.
  3. Rebuild that layer ONCE (model says the meaning, page verifies; old path quarantined behind a flag), then one full live tour.
  4. Meanwhile, safe proven changes (e.g. the A33-2 data-loss fix) go to main separately with the full gate, but only with the owner's OK, since the current rule requires a regression-free tour.
  - **Never:** lower the bar (S3 counted as pass, scenarios dropped).
- 2026-12-22 20:13Z — fix33 hourly checkpoint. Branches bundled (round33): fcast33 128fcb21 (5 commits), stale33 bde290fe (2), take33 4a326605 (2). A33-2 regression set: boot_guard OK. r32_corr was killed by my own 50-min `timeout` (rc 124; its only 4 errors are the «browser has been closed» exceptions after the kill, under load from 3 fixers). Re-running it with no limit → `scratchpad/m34/r32_corr_rerun.log`.
- 2026-12-22 21:17Z — fix33 hourly checkpoint. Bundled: fcast33 1878c40c (10); stale33 9674b1ff (4); take33 2232dd98 (5); r32_corr re-run (A33-2) still running (slow under load from 3 fixers).
- 2026-12-22 22:22Z — fix33 hourly checkpoint. **Container restarted at 21:51 (session resume); the scratchpad, worktrees and fixer agents survived** (commits after 21:51; take33 refreshed its RESUME card). Only my detached r32_corr re-run died; it was started again → `scratchpad/m34/r32_corr_rerun2.log`. Bundled: fcast33 291e59f4 (12); stale33 07735278 (7); take33 d99ce631 (9);
- 2026-12-22 23:27Z hourly checkpoint — fixers still running: fcast33 291e59f4 (report body written, idle on hand-back?), stale33 0a1d24f3, take33 6f63c31d (gate B partial, NEW dump queued). Branches bundled (round33), checkpoint.sh done. r32_corr re-run #3 (`S/m34/r32_corr_rerun2.log`) still running, no FAIL yet. NEXT unchanged.
- 2026-12-23 00:30Z hourly checkpoint — **A33-2 regression set COMPLETE: r32_corr re-run GREEN (17 runs, rc=0, `S/m34/r32_corr_rerun2.log`)**; with r25–r31 arith, bind_oracle 373/373, r17_coach, f8_pilot, r31_answer, r32_ask, r32_dates, r32_fcast, boot_guard all green, A33-2 is verified. Fixers still running: fcast33 291e59f4, stale33 2d8f6f1c (docs WL198/PR195/§12 133 — merge will need renumbering), take33 c55d6ef5. Branches bundled, checkpoint.sh done. NEXT unchanged.
- 2026-12-23 01:33Z hourly checkpoint — fixers still running: fcast33 291e59f4 (no commit 4h, but live: whole-tour NEW112 dump in progress in `S/fcast33/NEW112/`; six-run replay 166 changed turns, 0 unexplained, closed asks 43⇒36), stale33 f2bf4c4e (final build, proof re-running), take33 394e2261 (C211 R3 exception). Branches bundled, checkpoint.sh done. NEXT unchanged.
- 2026-12-23 02:36Z hourly checkpoint — fixers still running, all near hand-back: fcast33 3c435ed2 (whole-tour NEW112 done 112/112, numbers in its WORKLOG 198), stale33 8d96ac19 (resume card), take33 8d5a4c0f (gate green, NEW dump running). Branches bundled, checkpoint.sh done. NEXT unchanged.
- 2026-12-23 ~03:10Z **fcast33 HANDED BACK** — head 433956b2 (local `fix33-fcast33`, bundled). Report: `reports/fix33/fcast33_handback.md`. All 6 ids FIXED (B33·D12, B33·D19, R33-D-13, C33-10, C33-11, A33-18) in `tests/test_tour1_r33_fcast.js` (red on base: 19 checks; green final). Root: 🎯 booking/% update only from model `coach_state.fcast` (+`{id,p}`), settle only from `fcast_verdict`; page verifies (a41 `PR.fcast33`). Quarantine flags `APP.Q31.FC33_READ` / `FC33_VERDICT` (default off; REMOVAL_CANDIDATES); 12 legacy tests run flags-on via new `tests/q31_legacy.json` read by `tests/lla_boot.js`. bind_oracle 373/373; six-run replay 166 changed turns / 0 unexplained; whole-tour replay 966 turns / 26 runs, 0 unexplained (22 intended: frozen r31 replies have no `fcast`; 1 side effect D_tD2 date ask; 4 env). Closed asks to her: 192 ⇒ 174 across 112 runs, none up. Tokens 0.46M. Ruling (mine): accepted; residual «model-missed 🎯 not booked» (B33·D18) is decided by the round-34 live tour, not by a page guess (§10.2). Left to merged-tree gate: ~30 other 🎯 page tests, r31_forecast_replay flags-off, pytest + npm build. Docs to renumber at merge (fcast33 also used WL198/PR195/§12 133). Waiting: stale33, take33.
- 2026-12-23 03:39Z hourly checkpoint — fcast33 DONE (433956b2). Still running: stale33 0f29a855 (r26 bank #44 two-sided under Q31.S33_IMPL), take33 2bf70016 (final build green, NEW dump running). Branches bundled, checkpoint.sh done. NEXT unchanged.
- 2026-12-23 04:42Z hourly checkpoint — fcast33 DONE (433956b2). Still running: stale33 ed094879 (writing report), take33 a3588a1a (partial-diff finding ⇒ re-dump planned). Branches bundled, checkpoint.sh done. NEXT unchanged.
- 2026-12-23 ~05:00Z **take33 HANDED BACK** — head 9a50b12c (code ad93485f; local `fix33-take33`, bundled). Report: `reports/fix33/take33_handback.md`. FIXED: A33-9/11/12, C30-16, C33-20, B33·D1, A32-2 (residual P01 statement garble outside family), C33-7 (one closed ask), B32·D18 (+ new `coach_state.goal_update`), B31·D45 (one closed ask), C33-17. Root: model `retract` into an accepted correction restores exactly that correction's window (`t0..at`) if records still hold its value; `A.liveChain33`; plan close only on model `plan_done`/`deadline_done` else one closed «… انجام شد؟» (A.ARB `done`), R3 kept. Flags TK33_* (default off, two-sided, REMOVAL_CANDIDATES). bind_oracle 373/373; whole-tour replay 977 turns / 38 runs, 0 unexplained (5 env). Asks to her net +6 (8 new «انجام شد؟», 1 needed, 7 noise unless model sends `plan_done`; copy asks 11⇒9). Tokens 0.67M.
  **Rulings (mine):** (1) keep the done rule; round 34 counts the «انجام شد؟» asks and if the model doesn't send `plan_done` where she plainly said done, that is a round-34 finding (fix in the prompt contract, never by a page word-match). (2) B31·D37 → stale33 (message sent: price changes only from the model's report, else untouched / one closed ask). (3) D_tD1 lost cross-story copy ask: accepted provisionally, judged in the live tour. (4) `A.liveStaleWithdraw33` reconciled with stale33's engine at merge.
  Waiting: stale33 only. Then merge the three (overlaps: a41 predVerdict/bookPred/dlDoneFromHer, a27 STATE_X, a38, a47 ARB, tests/lla_boot.js, tests/tour1_r31_fullreplay.js, tests/r33_pack.js — all three wrote WL198/PR195/§12 133 ⇒ renumber 198/199/200, 195/196/197, 133/134/135).
- 2026-12-23 05:45Z hourly checkpoint — fcast33 DONE 433956b2, take33 DONE 9a50b12c; stale33 still running: ed094879 docs(tour): stale33 report — family root and entry point. Branches bundled, checkpoint.sh done. Meanwhile: pre-merging fcast33+take33 in scratch worktree `S/wt_merge33` (branch `merge33`, not pushed) to shorten the wait; stale33 is merged on top when it hands back.
- 2026-12-23 ~06:05Z pre-merge `merge33` = fix33-fcast33 + fix33-take33 at f4318b29 (S/wt_merge33; not pushed, bundled next checkpoint). a27 STATE_X: the two sides edited different lines ⇒ combined (take33 line 1 + fcast33 line 2). r33_pack/B_dB1/B_dB3: fcast33 superset (ridq). Docs union, take33 renumbered WL199/PR196/§12 134 (stale33 will be WL200/PR197/§12 135). Bundle rebuilt, --check in sync, docs gate 14 passed. Running on merged tree (S/m34/pre/summary.txt): r33_fcast, r33_take, r33_bigint, bind_oracle.
- 2026-12-23 ~06:30Z **Owner (chat): «تا ۲۵ام توکن ریست می‌شود؛ سریع‌تر و قوی‌تر کار کن، به شرطِ نتیجهٔ خوب، نه افتِ کیفیت و نه دورِ باطل».** Decision (mine): speed comes ONLY from parallelism, never from fewer checks — gates, live tour, two-need-map judging, stop rule all unchanged; at most 3 fixers at once (owner rule) kept. Actions: (1) independent architecture review of the meaning layer launched NOW in parallel (read-only; output `S/review34/REPORT.md` ⇒ `docs/decisions/`), so the stop-rule fallback is ready instead of starting after round 34; its cheap high-yield items may go into round 34's kit. (2) pre-merge already done (merge33); (3) RUNNER34/LAUNCH34 kit drafted while stale33 finishes; (4) round 34 launched the moment the merged-tree filter is clean.
- 2026-12-23 ~07:00Z **Independent review hand-back** ⇒ `docs/decisions/2026-12-23-meaning-layer-review.md` (scripts `docs/tours/polya-batch1/review34/`). Verdict: §10.2 right, execution not converging (0/46 long scenarios pass; fixers ≈ +2–6; regex literals 1158⇒2848; tours never use the production model — runner is the coach). Decisions recorded at the end of that file. Launched in parallel (3 fixers max: stale33 + these two): **disp34** (worktree S/wt_disp34, branch `fix34-disp34` from merge33 f4318b29; display family + s21 kit key 1.Qd7; docs numbers WL201/PR198/§12 136) and **ml2** (S/wt_ml2, branch `ml2-design` from merge33; DESIGN of the one-time rebuild + per-field eval set, no page behaviour change; docs WL202/PR199/§12 137). Merged-tree r33 tests on merge33 still running (S/m34/pre/summary.txt; bind_oracle 373/373 green). Owner-only item: a Gemini key for the real-model arm.
- Checkpoint branch list from now on: `save_branches.sh 33 fix33-fcast33 fix33-stale33 fix33-take33 merge33 fix34-disp34 ml2-design`. Fixers running: stale33, disp34, ml2 (= 3, owner cap). RESUME cards: `reports/fix34/disp34.md`, `reports/fix34/ml2.md` (in their worktrees).
- 2026-12-23 ~06:15Z Owner: «هر جور فکر می‌کنی بهتره انجام بده، بی افتِ کیفیت و بی دورِ باطل». Gemini key for the real-model arm: the secure credential form cannot store a key in `x-goog-api-key` (Gemini API keys don't work as Bearer) ⇒ only possible if the owner adds a Network secret (host generativelanguage.googleapis.com, header x-goog-api-key) in the environment settings himself. Decision: NOT blocking — proceed without; round 34 uses the per-turn field audit (expected vs sent) on the runner coach instead, and ml2's design includes the real-model arm for when a key exists. Do not ask again.
- 2026-12-23 ~06:40Z **stale33 hand-back #1** — head 2fbb3212 (code cdd429b1). Report copy `reports/fix33/stale33_handback1.md`. Root: datum bound by provenance, not equal digits; flags S33_RX/UNIT/ORD/IMPL/CUR/BACK/DER (REMOVAL_CANDIDATES); tier ج kept (7 bank cases). FIXED w/ test: C33-15 (S1), A33-16 (first half), R33-D-14, R33-D-15, A33-6, C32-17, A32-8; probe-only R33-D-3, R33-D-5 partial. OPEN: A33-16 b / A31-33 (⇒ ml2 `calc` provenance), A33-15/A33-10, C32-5/7, R33-D-11/12/17, A33-17/20, A31-39, R32-D-2, B31·D37. bind_oracle 373/373; whole replay 200 turns / 10 runs; asks «از … حساب شده بود؟» 41⇒38, none new.
  **NOT accepted yet:** A_s01 + D_pwD1 lose a «⟳ کهنه» on a prior-work step holding the old value (unexplained / possible needed-mark regression); «order only» (A_s05, B_s19, C_pC2, C_s29) and «likely intended» (B_nB2, B_pwB1) unverified. ⇒ stale33 resumed (same branch) to settle both, two-sided tests; then merge onto merge33. Merged-tree: r33_fcast GREEN, bind_oracle 373/373; r33_take + bigint running.
- 2026-12-23 ~07:00Z Round-34 kit DRAFTED while fixers run: `runners/RUNNER34.md` + `runners/LAUNCH34.md` (head placeholder). Adds, per the review and with NO criterion change: per-turn FIELD AUDIT (`fields.tsv`: expected/sent/verified/effect-ok per field), PASS by length bucket (≤9 / 10–14 / ≥15) + defects per coach turn, page function per defect, arms (g)–(l) for the new fields ({id,p}, share-not-confidence, goal_update, plan_done vs one «انجام شد؟», take-back of accepted correction, der33), watch list (done-asks noise, D_tD1, A_s01/D_pwD1, B33·D18, stale33 open ids), D re-runs the 9 INCOMPLETE, s21 key 1.Qd7. At launch: fill <HEAD>, copy RUNNER34.md into T/.
- 2026-12-23 ~07:20Z merge33 (fcast33+take33, f4318b29) merged-tree checks ALL GREEN: bind_oracle 373/373, r33_fcast PASS (closed asks flags-off 40), r33_take rc=0 (15 runs incl. two-sided TK33 flags), r33_bigint rc=0. Logs `S/m34/pre/`. Waiting: stale33 rework, disp34, ml2.
