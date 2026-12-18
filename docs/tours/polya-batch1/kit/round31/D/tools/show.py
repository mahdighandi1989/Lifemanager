#!/usr/bin/env python3
# show.py sid [--full] — transcript per step (user/assistant/sys), eval results short, final 📜/dest/today
import sys,json,glob,re
R='/tmp/claude-0/s/967059300564/scratchpad/tour1_polya/round31D'; s=sys.argv[1]; full='--full' in sys.argv
W=100000 if full else 600
fs=sorted(glob.glob(f'{R}/{s}/out/s*.json'),key=lambda x:int(re.findall(r's(\d+)\.json',x)[0]))
src={}
try:
    for l in open(f'{R}/{s}/ai/src.tsv'): a=l.split('\t'); src.setdefault(a[2],[]).append('p'+a[0]+':'+a[1])
except: pass
for f in fs:
    d=json.load(open(f)); st=str(d['step'])
    k=[x for x in d['cmd'] if x!='c']
    print(f"## s{st} {k} {' '.join(src.get(st,[]))} {d['err'][:120]}")
    if 'say' in d['cmd']: pass
    elif d['r'] and '--evals' in sys.argv: print('   EVAL→', d['r'][:W].replace('\n',' / '))
    for m in d['newMsgs']:
        role=m.split(':')[0]; t=m[len(role)+2:]
        lim=W if role!='assistant' else (W if full else 400)
        print(f'   [{role}] '+t[:lim].replace('\n',' / '))
    for e in d.get('errors',[]): print('   !!',e[:200])
if '--fin' in sys.argv:
    d=json.load(open(f'{R}/{s}/out/final.json'))
    for p in d.get('probs',[]):
        print(f"=== PROB {p['title']} | dest={p['dest']}")
        for e in p['ev']: print('   ',e[0],'|',e[1][:40],'|',e[2][:W])
    for x in d.get('sess',[]):
        print(f"=== SESS {x['title']}")
        for e in x['ev']: print('   ',e[0],'|',e[1][:40],'|',e[2][:W])
    print('=== TODAY', str(d.get('today'))[:1500])
