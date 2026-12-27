# Tour batch 1 (Pólya) — ROUND 37 = FULL LIVE TOUR after the REBUILD37 families

Read the earlier briefs first: RUNNER.md through RUNNER36.md, including all ADDENDA. This file overrides them.

**Status: DRAFT** (2026-12-27). It becomes FINAL once merge37 + FILTER37 pass. The page commit and bundle are filled in then.

**Page:** work branch head **<merge37 commit>** (bundle <lla.….js>). The page combines four inputs:
- round-36 page ceb2d851;
- **engine37** (`a50_engine37.js`, `APP.E37`, flag `RB37_ENGINE37_OLD`);
- **date37 + date37b** (`a50_date37.js`, `APP.D37`, flag `RB37_DATE37_OLD`);
- **dossier37 + 37b + 37c** (`a52_dossier37.js`, `APP.DS37`, flag `RB37_DOSSIER37_OLD`).

All rebuilt paths are ON.

## Why this round
The owner decided on 26 Dec 2026: rebuild the three faulty parts and get the tour working end to end. Report to him when the rebuilt tour passes a full run.
- Round 36 gave 25/118, against 26/116 in round 35. The stop rule fired (`reports/round36_stop.md`).
- Round 37 is the first live test of the rebuild. It must show:
  - (a) strictly more PASS than round 36's **25**;
  - (b) defects per turn clearly below round 36's ≈0.14–0.18;
  - (c) every round-36 id that a rebuilder marked FIXED shows FIXED live;
  - (d) no new regression.

  Any regression blocks main.

**No criterion changes. The bar does not drop.** Concern about speed or token cost must NEVER make you judge more leniently.

## Page
- Use the work branch `claude/life-program-flow-diagram-q37jvr` at the commit above; NOT main.
- `python apps/learning-architecture/build.py --check` must say «in sync». Rebuild dist with build.py. On failure, STOP and report.
- Do NOT edit, commit or push.
- ML2 flags stay off.

## What changed since round 36 (read in full)
- **The rebuild:** `runners/REBUILD37.md`, and in `reports/rebuild37/`: `engine37*.md`, `date37*.md`, `dossier37*.md` and every `ruling_*.md`.
- **The merge:** the merge37 card and `merge37_filter.md`, including its watch items.

New model-contract fields in «# گزارشِ وضع»:
- **per-item `prob`:** `coach_state.probs {…}`, or `prob` inside plan/step/result.
- **`prob:"new"` + `new_prob {title, quote}`:** opens a problem only with the model's title and her own verified words.
- **`sys_fit.tool` / `sys_done.tool`:** must name a tool the page showed.
- **`fcast[].when`:** her own day words, verified against her message (date37b).

## Kit
- Copy your group's round-36 her side from `T/round36X/<sid>/` into `T/round37X/<sid>/`, then re-run LIVE with FRESH coach replies.
- s21 uses `kit/latest/C/s21`.
- **Group D uses `kit/round37/D/tools/run37.js`.** Its `queue.sh` must use round37D and run37.js, and its cmp*.py must compare round36D ⇒ round37D.
- Mark copied steps «from r36 kit» and new steps «new».

## REQUIRED THIS ROUND
Everything in RUNNER31–36 still applies: T1–T38, C201, arithmetic exactness, depth §7, two need maps §9, parts §12, ages §14, prerequisites §15–16, LIVE MEANS LIVE, fields.tsv, length buckets, page function per defect, arms F8, and (a)–(t). In addition:

1. **Per round-36 defect id of your group:** mark it `FIXED | STILL | CHANGED (how) | REOPENED-BY-QUARANTINE`, with p<N>. Check above all the ids the rebuild reports list as FIXED, and the ones they list as OPEN.
2. **NEW REGRESSIONS:** list every behaviour that is worse than in your round-36 run, with p<N>. Any one blocks main.
3. **Arms (u)–(x), at least once per group:**
   - **(u)** One message with two items for two different problems: each item is filed under its own problem (per-item prob, oA1 p16).
   - **(v)** A brand-new problem she raises in passing: it opens with her own words, and with no question if it is clear.
   - **(w)** A two-tool tie, then her take-back or done naming one tool: it binds to that tool with no «کدام؟».
   - **(x)** A forecast stated beside «تا پس‌فردا …»: the 🎯 gets that day.
4. **WATCH:**
   - the FILTER37 watch items;
   - engine E11 (her clitic dropped from a reported value: is the value still hers?);
   - date «unanswered is not closed» rows;
   - the «موعد» label on 📜 rows;
   - confirmed plans beyond 10;
   - the two oA1 meeting / A34-15 cases.
5. **QUESTIONS COUNT** (total, needed, noise), compared with round 36.
6. **Hand-back:** as in RUNNER36, with every comparison against round 36.

## Output, isolation, final message
As in RUNNER36, with 36 ⇒ 37 everywhere:
- folders: `T/round37X/…`;
- hand-back: `T/reports/round37X_handback.md`;
- e-mail subject: «🧭 پولیا · دورِ ۳۷ · …»;
- same ports and PID rules (`T/round37X/pids.txt`).
