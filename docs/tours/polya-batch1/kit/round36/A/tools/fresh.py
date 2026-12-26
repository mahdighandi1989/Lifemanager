import json,os,re,sys
T='/tmp/claude-0/s/967059300564/scratchpad/tour1_polya'
s=sys.argv[1]
def reps(d):
    o={}
    for f in os.listdir(d):
        m=re.match(r'r(\d+)\.txt$',f)
        if m:
            try: o[int(m.group(1))]=json.loads(open(d+'/'+f).read()).get('reply','').strip()
            except Exception: o[int(m.group(1))]=open(d+'/'+f).read().strip()
    return o
new=reps(f'{T}/round36A/{s}/ai'); old=set()
for r in ('round35A','round34A','round33A','round32A','round31A'):
    p=f'{T}/{r}/{s}/ai'
    if os.path.isdir(p): old|=set(reps(p).values())
reuse=[n for n,t in new.items() if t in old and len(t)>20]
print(f'{s} fresh {len(new)-len(reuse)}/{len(new)} reused {reuse}')
