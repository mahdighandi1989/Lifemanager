---
title: A standing red baseline hides tests that cannot fail — triage every failure by asking "is the product wrong, or is the test?"
tags:
  - testing
  - test-quality
  - security-coverage
  - flaky-tests
  - time-dependent-tests
  - merge-gate
topic_canonical: tests-that-cannot-fail-the-red-baseline
source:
  type: claude-code-task
  origin: claude-code
  imported_at: "2026-08-01T00:00:00Z"
created_at: "2026-08-01"
updated_at: "2026-12-30"
merged_from: []
---

# A standing red baseline hides tests that cannot fail

## 🎯 چالش / Challenge

A suite settles into a "known baseline" of N failing tests. Everyone learns to
read `13 failed, 1560 passed` as green-enough, and the merge gate silently
becomes "no NEW failures" instead of "no failures". That is comfortable and
wrong, for a reason that is not obvious: **a test sitting in the baseline is
not merely un-run — it can be actively lying about coverage.** A test whose
setup dies before the assertion still *looks* like a guard on the thing it
names. Delete the feature it guards and nothing turns red, because it was
already red.

The baseline also hides the opposite error: a genuinely failing product.
You cannot tell the two apart without triaging each one.

## 💡 راه‌حل / Solution

Triage every baseline failure into exactly one of four buckets, and fix
according to the bucket — never by making the assertion match today's output.

1. **Product is wrong.** Fix the product. (Rarest, but this is the reason to
   triage at all.)
2. **Test pins an API instead of a behaviour.** The implementation was
   refactored — a parameter renamed, a collaborator inlined — and the test
   still patches a symbol that no longer exists. It dies in setup. Rewrite the
   test against the current signature, keeping the *behaviour* it asserted.
3. **Test pins a contract the product deliberately changed.** Realign the
   test, and say in the test's own docstring what changed and why, so the
   next reader doesn't "fix" it back.
4. **Test is a time bomb.** It stores an absolute timestamp and calls product
   code that filters on a *rolling* window against the real clock. Green on
   the day it was written, red on a date nobody chose. Make the fixture data
   relative to now.

Then apply the decisive check for buckets 2 and 3: **mutation-test the fix.**
Break the behaviour the test claims to guard and confirm the test fails. If it
still passes, you rewrote the symptom, not the guard.

## 🧪 نمونه کد (Anonymized)

Bucket 2 — the shape that produces fake coverage. The gate lives in the
*signature*, so calling the handler as a plain function never runs it:

```python
# ✗ This can only ever fail on `db=None`. Remove the admin gate entirely
#   and this test still "passes" the same way it always did.
with pytest.raises(HTTPException) as exc:
    await approve_user_handler(user_id=9, db=None, current_user=non_admin)
assert exc.value.status_code == 403

# ✓ Drive it through the framework so the dependency actually evaluates.
app.include_router(router)
app.dependency_overrides[get_current_user] = lambda: non_admin
assert client.post("/admin/approve-user/9").status_code == 403
```

Bucket 4 — the time bomb, and the probe that finds the rest of them:

```python
# ✗ FIXED_DAY ages out of the endpoint's rolling `now() - 7d` window.
seed(received_at=FIXED_DAY)
assert client.get("/items", params={"recent": True}).json() != []

# ✓ Date the fixture relative to the same clock the product reads.
seed(received_at=datetime.now(timezone.utc) - timedelta(hours=2))
```

```python
# A throwaway pytest plugin (loaded with `-p timeshift`, so it patches
# BEFORE application modules import) runs the suite as if it were N days
# from now. Whatever breaks is a time bomb you have not found yet.
import datetime as _dt
SHIFT = _dt.timedelta(days=120)
_real = _dt.datetime

class _Shifted(_real):
    @classmethod
    def now(cls, tz=None): return _real.now(tz) + SHIFT
    @classmethod
    def utcnow(cls): return _real.utcnow() + SHIFT

_dt.datetime = _Shifted
```

## ⚠️ نکات حیاتی / Pitfalls

