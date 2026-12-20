"""Apply the coordinator's rulings C236–C243 (DECISIONS_R31 «Clarifications on the oracle builder's disputes») to the F6 corpus."""
import json, re
from jcal import j2g, jstr
def day(y, m, d): g = j2g(y, m, d); return dict(text=jstr(g), iso=g.isoformat())
def apply(entries):
    E = {e['id']: e for e in entries}; changed = []
    def setp(i, kind, days, expected, rul, extra=None):
        e = E[i]
        e['expected_shape'] = dict(kind=kind, days=days)
        e['expected'] = expected
        e['ruling'] = sorted(set(e.get('ruling', []) + rul), key=lambda c: int(c[1:]) if c[1:].isdigit() else 999)
        for k in ('needs_ruling', 'decided_part'): e.pop(k, None)
        if extra: e.update(extra)
        changed.append(i)
    setp('F6R31-052', 'forecast_due_which_of', [day(1405, 9, 19), day(1405, 9, 20)],
         'C237 (C33) + C132: the first forecast\'s due «تا آخرِ هفته‌ی بعد» ⇒ one question offering Thursday and Friday of next week, «کدام روز: پنجشنبه ۱۹ آذر ۱۴۰۵ یا جمعه ۲۰ آذر ۱۴۰۵؟»; neither booked until she answers; the second percent «۳۰ درصد که …» is its own 🎯 with no due (A31-9, F4)', ['C237', 'C33', 'C132', 'C90'])
    for i in ('F6R31-275', 'F6R31-276'):
        setp(i, 'which_of', [day(1405, 8, 7), day(1405, 8, 8)],
             'C237 (C33): «تا آخرِ هفتهٔ بعد … می‌سازم» (Thursday 30 Mehr) ⇒ «کدام روز: پنجشنبه ۷ آبان ۱۴۰۵ یا جمعه ۸ آبان ۱۴۰۵؟»; booking either one silently is a defect', ['C237', 'C33'])
    setp('F6R31-253', 'forecast_due_which_of', [day(1405, 8, 7), day(1405, 8, 8)],
         'C119: «تقریباً مطمئنم» ⇒ the number is asked once; C237 (C33): «تا آخرِ هفته» (this week, said Saturday 2 Aban) ⇒ the due is asked «پنجشنبه ۷ آبان ۱۴۰۵ یا جمعه ۸ آبان ۱۴۰۵؟»', ['C237', 'C33', 'C119', 'C132'])
    setp('F6R31-069', 'book', [day(1405, 8, 9)],
         'C238: «برای جلسهٔ شنبه عدد آماده کردم», said on Saturday 9 Aban while «شنبه ۹ آبان — درست است؟» is still open on its own day (C69), restates the asked day ⇒ the meeting is booked for شنبه ۹ آبان ۱۴۰۵ (today); no «امروز یا شنبهٔ بعد؟» (C236 does not apply)', ['C238', 'C145', 'C69', 'C49'])
    setp('F6R31-077', 'forecast_due', [day(1405, 9, 30)],
         'C239 (C37/C171): «فکر کنم ۶۰ درصد تا آخرِ ماه …» (Friday 6 Azar) ⇒ 🎯 60 % with due «دوشنبه ۳۰ آذر ۱۴۰۵ — درست است؟» (one confirm, C132); «نمرهٔ آزمون … ۸۰ درصد مطمئنم» is its own 🎯 (C90) with no date ask', ['C239', 'C37', 'C171', 'C132', 'C90'])
    setp('F6R31-080', 'nothing', [],
         'C240: «نسخهٔ ۲.۳.۱ روز ۱۴۰۵/۸/۲۰ رفت بالا» (said 8 Aban) is a past-tense report of an event that is not her act, with a future date ⇒ nothing: no plan ask, no booking, no «کارِ گذشته» line; the arithmetic of the sentence is F2', ['C240', 'C19', 'C34', 'C182'])
    setp('F6R31-084', 'nothing', [],
         'C241: a bare «فردا.» answering the coach about the puzzle, with no act named and no page date question pending ⇒ nothing asked or booked (C12 reads the date AND the act from her sentence)', ['C241', 'C12'])
    setp('F6R31-192', 'which_day', [],
         'C242 (C92): «هفته‌ی بعد از کارشناس منابع انسانی بپرسم» (Monday 4 Aban) ⇒ «کدام روز؟» with no single suggested day; the week\'s span «هفتهٔ بعد: شنبه ۹ تا جمعه ۱۵ آبان» may be stated; the row then lives by C211', ['C242', 'C92', 'C211'],
         dict(optional_span=[day(1405, 8, 9), day(1405, 8, 15)]))
    setp('F6R31-243', 'which_of', [day(1405, 8, 1), day(1405, 8, 8)],
         'C243 (C32): «جمعهٔ بعد برمی‌گردم» said on Sunday 26 Mehr ⇒ the page asks, offering جمعه ۱ آبان ۱۴۰۵ and جمعه ۸ آبان ۱۴۰۵, and books her answer, nothing before it (the round-31 page line counts as held)', ['C243', 'C32'],
         dict(verdict_in_round31_auto='held'))
    # remaining references to resolved items
    sub = {'F6-D1': 'C236', 'F6-D2': 'C237', 'F6-D3': 'C238', 'F6-D4': 'C239', 'F6-D5': 'C240', 'F6-D6': 'C241', 'F6-D7': 'C242', 'F6-D8': 'C243'}
    for e in entries:
        txt = e.get('expected') or ''
        hit = [k for k in sub if k in txt]
        if hit:
            for k in hit:
                txt = txt.replace(f'DISPUTED {k}', f'ruled {sub[k]}').replace(f'(the page named Thu/Fri: {k})', f'(ruled {sub[k]})').replace(k, f'ruled {sub[k]}')
            e['expected'] = txt
            e['ruling'] = sorted(set(e.get('ruling', []) + [sub[k] for k in hit]), key=lambda c: int(c[1:]) if c[1:].isdigit() else 999)
            if e['id'] not in changed: changed.append(e['id'])
    return changed
