# FIX31 — dates fixer hand-back (round 31)

Branch `worktree-agent-a72941f9bd351f1fd`. Setup merges: BASE31 04e8378e (already in the branch base), harness
`worktree-agent-a819e533adbd34883`, oracle 9ccfbc2a, prior `worktree-agent-a4aafc75f09c722cc`, arith `worktree-agent-a7c5de5931412636b`,
bind `worktree-agent-ac470e9b198d7f520`, then answer `worktree-agent-a07c9a47086391ac4` (025bf25a, on the coordinator's word). Doc conflicts were
resolved keeping both sides; the WORKLOG/PROGRESS numbers were made sequential only so the docs gate passes (harness 180, arith 181,
answer 182, prior 183, bind 184, supervisor 185, dates **186**; PROGRESS 177–183, dates **183**) — the coordinator renumbers at merge.
The answer merge had brought older copies of the prior/arith HANDBOOK §10 rows (differing only in a WORKLOG cite); the copies were removed.

## C220 bisects (first)
| Regression | Result | Evidence |
|---|---|---|
| A31-32 (A s07 p11, F6-115) | **Not caused by round 30.** | The frozen r31 fixture replayed on BASE30 (5c7ce364) already asks «یکشنبه ۳۰ آبان ۱۴۰۶». Round 30's run held only because the model reported no plan there (R30 fixture `r30_dates/R30A_s07.json` reply 10 has no `plan`). In round 31 the model reported `plan.when = 2026-11-21` (the past 30 Aban) and `PR.planWhen26` read her month-day as next year, which also suppressed the C93 ask of `herDates` (`it.past && it.next29` rule). |
| B31·D39 (B dB3 c15, F6-044) | **Caused by round-30 dates commit d540ae09** (`PR.herDates`, `pc30` colon-framed one-clause rule for F6-037), surfacing through `PR.datePend`, which on an ✏️ turn read every clause of the edited text as new words. | dB3 replayed on pages built from each merge-sequence commit: 5c7ce364 ✓, 75806171 ✓ (026702fc does not load: the known merge conflict fixed by 1d619cf5), 200b75bc (round-30 dates branch head) ✗, 1d619cf5 ✗, 8bcbcf9c ✗; inside the dates branch ae4f8db8 ✓, d540ae09 ✗. |

## Root causes and fixes (a41_practice.js)
- A31-32 — `PR.planWhen26`: a model-reported past date equal to the past occurrence of her month-day ⇒ `{when: ""}`; the C93 ask stays the only ask.
- B31·D39 — `PR.datePend`: on ✏️ only clauses whose text the ✏️ changed are read (`ed27.apply/unapply`).
- B30·D20 — `PR.herDates`: an act clause's weekday that disagrees with the date clause right after it ⇒ one `dis30` «کدام یکی؟» (also when the act clause itself was read, e.g. with «افتاد»).
- C211 (D31-22, C31-48, A oA1 from answer) — `lapse27`, `PR.dateAnswer`, the «امروز» renderer, `PR.dateResolve`: an unanswered ask past its day becomes in place an open undated row «روزش (…) گذشت — انجام شد؟ یا روزِ تازه؟» (`gone31`), rendered the same before any message; «انجام شد» tap; done is checked before «date» (`lapsed27`); its line is written once.
- C212 F6-031 — `putOff31`: «X رو بعداً.» with no day for X ⇒ X's booked day removed (history) and one «کدام روز؟» row. Look-alikes «… بعداً زنگ می‌زنم، همون ⟨روز⟩» and «بعداً بهت می‌گم» unchanged.
- C212 F6-050 — `clauseOk26`: «اولیش ⟨روز⟩» of a course/class named in the sentence with no other owner ⇒ asked; another owner anywhere in the sentence ⇒ nothing (D31-14 at reader level).
- C213 F6-063/F6-042 — `dayless31` (from `PR.datePend` only): «یه روز (هم) باید …» and «باید به X (هم) زنگ بزنم» with no day ⇒ open «کدام روز؟» row; it is a C117 candidate, so «زنگ زدم» with two open calls gets the page's «کدام؟» line. Look-alikes (another person, past habit, hypothetical, narration) record nothing.
- C182 (A31-5, C31-27, D31-35) — `pastActs30` + `relPast31`: «ماهِ پیش/هفتهٔ پیش/پارسال/N روز پیش … رفتم» is a past act: one «📜 کارِ گذشته — ماهِ پیش» line (her words) and it never closes a future plan.
- A31-6 (C203) — `clauseOk26` `fell31` + `PR.datePend`: «X افتاد ⟨روزِ آینده⟩» moves the booked record of the same act («(به‌جای …)»).
- C31-26 — `PR.dateAnswer` free-item branch: a clause naming a new act («فردا بانک.») never answers another act's «کدام روز؟» row (`newObj29`).
- A31-1 — `unL31`: the «بی‌جواب ماند» hint for a «کدام روز؟» row says «خودِ روز را بنویس», not «با «تاریخ درسته» ثبت می‌شود».
- `verbs28` reads the subjunctive after «باید/قراره/میخوام» (C211 lifecycle: «باید بفرستم» closes on «فرستادم»); «تاریخ نه» withdraws on the first reply too (the waiting line offers it).
- **Arbiter migration (C208)** — `PR.dateAnswer` (`arbV31`/`NO25b`): bare «آره/نه» are date answers only when `A.ARB` says so, and never when the arbiter wrote «کدام؟». No reply binder was written; a47 untouched.

RESULTS_PLACEHOLDER
