# cmp.py SID : page («sys») lines per her turn, run 4 vs run 5 — shows where the page now says/asks something different
import json,sys
S='/tmp/claude-0/s/967059300564/scratchpad'; s=sys.argv[1]
def per(f):
    m=json.load(open(f)); out={}; t=0
    for x in m:
        if x['role']=='user': t+=1
        elif x['role'] not in ('ai',): out.setdefault(t,[]).append(x['text'][:400])
    return out,t
a,ta=per(f'{S}/ml2fc_run4/{s}/transcript.json'); b,tb=per(f'{S}/ml2fc_run5/{s}/transcript.json')
print(s,'her turns run3',ta,'run4',tb)
for t in sorted(set(a)|set(b)):
    if a.get(t)!=b.get(t):
        print('--- t%d'%t); [print('  r4:',x) for x in a.get(t,[])]; [print('  r5:',x) for x in b.get(t,[])]
