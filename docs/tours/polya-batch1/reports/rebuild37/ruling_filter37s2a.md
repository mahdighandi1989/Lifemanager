# Ruling on FILTER37 stage 2a (2026-12-28)

Stage 2a covers the engine37b delta. The diff bar is met: 0 UNEXPLAINED and 0 defective INTERACTION. The engine flag restores the old paths exactly, and C s23 is free of wrong recomputes.

The C_pwC1 removal is correct, because the old value was wrong. The removal of A_s07 «۱۶ ⇒ ۱۸» is also correct.

Two need-map defects in engine lines block the live round. Both go to **engine37c**, built on branch rb37-engine37c from 680c96a2:

- **F37-2, D_tD1 t7/t14.** A correct, needed «۲۲٫۴ ⇒ ۲۴٫۶۴» is lost, and the page says something untrue: «بی پیشنهاد — یکی از عددهای حسابش در هیچ نوشته‌ای خاستگاه ندارد». The cause is in E9(b): it takes every number in the step text as an operand, and it matches the last number of stale step 6 (which has no result) by value alone. The fix:
  - take operands only from the step's written relation;
  - take a stale step's value only from its written result;
  - when (b) truly fires, say why truthfully.

  This reopens the ruling_engine37b cost, as that ruling allowed.
- **F37-3, A_s07 t215.** «۱ ⇒ ۳» is still offered, although its written relation is «۱۶ − ۱۵» and no operand changed. This has been present since base. The fix: when a number has a known written relation and none of its operands changed, it is not offered.

**Red-first:**
- D_tD1 up to 7 and up to 14 shows «۲۲٫۴ ⇒ ۲۴٫۶۴».
- A_s07 up to 215 shows no «۱ ⇒ ۳».

The merge worker merges engine37c after stage 2b. FILTER37 then runs stage 2b (dossier37d) and stage 2c (engine37c).
