#!/usr/bin/env python3
# nav.py sid — kit dependency check: which NAVIGATION/creation actions the round-34 coach sent per call (kinds only, never the text), + her steps
import sys,json,glob,re,os
B='/tmp/claude-0/s/967059300564/scratchpad/tour1_polya/round35D/'+sys.argv[1]+'/ai/'
ns=sorted(int(re.findall(r'\d+',os.path.basename(f))[0]) for f in glob.glob(B+'r*.txt'))
for n in ns:
    try: d=json.loads(open(B+f'r{n}.txt').read())
    except Exception: continue
    st=json.load(open(B+f'p{n}.json')).get('step')
    ks=[(a.get('do'),{k:v for k,v in a.items() if k in('view','arg','sub','tid','nat')}) for a in d.get('actions',[]) if a.get('do') not in('coach_state','fill','highlight')]
    if ks: print(f'p{n} s{st}',ks)
