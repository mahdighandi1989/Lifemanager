#!/usr/bin/env python3
# rv.py sid n [w] — review digest: changed prompt lines vs round 31, new turn, candidate r31 reply (reply + coach fields)
import sys,json
R='/tmp/claude-0/s/967059300564/scratchpad/tour1_polya/round35D'; s,n=sys.argv[1],sys.argv[2]; W=int(sys.argv[3]) if len(sys.argv)>3 else 300
D=f'{R}/{s}/ai'; p=json.load(open(f'{D}/p{n}.json'))
print(f'=== {s} p{n} step={p["step"]} task={p["task"]}')
print('NEW TURN:', p['user'].split('# نوبتِ تازه')[-1].strip()[:600].replace('\n',' / '))
dl=open(f'{D}/p{n}.diff').read().split('\n')
print('DIFF', dl[0]); [print('  ',l[:W]) for l in dl[1:40] if l]
c=open(f'{D}/p{n}.cand').read()
try:
    j=json.loads(c); print('CAND reply:', j.get('reply','')[:700].replace('\n',' / ')); print('CAND other:', json.dumps({k:v for k,v in j.items() if k not in('reply','memory') and v not in ('',[],False,None)},ensure_ascii=False)[:900])
except Exception: print('CAND raw:', c[:900])
