import json,sys,difflib,re
# usage: diffsum.py DIFF.json -> per run: unique changed line pairs (deduped), with first turn
d=json.load(open(sys.argv[1]))
sys.stdout.reconfigure(errors='replace')
norm=lambda s: re.sub(r'\s+',' ',s).strip()
runs={}
for r in d['out']:
    if not r.get('c'): continue
    for f in r['fields']:
        if isinstance(f,str): runs.setdefault(r['name'],{}).setdefault(('?',f,''),[]).append(r['c']); continue
        a=str(f['a'] or ''); b=str(f['b'] or '')
        A=[norm(x) for x in re.split(r'\n|⏎|\\n|",\s*"',a) if norm(x)]; B=[norm(x) for x in re.split(r'\n|⏎|\\n|",\s*"',b) if norm(x)]
        sm=difflib.SequenceMatcher(None,A,B,autojunk=False)
        for op,i1,i2,j1,j2 in sm.get_opcodes():
            if op=='equal': continue
            key=(f['f'],' || '.join(A[i1:i2])[:300],' || '.join(B[j1:j2])[:300])
            runs.setdefault(r['name'],{}).setdefault(key,[]).append(r['c'])
for n in sorted(runs):
    print('##',n, len(set(c for v in runs[n].values() for c in v)),'turns')
    for k,v in sorted(runs[n].items(), key=lambda kv: min(kv[1])):
        print('  [%s] T%s x%d'%(k[0],min(v),len(v)))
        print('     -',k[1][:300]); print('     +',k[2][:300])
