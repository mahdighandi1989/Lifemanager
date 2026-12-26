# Tour batch 1 (Pólya) — ROUND 36 = CHECKPOINT FULL LIVE TOUR after the round-36 fixers

Read the earlier briefs first: RUNNER.md through RUNNER35.md, including all ADDENDA. This file overrides them.

**Status: FINAL** (2026-12-26). FILTER36 passed (0 UNEXPLAINED, 0 defective INTERACTION); its 3 defects + W1 fixed by fix36b and merged.

**Page:** work branch head **ceb2d851** (bundle lla.3d7ac27037.js) = merge36 (bind36 + date36 + take36, bank rulings M36_SHOWN / M36_R3, take36 items
M36_RETRY / M36_PSTMT) + fix36b (FX36_RETRY / FX36_LEDGER / FX36_REVB / FX36_PDONE, all fixes ON), merged into the work branch. Closed questions on the frozen r31 replies: 256 ⇒ 257 (filter verdict in
`reports/fix36/merge36_filter.md`).

## Why this round
Checkpoint for the round-36 fixer families and the gate before main.
**Stop rule (owner 2026-12-20):** round 35 gave 26/116 (round 34 26/112) — one cycle without a rise. Round 36 must have strictly more than
**26** PASS, or the coordinator stops and tells the owner. **Main is blocked** by the round-35 regressions; every one must show FIXED, with
no new regression, before main moves.
**No criterion changes. The bar does not drop.** Concern about speed or token cost must NEVER make you judge more leniently.

## Page
Work branch `claude/life-program-flow-diagram-q37jvr` at the commit above; NOT main. `python apps/learning-architecture/build.py --check`
«in sync»; rebuild dist with build.py; on failure STOP and report. Do NOT edit, commit or push. ML2 flags stay off.

## What changed since round 35 (read in full)
`reports/fix36/{bind36,date36,take36}_handback.md`, `reports/fix36/rulings36.md`, `reports/fix36/merge36.md`, `reports/fix36/merge36_filter.md` (incl. its watch items), `reports/fix36/fix36b.md`.
fix36b items: **D1** a re-send turn with a second correction now lands both (C_pwC1 p29–30: ۱۰۰ ⇒ ۲۱۰, never 180); a refused item beside a landed one gets one plain «اصلاحِ «…» انجام نشد» line. **D2** a landed re-send marks the «کارِ پیشینِ تو» ledger stale as the direct path does. **D3** a review answer (ph b) is credited when the page itself recorded review content from that message (A_tA1 «بازنگری» back to ۸۰٪; 108 more such answers in B/C/D aB*, aC1, aD1, dp1 are now credited — WATCH that each is a real review answer). **W1** a plan_done with an unknown id takes the old path (A_oA1 t63: seen «امروز» row closes with ✓ in her words). Closed questions on frozen replies 257 ⇒ 257.
New model-contract fields in «# گزارشِ وضع»: `coach_state.prob` (which problem the turn belongs to; `"new"` is NOT yet accepted) and
`coach_state.plan.every {unit,n,quote}` (recurring plans).

## Kit
Copy your group's round-35 her side from `T/round35X/<sid>/` into `T/round36X/<sid>/` and re-run LIVE with FRESH coach replies; s21 uses
`kit/latest/C/s21`. **Group D uses `kit/round36/D/tools/run36.js`** (round-35 harness + the bind36 pid patch; R35-D-2 was the harness);
its `queue.sh` must call run36.js. Mark copied steps «from r35 kit», new steps «new».

## REQUIRED THIS ROUND
Everything in RUNNER31–35 still applies (T1–T38, C201, arithmetic exactness, depth §7, two need maps §9, parts §12, ages §14, prerequisites
§15–16, LIVE MEANS LIVE, fields.tsv, length buckets, page function per defect, arms F8, (a)–(p)). Additionally:
1. **Per round-35 defect id of your group:** `FIXED | STILL | CHANGED (how) | REOPENED-BY-QUARANTINE`, with p<N>. Must-check regressions:
   - **A:** A35-4 (both forms), A35-2, plus every A35 id in `reports/round35A_handback.md`.
   - **B:** B35·D2, B33·D21, B35·D1, B35·D3.
   - **C:** C35-9, C35-5, C31-45, C35-10, C33-17.
   - **D:** R35-D-2 (now with run36.js), R35-D-1, R34-D-15/dB3.
2. **NEW REGRESSIONS:** every behaviour worse than in your round-35 run, with p<N>. Any one blocks main.
3. **Arms (q)–(t), at least once per group:**
   - **(q)** A turn for an earlier problem while a newer one is open: the coach's `prob` files it under the right problem (arm m again, now built).
   - **(r)** A recurring plan («هر دوشنبه», «یک روز در میان»): `plan.every` keeps the rule; the next occurrence and the «روزش گذشت» row are right.
   - **(s)** A take-back refused for a reason, then her re-send with the fix: lands with no question (M36_RETRY).
   - **(t)** A «روزش گذشت — انجام شد؟» row she has seen, then her next message: counts as asked, no second ask (M36_R3).
4. **WATCH:** the FILTER36 watch items; the stale-engine recomputation proposal in the C35-10 re-send («۱۰۰ ⇒ ۱۸۰»); A_s03 «همان … بود؟» ask
   (back by ruling a — is it needed?); C_s22 «کدام روز؟» (date36); A35-6 (`sys_fit undo`, still open); dB3.
5. **QUESTIONS COUNT** (total, needed, noise) «vs round 35».
6. **Hand-back:** as RUNNER35, every comparison «vs round 35».

## Output, isolation, final message
As RUNNER35, with 35 ⇒ 36 everywhere: folders `T/round36X/…`; hand-back `T/reports/round36X_handback.md`; e-mail subject
«🧭 پولیا · دورِ ۳۶ · …»; same ports and PID rules (`T/round36X/pids.txt`).
