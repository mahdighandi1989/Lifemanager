#!/usr/bin/env python3
# syscmp.py sid [W] — r32 vs r33, aligned by her messages: prints only turns whose PAGE (sys) lines differ; ai lines ignored (fresh replies)
import sys,json,glob,re,difflib
B='/tmp/claude-0/s/967059300564/scratchpad/tour1_polya'; s=sys.argv[1]; W=int(([a for a in sys.argv[2:] if a.isdigit()] or ['400'])[0])
def norm(t):
    t=re.sub(r'pb_l_[a-z0-9]+|achat_[a-z0-9]+|[a-z]{2,8}_[a-z0-9]{10,}','ID',t); t=re.sub(r'#\d+','#N',t); return t
def turns(R):
    fs=sorted(glob.glob(f'{B}/{R}/{s}/out/s*.json'),key=lambda x:int(re.findall(r's(\d+)\.json',x)[0])); T=[]; cur=None
    for f in fs:
        d=json.load(open(f))
        for m in d.get('newMsgs',[]):
            role=m.split(':')[0]; t=m[len(role)+2:]
            if role=='user': cur={'u':t,'o':[],'st':d['step']}; T.append(cur)
            elif role=='sys':
                if cur is None: cur={'u':'(start)','o':[],'st':d['step']}; T.append(cur)
                cur['o'].append(t)
    return T
A=turns('round32D'); C=turns('round36D')
sm=difflib.SequenceMatcher(None,[norm(x['u']) for x in A],[norm(x['u']) for x in C],autojunk=False); nd=0; ns=0
for op,i1,i2,j1,j2 in sm.get_opcodes():
    if op=='equal':
        for k in range(i2-i1):
            a=A[i1+k]; c=C[j1+k]; ns+=1
            if [norm(x) for x in a['o']]!=[norm(x) for x in c['o']]:
                nd+=1; print(f"## s{c['st']} [her] {c['u'][:160].replace(chr(10),' / ')}")
                for l in difflib.unified_diff([norm(x) for x in a['o']],[norm(x) for x in c['o']],lineterm='',n=0):
                    if l[:3] in('---','+++') or l.startswith('@@'): continue
                    print('  '+l[:W].replace('\n',' / '))
    else:
        for k in range(i1,i2): print(f"## r32-only s{A[k]['st']} {A[k]['u'][:120]}"); [print('  -'+x[:W]) for x in A[k]['o']]
        for k in range(j1,j2): nd+=1; print(f"## r33-only s{C[k]['st']} {C[k]['u'][:120]}"); [print('  +'+x[:W]) for x in C[k]['o']]
print(f'== {s}: her-turns r32={len(A)} r33={len(C)} page-lines-changed={nd}')
