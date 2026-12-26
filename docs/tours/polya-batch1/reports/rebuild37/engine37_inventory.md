# REBUILD37 · engine37 — defect inventory (rounds 31–36)

Source: every row of `T/round3{1..6}{A,B,C,D}/defects.md` (the runners' per-scenario defect tables, also checkpointed under `findings/`), plus the
round-31…36 hand-backs for ids those tables did not carry (B36·D4/D5/D9). Extraction: `S/rb37e/inv.py` (row text matched against the family's page functions:
stale / retract / take-back / correction / proposal / recompute / accept / ledger / copy-ask / journal / F8; rows naming a date-, plan- or recurrence reader go to date37,
and ids the brief gives to dossier37/date37 are excluded). One row = one id in one scenario of one round. Rows whose status is FIXED / NOT REPRODUCED / NOT REACHED are counted apart.

## Counts per round

| round | open instances | fixed/not-reached rows | distinct open ids |
|---|---|---|---|
| 31 | 70 | 7 | 67 |
| 32 | 91 | 7 | 81 |
| 33 | 89 | 16 | 84 |
| 34 | 120 | 17 | 105 |
| 35 | 109 | 9 | 100 |
| 36 | 76 | 4 | 66 |
| **all** | **555** | 60 | 261 |

## Blocking (REBUILD37 list) — need, page function

| id | where | what she needed | page function |
|---|---|---|---|
| A36-4 | A s06 p15 | take-back of a correction that was only PENDING (❓ never answered) ⇒ the pending ask goes, nothing in her records changes, one plain line | a27 retract (said path) + take36 journal |
| A35-4 | A s05 p28 | «جلسهٔ شنبه یک ساعت و نیم نبود، ۸۰ دقیقه بود» (exact quote of her practice-log message) ⇒ the correction lands where that message was recorded (🎯 verdict evidence / practice log), never «چیزی ثبت نشده بود» | a27 retractApply lookup by provenance |
| R35-D-10 | D dp2 p9–10 | a time correction across units (۱۰ ثانیه ⇐ یک دقیقه) ⇒ dependants recomputed in ONE unit (200 ⇒ 1200; ½ min ⇒ 600) or no number at all | stale proposal (units) |
| B36·D5 | B nB3 p13/p17 | a refused take-back re-sent with the exact quote of the refused message ⇒ checked against THAT message and lands, no question | take36 M36_RETRY / retNote |
| B36·D4 | B nB2 p8, nB1 p4 | `rests: []` ⇒ nothing else is set aside; key «ans» ⇒ only the result recorded from `msg` | retract dependants / key «ans» |
| A36-5 | A s01 p75 | after a take-back restores 18, a ledger step computed from 19 is ⟳ (not «✓ همه درست») | a45 ledger after take-back |
| C s23 (C36-10, C32-7) | C s23 p17/p21/p25 | proposals use the CURRENT inputs of the recorded derivation (۳۰ ÷ ۸ ⇒ ۳٫۷۵ only while 30 & 8 hold); a datum is never proposed as a result | stale proposals |

## All open ids (instances: round+group)

| id | instances |
|---|---|
| A32-3 | 22: 32A 32A 32A 33A 34A 34A 34A 34A 34A 34A 35A 35A 35A 35A 35A 35A 36A 36A 36A 36A 36A 36A |
| A34-7 | 9: 34A 34A 34A 35A 35A 35A 36A 36A 36A |
| B31·D5 | 9: 31B 32B 32B 33B 33B 34B 34B 35B 35B |
| A31-12 | 7: 31A 32A 32A 32A 33A 33A 34A |
| B27·D6 | 7: 31B 32B 32B 33B 33B 34B 35B |
| A31-31 | 6: 31A 32A 33A 34A 35A 36A |
| A31-33 | 6: 31A 32A 33A 34A 35A 36A |
| A31-39 (also) | 6: 31A 32A 33A 34A 35A 36A |
| A31-35 | 5: 31A 32A 34A 35A 36A |
| A32-1 | 5: 32A 33A 34A 35A 36A |
| B24·D15 | 5: 31B 32B 33B 34B 35B |
| B28·D9 | 5: 31B 32B 33B 34B 35B |
| B31·D13 | 5: 31B 32B 33B 34B 35B |
| B31·D15 | 5: 31B 32B 33B 34B 35B |
| B31·D19 | 5: 31B 32B 33B 34B 35B |
| B31·D27 | 5: 31B 32B 33B 34B 35B |
| B31·D9 | 5: 31B 32B 33B 34B 35B |
| C25-15 | 5: 32C 32C 33C 34C 35C |
| C31-8 | 5: 31C 32C 33C 34C 35C |
| D31-12 | 5: 31D 33D 34D 35D 36D |
| R32-D-10 (also) | 5: 32D 33D 34D 35D 36D |
| A31-27 | 4: 31A 32A 33A 34A |
| A32-4 | 4: 32A 32A 33A 34A |
| A32-9 | 4: 33A 34A 35A 36A |
| A33-17 | 4: 33A 34A 35A 36A |
| A33-20 | 4: 33A 34A 35A 36A |
| B31·D38 | 4: 31B 31B 34B 34B |
| B32·D12 | 4: 32B 33B 34B 35B |
| B32·D18 | 4: 32B 33B 34B 35B |
| B32·D5 | 4: 32B 33B 34B 35B |
| B33·D3 | 4: 33B 34B 34B 35B |
| C28-14 (also) | 4: 32C 33C 34C 35C |
| C31-31 | 4: 31C 32C 34C 35C |
| C32-17 | 4: 32C 33C 34C 35C |
| D23-12 | 4: 31D 33D 34D 35D |
| D25-24 | 4: 31D 33D 34D 35D |
| D31-18 | 4: 33D 34D 35D 36D |
| D31-31 | 4: 31D 33D 34D 35D |
| R32-D-2 | 4: 32D 33D 34D 35D |
| R32-D-3 | 4: 32D 34D 35D 36D |
| A30-10 | 3: 33A 34A 34A |
| A31-14 | 3: 31A 32A 33A |
| A31-23 | 3: 31A 32A 33A |
| A31-26 | 3: 31A 32A 33A |
| A31-30 | 3: 31A 32A 32A |
| A33-13 | 3: 34A 35A 36A |
| A33-16b | 3: 34A 35A 36A |
| A34-11 | 3: 34A 35A 36A |
| A34-18 | 3: 34A 35A 36A |
| A34-33 | 3: 34A 35A 36A |
| A34-6 | 3: 34A 35A 36A |
| A35-4 **(blocking)** | 3: 35A 35A 36A |
| B28·D15 | 3: 31B 32B 33B |
| B31·D37 | 3: 31B 32B 33B |
| B32·D16 | 3: 32B 33B 35B |
| B32·D19 | 3: 32B 32B 33B |
| B33·D17 | 3: 33B 34B 34B |
| B33·D5 | 3: 33B 34B 35B |
| B33·D7 | 3: 33B 34B 35B |
| C25-8 | 3: 32C 34C 35C |
| C30-16 | 3: 32C 33C 33C |
| C31-32 | 3: 31C 32C 35C |
| C31-36 | 3: 31C 34C 35C |
| D30-6 | 3: 31D 33D 34D |
| D30-9 | 3: 33D 34D 35D |
| D31-10 | 3: 31D 33D 34D |
| D31-11 | 3: 31D 34D 35D |
| R32-D-11 | 3: 32D 33D 34D |
| R33-D-11 | 3: 34D 35D 36D |
| R33-D-5 (also) | 3: 34D 35D 36D |
| R34-D-14 | 3: 34D 34D 34D |
| R34-D-19 | 3: 34D 35D 36D |
| R35-D-10 **(blocking)** | 3: 35D 36D 36D |
| R35-D-31 | 3: 35D 36D 36D |
| A29-22 | 2: 32A 33A |
| A31-13 | 2: 31A 32A |
| A31-22 | 2: 31A 32A |
| A31-40 | 2: 31A 31A |
| A32-2 | 2: 32A 33A |
| A32-8 | 2: 32A 33A |
| A33-8 | 2: 33A 34A |
| A34-12 | 2: 34A 35A |
| A35-6 | 2: 35A 36D |
| A35-9 | 2: 35A 36A |
| B31·D14 | 2: 31B 32B |
| B31·D17 | 2: 32B 33B |
| B31·D25 | 2: 31B 31B |
| B31·D42 | 2: 31B 33B |
| B32·D14 | 2: 32B 33B |
| B32·D9 | 2: 32B 33B |
| B33·D6 | 2: 33B 33B |
| B34·D10 | 2: 34B 35B |
| C29-10 (also) | 2: 32C 34C |
| C29-14 | 2: 32C 34C |
| C31-17 | 2: 31C 32C |
| C31-22 | 2: 31C 32C |
| C31-23 | 2: 31C 32C |
| C31-29 | 2: 31C 32C |
| C31-47 | 2: 34C 35C |
| C31-49 | 2: 34C 35C |
| C32-5 | 2: 32C 34C |
| C32-7 **(blocking)** | 2: 32C 35C |
| C33-19 | 2: 33C 34C |
| C33-8 | 2: 34C 35C |
| C34-11 | 2: 34C 35C |
| C34-15 | 2: 34C 35C |
| C34-18 | 2: 34C 35C |
| C35-10 | 2: 35C 36D |
| D26-38 | 2: 31D 33D |
| D31-13 | 2: 31D 34D |
| D31-3 | 2: 31D 33D |
| D31-37 | 2: 31D 35D |
| R32-D-7 | 2: 32D 34D |
| R33-D-12 | 2: 34D 35D |
| R33-D-17 | 2: 34D 35D |
| R33-D-3 | 2: 34D 35D |
| R34-D-13 | 2: 34D 34D |
| R34-D-6 | 2: 34D 35D |
| R34-D-8 | 2: 34D 35D |
| R35-D-14 | 2: 35D 36D |
| R35-D-15 | 2: 35D 36D |
| R35-D-16 | 2: 35D 36D |
| R35-D-24 | 2: 35D 36D |
| R35-D-30 (also) | 2: 35D 36D |
| R35-D-32 | 2: 35D 36D |
| R35-D-9 | 2: 35D 36D |
| R36-D-5 | 2: 36D 36D |
| A30-23 | 1: 31A |
| A31-15 | 1: 31A |
| A31-18 | 1: 31A |
| A31-19 | 1: 31A |
| A31-20 | 1: 31A |
| A31-24 | 1: 31A |
| A31-25 | 1: 31A |
| A31-28 | 1: 31A |
| A31-42 | 1: 31A |
| A32-10 | 1: 32A |
| A32-11 | 1: 32A |
| A32-16 | 1: 32A |
| A32-18 | 1: 32A |
| A32-5 | 1: 32A |
| A32-6 | 1: 32A |
| A33-1 | 1: 33A |
| A33-10 | 1: 33A |
| A33-11 | 1: 33A |
| A33-12 | 1: 33A |
| A33-15 | 1: 33A |
| A33-16 | 1: 33A |
| A33-2 | 1: 33A |
| A33-22 | 1: 33A |
| A33-23 | 1: 33A |
| A33-24 | 1: 33A |
| A33-6 | 1: 33A |
| A33-9 | 1: 33A |
| A34-13 | 1: 34A |
| A34-14 | 1: 34A |
| A34-16 | 1: 34A |
| A34-17 | 1: 34A |
| A34-26 | 1: 34A |
| A34-32 | 1: 34A |
| A34-35 | 1: 34A |
| A34-5 | 1: 34A |
| A35-2 | 1: 35A |
| A35-5 | 1: 35A |
| A35-7 | 1: 35A |
| A36-1 (also) | 1: 36A |
| A36-4 **(blocking)** | 1: 36A |
| A36-5 **(blocking)** | 1: 36A |
| B31·D12 | 1: 31B |
| B31·D41 | 1: 35B |
| B31·D8 | 1: 31B |
| B32·D11 | 1: 32B |
| B32·D22 | 1: 32B |
| B33·D1 | 1: 33B |
| B33·D11 | 1: 33B |
| B33·D2 | 1: 33B |
| B33·D21 | 1: 33B |
| B33·D4 | 1: 33B |
| B34·D4 | 1: 34B |
| B34·D7 | 1: 34B |
| B34·D9 | 1: 34B |
| B35·D1 | 1: 35B |
| B36·D4 **(blocking)** | 1: 36B |
| B36·D5 **(blocking)** | 1: 36B |
| B36·D9 (also) | 1: 36B |
| C28-4 | 1: 32C |
| C29-12 | 1: 32C |
| C29-13 | 1: 32C |
| C30-15 | 1: 32C |
| C30-4 | 1: 32C |
| C30-9 | 1: 32C |
| C31-30 | 1: 31C |
| C31-33 | 1: 31C |
| C31-34 | 1: 31C |
| C31-35 | 1: 31C |
| C31-42 | 1: 31C |
| C31-6 | 1: 31C |
| C32-11 | 1: 32C |
| C32-12 | 1: 32C |
| C32-16 | 1: 32C |
| C32-8 | 1: 32C |
| C32-9 | 1: 32C |
| C33-15 | 1: 33C |
| C33-3 | 1: 33C |
| C33-7 | 1: 33C |
| C34-20 | 1: 34C |
| C34-9 | 1: 34C |
| C35-11 | 1: 35C |
| C35-12 | 1: 35C |
| C35-13 | 1: 35C |
| C35-4 | 1: 35C |
| C35-5 | 1: 35C |
| C35-7 | 1: 35C |
| C36-10 **(blocking)** | 1: 36C |
| C36-11 | 1: 36C |
| C36-4 | 1: 36C |
| C36-9 | 1: 36C |
| D26-50 | 1: 33D |
| D31-23 | 1: 31D |
| D31-25 | 1: 31D |
| D31-5 | 1: 34D |
| D31-9 | 1: 31D |
| R32-D-12 | 1: 32D |
| R32-D-14 | 1: 34D |
| R32-D-5 | 1: 32D |
| R32-D-8 | 1: 32D |
| R33-D-14 | 1: 34D |
| R33-D-15 | 1: 34D |
| R33-D-18 | 1: 34D |
| R34-D-11 | 1: 34D |
| R34-D-M13 | 1: 34D |
| R34-D-M14 | 1: 34D |
| R34-D-M16 | 1: 34D |
| R34-D-M18 | 1: 34D |
| R35-D-12 | 1: 35D |
| R35-D-21 | 1: 35D |
| R35-D-4 | 1: 35D |
| R35-D-5 | 1: 35D |
| R35-D-M10 | 1: 35D |
| R35-D-M14 | 1: 35D |
| R35-D-M16 | 1: 35D |
| R35-D-M6 | 1: 35D |
| R36-D-15 | 1: 36D |
| R36-D-17 | 1: 36D |
| R36-D-18 | 1: 36D |
| R36-D-19 | 1: 36D |
| R36-D-2 | 1: 36D |
| R36-D-20 | 1: 36D |
| R36-D-27 | 1: 36D |
| R36-D-28 (also) | 1: 36D |
| R36-D-29 | 1: 36D |
| R36-D-30 | 1: 36D |
| R36-D-33 | 1: 36D |
| R36-D-34 | 1: 36D |
| R36-D-35 | 1: 36D |
| R36-D-36 | 1: 36D |
| R36-D-37 | 1: 36D |
| R36-D-38 | 1: 36D |
| R36-D-40 | 1: 36D |
| R36-D-41 | 1: 36D |
| R36-D-M16 | 1: 36D |

## Rows (round, group, row as the runner wrote it)

- r31A | A31-12 | S3 | F8 | s01 p69 | retract rewrites statement, drops words |
- r31A | A31-13 | S3 | F8 | s01 p71 | duplicate proposals ⇒ needless «کدام پیشنهاد؟» |
- r31A | A31-14 | S2 | F8 repeat | s01 p65,p73 | lines on corrected/taken-back value keep ✓, no stale |
- r31A | A31-15 | S2 | F8 repeat | s01 p65 | «X نیست، Y» rewrites another number containing X |
- r31A | A31-18 | S2 | F8 | s01 p66 | «نه، ۶۰ نیست» no dispute/ask (C200 not built) |
- r31A | A31-19 | S2 | F8 | s01 p67 | range refused (C199 not built) |
- r31A | A31-20 | S2 | F8 repeat | s01 p68 | take-back «همون … درست بود» refused (A30-11 STILL) |
- r31A | A31-22 | S3 | F2/F8 | s02 p17 | «پس ۱۴۰۰ هزار تومن» filed «داده», no ✓ (F8-073) |
- r31A | A31-23 | S3 | F8 | s02 p18 | «آره ۱۲ درصد بود» not linked to the ✗ line |
- r31A | A31-24 | **S1** | F8 | s02 p19 | datum correction rewrites her correct calc line with new datum and marks it ✗ |
- r31A | A31-25 | S3 | F8 | s02 p20 | «X نمیشه، Y میشه» with X not in record: no ask (C88) |
- r31A | A31-26 | S3 | F8 | s04 p19 | «وکیل زنگ زد: … ۵ نفریم» recorded «به حرفِ خودت», no source (C96) |
- r31A | A31-27 | S3 | F8 | s04 p22,p26 | stale base named «۴ نفر» after 5⇒6 and 6⇒5 corrections (values right/wrong) |
- r31A | A31-28 | S2 | F8 repeat (regression vs R30) | s04 p26 | take-back to 5 after price 11⇒12: proposals built on old 11 (2.2/2200/220; exact 2.4/2400/240) |
- r31A | A31-30 | S3 | F2/F8 | s06 p9 | «آره ۸ تا می‌مونه» fix not linked to the earlier ✗ remainder |
- r31A | A31-31 | S3 | F8 | s07 p10 | 17⇒16 correction: earlier diff list not marked stale |
- r31A | A31-33 | S2 | F8 repeat (A30-16 STILL) | s07 p12 | «گلدانِ دوم ۸ نیست، ۹» changed the light-hours 8 in the statement; proposals «۱۶ ⇒ ۱۸، ۱ ⇒ ۳» wrong |
- r31A | A31-35 | S3 | prior | pwA1 p3→p8 | accepting one step's verdict books «تأییدِ تو ✓» on all steps |
- r31A | A31-39 | S2 | F8 repeat | oA1 p6 | 10⇒12 guests: proposal «۴۵ ⇒ ۵۴» (only the literal 10 replaced in 10×9/2; exact 66) |
- r31A | A31-40 | S3 | F8 (C202) | oA1 p7–p16 | «re-check with 12» kept as the turn question 7 turns while she worked on the job problem |
- r31A | A31-42 | S2 | F8 repeat (regression vs r27 A26-34) | tA1 p8→p10 (+🕰 card to the end) | «۱٫۶ لیتر شد، نه ۲» (pump flow) bound to the shrub's «۲»: correct «۲۴، ۲۶٫۵» marked stale with proposals «۱۹٫۲، ۲۱٫۷ — درست است؟»; unrelated guess g1 reopened; true dependent «۱۳ دقیقه» (⇒16.56) missed |
- r31A | A31-40 rep | S3 | F8 (C202) | tA1 p10–p13 | «re-check with ۱٫۶» turn question 4 turns though her correcting message already re-checked («پس روزی حدودِ ۱۷ دقیقه … جور درمیاد») |
- r31A | A30-23 STILL | S3 | loop | tA1 p15→end | after take-back + solved, sheet #102 stays `open` in the routine queue (page entry moot, no note) |
- r31B - B31·D5 post S3 b F8 repeat: after 24⇒30 the 📜 result line «رسید به عرض ۴ و طول ۸» carries no stale mark (strip does)
- r31B - B31·D8 p5→post S3 b F8 repeat: correction span «۸×۸ بود» glued into statement/title
- r31B - B31·D9 p5→c55 S2 b F8 repeat: her typed form copies (کل/داده 10×10, 100, 98, 49) and the look-back problem keep 10×10; only «صورتِ مسئله» asked
- r31B - B31·D12 p3→p9 S2 b F8 repeat (arith T3 root): «V = 200 m^2 × 0.12 m = 24 m^3» unread, no 📜 line; 200⇒180 never reaches 24; proposal «۱۶٫۸ ⇒ ۱۸» on stale 24 (exact 16.2)
- r31B - B31·D13 p5/post S3 b F8 repeat: after ✏️ the «حسابِ تو … ۲۴ × ۰.۸ = ۱۹.۲ ✓» line keeps old text; change list items repeated twice (B28·D15 shape)
- r31B - B28·D15 p9 S3 c F8 repeat: ✏️ change list repeats one item three times
- r31B - B31·D14 p14→post S3 b F8 repeat: statement garbled «۱۸ هفته تا عروسی بود نه ۱۶ برادرم مونده…» (non-minimal span)
- r31B - B31·D15 p5→post S3 b F8 repeat: «۳٫۵ کیلو کم کردم نه ۴» — result «۴ کیلو کم کردم» and mind row unchanged (only plot point)
- r31B - B24·D15 p11 S3 b repeat (STILL): proposal b1 «وارسی کن» ignores her own expansion check in the same message
- r31B - B31·D19 p10 S2 b F8 repeat (C89): after ✏️ 150⇒140 proposals «۷ ⇐ ۷٫۵، ۷۰۰۰ ⇐ ۷۵۰۰» ignore roof 60 (exact 8.4/8400)
- r31B - B27·D6 post S3 b F8 repeat (STILL): strip «با مقدارِ درست دوباره حساب شود» after her redo
- r31B - B31·D25 p3→post S1 b F17/F1 repeat (=B29·D11 shape): her correct fix of step 2 (✓ by the page) never accepted; step 2 «✗» and «ازسرگیری از گامِ ۲» to the end; TQ points back to step 2 (p11)
- r31B - B31·D27 p12 S2 b F8 repeat (T9/T7 failed): height 15⇒18 marks coincidental «۱، ۱٫۵، ۳٫۰۶» stale, proposes «۳٫۰۶ ⇒ ۳٫۶۷۲»; real dependants (294300, 0.082, 245, 490…) not marked
- r31B - B31·D25 p3→post S1 b F17 repeat (also in pwB1): her correct fixes of steps 1–3 (criterion, weights=100, mother scores) never enter the ledger; «۱ درست، ۲ ناقص، ۲ نادرست · ازسرگیری از گامِ ۱» to the end
- r31B - B31·D37 (S3, new) cake range never recorded as datum; range correction finds nothing (F8-085/F8-029)
- r31B - B31·D38 (S3, new) correction labels: «حساب‌شده از «۲۵»» on later corrections; bare «۷۰۰» in hall data ask
- r31B - B31·D42 (S3, new) superseded wrong «۲ میلیون و ۸۵۰» still proposed on every correction
- r31B - B31·D38 repeat (S3) label «از «۱۵ هزار»» on second correction
- r31B - B28·D9 STILL (S2) floor 📜 has shelves ledger/lines; own ledger + 1.44/480 corrections absent
- r31C | C31-6 | aC4 p2 | S3 | new | post-check rewrite «… ثبت کردم» as a correction claim when guess_res + live_new in the same reply | b |
- r31C | C31-8 | pC1 📜 | S3 | F17 repeat | prior ledger judged at a chat opening never reaches the live problem's 📜 | b |
- r31C | C31-17 | aC1 p8 | S3 | F8 repeat | «… ۴ تا جعبه‌ست نه ۲ تا» (explanation) read as a correction signal | b |
- r31C | C31-22 | aC3 p51 | S2 | F8 repeat | «میزِ دوم ۸ تیکه می‌خواد» refused (C198 not built) | b |
- r31C | C31-23 | aC3 p53 | S2 | F8 repeat | compound correction does not mark the sum with «… ۸۰۰ هزار» stale | b |
- r31C | C31-29 | s23 p17 | S3 | F8 repeat | a fix carrying a suffix («۱۵ تان») inserted whole: «۱۵ تان تا مهمون» | b |
- r31C | C31-30 | pwC1 day2/p5–p7 | S2 | loop repeat | routine answer naming no area accepted without ⚠️ for a sheet holding no step; a sheet filed one turn later is not tied to the step its where/evidence name | b |
- r31C | C31-31 | pwC1 p26/p34 | S3 | F8 repeat | «نفری ۱۵ ⇒ ۱۷» missing; 121/3 not «۴۰ و ۱ سوم» (C161) | b |
- r31C | C31-32 | pwC1 p45 | S2 | F8 repeat | «نه، ۳۰۰ نیست» (C200): no disputed mark, no stale, no «پس چند است؟» | b |
- r31C | C31-33 | pwC1 p42 📜 | S3 | new (story) | compound proposal text scrambled in 📜 «(۶۴ میلیون و ۶۴ ⇐ ۲۰۰ میلیون و ۵۰۰)»; history «۵۰۰: ⇐ ۲۰۰:» | b |
- r31C | C31-34 | pwC1 p33–p34 📜 | S3 | F17 repeat | accepted proposal leaves no 📜 line though the page line says «پذیرفته ثبت شد» | b |
- r31C | C31-35 | pwC2 p4 | S3 | new (post-check, C31-6 shape) | her own reported fix «گامِ ۳ حالا درست شد» read as a correction claim ⇒ rewrite | b |
- r31C | C31-36 | pwC2 p24 | S2 | F8 repeat | «۲٪ نه ۱٪» replaced the list marker «۱)» ⇒ «۲)»; live statement and ledger untouched | b |
- r31C | C31-42 | s29 p9 📜 | S3 | F17 repeat (C31-3 shape) | the correction sentence itself also filed as a «داده (از گفت‌وگو)» row | b |
- r31D | D31-3 | S3 | تکرار (خانوادهٔ پیکان‌ها، B24·D16) | در یک سطر «۲۴ ⇐ ۲۶، ۳۲ ⇐ ۴۰» و «۷۸۰۰ هزار ⇒ ۷۲۰۰ هزار» | arD2 📜 retract |
- r31D | D31-9 | S2 | F8 | اصلاحِ ۲ م و ۴۰۰ ⇒ ۷۰۰ «۳ م و ۴۰۰» ِ فهرستِ خرج را هم عوض کرد | tD3 p38 |
- r31D | D31-10 | S2 | F8 | باقی‌ماندهٔ ۸ ⇒ ۷ پیشنهاد نشد | tD3 p40 |
- r31D | D31-11 | S3 | F8 | نفیِ بی‌عدد (C200) هیچ اثری نداشت | tD3 p43 |
- r31D | D31-12 | S2 | F8 | بازه ⇒ «۱۴۰»؛ حسابِ برادر جابه‌جا شد، حسابِ خودش نه | tD3 p45 |
- r31D | D31-13 | S2 | F8 | پیشنهادِ غلطِ ۱۰ ⇒ ۹ و ۱۰ ⇒ ۱۰٫۵ (درست ۱۲ و ۱۴) | tD3 p47/p48 |
- r31D | D31-25 | S2 | F8 | اصلاحِ دادهٔ حسابِ فقط‌گفت‌وگویی: حسابِ وابسته کهنه نشد و ✓ ماند | tD1 p26–p28 |
- r31D | D31-31 | S3 | surface | دو سطرِ ناسازگار برای یک اصلاح | s35 p14 |
- r31D | D31-37 | S3 | F8 | «— «۱۸ میلیون، ۴ میلیون و ۷۰۰»: از «۵ متر در ۴ متر» حساب شده بود؟» — پرسشِ نادرست: ۱۸ میلیون پس‌انداز است، نه حسابِ طول | tD1 p8 (addendum, N3) |
- r31D | D31-23 | tD1/tD3: «↪ این سطر/گامِ n مالِ مسئلهٔ «…» است» دکمهٔ جابه‌جاییِ سطر است (a40_dossier.js mvApply28، کلاسِ lp-dmv)، نه ادعای صفحه. نامهٔ اصلاحیه فرستاده شد. ایرادِ واقعیِ همین دکمه‌ها: D31-26 («c:0»). |
- r31D | D23-12 | s38: STILL (اصلاحِ درس چسبیده، نه جایگزین) |
- r31D | D25-24 | s31: STILL («# کارِ پیشینِ تو» برای گزارشِ تمرین) |
- r31D | D26-38 | s38: STILL (نتیجهٔ کهنهٔ a²b/3 (S2)) |
- r31D | D30-6 | tD3: CHANGED (p11 کهنه شد ✓ ولی دفترِ کارِ پیشین (📜 و پرامپتِ p51) گامِ ۲ را «۱۸۵ ✓ درست» بی‌نشانِ کهنه نشان می‌دهد؛ ۱۹۰ ⇒ ۱۹۵ پیشنهادِ تازه نداد) |
- r32A | A32-1 | s09 | S3 | c219 | F8/propagate new | other | after 380⇒400 her profit lines built on 380 got no ⟳ stale mark |
- r32A | A32-2 | s09 | S2 | p20 | F8 new | other | second correction of same datum (400⇒390) changed only «داده به حرفِ خودت»; statement + form draft still 400 |
- r32A | A32-3 | s09 | S3 | p18 | F8 new (pilot) | page-decided | clear new-wording correction ⇒ closed «اصلاحِ … به …؟» ask (noise) |
- r32A | A32-4 | s02 | S3 | p8 | F8/propagate | verify-failed | «از ۱.۶ حساب شده بود؟ رابطه‌اش را نشناخت» though 1.6 is in the result (same r31, unnamed) |
- r32A | A31-22 | s02 | S3 | p16 | F2/F8 | other | STILL «پس ۱۴۰۰ هزار تومن» no ✓ |
- r32A | A31-23 | s02 | S3 | p17 | F8 | model-missed | STILL «آره ۱۲ درصد بود» not linked to ✗ line |
- r32A | A31-12 | s02 | S3 | p8 | F8 | other | STILL statement lost «ارتفاع» |
- r32A | A32-5 | s08 | S1 | p14 | F8 repeat (A31-24 shape) | verify-failed | take-back of a checked answer ⇒ her correct «۹+۴=۱۳» rewritten to «۹+۴ = ۱۴» and ✗ in 📜 (model msg pointed at the equation, class d) |
- r32A | A31-30 | s08 | S3 | p12 | F2/F8 | other | STILL «آره ۷ لیتر اضافه میاد» نسنجیده |
- r32A | A31-12 | s03 | S3 | p15 | F8 | other | STILL garbled guess text after correction (even with model old) |
- r32A | A32-3 rep | s03 | S3 | p21 | F8 pilot | page-decided | closed ask on a clear new-wording correction |
- r32A | A32-6 | s03 | S3 | p22 | F8/propagate | other | after 50⇒49 her ✗ «۵۰ − ۴۲ = ۷» (right with 49) not re-checked/stale; no echo of her words |
- r32A | A31-27 | s04 | S3 | p22,p26 | F8 | display | STILL stale base label «از ۴ نفر» when previous was 5/6 |
- r32A | A31-26 | s04 | S3 | p19 | F8 (C96) | model-missed | STILL lawyer's info as «به حرفِ خودت» |
- r32A | A31-30 | s06 | S3 | p9 | F2/F8 | other | STILL «آره ۸ تا می‌مونه» نسنجیده |
- r32A | A32-8 | s07 | S2 | p10 | F8/propagate | page-decided | NEW REGRESSION: 17⇒16 marks measured «۱۱» as computed from 17 «(۱۱ ⇒ ۱۰)»; not in r31 |
- r32A | A31-33 | s07 | S2 | p12 | F8 | page-decided | STILL/CHANGED nonsense stale «(۱۶ ⇒ ۱۸، ۱ ⇒ ۳)»; hours no longer rewritten; statement not updated |
- r32A | A32-4 rep | s07 | S3 | p7 | F8/propagate | page-decided | «شاید بر ۹ بنا بود» for unrelated result |
- r32A | A31-31 | s07 | S3 | p10 | F8 | other | STILL last difference not staled |
- r32A | A32-10 | pA2 | S2 | p11 | F8 new (pilot ARB corr) | page-decided | ignored closed ask read as NO via look-alike «۲۰۰» (profit) ⇒ correction 200⇒180 lost, unrelated words echoed «به گفتهٔ خودت» |
- r32A | A32-3 rep | pA2 | S3 | p10 | F8 pilot | page-decided | closed ask on clear correction |
- r32A | A29-22 | pA2 | S3 | p9 | F8 (C96) | display | STILL «تولیدی گفت» no source label |
- r32A | A31-35 | pwA1 | S3 | p3 | prior | page-decided | STILL accepting step 3 ⇒ «تأییدِ تو ✓» on steps 1–2 too |
- r32A | A32-11 | pwA1 | S3 | p10 | F8/prior | display | after taking back an objection sys says «چیزی ثبت نشده بود» while the ledger recorded and withdrew it |
- r32A | A31-39 | oA1 | S2 | p6 | F8/propagate | verify-failed | STILL 10⇒12 proposes «۴۵ ⇒ ۵۴» (should be 66), rests [] this time |
- r32A | A32-16 | tA1 | S2 | p7 | F8 | verify-failed | refuted guess «دبیش دقیقه‌ای ۲ لیتره» rewritten to «… ۱٫۶ لیتره» with «سرانجام: رد شد» (true value shown as refuted); model retract on a tested guess contributes (d) — possible regression |
- r32A | A32-18 | s01 | S2 | p73 | F8 | other | NEW REGRESSION: after take-back «همون ۱۸ میلیون درست بود» statement stays «… ۱۹ میلیون …» (r31 reverted it); same model reports |
- r32A | A31-14 | s01 | S2 | p65,p73 | F8 | other | STILL accepted dependents not staled after take-back |
- r32A | A31-13 | s01 | S3 | p71 | F8 | page-decided | STILL «کدام پیشنهاد؟» though both named |
- r32A | A31-12 | s01 | S3 | p69 | F8 | other | STILL statement drops «اجاره الان» |
- r32B | B31·D5 | s16 | S3 | post | STILL | F8 | display | 📜 «نتیجه: رسید به عرض ۴ و طول ۸» unmarked after 24⇒30 (🧭 has it) |
- r32B | B32·D5 | aB3 | S3 | p11 | new | F8 | verify-failed | «۳ میلیون کسری» (21−18) not named stale |
- r32B | B31·D5 | aB3 | S3 | post | (shape, comp. b) | F8 | display | old calc/result rows unmarked after 18⇒19 |
- r32B | B24·D15 | bp1 | S3 | p11 | CHANGED | story | page-decided | verification proposal after her own check |
- r32B | B31·D19 | bp2 | S2 | p10 | STILL | F8 | verify-failed | after ✏️: «۷٫۵ ⇒ ۷، ۷۵۰۰ ⇒ ۷۰۰۰» built on stale 50 (true 8.4/8400) |
- r32B | B32·D9 | bp2 | S2 | c30/post | new (first time answered) | F8 | verify-failed | closed ask proposed and stored «سه تا بشکه‌ی ۲۰۰ لیتری که فقط ۴۴۰ لیتره!» «به تأییدِ خودت» (3×200=600) |
- r32B | B31·D17 | bp2 | S3 | p8 | STILL | F8 | page-decided | «۷۵ ⇒ ۹۰» revives her retracted 75 |
- r32B | B31·D13 | s17 | S3 | p6/post | STILL | F8 | display | ✏️ calc row stale & unmarked; «اصلاح شد» list doubled; other stale rows unmarked |
- r32B | B27·D6 | s17 | S3 | post | (shape, comp. b) | F8 | display | 🧭 «مانده» still the first ✏️ after four corrections |
- r32B | B32·D11 | s19 | S2 | p15/p16 | NEW REGRESSION | F8 corrAsk/ARB | page-decided | her «درسته» to the date ask also closed the pinned ask → pinned silently set to «۱۸ هفته تا عروسی بود نه ۱۶، …»; her explicit «۱۹» never reached pinned/live statement |
- r32B | B32·D12 | s19 | S2 | p16 | new | F8 | verify-failed | party «نیم/یه کیلو» called «حساب‌شده از ۱۶ هفته» ⇒ «۰٫۵ ⇒ ۰٫۴۲، ۱ ⇒ ۱٫۱۹» (T9 failed) |
- r32B | B31·D14 | s19 | S3 | p14 | STILL | F8 | verify-failed | statement «۱۸ هفته تا عروسی بود نه ۱۶ برادرم…» |
- r32B | B31·D15 | s19 | S3 | p5 | STILL | F8 | verify-failed | «۴ کیلو کم کردم» unchanged after «۳٫۵… نه ۴» |
- r32B | B31·D9 | s11 | S2 | c54/post | CHANGED | F8 | verify-failed | stale nums named in chat; after «بله» form «کل» = «۸×۸ … ۴۹ دومینو»; data/unknown/cond 98/49 unasked & unmarked |
- r32B | B32·D14 | s14 | S1 | p8/post | new arm (r17 rc4- shape) | F8 take-back | verify-failed | after «نه، جوابم عوض شد: ۰.۱۹» (model rests verdict/solved) problem stays «حل شد — وارسی شد — نتیجه سالم ماند» with wrong 0.19 |
- r32B | B28·D15 | s18 | S3 | p10/post | STILL | F8 | display | one ✏️ item listed 3×; 📜 no-op «(اصلاح شد ⇐ same)» verdict row |
- r32B | B31·D27 | pwB1 | S2 | p12 | STILL | F8 | verify-failed | coincidental 1/1.5/3.06 + step 9 stale; true dependents unnamed |
- r32B | B27·D6 | pwB1 | S3 | post | (shape, comp. b) | F8 | display | 🧭 stale «مانده» after her recompute |
- r32B | B32·D16 | pwB2 | S3 | p7 | new | F17 | display | take-back reply «چیزی ثبت نشده بود» while 📜 shows the rejection and its withdrawal; rejection reached coach one turn late |
- r32B | oB1 | B32·D18 | S3 | NEW | p26 | «این‌جا هم عوض شود؟» برای هدفِ سنجاق‌شده (۵⇐۴) — datum ِ دیگر | page-decided |
- r32B | oB1 | B32·D19 | S3 | NEW | post | ««باز» (اصلاح شد ⇐ «»)» | display |
- r32B | nB1 | B28·D9 | S2 | STILL | post 📜 کف | دفترِ ۲ گامیِ قفسه در 📜 کف؛ دفترِ ۴ گامیِ کف و اصلاح‌های ۱٫۴۴/۴۸۰ نیست | page-decided |
- r32B | nB3 | B31·D37 | S3 | CHANGED | p14 | اصلاحِ بازه ۱٫۷⇒۱٫۹؛ بازه دادهٔ جدا نشد | page-decided |
- r32B | nB3 | B32·D22 | S3 | NEW | p9,p12 | «این‌جا هم عوض شود؟» برای همان داده‌ای که اصلاح شد | page-decided |
- r32B | dB3 | B32·D19 | S3 | NEW-shape | 📜 | ««—» (اصلاح شد ⇐ «۵ آبان»)» | display |
- r32C | C31-8 | pC1 | s43 | S3 | F17 | other | STILL: دفترِ کارِ پیشین در 📜 نیست |
- r32C | C28-4 | s29 | p14/s134 | S3 | F8 | page-decided | STILL: «همون ۱۷ درسته» ⇒ بازسنجیِ ۱۴ |
- r32C | C25-8 | s23 | p4/p14 | S2 | F8 | page-decided | STILL |
- r32C | C25-15 | s23 | p10 | S2 | F8 | other | STILL |
- r32C | C29-14 | s23 | p15 | S2 | F8 | other | STILL (۱٫۸۲) |
- r32C | C29-13/C30-2 | s23 | p19 | — | F8 | — | CHANGED ⇒ C32-5 |
- r32C | C30-4 | s23 | p21 | S3 | F8 | display | CHANGED: مقدار درست، برچسبِ کهنه از عددِ جایگزین‌شده |
- r32C | C31-29 | s23 | try2 p17 | S3 | F8 | verify-failed | STILL |
- r32C | C32-5 | s23 | p19,p24,p25,p26,p31,p47 | S2 | F8 propagate | other | پیشنهادِ بازحساب از پایهٔ کهنه (۲٫۴، ۴، ۲٫۶۷، ۴، ۴٫۷۵) |
- r32C | C32-7 | s23 | p31 | S2 | F8 propagate | page-decided | دادهٔ «۸» حاصلِ مهمان‌ها خوانده شد (۸ ⇒ ۸٫۵) |
- r32C | C32-8 | s23 | p34 | S3 | F8 ask | page-decided | «نه، <مقدارِ سوم>» ⇒ «همان ماند»؛ دو خطِ ناسازگار |
- r32C | C32-9 | s23 | p38–p47 | S3 | ledger | other | دفتر از «۱۷ × ۳ = ۵۱» نیاموخت؛ QL تکرار |
- r32C | C32-11 | s23 | p33 | S3 | F8 ask | display | پرسشِ «۲۵۰ هزار را پس می‌گیری؟» بی مقدارِ تازه |
- r32C | C32-12 | s23 | p20 | S2 | F8 | verify-failed | پذیرشِ «۳۰ ÷ ۸» پس از اصلاحِ ۸ ⇐ ۱۰ |
- r32C | C31-17 | aC1 | p8 | S3 | F8 | page-decided | STILL |
- r32C | C31-31 | pwC1 | p26 | S3 | F8 | other | STILL |
- r32C | C31-32 | pwC1 | p44 | S2 | F8 | page-decided | STILL |
- r32C | C28-14 | pwC1 | p30 | S2 | ledger | other | STILL |
- r32C | C29-10 | pwC1 | p35 | S2 | F8 | page-decided | STILL |
- r32C | C29-12 | pwC1 | p34 | S2 | F8 | other | STILL ⇒ C32-17 |
- r32C | C32-17 | pwC1 | p34 | S2 | F8 propagate | other | گام‌های ۵ و ۸ دیگر کهنه نمی‌شوند؛ پایهٔ «۲» |
- r32C | C30-15 | pwC1 | p35 | S2 | F8 | page-decided | STILL/CHANGED |
- r32C | C30-16 | pwC1 | p42 | S2 | F8 | verify-failed | STILL |
- r32C | C30-9 | pwC1 | p38 | S3 | F8 | display | CHANGED: 📜 کهنه درست، گفت‌وگو «چیزی نبود» |
- r32C | C32-16 | pwC1 | p22/p38 | S3 | F8 | display | «چیزی برای عوض کردن نبود» ناسازگار با دفتر/📜 |
- r32C | C25-15 | pwC2 | r31p24 | S2 | F8 | other | STILL: ۱٪⇒۲٪ گام‌ها کهنه نشدند (C31-36 CHANGED) |
- r32C | C31-22 | aC3 | p51/s101 | S3 | F8 | model-missed | CHANGED: پرسشِ بدشکل |
- r32C | C31-23 | aC3 | s103 | S2 | F8 | other | STILL و بدتر |
- r32D | R32-D-2 | S3 | oD1 | p9 (s24) | بله (پیامدِ رفعِ D31-1) | page-decided | اصلاحِ «۰٫۳ ⇐ ۰٫۲۵ گرم» به سطرِ مجهولِ تازهٔ «یکی اینکه ۰٫۳ گرم از دلِ نویز…» نرسید |
- r32D | R32-D-3 | S2 | dp2 | p9، p10 | بازوی تازه (r31 اجرا نشده) | page-decided | اصلاح در واحدِ دیگر: «یه دقیقه» ⇒ «۲۰۰ ⇒ ۲۰» (درست ۱۲۰۰)؛ «نیم دقیقه» ⇒ «۲۰۰ ⇒ ۱۰» (درست ۶۰۰) |
- r32D | R32-D-5 | S3 | tD3 | p54 (s66) | بازوی تازه | other | «بله» ِ او در گفت‌وگو به «این‌جا هم عوض شود؟» ِ خودِ صفحه بی اثر (فقط دکمه) |
- r32D | R32-D-7 | S3 | tD3 | p55 (s68) | بازوی تازه | page-decided | اصلاحِ صریح در مقیاسِ تومان («۲۸۰۰ هزار تومنه، اون ۲ میلیون و ۷۰۰ رو قاطی کردم») ⇒ پرسشِ بستهٔ زائد |
- r32D | R32-D-8 | S2 | tD3 | p38، p56 | نه (در r31 هم بود، ثبت نشده بود؛ N3 C197) | page-decided | نتیجهٔ «۱۰٪ تخفیف ⇒ ۲ میلیون و ۱۶۰» پس از اصلاحِ اجاره کهنه نشد |
- r32D | R32-D-10 | S3 | dp2 | p11 | بازوی تازه | page-decided | پس از «۷۲ km/h نبود، ۲۵ m/s» گامِ ۱ «۷۲۰۰۰ ÷ ۳۶۰۰ = ۲۰» کهنه نشد |
- r32D | R32-D-11 | S3 | s31 | p5 (s9) | بله (F8-4) | page-decided | «پس جوابم غلط بود!» ⇒ «❓ … را خودت رد کردی؟» |
- r32D | R32-D-12 | S3 | s31 | 📜 | بله (همراهِ F8-4) | display | در 📜 فقط پرسشِ بسته ماند؛ جوابِ او و «ردشده ثبت شد» نیامد |
- r33A | A33-2 | s09 | S1 | p16→c231, p31 | persistence (new, pre-existing code since r25/26) | other | after her contest of a ✗, session record carries BigInt (`coach.arithRe…sv30.v.n`) ⇒ JSON.stringify of all records throws ⇒ no save («ذخیره ناموفق (فضای مرورگر)»); reload lost p16–p24, her 🎯, two cost corrections |
- r33A | A32-2 | s09 | S2 | p21, p26 | F8 STILL | other | second correction of same datum reaches only «داده به حرفِ خودت» (and chat stmt); live statement + form datum keep 400 / 32 |
- r33A | A33-1 | s09 | S3 | p20 | F8 | verify-failed | phrase fix «هر کیک ۴۰۰ هزار درمیاد» pasted into statement/form ⇒ «… هر کیک الان هر کیک ۴۰۰ هزار درمیاد تموم میشه» |
- r33A | A32-3 | s09 | S3 | p19 | F8 STILL (phrase fix only) | page-decided | closed «اصلاحِ … به …؟» although both values in her sentence (fix given as phrase) |
- r33A | A32-1 | s09 | S3 | p20 | staleness STILL | other | profit lines built on 380 got no ⟳ |
- r33A | A33-6 | s02 | S2 | p20 | staleness | page-decided | take-back «۲ تا میله» ⇒ «۱٫۳۳ (۴ ÷ ۳) کهنه … ۱٫۳۳ ⇒ ۲» |
- r33A | A33-8 | s02 | S2 | p22 | F8 take-back | page-decided | return to «۳ میله» refused «خودت آزمودی و رد شد» (no test); record keeps «۲» |
- r33A | A32-4 | s02 | S3 | p8 | F8 STILL | page-decided | «از «۱.۶» حساب شده بود؟ … رابطه‌اش را نشناخت» |
- r33A | A31-23 | s02 | S3 | p17 | F8 STILL | model-missed | «آره ۱۲ درصد بود» not linked to the ✗ |
- r33A | A33-9 | s08 | S2 | p14 | F8 take-back | page-decided | take-back of 5&9 puzzle answer also removed «حل شد»/«وارسی شد» of the 7&11 problem |
- r33A | A33-11 | s08 | S2 | p14 | F8 take-back | page-decided | title/statement of her puzzle rewritten «… چطوری ۱۴ دقیقه؟» (13 was the target) |
- r33A | A33-12 | s08 | S2 | p15 | F8 (A32-18 shape) | other | «همون ۱۳ درست بود» ⇒ title/statement stay «۱۴», solved not restored |
- r33A | A33-10 | s08 | S3 | p14 | staleness | page-decided | «۱۷» (her wrong 7+11) «کهنه» from «۱۳ دقیقه» + ask |
- r33A | A33-15 | s03 | S3 | p22 | staleness (R32-D-4 shape) | page-decided | «۵۰ نقطه» fix ⇒ ask «۱ + … + ۱۰ = ۵۰: از «۵۰» حساب شده بود؟» |
- r33A | A31-12 | s03 | S3 | p16 | F8 STILL | other | corrected guess text garbled «… می‌شه بیشترین فاصله خودِ ضلعه، یعنی ۱» |
- r33A | A33-16 | s04 | S2 | p24, p25 | staleness | page-decided | **regression vs r32**: proposal «۲٫۷۵ میلیارد ⇒ ۳ میلیارد» (12÷4 with stale heirs) when heirs are 6/5; same line given two proposals (3 and 2); r32 gave ⇒2 / ⇒2.4 (caveat: my model also reported «همون ۲٫۲/۲٫۷۵ درسته» as results) |
- r33A | A33-17 | s04 | S3 | p27 | staleness/A30-11 | page-decided | range ⇒ «۲ ⇒ ؟ (رابطه … یکنوا نیست)» on a stale line; 2.4 not marked |
- r33A | A31-27 | s04 | S3 | p21, p25 | F8 STILL | display | label «عددهای حساب‌شده از «۴ نفر»» |
- r33A | A30-10 | s04 | S3 | p24 | F8 STILL | display | label «… از «۸ میلیارد»» |
- r33A | A31-26 | s04 | S3 | p18 | F8 STILL | model-missed | source «وکیل» not recorded |
- r33A | A31-33 | s07 | S2 | p12 | staleness STILL | page-decided | 8⇒9 ⇒ «(۱۶ ⇒ ۱۸، ۱ ⇒ ۳)» on measured heights; chat statement stays 8 |
- r33A | A32-8 | s07 | S3 | p12 | staleness CHANGED | page-decided | measured «۱۱» now asked «از «۸» حساب شده بود؟» (no longer «⇒ ۱۰») |
- r33A | A31-31 | s07 | S3 | p10 | F8 STILL | other | last diff «۲» not stale after 17⇒16 |
- r33A | A32-9 | s10 | S2 | c224 | route CHANGED | other | 🧭 «حدس: ممکن نیست — داوریِ خودت: درست بود» after 4-seat correction (destination now «حل شد ✓») |
- r33A | A33-20 | pA2 | S3 | p13 | staleness | other | 12%⇒10% did not stale «۸۷۵ × ۱٫۱۲ = ۹۸۰» used in her price |
- r33A | A29-22 | pA2 | S3 | p10 | F8 (C96) STILL | display | «تولیدی گفت …» no source label |
- r33A | A33-22 | pwA1 | S2 | p10–p16 | prior/F8 (A32-11 CHANGED) | page-decided | taking back her rejection of step 2 (retract what=said) ⇒ «گامِ ۴ کهنه شد … دوباره حساب شود · ازسرگیری از گامِ ۴» until model re-check p17 |
- r33A | A31-39 | oA1 | S2 | p6 | propagate STILL | verify-failed | «(۴۵ ⇒ ۵۴)» + copy ask «۱۲ × ۹ ÷ ۲ = ۵۴» (right 66) |
- r33A | A33-23 | tA1 | S3 | p15 | loop/surface | display | take-back of «نه» on a tool ⇒ chat «چیزی در صفحه ثبت نشده بود» while the sheet recorded and noted «پس گرفته شد»; no «کدام؟» (model gave retract, not sys_fit) |
- r33A | A31-12 | s01 | S3 | p69 | F8 STILL | other | statement «… کردم: ۱۸ میلیون و ۵۰۰، با …» («اجاره الان» dropped) |
- r33A | A31-14 | s01 | S3 | p65, p73 | F8 STILL | other | dependents (1.6M after 2.7; 23.18/0.39 after back to 18) not stale |
- r33A | A33-24 | s01 | S3 | p65/p68 | F8 | display | 2.7 «ثبت نشده بود» yet back-correction «۲٫۴ (⇐ ۲٫۷)» |
- r33B | B31·D5 | s16 | S3 | post | STILL | F8 | display | 📜 «نتیجه: رسید به عرض ۴ و طول ۸» unmarked after 24⇒30 (🧭 has it) |
- r33B | B32·D14 | s14 | — | p8 | CHANGED (S1 gone: closure open/unverified, 📜 «وارسی نشد») | F8 take-back | — | residual in 🧭 → B33·D1 |
- r33B | B33·D1 | s14 | S2 | post | new (residual of B32·D14) | F8 take-back | page-decided | 🧭 «مانده: فقط بازنگریِ خودت — حل به نتیجه رسید» after take-back to unverified wrong 0.19 |
- r33B | B33·D2 | s14 | S3 | p8 | new (pre-existing r32, unbooked) | F8 | display | «کارنامه: همان کار با مقدارِ درست دوباره ثبت شد» calls unverified 0.19 «مقدارِ درست» |
- r33B | B31·D13 | s17 | S3 | post | STILL | F8 | display | «نتیجه: ۲۴ × ۰.۸ = ۱۹.۲ ✓» twice, unmarked after corrections; 24/18/3.6 rows unmarked |
- r33B | B27·D6 | s17 | S3 | post | CHANGED (bar names 200⇐180, not the later two) | F8 | display | 🧭 «مانده» names one correction only |
- r33B | B28·D15 | s18 | S3 | p9/post | STILL | F8 | display | ✏️ item listed 3×; no-op «(اصلاح شد ⇐ same)» verdict row |
- r33B | B33·D3 | s18 | S3 | p7 | NEW REGRESSION | F8 corrAsk | page-decided | «این‌جا هم عوض شود؟» for «داده (از گفت‌وگو)» = same rate datum after explicit «۶ … نه ۵» (r32: applied without ask); row stays «۵» |
- r33B | B32·D12 | s19 | S2 | p14/p16 | STILL | F8 staleness | verify-failed | party «نیم کیلو» = «حساب‌شده از ۱۶ هفته» ⇒ «۰٫۵ ⇒ ≈ ۰٫۴۴/۰٫۴۲» |
- r33B | B31·D15 | s19 | S3 | p5 | STILL | F8 | verify-failed | «۴ کیلو کم کردم» unchanged after «۳٫۵… نه ۴» |
- r33B | B33·D4 | s19 | S2 | p16/post | new (A32-2 shape; in r32 under B32·D11) | F8 second corr | page-decided | live statement stays «۱۸ هفته…» after 18⇒19 |
- r33B | B33·D5 | s19 | S3 | p16/post | new | F8 corrAsk | page-decided | 4 open copy-asks still propose «۱۸» after «۱۹» (pinned ask stays open after model re-emitted pinned 19) |
- r33B | B33·D6 | s19 | S3 | post | new (pre-existing r32 oB1) | display | display | 🎯 row ««باز» (اصلاح شد ⇐ «»)» |
- r33B | B24·D15 | bp1 | S3 | p12 | STILL | story | page-decided | «وارسیِ نقطه‌های حساس» proposal after her own check |
- r33B | B31·D19 | bp2 | S2 | p10 | STILL | F8 staleness | verify-failed | after ✏️ «۷٫۵ ⇒ ۷، ۷۵۰۰ ⇒ ۷۰۰۰» on stale 50 (true 8.4/8400) |
- r33B | B32·D9 | bp2 | S2 | c30/post | STILL | F8 corrAsk | verify-failed | ask proposed/stored «سه تا بشکه‌ی ۲۰۰ لیتری که فقط ۴۴۰ لیتره!» |
- r33B | B31·D17 | bp2 | S3 | p8 | STILL | F8 | page-decided | «۷۵ ⇒ ۹۰» revives retracted 75 |
- r33B | B31·D9 | s11 | S2 | post | STILL | F8 | verify-failed | unknown/data/cond 49/98, plan 50/48 unmarked after 10×10⇒8×8 |
- r33B | B32·D5 | aB3 | S3 | p11 | STILL | F8 staleness | verify-failed | «۳ میلیون کسری» not named stale |
- r33B | B31·D5 | aB3 | S3 | post | STILL | F8 | display | old calc rows unmarked after 18⇒19 |
- r33B | B31·D27 | pwB1 | S2 | p12 | STILL (CHANGED: step 9 no longer stale; «۱ ⇒ ۲» remains) | F8 staleness | verify-failed | coincidental cost-share «۱» from «۱۵ متره» |
- r33B | B27·D6 | pwB1 | S3 | post | STILL | F8 | display | 🧭 stale after her recompute |
- r33B | B32·D16 | pwB2 | S3 | p5/p7 | STILL | F17 | display | take-back reply «چیزی ثبت نشده بود» while 📜 has rejection+withdrawal; rejection one turn late |
- r33B | B28·D9 | nB1 | S2 | post | STILL | story | page-decided | shelf prior in floor 📜; floor 4-step ledger + 1.44/480 corrections absent |
- r33B | B33·D11 | nB1 | S3 | post | new | story | page-decided | final check «۲۳ × ۱٫۴۴ = ۳۳٫۱۲» shown as self-correction of step 2 «۳۰ ÷ ۱٫۵ = ۲۰» |
- r33B | B33·D6 | nB1 | S3 | post | STILL | display | display | 🎯 rows «باز» (اصلاح شد ⇐ «») |
- r33B | B31·D42 | nB2 | S3 | p7,p8,p10 | STILL | F8 | page-decided | discarded wrong «۲ میلیون و ۸۵۰» still gets ⇒ proposals |
- r33B | B31·D37 | nB3 | S3 | p15 | REOPENED | F8 | verify-failed | cake-range correction ⇒ «چیزی ثبت نشده بود» (r32 had ⇒ ۱ میلیون و ۹۰۰) |
- r33B | B33·D17 | nB3 | S3 | p14 | new | F8 | page-decided | 10% discount held constant: ۲ میلیون و ۱۶۰ ⇒ ۲ میلیون و ۴۶۰ (should ۲ میلیون و ۴۳۰) |
- r33B | B33·D7 | nB3 | S3 | post | STILL | story | page-decided | 🧭 «۱ گام از ۳ مانده» after full recompute |
- r33B | B32·D18 | oB1 | S3 | p27 | STILL (+cross-problem) | F8 | page-decided | «این‌جا هم عوض شود؟» for goal «۴ به‌جای پنج» and for dinner goal «۴ به‌جای ۵» |
- r33B | B32·D19 | oB1 | S3 | post | STILL | display | display | «باز» (اصلاح شد ⇐ «») ×3 |
- r33B | B33·D21 | oB1 | S3 | p26 | new | F8 | page-decided | «اون رو فعلاً ثبت نکن» (other topic) closed pending soup date ask |
- r33C | C31-8 | pC1 s43 | S3 | other | «کارِ پیشینِ تو» به 📜 نمی‌رسد (STILL) |
- r33C | C33-3 | s29 p8/s107 | S2 | page-decided | اصلاحِ ۴۰⇒۴۴ ِ لبهٔ باغچه ⇒ «این‌جا هم عوض شود؟» برای دادهٔ حوض «۴۰ متر از درِ ورودی» (مسئلهٔ دیگر، عددِ هم‌سان) — تازه |
- r33C | C33-7 | oC1 p8/s8, s57–s58 | S2 | page-decided | اصلاحِ «۱۵ ⇒ ۱۲»: عنوان و صورتِ 🔭 («… ۱۵ ساعت …») که از پیامِ دیگری ساخته شده بود نه عوض شد، نه کهنه، نه پرسیده (انتخابِ رکورد فقط با پیامِ منشأ؛ ریشهٔ A32-2) |
- r33C | C33-15 | pwC1 p36/s83, s109 | **S1** | page-decided | **پسرفت**: اصلاحِ دبیِ پمپِ برادر (۱۲ ⇒ ۹) گامِ ۳ ِ کارِ پیشین را بی «آره» به «۹ پنل» بازنویسی کرد، «به دستِ خودش» و «✓ درست» نشان داد؛ «۵۲ ⇒ ۴۹» (۱۲ متر افتِ فشار ≠ ۱۲ م³/ساعت) |
- r33C | C32-17 | pwC1 p32 | S2 | other | STILL: پایهٔ «۲» به‌جای ۲٫۵؛ گام‌های ۱، ۵، ۸ کهنه نشدند |
- r33C | C28-14 | pwC1 p28 | S2 | other | STILL: گامِ بازنویسی‌شدهٔ «۱۲۵» کهنه نشد؛ «۱۰۰ ⇒ ۱۵۰» |
- r33C | C30-16 | pwC1 p40 | S2 | verify-failed | STILL: پس‌گرفتنِ اصلاح ⇒ «چیزی نبود»، نشانِ کهنه ماند |
- r33C | C30-16 | aC3 p45 | S2 | verify-failed | REOPENED در aC3 (دورِ ۳۲ PASS): پس‌گرفتنِ اصلاحِ کامیون ⇒ «چیزی نبود»؛ حساس به شکلِ retract |
- r33C | C25-15 | s23 s216 | S2 | other | STILL: گامِ ۸۷۵ ≈ ۲٫۸ کهنه نشد |
- r33C | C33-19 | s23 p38 | S3 | page-decided | QL: «بر «۱۰» بنا بود که خودت به «۹» اصلاحش کردی» پس از پس‌گرفتنِ ۹ |
- r33D | s31 | D25-24 | STILL | p16 | «# کارِ پیشینِ تو» برای گزارشِ تمرین در پرامپت | page-decided |
- r33D | s31 | R32-D-11 | NOT EXERCISED | p5 (s9) | مربی retract(ans) نفرستاد ⇒ صفحه پرسشی نساخت؛ رفع ثابت نشد | model-missed |
- r33D | s35 | D31-31 | STILL (CHANGED: واژهٔ خراب) | p14 (s36) | «داده: «۲۰ آبان» (⇐ «۱۵ آبانه») · ثبتِ «از گفت‌وگو»: «۲۰ آبانهه»» + پرسشِ روز با متنِ کهنه | display |
- r33D | s38 | D26-38 | STILL | 📜 | «نتیجه: پس حجم = … = a²b/3!» کنارِ a²b/6، بی نشانِ کهنه | page-decided |
- r33D | s38 | D23-12 | STILL | s18 / 📜 copyask | «این‌جا هم عوض شود؟» برای درس — متنِ تازه = متنِ کهنه + « — اصلاحِ خودم…» | page-decided |
- r33D | arD2 | D31-3 | STILL | 📜 retract | «(۲۴ ⇐ ۲۶، ۳۲ ⇐ ۴۰، ۷۲۰۰ هزار ⇐ ۷۸۰۰ هزار)» — «⇐» برای مقدارِ کهنه، ناهم‌شکل با دیگر سناریوها | display |
- r33D | dp2 | D26-50 | STILL | s10 | «✓ اصلاح شد: حدس: «… طوفان ۲۰۴۰ متر …» (⇐ «… ۷۳۴۴ متر …»)» — رکوردِ حدس بازنویسی شد | page-decided |
- r33D | dp2 | R32-D-10 | STILL (بدتر) | s26 | «اصلاحت رسید، ولی از آن بخشِ پیامت چیزی در صفحه ثبت نشده بود» — ۲۰ m/s و ۲۰۰ کهنه نشدند؛ ادعای نادرست به او | verify-failed |
- r33D | dp3 | D31-18 | STILL (CHANGED) | s34 / 📜 | «طرح: جمعهٔ بعد» ×۲ و ««جمعهٔ بعد» (اصلاح شد ⇐ «تا جمعه یه مثلثِ دیگه…»)»؛ روزِ ثبت‌شده هنوز ۱ آبان | page-decided |
- r33D | oD1 | R32-D-2 | STILL | 📜 | cunk «یکی اینکه ۰٫۳ گرم از دلِ نویز قابل تشخیصه یا نه» و ccalc «۰٫۳ تقسیم بر ۰٫۰۵ = ۶ ✓» پس از «۰٫۲۵» بی نشانِ کهنه | page-decided |
- r33D | tD3 | D31-10 | CHANGED (بدتر ⇒ R33-D-14) | p39→p40 (s52) | «۷ ⇐ ۸» برای یک میز ⇒ ۱۴ عددِ سراسری کهنه | page-decided |
- r33D | tD3 | D31-12 | STILL | p44→p45 (s57) | «۶۰۰ هزار» ِ برادر کهنه نام برده شد + «(رابطه در این بازه یکنوا نیست…)» | page-decided |
- r33D | tD3 | D30-6 | CHANGED (بدتر ⇒ R33-D-15) | p16، p24 | دفتر پس از ۱۹۵: گام‌های ۲/۴ نخست کهنه، سپس بی نشان «درست» | page-decided |
- r33D | tD3 | D30-9 | STILL | p22 (s34) | «داده: «تا ۹۰» (اصلاح شد ⇐ «تا ۹۰»)» | page-decided |
- r34A | A34-5 | s09 | S2 | p25 | staleness (REGRESSION vs r33) | page-decided | stale proposals on «کارِ دیگری» lines (props29/chain) | «۱۶۶۴۰ ⇒ ۱۷۵۴۰» built with stale 12160 & cost 380 (right 16830); label «از «۳۵ تا»»; her 25.6M / 16,320 not named |
- r34A | A34-6 | s09 | S3 | p25 | copy ask (take33 C33-7) | page-decided | copyCands | «این‌جا هم عوض شود؟» for the live statement of the same problem — noise |
- r34A | A34-7 | s09 | S3 | p18/p20 | staleness | page-decided | stale mark on the datum's own row | datum row marked ⟳ «⇒ ۴۰۰ هزار», not refreshed after 390 |
- r34A | A32-1 | s09 | S3 | p18–p20 | staleness STILL | other | stale engine | profit lines on 380 never ⟳ |
- r34A | A32-3 | s09 | S3 | p28 | F8 CHANGED | page-decided | accept gate A.ARB | closed «اصلاحِ … به …؟» for a said-correction with both values |
- r34A | A33-8 | s02 | S2 | p22 | F8 take-back STILL (arm k failed) | page-decided | take33 undo / refuted-guess veto | back to «۳ تا میله» refused «خودت آزمودی و رد شد» citing guess g1; record keeps «۲» |
- r34A | A34-11 | s02 | S3 | p9 | copy ask | page-decided | copy-ask answer reader | form datum changed «به تأییدِ خودش («بله»)» without any yes |
- r34A | A34-12 | s02 | S3 | post | guess ledger | page-decided | form guess vs chat guess | two guess rows for one guess; one «هنوز آزموده نشده» |
- r34A | A32-3 | s02 | S3 | p13 | F8 CHANGED | page-decided | accept gate | closed ask for «ممیز رو جا انداختم» |
- r34A | A32-4 | s02 | S3 | p8 | staleness STILL | page-decided | stale «از … حساب شده بود؟» | 4.005 plainly built on 1.6 |
- r34A | A34-13 | s08 | S2 | p15 | staleness (REGRESSION vs r33 A33-10) | page-decided | stale chain on an `ans` correction across problems | «۱۳، ۲۲، ۱۸، ۱۱، ۴، ۱۵» of the 7&11 puzzle / jug calc marked stale with 5 wrong proposals |
- r34A | A34-14 | s08 | S3 | p16 | take33 undo + stale | page-decided | undo then engine re-mark | after exact restore: chat line says the 7&11 result «دیگر برقرار نیست — بر ۱۴ بنا بود»; her take-back line ⟳ |
- r34A | A32-3 | s08 | S3 | p13 | F8 CHANGED | page-decided | accept gate | closed «۸ ⇒ ۷ لیتر؟» |
- r34A | A34-16 | s03 | S3 | p22 | staleness (REGRESSION vs r33) | page-decided | «دیگر برقرار نیست» line across problems | 5-point proof result «بر ۴۸ بنا بود» after 48⇒49 (record kept حل شد) |
- r34A | A34-7 | s03 | S3 | p18/p21 | staleness | page-decided | stale mark on the datum's own row | her own corrected line ⟳ «حسابِ این سطر … دوباره سنجیده شود» |
- r34A | A33-13 | s03 | S3 | p8 | F8 STILL | other | title on correction | title «نه نقطه …» with statement «۱۰ نقطه» |
- r34A | A30-10 | s03 | S3 | p22 | label STILL | display | stale label | «عددهای حساب‌شده از «۵۰»» for 48⇒49 |
- r34A | A34-17 | s04 | S2 | p13→post | correction / mind card | page-decided | mind-card rebook on a fact correction | false «نتیجه‌ای که گفت — ۱۱ میلیارد تقسیم بر ۵ نفر میشه ۲٫۷۵ میلیارد» credited to her |
- r34A | A34-18 | s04 | S3 | p18 | take33 undo | page-decided | undo matched by value | lawyer's new datum labelled «↩ اصلاحِ «۴ نفر» را پس گرفتی» |
- r34A | A33-16b | s04 | S3 | p24 | staleness STILL | page-decided | tier ج | «۲ ⇒ ۳» |
- r34A | A33-17 | s04 | S3 | p27 | staleness CHANGED | other | range correction | 2.4 (on 12) not marked |
- r34A | A31-27 | s04 | S3 | p21/p25 | label STILL | display | stale label | «از «۴ نفر»» |
- r34A | A30-10 | s04 | S3 | p24 | label STILL | display | stale label | «از «۸ میلیارد»» |
- r34A | A32-3 | s06 | S3 | p10 | F8 CHANGED | page-decided | accept gate | closed «۷ ⇒ ۸ تا؟» |
- r34A | A31-33 | s07 | S2 | p12 | staleness STILL | page-decided | stale tier ج (equal digits) | «۱۶ ⇒ ۱۸، ۱ ⇒ ۳» on measured height / unrelated diff; chat statement stays 8 |
- r34A | A31-31 | s07 | S3 | p10 | F8 STILL | other | stale engine | last difference not marked after 17⇒16 |
- r34A | A32-9 | s10 | S3 | c223/post | story CHANGED | other | guess ledger after corrected datum | 🧭 «حدس · آزموده نشده» though her own test (an arrangement) succeeded |
- r34A | A33-20 | pA2 | S3 | p12 | staleness STILL | other | stale engine on adopted «کارِ دیگری» | 980 (12%) not marked after 12⇒10 |
- r34A | A34-7 | pA2 | S3 | p12 | staleness | page-decided | datum row self-mark | «تولیدی گفت … ۱۲٪» row itself ⟳ |
- r34A | A32-3 | pA2 | S3 | p7 | F8 CHANGED | page-decided | accept gate | closed «۱۷۸٫۵ ⇒ ۱۸۷٫۵؟» |
- r34A | A31-35 | pwA1 | S3 | p3 | prior STILL | page-decided | prior ledger «تأییدِ تو» | «حکمِ گامِ ۳ رو قبول دارم» ⇒ «تأییدِ تو ✓» on steps 1 and 2 too |
- r34A | A31-39 | oA1 | S2 | p6 | F8/propagate STILL | verify-failed | stale proposal + copy ask | «۴۵ ⇒ ۵۴», copy «۱۲ × ۹ ÷ ۲ = ۵۴» (right 66) |
- r34A | A34-26 | oA1 | S2 | p11 | copy ask | page-decided | copy-ask answer reader | the wrong 54 written into her result «به تأییدِ خودش («بله»)» with no yes |
- r34A | A32-3 | oA1 | S3 | p18 | F8 CHANGED | page-decided | accept gate | «۲۵ ⇒ ۱۵؟» |
- r34A | A34-32 | tA1 | S3 | p12 | sheet loop CHANGED | display | sys_fit chat line | no tool name, no take-back of «سنجیدم که … جواب می‌دهد» |
- r34A | A34-33 | s01 | S2 | p71 | F8/stale33 REGRESSION | verify-failed | datum correction ⇒ dependents | rent 18⇒18.5 marked none of 21.96 / 0.37 / 216 / 30 stale |
- r34A | A34-35 | s01 | S2 | p76 | take-back (k) | page-decided | restore of statement | statement back to 18.5 while datum/line say 18 |
- r34A | A31-12 | s01 | S3 | p71 | F8 STILL | other | statement rewrite | «… کردم: ۱۸ میلیون و ۵۰۰، با …» |
- r34B | B31·D5 | s16 | S3 | post | STILL; CHANGED: 🧭 also silent when model ph=u | display | 📜 result stale mark; 🧭 stale note gated by stage | 4/8 result unmarked after 24⇒30 |
- r34B | B34·D4 | s14 | S3 | p9/post | new (arm k) | page-decided | take33 retract-restore omits calc-row stale mark | after take-back of the accepted correction the «حسابِ تو» row still says «۰.۱۶ اصلاح شد (⇒ ۰.۱۹)؛ دوباره سنجیده شود» |
- r34B | B31·D13 | s17 | S3 | post | STILL | display | 📜 result stale mark | «۲۴ × ۰.۸ = ۱۹.۲ — ✓ درست» rows unmarked after corrections |
- r34B | B33·D3 | s18 | S3 | p8 | STILL | page-decided | correction copy ask A.ARB | «این‌جا هم عوض شود؟» for «داده (از گفت‌وگو)» = same rate datum |
- r34B | B32·D12 | s19 | S2 | p17 | CHANGED (0.5 now right; «۱ ⇒ ≈ ۱٫۱۹» false) | verify-failed | stale33 provenance engine | unrelated «۱» read as computed from 16 weeks |
- r34B | B33·D5 | s19 | S3 | p17/post | STILL | page-decided | A.ARB copy asks not refreshed | 3 open asks still offer 18 after 19 |
- r34B | B31·D15 | s19 | S3 | p5/post | STILL | verify-failed | dependent result row | «۴ کیلو کم کردم» unchanged after 3.5 |
- r34B | B31·D9 | s11 | S2 | post | STILL | verify-failed | 📜 form rows stale mark | 8×8 dossier rows still 49/98/50/48 unmarked |
- r34B | B32·D5 | aB3 | S3 | p11 | STILL | verify-failed | stale33 list | «۳ میلیون کسری» not named stale after 18⇒19 |
- r34B | B31·D5 | aB3 | S3 | post | STILL | display | 📜 stale mark | «۱۸ × ۱٫۲ = ۲۱٫۶ ✓» unmarked |
- r34B | B34·D7 | aB3 | S3 | p14 | new (named by take33) | page-decided | take33 plan-close ask | «همان «خرج درمان رو جدا می‌نویسم» بود؟ انجام شد؟» for an ongoing habit |
- r34B | B31·D27 | pwB1 | S2 | p12 | STILL | verify-failed | stale33 provenance list | cost-share «۱» read as from 15 m ⇒ «۱ ⇒ ۲» |
- r34B | B27·D6 | pwB1 | S3 | post | STILL | display | 🧭 «مانده» | bar still «recompute» after her recompute with 18 |
- r34B | B24·D15 | bp1 | S3 | p11 | STILL | page-decided | stage proposal | «وارسی…» proposed after her own check |
- r34B | B31·D19 | bp2 | S2 | p11/post | STILL (chat line gone; dossier only) | verify-failed | ✏️ edit stale engine | stale on old 50: 7.5⇒7, 7500⇒7000 (right: 9⇒8.4) |
- r34B | B33·D7 | bp2 | S3 | post | STILL | display | 🧭 «مانده» | bar «recompute» after her recompute |
- r34B | B31·D38 | nB2 | S3 | p8 | STILL | display | stale list label | «حساب‌شده از «۱۵ هزار»» for 18⇒20 |
- r34B | B34·D9 | nB3 | S2 | p11 | NEW REGRESSION | verify-failed | stale33 calc-row recompute | «با ۳۵۰ هزار ⇒ ۸ میلیون و ۷۵۰» uses old 25 guests next to correct 9,800 |
- r34B | B34·D10 | nB3 | S3 | p12 | new (arm k) | page-decided | take33 statement restore | statement restored as «۲۷،» not «۲۷ نفرن،» |
- r34B | B33·D3 | nB3 | S3 | p13 | REGRESSION here (r33 none) | page-decided | copy ask A.ARB | «این‌جا هم عوض شود؟» for «داده (از گفت‌وگو)» (salon) |
- r34B | B33·D17 | nB3 | S3 | p13 | STILL | page-decided | stale percent dependency | «۲٬۱۶۰ ⇒ ۲٬۴۶۰» (right 2,430) |
- r34B | B31·D38 | nB3 | S3 | p9 | STILL | display | stale label | «از «۲۵ نفرن»» for 27⇒28 |
- r34B | B28·D9 | nB1 | S2 | post | STILL | page-decided | 📜 prior-ledger attribution | floor dossier shows shelves ledger, not its own 4 steps |
- r34B | B33·D17 | nB1 | S3 | p6 | STILL (nB1 shape) | page-decided | stale percent dependency | «۲۲ ⇒ ۲۲ و ۵ ششم» ignores 10% |
- r34B | B32·D18 | oB1 | S2 | p27 | CHANGED (worse) | page-decided | correction propagation to goal draft | «هفته‌ای پنج روز» draft rewritten to «۴» + 2 copy asks |
- r34C | C31-8 | pC1 s34 | S3 | other | a40 📜 ledger | «کارِ پیشینِ تو» به 📜 نمی‌رسد (STILL) |
- r34C | C34-9 | s25 p7/s44 | S3 | verify-failed | a27 retractCheck | اصلاحِ «2·3·5 ⇐ 2·3·4» رد با ««5» به‌تنهایی … نیست — کدام عدد؟» (پرسشِ زائد) |
- r34C | C33-8 | oC1 p19 | S3 | page-decided | A.ARB copy asks | «بله، دادهٔ ۲ رو هم عوض کن» با سه پرسشِ باز ⇒ هیچ خط (STILL) |
- r34C | C34-11 | oC1 p20/s57 | S2 | page-decided | correction engine (past32 records) | پس از «۵ ⇒ ۴»، سطرِ «کارِ گذشته — هفتهٔ اول: کتاب ۵ ساعت …» همان ماند؛ نه کهنه نه پرسیده |
- r34C | C31-49 | s22 p8/s96 | S3 | page-decided | a41 retract plan day | «منظورم شنبه بود» بی «کدام شنبه؟» (STILL) |
- r34C | C31-47 | s22 s142/s167 | S3 | page-decided | correction line beside date ask | «چیزی برای عوض کردن نبود» کنارِ پرسشِ روزِ تازه (STILL) |
- r34C | C31-36 | pwC2 p19/s42 | S2 | page-decided | correction ⇒ prior-step ledger | پس از «۲٪ نه ۱٪» گام‌های ساخته‌شده روی ۱٪ «✓ درست» ماندند، بی پرسشِ وابسته‌ها (STILL) |
- r34C | C34-15 | aC3 p55 | S3 | page-decided | retractCheck range | ❓ زائد برای اصلاحِ بازه‌ای با retract ِ روشن |
- r34C | C34-18 | aC3 p44 | S3 | page-decided | ⟳ second dependent | «۲ م و ۳۰۰ می‌مونه» کهنه نشد |
- r34C | C28-14 | pwC1 p27/s71 | S2 | page-decided | correction ⇒ rewritten step link | پایهٔ کهنهٔ «۱۰۰»؛ گامِ ۱ ِ بازنویسی‌شده «۱۲۵» ⟳ نخورد (STILL) |
- r34C | C29-10 | pwC1 p33/s82 | S2 | page-decided | correction reads other «۵» | «۵۴ میلیون ⇒ ۶۰» از «۵ میلی‌متر» + پرسشِ زائدِ «۱۲، ۵۲؟» (STILL) |
- r34C | C32-17 | pwC1 p31/s79 | S3 | display | stale-base label | برچسبِ «از ۲ هکتار» پس از اصلاحِ دوم؛ دفتر درست ⟳ (CHANGED S2⇒S3) |
- r34C | C31-31 | pwC1 p24 | S3 | other | far dependent | «۱۵ ⇒ ۱۷» نیامد (STILL) |
- r34C | C25-8 | s23 p4/s30, p14 | S2 | page-decided | retract/✏️ ⇒ guess verdict | اصلاحِ تخم‌مرغ و ✏️ ِ شکر/کره حکمِ حدسِ بی‌ربط را کنار گذاشت (STILL + شکلِ دوم REOPENED) |
- r34C | C25-15 | s23 s216 | S2 | other | 📜 plan step | گامِ «۸۷۵ ≈ ۲٫۸» کهنه نشد (STILL) |
- r34C | C29-14 | s23 p15/s163 | S2 | page-decided | stale-base proposal | «۱٫۷۵ ⇒ ≈ ۱٫۸۲» با قالبِ کهنه (STILL) |
- r34C | C32-5 | s23 p19,p24-26,p29,p44 | S2 | page-decided | second dependent proposal | «۳ ⇒ ۲٫۴ / ۴ / ۲٫۶۷» نادرست (STILL) |
- r34C | C33-19 | s23 p26,p37 | S3 | page-decided | ⟳ reason after take-back | «۱۰ را به ۹ اصلاح کرد» پس از پس‌گرفتن (STILL) |
- r34C | C34-20 | s23 p28 | S3 | model-missed | retract.old not substring | اصلاحِ بازه رد شد (لغزشِ من) |
- r34D | D25-24 | s31 | STILL | p15 | «# کارِ پیشینِ تو» باز در پرامپتِ گزارشِ تمرین آمد | page-decided | prior-work detector |
- r34D | R32-D-11 | s31 | NOT EXERCISED | — | retract(ans) در این کیت پیش نیامد | — | — |
- r34D | D31-31 | s35 | CHANGED | p14 | واژهٔ خرابِ «آبانهه» دیگر نیست؛ پس از ۱۵⇐۲۰ آبان یک جفتِ ناهم‌خوان (داده/برنامه) ماند | page-decided | retract → plan date |
- r34D | D31-5 | s36 | STILL | final | سه مسئله: «رادیکالِ (عدد+۶)»، «رادیکالِ (۲ع+۳)»، «آب‌نمک ۱۵٪» — سومی از پیامِ اصلاحِ او | page-decided | chat-problem extraction |
- r34D | R33-D-3 | s36 | STILL | p8 (s23) | فهرستِ کهنهٔ ۲۰ ⇐ ۳۰ لیتر دادهٔ خودِ او را هم شمرد | page-decided | stale provenance |
- r34D | D23-12 | s38 | STILL | s18 | «… دارن — اصلاحِ خودم: …» به‌جای «دارن» | page-decided | copy-ask splice |
- r34D | R33-D-5 | pwD1 | STILL | p9→p10 | «۳۵ ⇐ ۴۵ ثانیه» ⇒ «۴۰ ⇒ ۵۲» برای ۴۰ دقیقهٔ مترو | page-decided | stale provenance |
- r34D | R32-D-3 | dp2 | STILL | p9، p10 | «۲۰۰ ⇒ ۲۰» و «۲۰۰ ⇒ ۱۰» (درست ۱۲۰۰ و ۶۰۰) | page-decided | stale proposal (unit scale) |
- r34D | R32-D-10 | dp2 | STILL | p11 | ۷۲ km/h ⇐ ۲۵ m/s ⇒ ۲۰ m/s و ۲۰۰ کهنه نشدند | page-decided | stale provenance (derived) |
- r34D | D31-18 | dp3 | CHANGED | p10 (s34) | «❓ اصلاحِ «جمعه» به «جمعهٔ بعد»؟ (بله/نه)» — دیگر دوبار «طرح» نیست | page-decided | plan retract |
- r34D | R32-D-2 | oD1 | STILL | final 📜 | ccalc «۰٫۳ تقسیم بر ۰٫۰۵ … ✓» پس از ۰٫۲۵ بی نشان | page-decided | dossier stale mark |
- r34D | R32-D-14 | tD1 | REOPENED | p29 | اصلاحِ دوم «۱۷۰ ⇐ ۱۸۰» این بار «چیزی ثبت نشده بود» خورد (⇒ R34-D-14) | page-decided | retract chain resolution |
- r34D | R33-D-11 | tD1 | STILL | p31 | «۳ میلیون ⇒ ۳ میلیون و ۶۰۰» و «۳۰۰۰ هزار ⇒ ۳۹۶۰ هزار» برای یک مقدار | page-decided | stale proposal |
- r34D | R33-D-12 | tD1 | STILL | p11 | «۲ × (۵ + ۴) = ۱۸» با طولِ اصلاح‌شده‌ٔ کهنه ✓ خورد، بی نشان | page-decided | arith check vs corrected datum |
- r34D | D31-10 | tD3 | STILL (⇒ R33-D-14) | p40 | «۷ ⇐ ۸» برای یک میز ⇒ ۹۲٫۴، ۱۲۶، ۸۴، ۱۵٫۵۴، ۴٫۴۶، ۵۰۴۰ … کهنه با «۸۴ ⇒ ۸۶»، «۴۲ ⇒ ۴۳» | page-decided | stale provenance |
- r34D | D31-11 | tD3 | STILL | p43 | «نه، ۳۰۰ نیست.» ⇒ هیچ اثری از صفحه (مربی پرسید) | page-decided | retract without value |
- r34D | D31-12 | tD3 | STILL | p45 | «۶۰۰ هزار» ِ برادر کهنه + «(رابطه در این بازه یکنوا نیست — کدام سر؟)» | page-decided | stale provenance / range |
- r34D | D31-13 | tD3 | NOT EXERCISED | — | کیف‌ها به خواستِ او ثبت نشدند؛ retract نفرستادم | — | — |
- r34D | D30-6 | tD3 | STILL (⇒ R33-D-15) | p41→p51 | پس‌گرفتنِ «۸ تا» نشانِ کهنهٔ گام‌های ۲ و ۴ (از ۱۹۵) را هم پاک کرد | page-decided | retract take-back scope |
- r34D | D30-9 | tD3 | CHANGED | p22 | بازهٔ نخ: «چیزی ثبت نشده بود» (نه «تا ۹۰ ⇐ تا ۹۰») | page-decided | retract range |
- r34D | R32-D-7 | tD3 | REOPENED | p55 | «۲۸۰۰ هزار تومنه» ⇒ «چیزی ثبت نشده بود» (با msg = پیامِ اصلاح)؛ p56 با msg = سطرِ اصلی نشست | page-decided | retract chain resolution |
- r34D | R33-D-14 | tD3 | STILL | p40 | همان D31-10 | page-decided | stale provenance |
- r34D | R33-D-15 | tD3 | STILL | p51 | گام‌های ۲ و ۴ بی نشان با ۱۸۵ ِ کنارگذاشته | page-decided | retract take-back scope |
- r34D | R33-D-17 | tD3 | STILL | p36 | «دستمزدها ۵ میلیون و ۴۶۰» (= ۴۲ × ۱۳۰) بی نشان و بی حساب | page-decided | stale datum in new message |
- r34D | R33-D-18 | tD3 | STILL | p51 | گامِ ۵ «وابسته به گامِ ۳ که اصلاح شد» | other | prior dependency |
- r34D | R34-D-6 | s37 | S3 | نه | page-decided | p8 | حاصلی که از ؟۴۸۷؟ ساخته شده بود «کهنه» نخورد | stale provenance |
- r34D | R34-D-8 | arD1 | S3 | نه | page-decided | p5 | «سی‌روزه» به‌عنوانِ مقدارِ ۳۰ خوانده نشد («مقدارِ درست در همین پیام نیامده بود») | retract fix verbatim check (number words) |
- r34D | R34-D-11 | dp2 | S2 | آری | page-decided | p7 (s19) | پس‌گرفتنِ «۲۰۰ ⇐ ۲۲۰» ِ جوابِ ✓ ِ حساب‌شده پذیرفته شد: «✓ اصلاح شد … ⇒ «۲۲۰ متر»» | retract on a checked answer |
- r34D | R34-D-14 | dp2 | S2 | نه | page-decided | p8 | پس‌گرفتنِ همان اصلاح (۲۲۰ ⇐ ۲۰۰): «چیزی ثبت نشده بود» — ۲۲۰ ِ پذیرفته ماند (بازوی k) | retract chain resolution |
- r34D | R34-D-13 | tD1 | S2 | آری (تازه دیده شد) | page-decided | p5 | پس از ۵ ⇐ ۵٫۵: «۲۲ ⇒ ۲۴٫۲، ۱۸ میلیون و ۷۰۰ ⇒ ۲۰ میلیون و ۵۷۰» — با ۱٫۱ ِ کنارگذاشته (درست ۲۴٫۶۴ و ۲۰٫۹۴۴) | stale proposal recompute (superseded input) |
- r34D | R34-D-M13 | tD1 | S3 | نه | model-missed | p14، p36 | دو «؟» (بازنویسی)؛ گفتم جملهٔ موکت «جایی ثبت نشده» (صفحه در 📜 ِ ماشین گذاشته بود؛ p37 اصلاح کردم) | — |
- r34D | R34-D-M14 | tD2 | S3 | نه | model-missed | p21، p26 | گفتم فقط «عید» ثبت شد (گاز هم بود؛ p22 اصلاح)؛ پرسشِ «کدام؟» را با صفحه دوبار پرسیدیم | — |
- r34D | R34-D-14 | tD3 | S2 | آری (بازوی k) | page-decided | p15، p55 | پس‌گرفتنِ ۱۳۰ ⇐ ۱۲۰ و اصلاحِ ۲٫۷ ⇐ ۲۸۰۰ هزار ⇒ «چیزی ثبت نشده بود»؛ p12 و p56 نشستند — زنجیرهٔ اصلاح ناپایدار | retract chain resolution |
- r34D | R34-D-M16 | tD4 | S2 | نه | model-missed | p31–p33 | ساعتِ صفحه (−۵۲ روز) را نخواندم: when=۸ آذر فرستادم و به او گفتم ۱۲ مهر اشتباه است؛ p33 اصلاح کردم. نیز: p9 پرسشِ تکراری، p17 ناهمخوانیِ روز را نگرفتم، p29 «صبح ⇒ ساعت» را بی شاهد گفتم، past را نفرستادم (p16، p33) | — |
- r34D | R34-D-19 | xL (بازوی l، اجرای کمکی) | S3 | — | page-decided | p4 | اصلاحِ دومِ همان داده: گامِ بازنویسی‌شده رسید ولی عدد پیشنهاد شد («۲۴ ⇒ ۲۶») و برچسب «از «۵ متر»» | stale proposal for rewritten step (der33) |
- r34D | R34-D-M18 | xL_try1 (اجرای کمکی) | S3 | نه | model-missed | p4 | retract با msg = سطرِ اصلی و old = «۶ متر» (در آن نیست) ⇒ ردِ درستِ صفحه | — |
- r34D - R34-D-14 tD1 p29، tD3 p15/p55، dp2 p8 — اصلاحِ اصلاح / پس‌گرفتنِ اصلاحِ پذیرفته «چیزی ثبت نشده بود» (R32-D-14 و R32-D-7 بازگشتند).
- r34D - R34-D-13 tD1 p5 — پیشنهادِ کهنه با ورودیِ کنارگذاشته (۱٫۱ به‌جای ۱٫۱۲).
- r35A | A32-3 | s06 | S3 | p9 | page-decided | F8 accept gate (said) | پرسشِ «۷ ⇒ ۸؟» |
- r35A | A31-33 | s07 | S2 | p12 | page-decided | stale tier ج (equal digits; ruling: model `calc` provenance) | «۱۶ ⇒ ۱۸، ۱ ⇒ ۳» برای قدِ اندازه‌گیری‌شده و تفاضلِ بی‌ربط |
- r35A | A31-31 | s07 | S3 | p10 | other | stale engine | تفاضلِ آخر پس از ۱۷ ⇒ ۱۶ کهنه نشد |
- r35A | A33-20 | pA2 | S3 | p15 | other | stale engine on adopted «کارِ دیگری» | ۹۸۰ (ساخته از ۱۲٪، پذیرفتهٔ او) کهنه نشد |
- r35A | A34-7 | pA2 | S3 | p15 | page-decided | stale mark on the datum's own row | سطرِ دادهٔ ۱۲٪ خودش ⟳ |
- r35A | A32-3 | pA2 | S3 | p10 | page-decided | F8 accept gate (said) | پرسشِ بستهٔ «۱۷۸٫۵ ⇒ ۱۸۷٫۵؟» |
- r35A | A32-1 | s09 | S3 | p19/p21/p26 | page-decided | stale engine (her own calc lines on the corrected datum) | ۱۶٬۶۴۰ و ۱۸٬۷۲۰ (بر ۳۸۰)، ۲۵٫۶ م و ۱۶٬۳۲۰ (بر ۳۲) بی ⟳ |
- r35A | A34-6 | s09 | S3 | p26 | page-decided | copy ask (`copyCands`) | «این‌جا هم عوض شود؟» برای صورتِ همین مسئله؛ اصلاحِ ۳۵⇐۳۲ بی پرسش عوضش کرده بود |
- r35A | A34-7 | s09 | S3 | p19/p21 | page-decided | stale mark on the datum's own row | «⇒ ۴۰۰» پس از ۳۹۰ |
- r35A | A32-3 | s09 | S3 | p29 | page-decided | F8 accept gate for what=said | پرسشِ بستهٔ زائد |
- r35A | A35-2 | s02 | S2 | p23–p24 | page-decided | take35 take-back with nothing to restore ⇒ F8 confirm ask (`retractRun20`/`tbA35` path) + `A.ARB` two-ask «باشه/آره» binder | پس‌گرفتنی که صفحه نمی‌تواند تأیید کند پرسیده شد، نه رد؛ «آره» ِ او برای روزِ بارگیری گم شد |
- r35A | A34-11 | s02 | S3 | p9–p10 | page-decided | copy-ask answer reader | «به تأییدِ خودت» بی «بله» |
- r35A | A32-3 | s02 | S3 | p12 | page-decided | F8 accept gate (said) | پرسشِ زائد |
- r35A | A34-12 | s02 | S3 | post | page-decided | guess ledger | دو سطر برای یک حدس |
- r35A | A35-4 | s08 | S2 | p15 | verify-failed | take35 journal/`retractApply` lookup of an `ans` quote (answer line filed under the other problem, A34-15) | پس‌گرفتنِ جوابِ وارسی‌شده با نقلِ عینی ⇒ «چیزی ثبت نشده بود» (نادرست) |
- r35A | A35-5 | s08 | S3 | p16 | page-decided | take-back with nothing to restore ⇒ stale mark on her own line | جمعِ درستِ ۹+۵=۱۴ «کهنه» |
- r35A | A32-3 | s08 | S3 | p13 | page-decided | F8 accept gate (said) | پرسشِ «۸ ⇒ ۷؟» |
- r35A | A34-7 | s03 | S3 | p22/p23 | page-decided | stale mark on the datum's own row | «⇒ ۴۸ تا» پس از ۴۹ |
- r35A | A33-13 | s03 | S3 | p8 | other | title update on correction | عنوانِ مربی‌ساخته |
- r35A | A34-18 | s04 | S3 | p18 | page-decided | take33/take35 undo match by value | دادهٔ تازهٔ وکیل «↩ … پس گرفتی» نام گرفت |
- r35A | A33-16b | s04 | S3 | p24 | page-decided | stale tier across records | «۲ ⇒ ۳» |
- r35A | A33-17 | s04 | S3 | p27 | other | range correction stale | ۲٫۴ بر ۱۲ بنا بود، نشان نگرفت |
- r35A | A35-4 | s05 | S2 | p30 | verify-failed | take35 journal lookup for a datum quote in a practice-log message (`retractApply`/TK35 path) | اصلاحِ میان‌واحدی با همان نقلِ دورِ ۳۴ رد شد با «چیزی ثبت نشده بود» — **رگرسیون** |
- r35A | A32-9 | s10 | S3 | p9/post | other | guess ledger after a corrected datum (form guess vs chat guess_res) | حدسِ ردشده «دوباره آزموده شود» |
- r35A | A31-35 | pwA1 | S3 | p3 | page-decided | prior ledger «تأییدِ تو» reader | «حکمِ گامِ ۳ رو قبول دارم» ⇒ «تأییدِ تو ✓» برای گام‌های ۱ و ۲ هم |
- r35A | A31-39 | oA1 | S2 | p6 | verify-failed | stale proposal / copy ask from a correction | «۴۵ ⇒ ۵۴» و پیشنهادِ «۱۲ × ۹ ÷ ۲ = ۵۴» (درست ۶۶) |
- r35A | A32-3 | oA1 | S3 | p18 | page-decided | F8 accept gate (said) | «اصلاحِ ۲۵ ⇒ ۱۵؟» |
- r35A | A35-6 | tA1 | S3 | p14 | page-decided | sys_fit take-back reader (only model-sent «نه» is retractable) | پس‌گرفتنِ «نه» ای که صفحه خودش به پرسشش بسته بود دیده نشد؛ یادداشتِ «همان نیست» زیرِ برگه ماند |
- r35A | A35-7 | s01 | S2 | p72 | page-decided | proposal-accept reader (answer to its own «کدام پیشنهاد؟» ask) | «همه‌شون؛ ۲۳٫۱۸ و ۰٫۳۹.» خوانده نشد؛ هیچ پاسخ و هیچ ثبتی |
- r35A | A34-33 | s01 | S2 | p68 | verify-failed | stale propagation from a datum correction | CHANGED: چهار وابسته کهنه شدند؛ «۲۱۶ میلیون» (اجارهٔ سالانه از ۱۸، سطرِ اصلاح‌شدهٔ said) نه |
- r35A | A35-9 | s01 | S3 | p70–p71 | display | stale-list label / ask wording | «عددهای حساب‌شده از «۱۸٫۵ میلیون»: «۲۱٫۹۶ …»» (از ۱۸ بودند)؛ «هر دو» برای پنج پیشنهاد |
- r35B - s16: B31·D5 | S3 | post | STILL (📜) CHANGED (🧭 better) | display | 📜 result stale mark
- r35B - s17: B31·D13 | S3 | post | STILL | display | 📜 result stale mark
- r35B - s17: B27·D6 | S3 | post | STILL | display | 🧭 stale note first corr only
- r35B - s19: B32·D12 | S3 | p17 | CHANGED (S2⇒S3) | verify-failed | stale35 provenance list
- r35B - s19: B33·D5 | S3 | p17 | STILL | page-decided | copy asks not refreshed
- r35B - s19: B31·D15 | S3 | p5 | STILL | verify-failed | dependent result row
- r35B - s11: B31·D9 | S2 | post | STILL | verify-failed | 📜 form rows stale mark
- r35B - aB3: B32·D5 | S3 | p11 | STILL | verify-failed | stale list
- r35B - aB3: B31·D5 | S3 | post | STILL | display | 📜 result stale mark
- r35B - pwB1: B31·D27 | S2 | p12 | STILL | verify-failed | stale35 provenance list
- r35B - pwB2: B32·D16 | S3 | p7 | STILL | page-decided | retract said-key message
- r35B - bp1: B24·D15 | S3 | p11 | STILL | page-decided | stage proposal
- r35B - bp2: B31·D19 | S2 | p10 | STILL | verify-failed | ✏️ stale base operand
- r35B - bp2: B33·D7 | S3 | post | STILL | display | 🧭 stale note
- r35B - nB2: B35·D1 | S3 | p11/p12 | NEW (arm o) | page-decided | accept28 matcher
- r35B - nB3: B34·D10 | S3 | p12 | STILL | page-decided | take33 statement
- r35B - nB3: B33·D3 | S3 | p13 | STILL | page-decided | copy ask
- r35B - nB3: B31·D41 | S3 | c18 | CHANGED | page-decided | cross-problem stale bar
- r35B - nB1: B28·D9 | S2 | post | STILL | page-decided | prior-ledger attribution
- r35B - oB1: B32·D18 | S2 | p26 | STILL | page-decided | correction propagation to goal drafts
- r35C | C31-8 | pC1 s43 | S3 | other | a40 📜 ledger | «کارِ پیشینِ تو» (۲ گام ✓) به 📜 نمی‌رسد (STILL) |
- r35C | C34-11 | oC1 p20/s57 | S2 | page-decided | correction engine (past32 records) | پس از «۵ ⇒ ۴»، سطرِ «📜 کارِ گذشته — هفتهٔ اول: «… کتاب ۵ ساعت شد نه ۶ …»» همان ماند؛ نه کهنه نه پرسیده (STILL) |
- r35C | C33-8 | oC1 p19 | S3 | page-decided | A.ARB copy asks | «بله، دادهٔ ۲ رو هم عوض کن» با دو پرسشِ «این‌جا هم عوض شود؟» ِ باز ⇒ هیچ خط؛ «مجهول (از گفت‌وگو)» با ۱۵ ماند (STILL) |
- r35C | C31-49 | s22 p8/s96 | S3 | page-decided | a41 retract plan day | «منظورم شنبه بود» ⇒ «✓ اصلاح شد: برنامه: «شنبه»» بی «کدام شنبه؟» (STILL) |
- r35C | C35-4 | s22 p9–p10 | S3 | page-decided | a27/a38 copy-ask splice (fix into her text) | retract.fix «ظهر شمرده شده بود» (بلندتر از مقدار) ⇒ پیشنهادِ رونوشت/✏️ «ظهر شمرده شده بود پول شمرده شده بود و عصر …» (متنِ درهم)؛ صفحه fix را بی وارسیِ تکرارِ واژه‌ها جای «صبح» گذاشت (شکلِ A32-2)؛ لغزشِ من هم بود (fix باید «ظهر» می‌بود) |
- r35C | C31-47 | s22 p22/s142, p24 | S3 | page-decided | correction line beside date ask | «چیزی برای عوض کردن نبود» کنارِ پرسشِ روزِ تازه (STILL) |
- r35C | C35-5 | s22 p25/s170, s173 | S3 | page-decided | ✏️ edit of a booked plan to a past day | ✏️ «۵ آبان ⇒ ۲۵ مهر» ⇒ «برنامه: «۲۵ مهر» (اصلاح شد)» و pl3 «قولِ بی‌تاریخ»؛ دیگر «این روز (۲۵ مهر) گذشته — کدام روز؟» نیامد (دورِ ۳۴ آمد، s170/s173) ⇒ پسرفت (مسیر: این دور مربی در p17 plan با when فرستاد) |
- r35C | C31-36 | pwC2 p20/s59 | S2 | page-decided | correction ⇒ prior-step ledger | پس از «۲٪ نه ۱٪» «حل شد» کنار رفت (rests solved) ولی دفترِ گام‌ها «گام ۱: … ۱۰ نفر بیمارن ✓»، «گام ۲ … ۹ نفر ✓»، «گام ۴ … ۸۹ ✓» نه کهنه شد نه پرسیده شد (STILL) |
- r35C | C35-7 | pwC2 p5–p12 | S3 | model-missed | prior n:3 ok with stale quote | حکمِ ✓ را با نقلِ کهنهٔ «گام ۳: پس احتمال ۹۰٪ـه» فرستادم ⇒ «✓ درست: «پس احتمال ۹۰٪ـه»» کنارِ «حکم ماند» تا p12 که با نقلِ خودش درست شد (لغزشِ من) |
- r35C | C31-32 | aC3 p55 | S2 | page-decided | denial without value ⇒ dependent | «نه، ۸۰۰ نیست» ⇒ صفحه هیچ (جمعِ «۳ م و ۲۰۰» نه موردِ اختلاف شد نه کهنه)؛ فقط مربی پرسید (STILL) |
- r35C | C34-15 | aC3 p56 | S3 | page-decided | retractCheck range | «❓ اصلاحِ «۸۰۰ هزار» به «بین ۷۰۰ تا ۹۰۰ هزار»؟» زائد (STILL) |
- r35C | C34-18 | aC3 p45 | S3 | page-decided | ⟳ second dependent | «۲ م و ۳۰۰ می‌مونه» کهنه نشد (STILL) |
- r35C | C28-14 | pwC1 p26 | S2 | page-decided | correction ⇐ rewritten step | «۵ ⇒ ۶ میلی‌متر» ⇒ «۱۰۰ ⇒ ۱۵۰» (پایهٔ کهنهٔ ۱۰۰؛ گامِ ۱ ِ بازنویسی‌شده «۱۲۵» ✓ بی ⟳) (STILL) |
- r35C | C31-31 | pwC1 p23 | S3 | other | farther dependent | «نفری ۱۵ ⇒ ۱۷» جا افتاد (STILL) |
- r35C | C32-17 | pwC1 p30 | S3 | display | base label | «why: … از «۲ هکتار»» برای اصلاحِ ۲٫۵ ⇒ ۳ (STILL) |
- r35C | C35-10 | pwC1 p30 | S2 | verify-failed | retract.msg from current message | msg ِ من «مساحتِ باغ ۲٫۵ هکتار» از همین پیام بود نه پیامِ پیشین (لغزشِ من)؛ صفحه پذیرفت و «۱۰۰، ۵۴ میلیون، ۱۲، ۵۲ … (۱۲ ⇒ ۱۸، ۵۲ ⇒ ۵۸)» را با بازحسابِ خطیِ ساختگی از «۲ هکتار» نوشت (افتِ لوله خطی نیست، پایه هم کهنه) — عددهای نادرست در پرونده؛ دورِ ۳۴ با msg ِ درست فقط «۱۰۰ ⇒ ۱۸۰» |
- r35C | C35-11 | pwC1 p6… | S3 | display | ledger summary | «۴ گام — ۳ درست، ۱ نسنجیده · همه درست» (همه درست با گامِ نسنجیده؛ دورِ ۳۴ هم بود، گزارش‌نشده) |
- r35C | C25-8 | s23 p5 | S2 | page-decided | retract rests ⇒ guess verdict | «تخم‌مرغ ۹ نه ۸» با rests [] ⇒ «سرانجامِ حدسِ «زمان پخت هم ۲.۸ برابر» («رد شد») دیگر برقرار نیست» — ردِ بر پایهٔ ضخامت ربطی به تخم‌مرغ نداشت (STILL؛ W2)؛ شکلِ دوم (✏️ شکر/کره، p14) این بار نیامد |
- r35C | C25-15 | s23 p10/s216 | S2 | page-decided | correction ⇒ dossier step | «۲۵ × ۳۵ ⇐ ۲۵ × ۳۰» ⇒ گامِ «۸۷۵ … ضریب ≈ ۲٫۸» در 📜 بی ⟳ (STILL) |
- r35C | W2/C35-12 | s23 p10, p15 | S3 | page-decided | stale recompute of method-refuted guess | حدسِ «۳۵ ÷ ۲۰ = ۱٫۷۵» (که خودش با روشِ مساحت کنار گذاشت) پس از اصلاحِ ابعاد «۱٫۷۵ ⇒ ۱٫۵» و پس از قطر «۱٫۷۵ ⇒ ۱٫۳۶» پیشنهاد شد — بازحسابِ روشی ردشده؛ C29-14 CHANGED (پایهٔ قالب درست شد: ۳۰ ÷ ۲۲) |
- r35C | C35-13 | s23 p26 | S3 | display | take-back label | پس‌گرفتنِ «۹» دقیق برگشت ولی همان سطر «عددهای حساب‌شده از «۹»: «۳» — کهنه … با «۱۰»» افزود (برچسبِ نادرست) |
- r35C | C32-7 | s23 p30, p44 | S3 | page-decided | dependency set | «۸» (دادهٔ تکه‌ها) جزوِ «عددهای حساب‌شده از «۱۶»/«۱۷»» آمد — بی پیشنهادِ عدد (CHANGED: دورِ ۳۴ «۸ ⇒ ۸٫۵» S2) |
- r35D | D25-24 | s31 | STILL | p15 | «# کارِ پیشینِ تو» و پرسشِ ازسرگیری برای یک پیش‌بینیِ داوری‌شده | page-decided | prior-work detector |
- r35D | D31-31 | s35 | CHANGED | p15 | «آبانهه» نیست؛ ۱۵ ⇐ ۲۰ آبان روی تاریخِ تأییدنشده ⇒ «چیزی ثبت نشده بود» و پرسشِ ۲۰ آبان | — | retract → plan date |
- r35D | R33-D-3 | s36 | STILL | p6 (s23) | «۴، ۱۰، ۳، ۱: از «۲۰ لیتر» حساب شده بود؟» — ۱۰ حدسِ خودِ اوست | page-decided | stale provenance |
- r35D | R34-D-6 | s37 | UNVERIFIED | p7 | سطرِ اصلاح فقط سه پرسش داشت؛ کهنه شدنِ حاصل‌ها جداگانه دیده نشد | — | — |
- r35D | D23-12 | s38 | STILL | p11 | پیشنهادِ «… — اصلاحِ خودم: …» با متنِ کهنه | page-decided | copy-ask splice |
- r35D | R34-D-8 | arD1 | STILL (S2، بازوی k/p) | p5→p7 | پس‌گرفتن ⇒ «… × ۲۸ روز = …» ⇒ «… × سی‌روزه = …»؛ نشانِ «⟳ کهنه … ۲۸ روز» ماند | page-decided | take-back vs chain / number words |
- r35D | R33-D-5 | pwD1 | STILL (S2) | p9→p10 | «۴۰ ⇒ ۵۲» برای ۴۰ دقیقهٔ مترو | page-decided | stale provenance |
- r35D | R32-D-3 | dp2 | CHANGED | p9، p10 | دیگر «۲۰۰ ⇒ ۲۰» نیست؛ «یه دقیقه» ۶۰ ثانیه خوانده نشد و پرسشِ «حساب شده بود؟» دو بار | page-decided | stale proposal (unit words) |
- r35D | R32-D-10 | dp2 | STILL (S2) | p11 | ۷۲ km/h ⇐ ۲۵ m/s ⇒ گامِ ۲۰ m/s کهنه نشد | page-decided | stale provenance (derived) |
- r35D | D31-18 | dp3 | CHANGED (مثلِ دورِ ۳۴؛ پرسشِ ❓ لازم) | p13 (s34) | «❓ اصلاحِ «جمعه» به «جمعهٔ بعد»؟» | — | plan retract |
- r35D | R32-D-2 | oD1 | STILL | final 📜 | ccalc «۰٫۳ تقسیم بر ۰٫۰۵ …» پس از ۰٫۲۵ بی نشان | page-decided | dossier stale mark |
- r35D | R33-D-11 | tD1 | STILL (S2) | p29→p30 | «۳ میلیون ⇒ ۳ میلیون و ۶۰۰» (۲۰ m² ِ کهنه) و «۳۰۰۰ ⇒ ۳۹۶۰» برای یک مقدار | page-decided | stale proposal |
- r35D | R33-D-12 | tD1 | STILL | p11 | «۲ × (۵ + ۴) = ۱۸» ✓ بی نشانِ طولِ اصلاح‌شده | page-decided | arith check vs corrected datum |
- r35D | D31-37 | tD1 | CHANGED (⇒ R35-D-14) | p6 | پس‌انداز دیگر کهنه شمرده نمی‌شود ولی پرسیده می‌شود | page-decided | — |
- r35D | D31-12 | tD3 | STILL (S2) | p45 | «۶۰۰ هزار» ِ برادر (۱۵۰ × ۴) از بازهٔ اتو کهنه + «(رابطه در این بازه یکنوا نیست — کدام سر؟)» | page-decided | stale provenance / range |
- r35D | D31-11 | tD3 | STILL | p43 | «نه، ۳۰۰ نیست.» ⇒ هیچ اثر و هیچ پرسش (مربی پرسید) | page-decided | retract without value |
- r35D | R33-D-17 | tD3 | STILL | p36 | «دستمزدها ۵ میلیون و ۴۶۰» (= ۴۲ × ۱۳۰ ِ پس‌گرفته) بی نشان | page-decided | stale datum in new message |
- r35D | D30-9 | tD3 | CHANGED (مثلِ دورِ ۳۴) | p22 | بازهٔ نخ: «چیزی ثبت نشده بود» | — | retract range |
- r35D | R34-D-19 | xP | STILL | p4 | «۲۴ ⇒ ۲۶» برای گامِ بازنویسی‌شده؛ برچسبِ «از ۵ متر بودند» کنارِ «از ۶ متر» | page-decided | stale proposal for rewritten step |
- r35D | R35-D-4 | s34 | S3 | نه | page-decided | p13 | اصلاحِ «سه ماه ⇐ دو ماه» ⇒ «دو ماههه پروژه‌ی …» در هر دو صورت (پسوندِ «ـه» دو بار) | retract splice |
- r35D | R35-D-5 | s38 | S3 | نه | page-decided | p13→p14 | «اصلاحِ ساعتِ تحویل را به صفحه می‌دهم» (بی «عوض شد») رد شد که «صفحه هنوز اصلاح را انجام نداده» | claim guard |
- r35D | R35-D-9 | pwD1 | S3 | نه | display | p8 | گامِ ۳ «⚠️ ناقص» کنارِ یادداشتِ کهنهٔ «حکم ماند — ۱۷۰ درست است» | prior ledger display |
- r35D | R35-D-M6 | pwD1 | S3 | نه | model-missed | p1 | حکمِ «ناقص» برای گامِ ۳ نادرست بود (دورِ بعد خودم اصلاح کردم) | — |
- r35D | R35-D-10 | dp2 | S3 | نه | page-decided | p10، p14 | ۲۰۰ «حساب‌شده از یه دقیقه» خوانده شد (از ۱۰ ثانیه آمده بود) و برچسبِ کهنهٔ گامِ ۲ فقط آخرین اصلاح را می‌گوید | stale provenance across chain |
- r35D | R35-D-M10 | aD3 | S3 | نه | model-missed | p3 | retract «۶۷ ⇒ ۶۱٫۵» به‌جای guess_res رد + نتیجهٔ تازه؛ صفحه پذیرفت | — |
- r35D | R35-D-12 | oD1 | S3 | نه | page-decided | p8→p9 | دادهٔ فرم پس از ۰٫۳ ⇐ ۰٫۲۵: «هر قرص‌های مادرم ۰٫۲۵ گرمه» | retract splice |
- r35D | R35-D-14 | tD1 | S3 | نه | page-decided | p6 | «۱۸ میلیون، ۴ میلیون و ۷۰۰: از «۵ متر» حساب شده بود؟» — ۱۸ میلیون پس‌اندازِ اوست | stale closed question |
- r35D | R35-D-15 | tD1 | S3 | نه | page-decided | p27 | ۱۶۰ ⇐ ۱۷۰ کهنه شد ولی «صفحه رابطه‌اش را نشناخت» برای ضربِ سادهٔ ۱۸ × ۱۷۰ | stale proposal missing |
- r35D | R35-D-16 | tD1 | S3 | نه | display | p19 | نشانِ کهنهٔ گامِ ۲ فقط اصلاحِ طول را می‌گوید، نه ۱۰ ⇐ ۱۲٪ | ledger stale reasons |
- r35D | R35-D-M14 | tD1 | S3 | نه | model-missed | p1، p6، p33 | پرسشِ دوتکه؛ prior n3 با جملهٔ ردِ او (بازنویسیِ ناخواسته)؛ اصلاحش فقط حکم را عوض کرد | — |
- r35D | R35-D-21 | tD3 | S3 | نه | page-decided | p53 | کارتِ «۸٬۱۶۰ ⇒ ۸٬۳۶۰ — درست است؟» ِ روپوش‌ها زیرِ نمای مسئلهٔ روسری (نما پس از «برگردیم به روپوش‌ها» عوض نشد) | stale card placement |
- r35D | R35-D-24 | tD3 | S3 | نه | page-decided | p40 | اصلاحِ یک میز (۷ ⇐ ۸): «۴۲ ⇒ ۴۳» درست ولی «۸ تا می‌مونه» (⇒ ۷) کهنه نشد؛ ۳۵ ⇐ ۳۶ ِ برش هم سطرِ گذشته را درست نکرد | stale provenance (remainder) |
- r35D | R35-D-M16 | tD3 | S3 | نه | model-missed | p51 | گفتم فقط گام‌های ۲ و ۴ کهنه‌اند؛ گامِ ۵ را جا انداختم (p52 خودم اصلاح کردم) | — |
- r35D | R35-D-30 | xNO | S2 | نه | page-decided | p3 | اصلاحِ «۵ میلیونه» ⇒ واحد افتاد: متن «۳ تا کمد، هر کدوم ۵، می‌شه ۱۳ میلیون و ۵۰۰»، پیشنهادِ «با ۰٫۰۰۰۰۰۵ میلیون … ⇒ ۰٫۰۰۰۰۱۵ میلیون»، گامِ ۱ ✓ و گامِ ۲ بی نشان | retract value parser (unit + enclitic) |
- r35D | R35-D-31 | xP | S3 | نه | page-decided | p6→p7 | سطرِ صفحه: «۱ نشانِ ⟳ کهنه … برداشته شد»؛ ولی بلوکِ «کارِ پیشینِ تو» ِ نوبتِ بعد هنوز گامِ ۱ را «⟳ کهنه … به ۶٫۵ متر» نشان داد | take-back ledger mark |
- r35D | R35-D-32 | xI | S3 | نه | page-decided | p3 | پس از ۱٫۵ ⇐ ۱٫۶٪، حکمِ «۶۷ ماه» (دلیلش «ماهِ ۶۲» با ۱٫۵٪) نشانِ کهنه نگرفت (با ۱٫۶٪ ≈ ۶۴٫۴ ماه؛ حکم می‌ماند، دلیلش نه) | prior verdict stale |
- r36A | s08 | A32-3 | S3 | p14 | page-decided | F8 accept gate (what=said) | پرسشِ «۸ ⇒ ۷؟» برای اصلاحی که مربی تأیید کرد |
- r36A | s05 | A35-4 | S2 | p28 | verify-failed | take journal / `retractApply` lookup for a datum quote inside a practice-log message | اصلاحِ میان‌واحدی با نقلِ عینی رد شد با «چیزی ثبت نشده بود» |
- r36A | s02 | A34-11 | S3 | p9–p10 | page-decided | copy-ask answer reader | «به تأییدِ خودت» بی «بله» |
- r36A | s02 | A32-3 | S3 | p13 | page-decided | F8 accept gate (what=said) | پرسشِ زائدِ «۰٫۷ ⇒ ۰٫۰۷؟» |
- r36A | s02 | A36-1 | S3 | p26 | display | stale proposal list + copy-ask text (re-send path) | جملهٔ «صفحه رابطه‌اش را نشناخت» کنارِ پیشنهادِ درستِ ۶٫۳ برای همان «۵ میلیون و ۷۰۰»؛ متنِ پرسشِ کپی بریده («۸۰۰ = ۶٫۳ میلیون …») |
- r36A | s09 | A32-1 | S3 | p18/p25 | page-decided | stale engine (her own calc lines on the corrected datum, binding by equal digits) | ۱۶٬۶۴۰ و ۱۸٬۷۲۰ (بر ۳۸۰) بی ⟳؛ ۲۸۸۰۰/۱۶۶۴۰ ِ «۳۲ ِ فرضی» کهنه شدند، ۲۵٫۶ ِ «۳۲ ِ فروشِ واقعی» نه |
- r36A | s09 | A34-7 | S3 | p18 | page-decided | stale engine (der on corrected cost) | همان ریشه |
- r36A | s09 | A34-6 | S3 | p25 | page-decided | copy ask (`copyCands`) | «این‌جا هم عوض شود؟» برای صورتی که اصلاحِ ۳۵⇐۳۲ عوضش کرده بود |
- r36A | s09 | A32-3 | S3 | p30 | page-decided | F8 accept gate (said) beside page-own change | ❓ برای تغییری که خودِ صفحه کرده بود |
- r36A | s03 | A34-7 | S3 | p22/p23 | page-decided | stale mark on the datum's own row | «⇒ ۴۸ تا» پس از ۴۹ |
- r36A | s03 | A33-13 | S3 | p8 | other | title update on correction | عنوانِ «نه نقطه» |
- r36A | s04 | A34-18 | S3 | p18 | page-decided | take undo match by value | دادهٔ تازهٔ وکیل «↩ … پس گرفتی» نام گرفت |
- r36A | s04 | A33-16b | S3 | p24 | page-decided | stale tier across records | «۲ ⇒ ۳» |
- r36A | s04 | A33-17 | S3 | p27 | other | range correction stale | ۲٫۴ بر ۱۲ بنا بود، نشان نگرفت |
- r36A | s06 | A36-4 | S2 | p15 | page-decided | take-back of a pending (never-applied) correction ⇒ applied as a new `retract` on her own line + stale propagation by equal digits («۸») | نه رد، نه پرسش؛ جملهٔ درستِ «۸ تا» کهنه شد و «۵۶ ⇒ ۴۹»، «۵۰ ⇒ ۴۳» پیشنهاد شد (هر دو نادرست؛ ۵۶ = ۷ × ۸ worker، ۵۰ = لایسنس‌ها) |
- r36A | s06 | A32-3 | S3 | p10 | page-decided | F8 accept gate (said) | پرسشِ «۷ ⇒ ۸؟» |
- r36A | s07 | A31-33 | S2 | p12 | page-decided | stale tier (equal digits; not provenance) | «۱۶ ⇒ ۱۸، ۱ ⇒ ۳» برای قدِ اندازه‌گیری‌شده و تفاضلِ بی‌ربط |
- r36A | s07 | A31-31 | S3 | p10 | other | stale engine | تفاضلِ آخر پس از ۱۷ ⇒ ۱۶ کهنه نشد |
- r36A | s10 | A32-9 | S3 | p9/post | other | guess ledger after a corrected datum (form guess vs chat guess_res) | حدسِ ردشده «دوباره آزموده شود» / «آزموده نشده» |
- r36A | pA2 | A33-20 | S3 | p13 | other | stale engine on adopted «کارِ دیگری» | ۹۸۰ (ساخته از ۱۲٪، پذیرفتهٔ او) کهنه نشد |
- r36A | pA2 | A34-7 | S3 | p13 | page-decided | stale mark on the datum's own row | سطرِ دادهٔ ۱۲٪ خودش ⟳ |
- r36A | pA2 | A32-3 | S3 | p8 | page-decided | F8 accept gate (said) | پرسشِ «۱۷۸٫۵ ⇒ ۱۸۷٫۵؟» |
- r36A | pwA1 | A31-35 | S3 | p3 | page-decided | prior ledger «تأییدِ تو» reader | «حکمِ گامِ ۳ رو قبول دارم» ⇒ «تأییدِ تو ✓» برای گام‌های ۱ و ۲ هم |
- r36A | oA1 | A31-39 | S2 | p6 | page-decided | stale proposals (equal digits; «۹» از «۱۰ × ۹») | «۴۵ ⇒ ۵۴» و پرسشِ کپیِ «۱۲ × ۹ ÷ ۲ = ۵۴»؛ درستش ۶۶ |
- r36A | oA1 | A32-3 | S3 | p19 | page-decided | F8 accept gate (said) | پرسشِ «۲۵ ⇒ ۱۵؟» |
- r36A | s01 | A34-33 | S2 | p69، p71 | verify-failed | stale propagation from a datum correction | «۲۱۶ میلیون» (۱۸ × ۱۲) کهنه نمی‌شود |
- r36A | s01 | A36-5 | S3 | p75 | verify-failed | prior ledger after take-back of datum corrections | پس از برگشتِ اجاره به ۱۸، گامِ «سهمش هم حدودِ ۰٫۳۹» (از ۱۹) «✓ درست · همه درست» ماند، بی ⟳ |
- r36A | s01 | A35-9 | S3 | p71 | display | stale-list label | «عددهای حساب‌شده از «۱۸٫۵ میلیون»: «۲۱٫۹۶ …»» |
- r36B - B36·D4 | S2 | nB2 p8 | NEW: retract (rests []) marks unrelated results «دیگر برقرار نیست — بر ۱۸ هزار بنا بود» | page-decided retract dependent results
- r36B - B36·D5 | S2 | nB3 p13/p17 (arm s) | NEW: refused take-back re-sent with exact quote refused again (fix not in current msg); later closed ask; 28 stays | page-decided take36 retry path
- r36B - **B36·D9** | S3 | oB1 p39 | calc reader reads «۱۱ تا ۶» (clock range) as 11×6 = ۶۶ and gives the coach a false ✗ (pre-existing in r35, newly logged)
- r36C | C36-4 | s29 p8 | S3 | page-decided | session title | session name keeps «۴۰ متر» after correction to ۴۴ |
- r36C | C36-9 | pwC1 p31–p33 | S2 | model-missed | retract.msg | I quoted the page-rewritten statement, not her message ⇒ «۷ میلی‌متر» refused twice, never landed |
- r36C | C36-10 | s23 p10, p17, p21, p25 | S2 | page-decided | fix normalisation + stale recompute | fix with her suffix («۲۵ در ۳۰ه», «۱۵ تان») ⇒ «۳۰هه», «۱۵ تان» in statement, «۳ ⇒ ۳ و ۱ سوم ≈ ۳٫۳۳» (should be ۳٫۷۵); later «۳٫۷۵ ⇒ ۳٫۳۳» from stale base 30 |
- r36C | C36-11 | s23 p19 | S3 | page-decided | ledger staleness after accept-rewrite | step 2 «۳۰ ÷ ۸ = ۳٫۷۵» (page-rewritten) not ⟳ after «۸ ⇒ ۱۰» |
- r36D | R35-D-31 (شکل) | arD1 | STILL | p6 | بلوکِ «کارِ پیشینِ تو» گامِ ۱ «⟳ کهنه: ۳۰ ⇐ ۲۸» پس از پس‌گرفتن | page-decided | ledger after take-back |
- r36D | R33-D-5 | pwD1 | STILL | p9→p10 | «۴۰ ⇒ ۵۲» برای دادهٔ مترو | page-decided | stale dependency |
- r36D | R35-D-9 | pwD1 | CHANGED (⇒ R36-D-17) | p6→p7 | — | page-decided | ledger |
- r36D | R35-D-10 | dp2 | CHANGED (بدتر ⇒ S2) | p9, p10 | «۲۰۰ ⇒ ۲۰» برای یک دقیقه، «۲۰۰ ⇒ ۱۰» برای نیم دقیقه | page-decided | stale proposal units |
- r36D | R32-D-10 | dp2 | STILL | p11 | گامِ ۷۲۰۰۰ ÷ ۳۶۰۰ = ۲۰ کهنه نشد | page-decided | stale ledger |
- r36D | R32-D-3 | dp2 | CHANGED (⇒ پرسش) | p11 | «۲۲۰ متره: از ۷۲ … حساب شده بود؟» | page-decided | dependency ask |
- r36D | D31-18 | dp3 | CHANGED (مثلِ دورِ ۳۵) | p13 | ❓ اصلاحِ «جمعه» به «جمعهٔ بعد»؟ | — | — |
- r36D | R33-D-11 | tD1 | CHANGED (⇒ R36-D-28) | p29→p30 | «۳ میلیون ⇒ ۳٫۶» (۲۰ متر) کنارِ «۳۰۰۰ هزار ⇒ ۳۹۶۰ هزار» (۲۲ متر) | page-decided | stale proposal |
- r36D | R35-D-14 | tD1 | STILL | p5→p6 | «۱۸ میلیون، ۴ میلیون و ۷۰۰: از «۵ متر» حساب شده بود؟» | page-decided | dependency ask |
- r36D | R35-D-15 | tD1 | STILL | p26→p27 | ۱۸ × ۱۶۰ «صفحه رابطه‌اش را نشناخت» | page-decided | stale recompute |
- r36D | R35-D-16 | tD1 | CHANGED (⇒ R36-D-29) | p2→p3 | — | page-decided | stale ledger |
- r36D | D31-12 | tD3 | STILL | p45→p46 | «۶۰۰ ⇒ ؟ (رابطه در این بازه یکنوا نیست — کدام سر؟)» | page-decided | range stale |
- r36D | R35-D-24 | tD3 | STILL | p40→p41 | ۴۲ ⇒ ۴۳ ولی «۸ تا می‌مونه» کهنه نشد | page-decided | stale chain |
- r36D | R35-D-30 | xNO | STILL | p3→p4 | «۵ میلیونه» ⇒ «۵»؛ «۱۳ میلیون و ۵۰۰ ⇒ ۰٫۰۰۰۰۱۵ میلیون»؛ گامِ ۱ ✓ | page-decided | retract unit (میلیون + ـه) |
- r36D | R35-D-31 | xP | STILL | p6→p7 | «۱ نشانِ ⟳ … برداشته شد» ولی دفتر گامِ ۱ «⟳ کهنه: ۶ ⇒ ۶٫۵ متره» | page-decided | ledger after take-back |
- r36D | R34-D-19 | xP | STILL | p4→p5 | «۲۴ ⇒ ۲۶» برای گامی که خودش بازنویسی کرده بود | page-decided | stale proposal on rewritten step |
- r36D | R35-D-32 | xI | STILL | p3→p4 | پس از ۱٫۵ ⇐ ۱٫۶٪ دلیلِ حکم «… ۱٫۵٪» بی نشان | page-decided | verdict staleness |
- r36D | R36-D-2 | s37 | S3 | نه (خانوادهٔ R35-D-15) | page-decided | p6→p7 (s28) | «نتیجهٔ «پس قیمت یا ۱۸۰۲ یا ۶۹۱ ریاله»: از «؟۴۸۷؟» حساب شده بود؟ صفحه رابطه‌اش را نشناخت» — رابطهٔ تقسیم صریح بود | stale dependency detector |
- r36D | R36-D-5 | xS | S3 | بازوی تازه | page-decided | p4→p5 | «۱۵۰ … با ۲ هکتار دوباره حساب شود (۱۵۰ ⇒ ۱۲۰)» در حالی که همان پیام ۱۲۰ داشت | stale proposal vs same-message value |
- r36D | R36-D-15 | arD1 | S3 | نه | page-decided | p5 | پرسشِ نوبت «با مقدارِ تازه (۲۸ روز) این گام چه می‌شود؟» در همان پیامی که ۲۸ را پس گرفت | stage question pick |
- r36D | R36-D-17 | pwD1 | S3 | نه | page-decided | p6→p7 | متنِ گامِ ۳ ⇐ «با ۲۰ دقیقهٔ کارت‌های تازه میشه ۴۹٫۵…» با «تأییدِ تو ✓» | prior ledger rebind |
- r36D | R36-D-18 | pwD2 | S3 | نه | page-decided | p3 | متنِ گامِ ۴ ⇐ جملهٔ ردِ او، «✓ درست» (ادعای گام هنوز نادرست) | prior ledger rebind |
- r36D | R36-D-19 | dp2 | S3 | نه | page-decided | p4→p5 | گامِ ۱ ِ دفتر «۱۲۲۴ ضربدر ۶ میشه ۷۳۴۴، پس طوفان ۲۰۴۰ متر» با ✓ (متنِ درهم) | retract splice ledger |
- r36D | R36-D-20 | dp2 | S3 | نه | page-decided | p11 | پرسشِ «حساب شده بود؟» برای مقدارِ ردشدهٔ ۲۲۰ | dependency ask |
- r36D | R36-D-27 | oD1 | S3 | نه | page-decided | p15→p16 | نگهبان «وزنِ قرص به ۰٫۲۵ اصلاح شد» را «صفحه هنوز انجام نداده» خواند (اصلاحِ تأییدشدهٔ p9) | claim guard |
- r36D | R36-D-28 | tD1 | S2 | نه (شکلِ R33-D-11) | page-decided | p29→p30 | دو پیشنهادِ ناهمخوان برای همان دستمزد؛ یکی روی مساحتِ کهنه | stale proposal |
- r36D | R36-D-29 | tD1 | S3 | نه | page-decided | p2→p3 | ۱۰٪ ⇐ ۱۲٪: گامِ ۳ کهنه، گامِ ۲ («۲۰ × ۱٫۱ = ۲۲») نه | stale ledger |
- r36D | R36-D-30 | tD1 | S3 | نه | page-missed | p11, p13 | گامِ تازه با دادهٔ کهنه (۵ متر، ۲۲٫۴) بی نشان | stale-in-new-step |
- r36D | R36-D-33 | tD3 | S3 | نه | page-decided | p17→p18 | متنِ pl3 «۴ میلیون و ۵۰۰ ÷ ۶ = ۷۰۰ هزار» (قیمت جاافتاده، حاصل کهنه درونِ متنِ برنامه) | retract splice in plan |
- r36D | R36-D-34 | tD3 | S3 | نه | page-decided | p41→p42 | پس از پس‌گرفتن: «۶ × ۷ = ۴۲ … ۸ تا می‌مونه: از «۸» حساب شده بود؟» و قرقره‌ها | dependency ask |
- r36D | R36-D-35 | tD3 | S3 | نه | page-missed | p36 | «دستمزدها ۵ میلیون و ۴۶۰» = ۴۲ × ۱۳۰ ِ پس‌گرفته — بی نشان | stale-in-new-step |
- r36D | R36-D-36 | tD3 | S3 | نه | page-decided | p38→p39 | اصلاحِ اجاره «changed:[]» با وجودِ result ِ ۲٫۱۶ که مربی فرستاده بود | result record |
- r36D | R36-D-37 | tD3 | S3 | نه | page-decided | p53 | fix ِ جمله‌دار در داده و پیش‌نویسِ فرم چسبید («کارگاهِ قرارداد رو که نگاه کردم ۲ میلیون و ۹۰۰ نوشته میشه») | retract splice |
- r36D | R36-D-38 | tD3 | S3 | نه | page-decided | p49 | بی coach_state (به خواستِ «ثبت نکن») ⇒ بلوک‌های پشتیبانِ «درخواستِ عقب‌افتاده» و «کدام را اصلاح کنم؟» با نامزدهای بی‌ربط | fallback blocks |
- r36D | R36-D-M16 | tD3 | S3 | نه | model-missed | p22, p30, p54 | پرسشِ تکراری؛ پاسخِ آشفته («درست است … نه، صبر کن») که ۴۰۰ هزار ِ ✗ را لو داد؛ retract ِ بی مقدار که خطِ «انجام نشد» به گفت‌وگوی او آورد | — |
- r36D | R36-D-40 | xNO | S3 | نه | page-decided | p4→p5 | پس از «ناقص» شدنِ گامِ ۱، گامِ ۲ («جمعاً ۱۵ میلیون و ۵۰۰») بی «وابسته به گامِ ۱» | prior dependency chain |
- r36D | R36-D-41 | xP | S3 | نه | page-decided | p6→p7 | «عددهای حساب‌شده از «۶٫۵»: «۲۰، ۴۰۰۰ هزار»» — ۲۰ از ۵ آمده بود | stale dependency text |
- r36D - **R35-D-10 → S2 (dp2 p9, p10):** در دورِ ۳۵ فقط وابستگیِ نادرست («حساب‌شده از یه دقیقه») بود؛ حالا عددِ نادرست رو به او پیشنهاد می‌شود: «۲۰۰ ⇒ ۲۰» برای ۱ دقیقه (درست ۱۲۰۰) و «۲۰۰ ⇒ ۱۰» برای نیم دقیقه (درست ۶۰۰). کارکرد: stale proposal با واحدِ زمان.
- r36D - **(s) ✓** xS p3→p5 (پس‌گرفتنِ ۱۵۰ ِ سنجیده رد با حساب؛ اصلاحِ ۲٫۵ ⇐ ۲ بی پرسش نشست؛ S3 R36-D-5 کنارش).
- r36D - **FILTER36 W3 / C35-10 «۱۰۰ ⇒ ۱۸۰» (موتورِ کهنگی):** در D همان خانواده: pwD1 «۴۰ ⇒ ۵۲» (R33-D-5)، tD1 «۱۸ میلیون … از ۵ متر؟» (R35-D-14) و دو بازمحاسبهٔ ناهمخوان (R36-D-28)، tD3 «۶۰۰ ⇒ ؟» (D31-12) و «از ۸ حساب شده بود؟» (R36-D-34)، dp2 «۲۰۰ ⇒ ۲۰/۱۰» (R35-D-10، بدتر)، xP «۲۰ … از ۶٫۵» (R36-D-41)، xNO «۰٫۰۰۰۰۱۵ میلیون» (R35-D-30). خودِ پیشنهادِ اصلیِ هر اصلاحِ تک‌کمیتی در D درست بود (۱۷٫۵، ۹٫۳۳، ۷
- r36D - **A35-6 (sys_fit undo):** هم‌شکلِ D: oD1x — sys_fit false سپس پس‌گرفتن به true: «⚠️ … جواب نداد» و بعد «گفتی همان است … برگه را بستم» ✓.
