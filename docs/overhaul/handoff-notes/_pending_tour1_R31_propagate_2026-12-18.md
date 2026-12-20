# Handoff — Pólya tour round 31, fixer «propagate», 2026-12-18

C205 (4) propagation: stale set, proposals from all current data, take-back, ranges, chat-only records, repeated corrections.
Branch `worktree-agent-a925cc22b559d7810` (BASE31 + harness f67ae8c9 + oracle 9ccfbc2a merged). **Not merged with bind** (bind's branch
was not named while this fixer ran) — the coordinator merges bind first, then this branch, and re-runs `test_tour1_r31_propagate.js`.

## Contracts other fixers must respect
- **Registry links carry their own identity (a38 `chain29`).** Every `se.corr29` entry now has `cl` (the corrected number with its
  magnitude word in the link's source message, e.g. «۱۸۵ هزار») and `cl0` (the same for the datum's first value). `mag31Fill` fills them
  lazily for old stores. Parts built from the registry (`props29`: `part`, `midOf`, `mid`, `Dall`) carry `cl29` (magnitude) and `cid31`
  (which datum = chain root id). `numParts0` passes `cl29`/`cid31`; `pairs25` copies `cid31`; `staleCore25`'s `dTxt27` includes `cl29`.
  **bind:** if your quantity table gives a datum identity, feed it through these same fields (do not re-derive magnitude from the current
  clause only).
- **One proposal function, refreshed (`refresh31`).** After any correction, every OTHER open stale mark (live `L.stale24`, chat
  `se.stale26`) re-takes its proposal from `props29` with its own chain and all current data; old proposals go to `item.reH`. Marks store
  `cl31`, `o27`, `D31` for that. Nobody else should rewrite `item.re` directly.
- **Alternative root (`alt31` in `staleCore25`).** When the first matching pair is rejected by writing time, another pair with the same
  digits from ANOTHER datum (`cid31` differs) that fits the writing time (and magnitude) becomes the root. Same datum ⇒ stays «fresh».
- **Ranges (C199).** `range31(text)` (exported `A.liveRange31`) reads «بین/از a تا b» (compound-aware). `staleMark` takes `base.fix31`
  (the model's raw `fix`); a value replaced by a range ⇒ `rangeMark31` (live) / the `rg31` branch of `liveSessStale` (chat): three
  recomputations (low, high, middle) through `props29` on a COPY of the registry (a range is never registered); item `rg: [lo, hi]`
  (monotone) or `ask` (not monotone); display `fmtRg31`. Range replaced by range ⇒ two parts (low↔low, high↔high).
  **Not done:** the datum's own record still shows only the low end («ثبتِ «از گفت‌وگو»: «۱۴۰»») — that is the record-update path
  (`retractOne`/`storyFollow26`, bind's quantity table): it should hold «از ۱۴۰ تا ۱۶۰».
- **Chat stale path beside a live problem (a27 `retractApply`).** `A.liveSessStale` now also runs when the session has live problems
  but none produced a «عددهای حساب‌شده از …» line, only for a data correction (`R.what` fact/said), never for ✏️. That path (`o.ord31`)
  passes `ord27` (writing order) and gives chat records their writing times. The old no-live-problem path is unchanged.
- **Take-back (C160) in `retractCheck` (a27, bind's parse area — minimal edit):** `bk29` reads a compound amount as one value
  (`A.liveOccs30`); the fragment becomes the link's own new-value text. `numOnly29` reads a compound amount as one value and drops
  take-back words («همون/همان/درست/درسته/بوده»). **bind:** keep these when you rework the parse.
- **Stale-base acceptance (`accept28`)** names the previous value of the datum the superseding correction changed (registry link of the
  current mark), not the superseded mark's new value.

## Functions changed
- `a38_live.js`: `numParts0`, `pairs25`, `staleCore25` (`dTxt27`, `tOk31`/`alt31`), `MAG31`, `magTok31`, `mag31Fill`, `chain29`,
  `props29`, `refresh31` (new), `range31`/`midRaw31`/`mergeRange31`/`fmtRg31`/`rangeItems31`/`rangeMark31` (new), `staleMark` (now a
  router) / `staleMark1` (the former body), `A.liveRetract` and `A.retractMsg` (pass `fix31`), `staleCard` (range display),
  `A.liveSessStale` (range branch, range↔range, `ord31` writing order and times), `accept28` (stale-base wording).
- `a27_tour.js`: `numOnly29`, `retractCheck` (`bk29` take-back), `retractApply` (chat stale path condition, `fix31`/`ord31`).

## Ids handed to others
- **bind:** A31-15/A31-24 shapes still decide whether A31-20's paint take-back reaches the registry (the paint correction is recorded as
  «۴۰۰ ⇒ ۷۰۰» on BASE; my take-back reads the compound amount, so it closes once the correction itself is bound as 2,400 ⇒ 2,700);
  C31-36 (pwC2 «۱)» list marker), B31·D14 (statement rewrite), D31-9 / the iron-wage digit collision «۱۵۰ هزار تومن × ۴» (tD3 p45):
  the range proposal is computed, but the dependant set is the binder's.
- **answer (C208):** C200 «نه، X نیست» with no model retract and the follow-up range answer to «پس چند است؟» (A s01 p66/p67, C aC3
  p54/p55, C pwC1 p45, D tD3 p43) need the page to register the dispute as a pending question; a reply «بین a تا b» answers it. Not built
  here (no page-side reader without a model retract; C136/C208 territory).
- **arith:** none.
- **coordinator:** the C204 independent judge for (c) scenarios nB2, nB3 could not be launched from this session (no agent tool) — not
  judged; see the report.
