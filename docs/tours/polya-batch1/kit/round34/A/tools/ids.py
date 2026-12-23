import json,re,sys,os
R='/tmp/claude-0/s/967059300564/scratchpad/tour1_polya/round34A'
s=sys.argv[1]; D=f'{R}/{s}/ai'
n=max(int(m.group(1)) for f in os.listdir(D) for m in [re.match(r'p(\d+)\.json',f)] if m)
u=json.load(open(f'{D}/p{n}.json'))['user']
for pat in (r'fc_[a-z0-9]+[^\n]{0,140}',r'\bpl\d+\b[^\n]{0,120}',r'\bd\d+\b: [^\n]{0,100}',r'\bg\d+\b[:«][^\n]{0,120}',r'past32_[a-z0-9_]+[^\n]{0,80}'):
    seen=set()
    for m in re.finditer(pat,u):
        t=m.group(0)[:200]
        k=t[:14]
        if k in seen: continue
        seen.add(k); print(t)
