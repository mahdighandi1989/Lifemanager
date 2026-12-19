"""Exact numbers and Persian display for the R31 F8 oracle (C45, C161, C67).

Independent of the page code: written by the oracle builder from the rulings only.
All arithmetic is exact (fractions.Fraction); a display is derived from the exact value.
"""
from fractions import Fraction as F
import re

FA = '۰۱۲۳۴۵۶۷۸۹'
def fa(s):
    return ''.join(FA[int(c)] if c.isdigit() else ('٫' if c == '.' else ('−' if c == '-' else c)) for c in str(s))

def to_latin(s):
    out = []
    for ch in s:
        if ch in FA: out.append(str(FA.index(ch)))
        elif ch in '٠١٢٣٤٥٦٧٨٩': out.append(str('٠١٢٣٤٥٦٧٨٩'.index(ch)))
        elif ch in '٫': out.append('.')
        else: out.append(ch)
    return ''.join(out)

ORD = {2:'دوم',3:'سوم',4:'چهارم',5:'پنجم',6:'ششم',7:'هفتم',8:'هشتم',9:'نهم',10:'دهم',11:'یازدهم',12:'دوازدهم',
       13:'سیزدهم',14:'چهاردهم',15:'پانزدهم',16:'شانزدهم',17:'هفدهم',18:'هجدهم',19:'نوزدهم',20:'بیستم',
       21:'بیست و یکم',22:'بیست و دوم',24:'بیست و چهارم',25:'بیست و پنجم',27:'بیست و هفتم',30:'سی‌ام',33:'سی و سوم',36:'سی و ششم'}

def terminating(q):
    d = q.denominator
    for p in (2, 5):
        while d % p == 0: d //= p
    return d == 1

def dec_exact(q):
    """Exact decimal string of a terminating fraction."""
    q = F(q)
    sign = '-' if q < 0 else ''
    q = abs(q)
    ip = q.numerator // q.denominator
    rem = q - ip
    if rem == 0: return sign + str(ip)
    digs = ''
    while rem and len(digs) < 30:
        rem *= 10
        dgt = rem.numerator // rem.denominator
        digs += str(dgt); rem -= dgt
    return sign + str(ip) + '.' + digs

def round2(q):
    q = F(q)
    n = (abs(q) * 100 + F(1, 2)).__floor__()
    s = f"{n // 100}.{n % 100:02d}".rstrip('0').rstrip('.')
    return ('-' if q < 0 else '') + s

def num_display(q):
    """C161: repeating ⇒ «a و b cم ≈ x.yy»; terminating ⇒ exact decimal (C112: exact value)."""
    q = F(q)
    if terminating(q):
        return fa(dec_exact(q))
    sign = '−' if q < 0 else ''
    a = abs(q)
    ip = a.numerator // a.denominator
    fr = a - ip
    den = fr.denominator
    word = ORD.get(den)
    frac = f"{fa(fr.numerator)} {word}" if word else f"{fa(fr.numerator)}/{fa(den)}"
    head = f"{fa(ip)} و {frac}" if ip else frac
    return f"{sign}{head} ≈ {fa(round2(a))}"

def money_display(q_thousand, scale):
    """q in THOUSANDS of toman. scale: 'mil' («N میلیون و M»), 'k' («N هزار»), 'M' (decimal millions),
    'bn' (decimal billions), 'Mraw' (decimal millions without the word)."""
    q = F(q_thousand)
    if scale == 'k':
        return num_display(q) + ' هزار'
    if scale == 'M':
        return num_display(q / 1000) + ' میلیون'
    if scale == 'Mraw':
        return num_display(q / 1000)
    if scale == 'bn':
        return num_display(q / 1000000) + ' میلیارد'
    if scale == 'Mm':  # «۲۷۵۰ میلیون»
        return num_display(q / 1000) + ' میلیون'
    if scale == 'mil':
        sign = '−' if q < 0 else ''
        a = abs(q)
        if a < 1000:
            return sign + num_display(a) + ' هزار'
        m = int(a // 1000); r = a - m * 1000
        if r == 0: return f"{sign}{fa(m)} میلیون"
        return f"{sign}{fa(m)} میلیون و {num_display(r)}"
    raise ValueError(scale)

def display(q, fmt):
    if q is None: return None
    if fmt is None or fmt == 'n': return num_display(q)
    if fmt.startswith('u:'):  # plain number + unit word
        return num_display(q) + ' ' + fmt[2:]
    return money_display(q, fmt)

def fstr(q):
    q = F(q)
    return str(q.numerator) if q.denominator == 1 else f"{q.numerator}/{q.denominator}"
