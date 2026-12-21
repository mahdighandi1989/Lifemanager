#!/usr/bin/env python3
# cmpev.py sid [W] — round 31 vs round 32 eval outputs (what her views/forms showed), steps aligned by command; prints changed lines only
import sys,json,glob,re,difflib
B='/tmp/claude-0/s/967059300564/scratchpad/tour1_polya'; s=sys.argv[1]; W=int(([a for a in sys.argv[2:] if a.isdigit()] or ['300'])[0])
def norm(t):
    t=re.sub(r'pb_l_[a-z0-9]+|achat_[a-z0-9]+|[a-z]{2,8}_[a-z0-9]{10,}|it\d+_[a-z0-9]{4}','ID',t)
    t=re.sub(r'"id":"[a-z0-9]{4,10}"','"id":ID',t); t=re.sub(r'=\d+Z"','=Z"',t); t=re.sub(r'\d{4}-\d\d-\d\dT[\d:.]+Z?','TS',t); t=re.sub(r'\d\d:\d\d:\d\d\.\d+Z','TS',t); t=re.sub(r'[۰-۹]{1,2}:[۰-۹]{2}','HM',t); t=re.sub(r'\b1[78]\d{11}\b','MS',t); return t
def flat(j,p=''):
    if isinstance(j,dict): return [x for k,v in j.items() for x in flat(v,p+'.'+str(k))]
    if isinstance(j,list): return [x for i,v in enumerate(j) for x in flat(v,p+'['+str(i)+']')]
    return [p+'='+str(j)]
def steps(R):
    out=[]
    for f in sorted(glob.glob(f'{B}/{R}/{s}/out/s*.json'),key=lambda x:int(re.findall(r's(\d+)\.json',x)[0])):
        d=json.load(open(f)); c=d['cmd']; sig=json.dumps({k:(v[:200] if isinstance(v,str) else v) for k,v in c.items() if k in('say','eval','click','fill','clock','snap')},ensure_ascii=False)
        txt=(d.get('r') or '')
        try: j=json.loads(txt); L=[norm(x) for x in flat(j)]; L=[y for x in L for y in x.split('\n')]
        except Exception: L=[y for x in norm(txt).split('\n') for y in re.split(r'(?<=["\]}]),(?=["{\[])|\\n| ¦ ',x)]
        out.append((sig,d['step'],L,d.get('err','')))
    return out
A=steps('round31D'); C=steps('round32D')
sm=difflib.SequenceMatcher(None,[x[0] for x in A],[x[0] for x in C],autojunk=False); n=0
for op,i1,i2,j1,j2 in sm.get_opcodes():
    if op!='equal': continue
    for k in range(i2-i1):
        a=A[i1+k]; c=C[j1+k]
        if a[2]!=c[2] or bool(a[3])!=bool(c[3]):
            d=[l for l in difflib.unified_diff(a[2],c[2],lineterm='',n=0) if l[:1] in '+-' and l[:3] not in('---','+++')]
            if not d and bool(a[3])==bool(c[3]): continue
            n+=1; print(f'## s{c[1]} (r31 s{a[1]}) {a[0][:90]}')
            if bool(a[3])!=bool(c[3]): print('  ERR r31:',a[3][:150],'| r32:',c[3][:150])
            for l in d[:40]: print('  '+l[:W])
print(f'== {s}: eval steps changed={n}')
