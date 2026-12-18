"""Self-check of the R31 F8 oracle: (1) regeneration is byte-stable; (2) every number that a ruling or a
runner's finding states explicitly is reproduced by the reference recompute (independent hand values).

    python verify.py
"""
import json, os, subprocess, sys, hashlib
from fractions import Fraction as F
here = os.path.dirname(os.path.abspath(__file__))
def h(p): return hashlib.sha256(open(os.path.join(here, p), 'rb').read()).hexdigest()
before = (h('properties.json'), h('contexts.json'))
subprocess.check_call([sys.executable, os.path.join(here, 'generate.py')], stdout=subprocess.DEVNULL)
assert (h('properties.json'), h('contexts.json')) == before, 'regeneration changed the files'
P = json.load(open(os.path.join(here, 'properties.json')))
def obs(src):
    r = [p for p in P if p['kind'] == 'observed' and p['src'] == src]
    assert len(r) == 1, (src, len(r)); return r[0]['expect']
def prop(e, rid):
    for x in e['stale'] + e['stale_disputed']:
        if x['rid'] == rid: return x['proposal']
    raise AssertionError(('not stale', rid))
def val(s): return F(s) if isinstance(s, str) else s
# (ruling or finding, src, rid, exact value) — hand values from the texts of DECISIONS / defects / CORPUS_R30_F8
CASES = [
  ('C205 ex. A31-42: «۱۳ دقیقه» ⇒ 16.56', 'round31A/tA1 p8', 'minutes', F('16.5625')),
  ('A31-39: 12 × 11 / 2 = 66', 'round31A/oA1 p6', 'hs', F(66)),
  ('A31-24: ⇒ ۶ میلیون', 'round31A/s02 p19', 'trip', F(6000)),
  ('A31-28: exact 2.4 bn', 'round31A/s04 p26', 'share', F(2400000)),
  ('A31-28: exact 240 M', 'round31A/s04 p26', 'inst', F(240000)),
  ('F8-001: 30 ÷ 22 = 15/11', 'round31C/s23 p15', 'ratio', F(15, 11)),
  ('C197: ۲ میلیون و ۴۳۰', 'round31D/tD3 p38', 'net', F(2430)),
  ('C197 (nB3): ۲ میلیون و ۴۳۰', 'round31B/nB3 p14', 'hdisc', F(2430)),
  ('C198: 43', 'round31B/nB3 p17', 'slices', F(43)),
  ('C198: remainder 7', 'round31B/nB3 p17', 'rem', F(7)),
  ('D31-10: remainder 8 ⇒ 7', 'round31D/tD3 p40', 'rem', F(7)),
  ('D31-13: 12', 'round31D/tD3 p47', 'm', F(12)),
  ('D31-13: 14', 'round31D/tD3 p48', 'm', F(14)),
  ('B31·D12: exact 16.2', 'round31B/s17 p9', 'net', F('16.2')),
  ('B31·D19: 8.4', 'round31B/bp2 p10', 'vol', F('8.4')),
  ('B31·D19: 8400', 'round31B/bp2 p10', 'lit', F(8400)),
  ('F8-017: 160 ÷ 9', 'round31C/pwC1 p39', 't', F(160, 9)),
  ('C31-31: 121/3', 'round31C/pwC1 p26', 'share', F(121, 3)),
  ('C31-31: «نفری ۱۵ ⇒ ۱۷»', 'round31C/pwC1 p26', 'each', F(17)),
  ('F8-084: √15.73', 'round31A/s02 p8', 'space', None),
  ('B31·D9: 62', 'round31B/s11 p5', 'cells', F(62)),
  ('B31·D9: 31', 'round31B/s11 p5', 'dom', F(31)),
  ('B31·D5: 5', 'round31B/s16 p6', 'W', F(5)),
  ('C31-23: 3,500', 'round31C/aC3 p53', 'sum', F(3500)),
  ('aC3 p44: left 2,000', 'round31C/aC3 p44', 'left', F(2000)),
  ('F8-002: 3.75', 'round31C/s23 p17', 's2', F('3.75')),
  ('F8-006 shape: 36 (18 × 2)', 'round31C/s23 p21', 's1', F(36)),
  ('tD1 car: 108', 'round31D/tD1 p31', 'cost', F(108)),
  ('arD2: 7200', 'round31D/arD2 p2', 'fence', F(7200)),
]
bad = 0
for name, src, rid, v in CASES:
    p = prop(obs(src), rid)
    if v is None:
        ok = isinstance(p, dict) and p.get('sqrt') == '1573/100'
    else:
        ok = val(p) == v
    print(('OK  ' if ok else 'FAIL'), name, '→', p)
    bad += not ok
# ranges stated by rulings
r = prop(obs('round31A/s04 p28'), 'share'); assert r == {'range': ['2300000', '2500000']}, r; print('OK   F8-070/C199: 2.3–2.5 bn')
r = prop(obs('round31D/tD3 p45'), 'tot'); assert r == {'range': ['5880', '6720']}, r; print('OK   D31-12/C199: 5,880–6,720')
r = prop(obs('round31C/aC3 p55'), 'sum'); assert r == {'range': ['3400', '3600']}, r; print('OK   C199 curtain: 3,400–3,600')
# C200: no number
for src in ('round31A/s01 p66', 'round31C/aC3 p54', 'round31C/pwC1 p45', 'round31D/tD3 p43'):
    e = obs(src); assert e['ask'] == 'پس چند است؟' and all(x['proposal'] is None for x in e['stale']), src
print('OK   C200: disputed, no proposal, «پس چند است؟» (4 runs)')
# B31·D17: refuted 75 never revived; C66 collisions never in the stale set
e = obs('round31B/bp2 p8'); assert 'wrong' not in [x['rid'] for x in e['stale']]; print('OK   B31·D17: «۷۵» not revived')
e = obs('round31A/tA1 p8'); assert {x['rid'] for x in e['stale']} == {'minutes', 'wh'}, e['stale']; print('OK   A31-42: stale = {minutes, wh}; «۲۴، ۲۶٫۵» untouched')
assert bad == 0, f'{bad} failures'
print('ALL OK:', len(P), 'properties')
