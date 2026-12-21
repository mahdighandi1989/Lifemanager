#!/usr/bin/env python3
"""rw31.py sid N 'reply' ['{json merge}'] : answer the pending call with r31's ai/rN.txt structure (actions/gap/etc.),
replacing the reply text with a fresh one; remaps pb_l_/prc_/it ids from r31 to ids present in the current prompt."""
import json, os, sys, re
R='/tmp/claude-0/s/967059300564/scratchpad/tour1_polya/round32B'; A='/tmp/claude-0/s/967059300564/scratchpad/tour1_polya/round31B'
sid,n,rep=sys.argv[1],int(sys.argv[2]),sys.argv[3]; D=f'{R}/{sid}'; a=f'{D}/ai'
ps=sorted(int(f[1:-5]) for f in os.listdir(a) if re.match(r'p\d+\.json$',f)); p=next(x for x in ps if not os.path.exists(f'{a}/r{x}.txt'))
d=json.load(open(f'{A}/{sid}/ai/r{n}.txt',encoding='utf-8'))
if 'reply' in d and rep!='-': d['reply']=rep
if len(sys.argv)>4: d.update(json.loads(sys.argv[4]))
u=json.load(open(f'{a}/p{p}.json'))['user']; s=json.dumps(d,ensure_ascii=False)
for pat in [r'pb_l_[a-z0-9]{6,}', r'prc_[a-z0-9]{6,}']:
    old=list(dict.fromkeys(re.findall(pat,s))); cur=list(dict.fromkeys(re.findall(pat,u)))
    for i,o in enumerate(old):
        if o not in cur and cur: s=s.replace(o, cur[min(i,len(cur)-1)])
open(f'{a}/r{p}.txt','w',encoding='utf-8').write(s); print('answered p',p,'from r31 r',n)
os.execvp('python3',['python3',f'{R}/tools/run.py',sid])