- **Do not "fix" a failure by copying the observed value into the assertion.**
  Decide first which side is wrong. `assert status == 401` is right only after
  you have established that 401 is the contract you want.
- **401 vs 403 is not cosmetic.** 401 means no credential was offered and
  carries `WWW-Authenticate`; 403 means an identified caller lacks permission.
  Clients branch on this — a stale-token cleanup keyed on 401 never fires if
  the server answers 403. When a test disagrees with the server here, check
  the *client* before deciding who is wrong.
- **A test that dies in `setUp` is worse than a missing test**, because it
  occupies the slot a real test would have. Grep the baseline for setup
  errors specifically — they are the fake-coverage tell.
- **The mutation check is the only proof.** Rewriting a broken test *feels*
  like restoring coverage; only breaking the product and watching it go red
  demonstrates it.
- Patching `datetime` in a probe does not shift `time.time()` or C-level
  clocks, and only reaches modules imported *after* the patch. It finds the
  rolling-window class of bug, not every clock dependency.
- **The probe has two isinstance traps, and both manufacture fake failures.**
  (1) Every value it hands back must be an instance of the SUBSTITUTED class:
  libraries do `isinstance(x, datetime)`, and after substitution that name is
  the subclass — returning a plain `datetime` makes those checks silently
  False (a JWT library stops converting `exp`, then json refuses to serialise
  it). (2) Do NOT substitute `date` as well: `datetime` subclasses the
  ORIGINAL `date`, so swapping that name breaks `isinstance(a_datetime, date)`
  everywhere. In one real run these two mistakes turned 13 findings into 60.
- **Budget for triage, and expect most hits to be artifacts.** A shifted app
  clock disagrees with any clock the probe cannot reach — `date.today()` in
  the test itself, and above all `server_default=func.now()`, which is the
  DATABASE's clock. Those rows look 120 days stale under the probe and are
  perfectly fresh in production. Classify each hit by *which two clocks
  disagreed* before calling anything a bug.
- A test that reads `date.today()` while the code under test reads
  `datetime.now(tz)` is already half-broken: pin the test to the same clock
  source the product uses.
- **Fix the gate, not just the tests.** Once the baseline is zero, make the
  merge gate mean zero — otherwise the next stale test just starts a new
  baseline.

## 🔁 چطور در جای دیگر اعمال کنیم / How to Apply Elsewhere

1. Dump the current failure list. Treat it as a work-list, not as weather.
2. For each failure, read the *traceback location*: an error inside the test's
   own helper/setup ⇒ bucket 2 (fake coverage). An assertion on a value ⇒
   bucket 1 or 3. A date/window in the fixture ⇒ bucket 4.
3. For bucket 1, change the product. For 2–4, change the test — and record in
   the test's docstring what the real contract is and why it moved.
4. Mutation-test every security- or invariant-related rewrite: break the
   behaviour, confirm red, restore.
5. Run the suite once under a shifted clock to flush out the remaining time
   bombs before they pick their own date.
6. Drive the baseline to zero, then tighten the gate to "zero failures" so it
   cannot silently re-accumulate.

## 🔗 References

- مرتبط: [frontend-baseline-diff-test-gating](frontend-baseline-diff-test-gating.md)
  — the same disease on the frontend side (a baseline that drifts into being
  the definition of "passing").
- مرتبط: [write-gate-next-to-optional-identity](write-gate-next-to-optional-identity.md)
  — the auth split (401 vs 403, strict vs lenient identity) that the
  status-code bucket above turns on.

## Update 2026-10-13 — clock-window failures from a local-vs-UTC "today"

Five suites (attention, command center, self model, weekly review, planner scoping) went red
only between 20:00 and 24:00 UTC on a machine whose TZ was Asia/Dubai: the services take
«today» as `datetime.now(timezone.utc).date()` while the fixtures used `date.today()` (local).
Production (Render) is UTC, so the product was right and the tests were wrong. The fix was not
to patch five files but to pin the suite's clock zone once in `tests/conftest.py`
(`os.environ["TZ"] = "UTC"; time.tzset()`) — the gate now matches production on any machine.
**Apply elsewhere:** when a failure appears/disappears with wall-clock time, compare the
service's notion of "today" with the fixture's before touching either; pin the test process to
the production timezone centrally rather than sprinkling conversions.

