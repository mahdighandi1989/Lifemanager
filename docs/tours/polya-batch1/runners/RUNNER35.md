# Tour batch 1 (Pólya) — ROUND 35 = CHECKPOINT FULL LIVE TOUR after the round-35 fixers

Read the earlier briefs first: RUNNER.md through RUNNER34.md, including all ADDENDA. This file overrides them.

**Status: FINAL** (2026-12-24).

**Page:** work branch head **682d62c7**. This is merge35: stale35 + take35 + bind35, plus the interaction fix M35_TBASK.
- Merged-tree filter: 0 unexplained, 0 defective interaction.
- Closed questions on the frozen r31 replies: 259 ⇒ 256.
- Full filter report: `reports/fix35/merge35_filter.md`.

## Why this round
This is the checkpoint for the round-35 fixer families, and it is also the gate before main.

**Stop rule:** round 35 must have strictly more than **26** PASS (round 34 had 26/112). Otherwise the coordinator stops and tells the owner.

**Main is blocked** by round-34 regressions. Every one of them must now show FIXED, with no new regression, before main moves.

**No criterion changes. The bar does not drop.** The owner said explicitly: concern about speed or token cost must NEVER make you judge more leniently to turn scenarios green.

## Page
Use the work branch `claude/life-program-flow-diagram-q37jvr` at 682d62c7. Do NOT use main.
- `python apps/learning-architecture/build.py --check` must say «in sync».
- Rebuild `dist/` with `build.py`.
- If either step fails, STOP and report.
- Do NOT edit, commit or push.
- No ML2 shadow: the ML2 flags stay off.

## What changed since round 34
Read in full:
- `reports/fix35/stale35_handback.md`, `take35_handback.md`, `bind35_handback.md`;
- `reports/fix35/merge35.md`;
- `reports/fix35/merge35_filter.md`, including watch items W1–W3.

Rulings already on record (STATE):
- **bind35:** the model's `prob` field carries which problem a turn belongs to (A34-28, R34-D-15). dB3 is still open.
- **take35:** a take-back the page cannot confirm is refused, not asked.
- **stale35:** a value accepted twice is deduped (R35-ACC). Judge whether that is ever wrong for her.

## Kit
Your group's round-34 kit is in `T/round34X/<sid>/`. Copy her side into `T/round35X/<sid>/` and re-run it LIVE with FRESH coach replies.
- All of RUNNER34's kit notes still hold. s21 uses `kit/latest/C/s21`.
- Mark copied steps «from r34 kit» and new steps «new».

## REQUIRED THIS ROUND
Everything in RUNNER31–34 still applies: T1–T38, C201, arithmetic exactness, depth §7, the two need maps §9, parts §12, ages §14, prerequisites §15–16, LIVE MEANS LIVE, the field audit (`fields.tsv`), length buckets, page function per defect, and arms F8, (a)–(l).

Additionally:
1. **For each round-34 defect id of your group,** write `FIXED | STILL | CHANGED (how) | REOPENED-BY-QUARANTINE`, with p<N>. The round-34 regressions are a must-check list, by group:
   - **B:** B34·D9, B34·D11, B34·D14.
   - **D:** R34-D-11, R34-D-14, R34-D-10, R34-D-13, R34-D-1.
   - **C:** C31-25, C25-8, C33-17.
   - **A:** every A34 regression in `reports/round34A_handback.md`.
2. **NEW REGRESSIONS:** every behaviour worse than in your round-34 run, with p<N>. Any one of them blocks main.
3. **Arms (m)–(p), at least once per group:**
   - **(m)** A turn that belongs to an earlier problem while a newer one is open. The coach sends `prob`, and the page files the turn under the right problem.
   - **(n)** A take-back the page cannot confirm (no accepted correction to restore). It is refused with a plain reason. No closed question, and no silent change.
   - **(o)** The same value accepted twice. Shown once, with nothing lost.
   - **(p)** Arm (k) again after the take35 / stale35 fixes. Restore is exact, and (l) proposes no number.
4. **WATCH:**
   - **W1:** A_oA1 t63–64. A clear «پنج‌شنبه رسماً جواب دادم» together with a day question: is the closed ask needed, and does her «باشه» close anything?
   - **W2:** C_s23. A datum edit next to a guess she refuted on method.
   - **W3:** C_aC3 «رفتم بانک». A wrong candidate plan is offered.
   - **R35-REC:** recurring plans.
   - **dB3.**
   - The round-34 watch list.
5. **QUESTIONS COUNT** (total, needed, noise) «vs round 34».
6. **Hand-back:** short and structured, as RUNNER34, with every «vs round 33» comparison now made «vs round 34».

## Output, isolation, final message
As RUNNER34, with 34 ⇒ 35 everywhere:
- folders `T/round35X/…`;
- hand-back `T/reports/round35X_handback.md`;
- e-mail subject «🧭 پولیا · دورِ ۳۵ · …»;
- the same ports and PID rules (`T/round35X/pids.txt`).
