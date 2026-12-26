# Round-37 REBUILD cycle — rebuild the three defect-heavy page parts as whole units (worker brief)

**Why (reports/round36_stop.md):** round 36 gave 25/118 (r35 26/116, r34 26/112). Defects per coach turn stay ≈ 0.14–0.18; each round fixes ≈ 20 ids
and about as many new ones appear in paths not reached before. Owner decision 2026-12-26: rebuild the three faulty parts at the root and get the
tour passing end to end. The bar never drops. Owner standing decisions unchanged: the paid Gemini judge key stays; no family moves to the ML2 line.

Read first: runners/FIX33.md, FIX35.md, FIX36.md (method, ownership, quarantine, red-first, fixtures, RESUME card, hand-back), reports/round36_stop.md,
reports/round36{A,B,C,D}_handback.md, reports/fix36/*.md, apps/learning-architecture/AGENTS.md. §10.2 still binds: meaning comes from a model-reported,
verified field or a provenance link the page already recorded; the page verifies, and asks ONE closed question only when an irreversible effect is
uncertain; never meaning from her words by regex or digit equality.

## What «rebuild as a unit» means (all three families)
1. **Inventory:** collect EVERY defect instance of your family from findings/round31..36{A,B,C,D}/*.md and the round 31–36 hand-backs (id, sid, p, what she
   needed, page function). Put it in `reports/rebuild37/<name>_inventory.md` with counts per round. This is your family's defect corpus.
2. **Spec:** write the family's contract in `reports/rebuild37/<name>_spec.md` — inputs (model fields + recorded provenance only), the states, every decision
   and its single owner function, what she sees (lines/asks) for each case, and which existing functions it replaces. One decision = one place.
3. **Replay suite:** `tests/test_tour1_r37_<name>.js` drives the page over the recorded turns of every inventoried instance (pack what you need into
   `tests/fixtures/r37_<name>/`, reading T/round3{1..6}X/<sid>/ and existing fixtures) plus ≥ the same number of look-alike turns that pass today.
   Each turn's expected page behaviour comes from the finding's stated need, not from today's output. Red-first on the current build.
4. **Rebuild** the family into ONE module (new file `a5x_<name>.js` in src/app, built by build.py), called from the old call sites. The old paths stay
   behind one flag `RB37_<NAME>_OLD` (set ⇒ old behaviour), listed in docs/overhaul/REMOVAL_CANDIDATES.md (quarantine, never delete).
5. **Targets (hand-back must show each):**
   - every round-35/36 main-blocking regression of your family FIXED with proof (list below);
   - on your replay suite: remaining defect instances ≤ ⅓ of the current build's, 0 look-alikes broken;
   - every id FIXED in rounds 35–36 stays fixed (re-check in your suite);
   - full r31 replay `tests/tour1_r31_fullreplay.js` (base = work-branch build incl. docs/supervisor/ownership.json) with every changed turn attributed,
     0 unexplained, 0 defective;
   - closed questions to her (S/m36/qcount.js method) not up unless each added ask is needed by her need map.
6. Commit/push your branch after every green step; card `reports/rebuild37/<name>.md` with ▶ RESUME after every step.

## Families
**engine37 — stale / retract / correction / take-back / proposal engine** (a27 retract*, a45 ledger, a46 arith recompute, take36 paths)
- Blocking: A36-4 (s06 p15 take-back of a pending correction rewrites her line), A35-4 s05 p28 («۸۰ دقیقه» ⇒ «چیزی ثبت نشده بود»), R35-D-10 (dp2 p9–10 minutes
  not converted: 200 ⇒ 20 for 1 min, right 1200), B36·D5 (re-send with exact quote refused again), B36·D4 (retract rests [] marks unrelated results; key «ans»
  withdraws another result's mind event), A36-5 (ledger keeps a step computed from the old value as «✓ همه درست»), C s23 proposals (۳٫۳۳ vs ۳٫۷۵; a datum
  proposed as result).
- Also: W2/W3 stale-engine wrong dependencies (C29-10 area-scaled «۱۲ ⇒ ۱۸ …», oA1 «۴۵ ⇒ ۵۴», s06 «۵۶ ⇒ ۴۹»), C28-14 stale base label, R35-D-30 («۵ میلیونه»),
  R33-D-5 (a given marked stale), R32-D-10, R36-D-28 (two inconsistent recomputations), A36-1, B36·D9 / arith «۱۱ تا ۶».
**date37 — date / plan / recurring / deadline reader** (a41 date-answer reader, PR.occDone36 / rollItem36, a33 dates, plan_done, deadline_done)
- Blocking: B35·D2 (lone «آره» to a date ask books nothing + noise ask), R36-D-22 («آره آخر آبان یادم بنداز» moved ANOTHER plan), A36-3 (unneeded
  «همان … بود؟» back, M36_SHOWN old path).
- Also: R36-D-1 (one unanswered «روزش گذشت» ⇒ confirmed plans leave the open list; «هیچی یادم نره»), R36-D-3 («یک روز در میان» ⇒ one-off), B36·D3 (6-monthly
  occurrence skipped), B36·D2 (pending «هر دوشنبه» ask did not roll), B36·D1 (deadline_done no effect/no line), C36-6 (weekly plan no date ask), C36-8 (monthly
  next on the 4th not the 1st + extra row), D31-27, C33-17, the «next-session» first occurrence (tD4/s34).
**dossier37 — 📜 dossier rows, labels, binding of records to problem/tool, stage bar** (a40 dossier, a38 kanoon rows, a45 importChat/prob filing, 🧭 route)
- Blocking: C31-45 (s25 p18–22: prob sent but the chat problem stays the focus).
- Also: A36-2 (correction rows labelled «شرط به حرفِ خودت», values cut), A35-1, A34-28 (calc/check filed under the job problem), B32·D13, B34·D18 (labels),
  C36-5 (tool binding depends on the step title), B36·D8 (🧭 «مقصد» = her meta-question), B27·D14, B36·D7 (register rewrites «تو» inside her quote),
  C34-16 (10-item plan-id cap in the prompt), superseded rows in «امروز».
If an id turns out to belong to another family, hand it over in your hand-back with the root; never leave it unowned.

## Base, branches, numbers
- Base: work branch head `claude/life-program-flow-diagram-q37jvr` (code ceb2d851). Worktree `S/wt_<name>`, branch `rb37-<name>`; push only it; never force-push.
  S = /tmp/claude-0/s/967059300564/scratchpad, T = S/tour1_polya. Never build or run in /home/user/Lifemanager.
- Shared files (a27/a41/a45) are touched by more than one family: keep your logic in your new module and change call sites minimally, so the merge is small.
- Docs numbers (renumbered at merge): engine37 WL211 / PR208 / §12 146; date37 212 / 209 / 147; dossier37 213 / 210 / 148.
- Commits `type(scope): summary`, no trailers, no model ids; no e-mail address anywhere; kill only your own PIDs; df first (floor 3 GB); code comments English.
- Real model calls only if your suite needs a model-dependent turn: gemini-3.5-flash via the proxy, dummy header `proxy-injects-the-key`, never read/echo/write the key; report real tokens.
- Do NOT run the live tour.

## Gates
FIX35/FIX36 gates + your suite red-first ⇒ green per the targets above; r35/r36 tests (r35_*, test_tour1_r36_fix36b, …) stay green; pass-B page-test set
(as fix36b: 65 + new) green; build.py + --check in sync; docs gate (tests/test_learning_architecture_handbook.py + tests/test_supervisor_ownership.py) 14 passed.

## Hand-back
Head commit; inventory counts; per-id table FIXED / OPEN (why) / HANDED-OVER (to whom, root); suite numbers before ⇒ after (instances, look-alikes);
full-replay classes (0 unexplained); question counts; flags; what was not run; open ruling requests.
