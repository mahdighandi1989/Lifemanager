---
title: "Browser localStorage lost or stale across reload under parallel test load"
tags: ["testing", "playwright", "localstorage", "flaky-tests", "e2e"]
topic_canonical: "browser-storage-lost-across-reload-under-parallel-load"
source:
  type: "claude-code-task"
  origin: "claude-code"
  imported_at: "2026-12-18T00:00:00Z"
created_at: "2026-12-18T00:00:00Z"
updated_at: "2026-12-18T12:00:00Z"
merged_from: []
---

# Browser localStorage lost or stale across reload under parallel test load

## 🎯 چالش / Challenge
A long browser replay (many `page.goto` reloads of an app that keeps all its state in
localStorage) passes when run alone but fails at random when several replays run in
parallel. The cause is not in the app. Under load, the test browser's in-memory storage
sometimes hands the new page an **empty** store, or one that is **stale** by a few steps,
before any page code runs. The app then plants its seed data, the replay "succeeds", and the
checks read the wrong data. Per-test retries hide this only part of the time, and some
scenarios lost their store on every try.

## 💡 راه‌حل / Solution
Fix it once, in the shared replay library, never per test:
1. Before each reload, snapshot the store into something that survives navigation
   (`window.name` works) and also note what the page's own on-leave save would write.
2. Add an init script (it runs before page code) that compares the store it finds with the
   snapshot. If anything differs (a key missing, extra or changed), put the snapshot back. An
   intact store is left untouched, so valid runs behave exactly as before.
3. After each reload, check the store's validity (empty with no restore, or counters dropping to
   0). Count restores in the result.
4. If a run is invalid, re-run the whole replay a bounded number of times. If no run is valid,
   **throw "harness invalid"**: the test fails, and never passes silently.
5. Wait for the app to go quiet before reading final state, so checks don't read too early.

## 🧪 نمونه کد (Anonymized)
```js
// before goto
await page.evaluate(() => { window.name = JSON.stringify({ ...localStorage }); });
// addInitScript (runs before app code on every new document)
const snap = JSON.parse(window.name || '{}');
const same = Object.keys(snap).length === localStorage.length &&
  Object.keys(snap).every(k => localStorage.getItem(k) === snap[k]);
if (!same) { localStorage.clear(); for (const k in snap) localStorage.setItem(k, snap[k]); window.__restored = true; }
```

## ⚠️ نکات حیاتی / Pitfalls
- Repairing only an *empty* store is not enough: stale stores happen too.
- Using `reload()` instead of `goto`, adding delays, or keeping a second page open does not help.
- A per-test retry hides the symptom only partly, and it duplicates logic in every test file.
- Never let an unrecoverable run count as a pass. Report it as a harness failure, not as a page verdict.

## 🔁 چطور در جای دیگر اعمال کنیم / How to Apply Elsewhere
- [ ] If e2e tests are flaky only in a parallel pool, log the storage size at the start of each new document before suspecting the app.
- [ ] Put snapshot, restore and validity checks in the one shared navigation helper.
- [ ] Expose a restore/retry counter in the result, plus an env flag that logs every restore.
- [ ] Prove the fix with at least three back-to-back pool runs, plus the full suite run serially.

## 🔗 References
- Related: pinned-playwright-vs-preinstalled-browser-shim

## Update 2026-12-18
- The class is not limited to long replays: an ordinary page test that reloads once lost its
  store in the pool too, and even **serial** runs showed a few "empty at document start"
  documents (repaired silently by the guard). So the guard must sit in the **boot path of every
  browser test**, not in the replay library only.
- The cheapest migration is a drop-in browser module: export the browser-type object with
  `launch()` / `launchPersistentContext()` wrapped so every new context gets the init script and
  every page's `goto`/`reload` is guarded. Each test changes one line (`require('<boot module>')`
  instead of the test framework).
- Detect a loss without a snapshot, too: if the new document starts with fewer keys than the old
  one had and nothing was restored, treat it as lost and redo **the navigation** (put the snapshot
  back in `window.name` first) before giving up with "harness invalid".
- Make the guard testable: a self-test that empties the store between the snapshot and the
  navigation (restore path), wipes the snapshot on every try (red path) and once only (retry
  path), plus a look-alike where the test itself clears the store on purpose (must stay cleared).

