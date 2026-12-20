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
  ('C227: Wh ⇒ 3.3125', 'round31A/tA1 p8', 'wh', F('3.3125')),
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
e = obs('round31A/tA1 p8'); assert {x['rid'] for x in e['stale']} == {'wh'} and [x['rid'] for x in e['answered_by_her']] == ['minutes'], e['stale']; print('OK   A31-42/C227: wh stale (3.3125, «حدودِ ۳» holds), minutes answered by her «حدودِ ۱۷»; «۲۴، ۲۶٫۵» untouched')
assert 'her_approx_still_holds' in e['stale'][0]
# coordinator rulings C223–C235
e = obs('round31A/s01 p70'); assert {x['rid'] for x in e['premise_note']} == {'left_hyp', 'zero_hyp'} and not {'left_hyp', 'zero_hyp'} & {x['rid'] for x in e['stale']}; print('OK   C223: premise lines never stale, one note each')
e = obs('round31A/s02 p19'); assert [x['rid'] for x in e['stale']] == ['trip'] and 'repair' in e['not_stale']; print('OK   C224: repair line not a dependant')
e = obs('round31A/s04 p21'); x = [x for x in e['stale'] if x['rid'] == 'inst'][0]; assert x['proposal_kind'] == 'declined' and x['declined_proposal'] == '220000'; print('OK   C225: declined proposal, line stays stale')
e = obs('round31A/s04 p22'); assert [x for x in e['stale'] if x['rid'] == 'inst'][0]['proposal_kind'] == 'value'; print('OK   C225: new proposal after a base datum changes again')
for s in ('round31A/s07 p10', 'round31A/s07 p12'):
    e = obs(s); assert [x['rid'] for x in e['rechecked_same']] == ['d4'] and 'd4' not in [x['rid'] for x in e['stale']]
print('OK   C226 (a): d4 re-checked unchanged')
e = obs('round31C/pwC1 p36'); f = [x for x in e['stale'] if x['rid'] == 'fill'][0]; assert f['proposal_display'].endswith('نتیجه همان') and set(f['quotes_changed_operands']) == {'Q', 'tank'}; print('OK   C226 (b): fill stays stale «نتیجه همان»')
n = [x for x in e['stale'] if x['rid'] == 'n12'][0]; assert n['ask_shows_new_basis']['exact'] == '1960/99'; assert all(x['proposal_kind'] == 'waits_on_choice' for x in e['stale'] if x['rid'].startswith('c_')); print('OK   C231: count ask shows 19.80 panels; cost lines wait on her count')
e = obs('round31B/s17 p9'); assert [x for x in e['stale'] if x['rid'] == 'tank'][0]['ask_shows_new_basis']['exact'] == '81/5'; print('OK   C235: tank ask shows the new basis 16.2')
e = obs('round31D/tD1 p5'); assert [x for x in e['stale'] if x['rid'] == 'short'][0]['base_note']['through_her_x_lines'] == ['total']; print('OK   C232: base note through her ✗ step 5')
e = obs('round31B/nB3 p15'); assert 'basis_phrase' in [x for x in e['stale'] if x['rid'] == 'cf'][0]; print('OK   C230: basis phrase')
pt = {(p['context'], p['datum']): p['phrase_test'] for p in P if p['kind'] == 'correction'}
assert pt[('A-s07-beans', 'h4')] != 'builder_only' and pt[('A-s04-heirs', 'ninst')] != 'builder_only'; print('OK   C234: «گلدانِ چهارم», «تعدادِ قسط‌ها» bind')
assert all(p['expect']['ask'] and not p['expect']['bound'] for p in P if p.get('phrase_test') == 'builder_only'); print('OK   C234: builder_only phrases ask and change nothing')
assert not any(p['expect'].get('stale_disputed') for p in P if 'expect' in p and 'stale_disputed' in p['expect']); print('OK   no stale_disputed left')
assert bad == 0, f'{bad} failures'
print('ALL OK:', len(P), 'properties')
