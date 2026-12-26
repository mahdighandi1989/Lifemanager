#!/usr/bin/env python3
"""fx2seq.py sid fixture.json : build <sid>/seq.json + replay_keys.json + base.txt from a repo replay fixture (rebuilt kit)."""
import json, sys, os, datetime
R='/tmp/claude-0/s/967059300564/scratchpad/tour1_polya/round36B'
sid, fx = sys.argv[1], sys.argv[2]; D=f'{R}/{sid}'; os.makedirs(D, exist_ok=True)
d=json.load(open(fx, encoding='utf-8'))
seq=[]
for s in d['steps']:
    c={k:v for k,v in s.items() if k in ('say','eval0','eval','click','fill','exit')}
    if not c: continue
    seq.append({'ctl':c,'rebuilt':'fixture '+os.path.basename(os.path.dirname(fx))+'/'+os.path.basename(fx)})
seq.append({'ctl':{'exit':True}})
json.dump(seq, open(f'{D}/seq.json','w'), ensure_ascii=False)
rk=[{'key':k,'reply':r} for k,r in zip(d.get('keys',[]), d['replies'])]
json.dump(rk, open(f'{D}/replay_keys.json','w'), ensure_ascii=False)
t0=datetime.date.fromisoformat(d['t0'][:10]); base=(t0-datetime.datetime.utcnow().date()).days+int(round(float(d.get('base',0) or 0)))
open(f'{D}/base.txt','w').write(str(base))
print(sid, len(seq), 'steps;', len(rk), 'keyed replies; t0', d['t0'], 'base', base, 'from', d.get('from'))