## Update 2026-10-15 — a unit test that feeds the engine its own premises

`test_plausible.js` proved the new rules capped claims at 67/80 — by handing the engine a
feature set that already contained the argument form the rules require. On the real page
nothing ever filled that form from the user's worksheet, so on every user case the rules (and an
older sibling rule) stayed silent: "no error · ceiling 100". An independent auditor found it only
by walking the actual flow (worksheet → encoding → verdict) with its own case. A second bug in
the same round: an `<input type=number>` silently drops Persian digits, so the digit-normalising
handler behind it never ran — again invisible to any test that typed Latin digits.
**Apply elsewhere:** for every rule/feature, keep at least one test that starts from the user's
input surface and reaches the verdict through the real prefill/encoding path, never from a
hand-built feature object; and type the user's actual script (here Persian digits) into numeric
fields — prefer `type=text` + `inputmode=numeric` + explicit normalisation over `type=number`.

## Update 2026-11-17 — a "fails on base too" claim from a test that ignores the build-under-test switch

A fixer reported that a regression test (`test_fixes_1015b` #12) "also fails on the
base commit", so its red was pre-existing. It was not: the test read the bundle from
its own fixed path and ignored the `LLA_FILE` variable that the other tests use to
point at a different build. The "base" run therefore re-tested the fixer's own
build and of course failed the same way. The real cause was the fixer's change.

**How to apply:** before accepting "it is red on base too", prove the test actually
loaded the base artefact — check out the base in a separate worktree and build it
there, or make the test honour the switch and print which file it loaded. A test
that cannot be pointed at another build cannot testify about another build.
Count such a slip as a merge-introduced defect, not as baseline noise.

## Update 2026-12-23 — the same digit bug returned in every new form

The 2026-10-15 note said to type the user's script into numeric fields. Later forms used
`type=number` again and their tests used `page.fill('4')`, so all passed while «۱۲٫۵» typed on
a Persian keyboard left the field empty.
**Apply elsewhere:** when a lesson depends on every future author remembering it, move the fix to
one shared place: a document-level `beforeinput` listener that normalises digits for every
`input[type=number]` (cancel, then `execCommand('insertText')`). Test it with real key events
(`keyboard.type`), not `fill()`. Composition events are not cancelable, so touch IMEs need a
separate check.

## Update 2026-12-27 — touch keyboards, and two listeners on one page

- The `beforeinput` fix misses composition input, which is not cancelable; Chromium discards the foreign digits. A
  `compositionend` listener that inserts the normalised `event.data` covers it. Reproduce without a phone through CDP:
  `Input.imeSetComposition`, then `Input.insertText`.
- When a standalone page with its own global listener is also mounted inside a host app, both fire. The one that handles
  the event must call `stopImmediatePropagation()`, or the text is inserted twice.
- A number field that saves in `onChange` sends every intermediate value (an emptied field becomes `Number('') === 0`).
  Save on blur or Enter, and test «clear, then type».

## Update 2026-12-30 — a tolerated baseline is a decision someone has to revisit

Fifteen red frontend tests were recorded as «the baseline» and compared against for twelve weeks. Triage took minutes:
none was a product bug, but the only tests of the 401 ⇒ login redirect were among them, so that path was unguarded.
- Give a baseline an owner and an end date, or fix it at once; «no new failures» never shrinks it.
- jsdom's `location.assign` is read-only. When the code reads the global `window`, stub that:
  `vi.stubGlobal('window', { location: { pathname, assign: vi.fn() } })`, then `vi.unstubAllGlobals()`.
- While rewriting, assert the failure state too. Writing «the request fails» for a settings page exposed switches drawn
  «off» when the truth was «unknown».
