# Round 36 result and STOP (coordinator, 2026-12-26)

**Round 36 (live, code ceb2d851): PASS 25 / 118.** Round 35: 26 / 116. Round 34: 26 / 112.
Second cycle in a row without a PASS rise ⇒ **stop rule (owner 2026-12-20) triggered: the tour line stops and the owner is told.** Main stays blocked.

| group | r36 PASS | r35 PASS | q total/needed/noise r36 (r35) |
|---|---|---|---|
| A | 1 / 21 | 1 | 79/65/14 (80/65/15) |
| B | 7 / 34 | 7 | 99/88/10 (94/85/8) |
| C | 3 / 21 | 6 | 82/77/5 (81/73/8) |
| D | 14 / 42 | 12 / 40 | 80/68/12 (72/65/7) |
| **all** | **25 / 118** | **26 / 116** | 340/298/41 (327/288/38) |

## Round-35 must-checks
FIXED: A35-5, A35-6, A35-8; B33·D21, B35·D1; C35-9, C35-5, C35-10; R35-D-2, R35-D-1, R34-D-15/dB3; A35-4 in s08.
STILL: A35-4 in s05 (S2); B35·D2 (S2, now worse); C31-45 (S3).

## New regressions (each blocks main)
- B35·D2 worse: lone «آره» to a date ask books nothing and now adds a noise ask (B nB1 p11).
- R35-D-10 worse: minutes not converted (D dp2 p9–10, 200 ⇒ 20 instead of 1200).
- R36-D-22: «آره آخر آبان یادم بنداز» moved ANOTHER plan (D aD2 p5–6).
- A36-3: unneeded «همان … بود؟» ask back (A s03 p17).
- A36-4: taking back a pending correction rewrites her correct line with wrong stale numbers (A s06 p15).
- Candidates to rule by replay on the r35 build: C36-5 (tool binding depends on step title), C36-6 (weekly plan no date ask), C s23 proposals.

## Why the count does not rise (numbers from the four hand-backs)
- PASS = zero defects incl. S3. Defects per coach turn stay ≈ 0.14–0.18 (A 0.18, B 0.17, C 0.14). At that rate a 15-turn scenario carries ≈ 2–3 defects;
  of 37 scenarios with ≥ 15 coach turns in A/B/C only 2 passed (A 0/12, B 1/13, C 1/12). PASS can only rise when the per-turn rate falls several-fold, not by closing ids.
- Each round FIXES many ids (r36: ≈ 20 across groups) but new ids appear at about the same rate in paths the previous round did not reach
  (recurring plans, take-back re-send, retract rests, date-answer binding).
- The same few page parts produce most defects in every group: the stale/retract/correction engine, the date/plan/recurring reader, and the 📜 dossier
  rows/labels. Root «page-decided» dominates (A 39, B 48, C 13 of S2, D 42); «model-missed» is ≈ 0 except runner slips.

## Decision (coordinator, from the owner's recorded concerns: no lowered bar, no vicious circle, real benefit)
1. The id-by-id fixer → full-tour loop stops now (stop rule). No new round-36 fixers are launched.
2. Proposed next line (needs no new bar, waits for the owner's word because the stop rule says to tell him first):
   rebuild the three defect-heavy parts as whole units, each against ALL its recorded tour turns (rounds 31–36 fixtures) as a replay suite,
   with defects-per-turn on those turns as the measured target (≥ 3× lower), before any new full live tour.
3. The ML2 forecast line is separate and still rising (3 → 4 → 7 → 9 / deep 0 → 0 → 2 → 5, its own guard not triggered); it continues:
   FCEV3 (ruling_b8), then run 5 (must beat 9 / deep 5).

## Resume card
Next step for the tour line: the owner's word on item 2. Everything from round 36 is in git: reports/round36{A,B,C,D}_handback.md,
findings/round36{A,B,C,D}/, branches/round36, STATE.md.
