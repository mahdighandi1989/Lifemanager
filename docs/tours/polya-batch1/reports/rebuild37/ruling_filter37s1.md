# Ruling on FILTER37 stage 1 (2026-12-27)

Report: `merge37_filter.md`. The diff bar is met: 0 UNEXPLAINED and 0 defective INTERACTION; the 118 + 352 INTERACTION turns are benign. The 3 rewritten checks are real checks.

**One defect blocks the live round: F37-1.** In A_s01 t243 the dossier pair shows a false value: «۱۸ میلیون» (اصلاح شد ⇐ «۲۱۶ هزار»). The cause is in dossier37 `DS37.qtyPair`: `grow()` takes the first token match instead of the diff position. It goes to **dossier37d** (the dossier rebuilder), on branch rb37-dossier37d from merge37 73ae11d3:

1. Grow both sides at the minimal-diff position; if the two grown sides are not the same quantity, show no pair.
2. Add a red-first suite check that asserts the exact value «۲۱۶ میلیون» (اصلاح شد ⇐ «۲۱۶ هزار»), and re-scan every correction pair in the tour.
3. Tighten the s06 look-alike to the exact pair, and assert the A36-4 flag side exactly per flag set.
4. Watch item: D_pwD1 t6 says «چیزی عوض نشد» twice. Collapse it to one line if that is cheap.

The merge worker then merges dossier37d and engine37b onto merge37. FILTER37 stage 2 covers that delta only: engine37b + dossier37d.
