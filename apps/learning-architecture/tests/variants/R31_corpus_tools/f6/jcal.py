"""Jalali calendar (jalaali algorithm, independent implementation) + day-expression resolver."""
import datetime, re
def _div(a, b): return a // b
BREAKS = [-61, 9, 38, 199, 426, 686, 756, 818, 1111, 1181, 1210, 1635, 2060, 2097, 2192, 2262, 2324, 2394, 2456, 3178]
def jal_cal(jy):
    bl = len(BREAKS); gy = jy + 621; leapJ = -14; jp = BREAKS[0]
    for i in range(1, bl):
        jm = BREAKS[i]; jump = jm - jp
        if jy < jm: break
        leapJ += _div(jump, 33) * 8 + _div(jump % 33, 4); jp = jm
    n = jy - jp
    leapJ += _div(n, 33) * 8 + _div(n % 33 + 3, 4)
    if jump % 33 == 4 and jump - n == 4: leapJ += 1
    leapG = _div(gy, 4) - _div((_div(gy, 100) + 1) * 3, 4) - 150
    march = 20 + leapJ - leapG
    if jump - n < 6: n = n - jump + _div(jump + 4, 33) * 33
    leap = (((n + 1) % 33) - 1) % 4
    if leap == -1: leap = 4
    return leap, gy, march
def j2g(jy, jm, jd):
    leap, gy, march = jal_cal(jy)
    d0 = datetime.date(gy, 3, march)
    days = (jm - 1) * 31 - _div(jm, 7) * (jm - 7) + jd - 1
    return d0 + datetime.timedelta(days=days)
def g2j(g):
    gy = g.year; jy = gy - 621
    leap, _, march = jal_cal(jy)
    start = datetime.date(gy, 3, march)
    if g < start:
        jy -= 1; leap, gy2, march = jal_cal(jy); start = datetime.date(gy2, 3, march)
    k = (g - start).days
    if k < 186: return jy, 1 + k // 31, 1 + k % 31
    k -= 186; return jy, 7 + k // 30, 1 + k % 30
MON = ['فروردین','اردیبهشت','خرداد','تیر','مرداد','شهریور','مهر','آبان','آذر','دی','بهمن','اسفند']
WDN = ['دوشنبه','سه‌شنبه','چهارشنبه','پنجشنبه','جمعه','شنبه','یکشنبه']   # python weekday 0=Mon
FA = '۰۱۲۳۴۵۶۷۸۹'
def fa(s): return ''.join(FA[int(c)] if c.isdigit() else c for c in str(s))
def lat(s): return ''.join(str(FA.index(c)) if c in FA else c for c in s)
def jstr(g, wd=True):
    jy, jm, jd = g2j(g)
    return (WDN[g.weekday()] + ' ' if wd else '') + f"{fa(jd)} {MON[jm-1]} {fa(jy)}"
WDRE = {'شنبه': 5, 'یکشنبه': 6, 'یک‌شنبه': 6, 'دوشنبه': 0, 'سه‌شنبه': 1, 'سه شنبه': 1, 'سشنبه': 1, 'چهارشنبه': 2, 'پنجشنبه': 3, 'پنج‌شنبه': 3, 'جمعه': 4}
def next_wd(today, wd, include_today=False):
    d = (wd - today.weekday()) % 7
    if d == 0 and not include_today: d = 7
    return today + datetime.timedelta(days=d)
def resolve(today, s):
    """Return list of (expr, date or None, note) for day expressions in s, by the calendar idioms of C1/C49/C50/C70."""
    out = []
    t = s.replace('\u200c', '‌')
    for m in re.finditer(r'(\d{4})/(\d{1,2})/(\d{1,2})', lat(t)):
        out.append((m.group(0), j2g(int(m.group(1)), int(m.group(2)), int(m.group(3))), 'numeric'))
    for m in re.finditer(r'([۰-۹0-9]{1,2}) ?(' + '|'.join(MON) + r')(?: ?([۰-۹0-9]{4}))?', t):
        d = int(lat(m.group(1))); mo = MON.index(m.group(2)) + 1
        jy, jm, jd = g2j(today)
        y = int(lat(m.group(3))) if m.group(3) else jy
        try: g = j2g(y, mo, d)
        except Exception: continue
        if not m.group(3) and g < today: note = 'past-this-year (nearest future would be next year)'
        else: note = 'date'
        out.append((m.group(0), g, note))
    if re.search(r'پس‌?فردا|پس فردا', t): out.append(('پس‌فردا', today + datetime.timedelta(days=2), 'rel'))
    elif re.search(r'فردا', t): out.append(('فردا', today + datetime.timedelta(days=1), 'rel'))
    if 'پریروز' in t: out.append(('پریروز', today - datetime.timedelta(days=2), 'past'))
    elif 'دیروز' in t: out.append(('دیروز', today - datetime.timedelta(days=1), 'past'))
    if 'امشب' in t: out.append(('امشب', today, 'today'))
    for w in sorted(WDRE, key=len, reverse=True):
        for m in re.finditer(r'(?<![آ-ی‌])' + w + r'(?![آ-ی])', t):
            pre = t[max(0, m.start() - 12):m.start()]
            if w == 'شنبه' and re.search(r'(یک|دو|سه|چهار|پنج)[‌ ]?$', pre): continue
            nxt = 'بعد' in t[m.end():m.end() + 12] or 'بعد' in pre or 'دیگه' in t[m.end():m.end() + 10]
            g = next_wd(today, WDRE[w])
            if nxt and g - today < datetime.timedelta(days=7) and re.search(r'هفته‌?ی? ?(بعد|دیگه)|هفتهٔ بعد', t): g = g + datetime.timedelta(days=7)
            out.append((w, g, 'weekday'))
    if re.search(r'سرِ? ?برج|اولِ ماه', t):
        jy, jm, jd = g2j(today); ny, nm = (jy, jm + 1) if jm < 12 else (jy + 1, 1)
        out.append(('سرِ برج', j2g(ny, nm, 1), 'idiom' + (' (said on day 1: ask today or next month, C70)' if jd == 1 else '')))
    if re.search(r'آخرِ? ?سال', t):
        jy, jm, jd = g2j(today); last = j2g(jy + 1, 1, 1) - datetime.timedelta(days=1)
        out.append(('آخرِ سال', last, 'idiom'))
    if 'عید' in t:
        jy, jm, jd = g2j(today); out.append(('عید', j2g(jy + 1, 1, 1), 'idiom'))
    return out
