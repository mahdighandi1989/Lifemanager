#!/usr/bin/env python3
# cmp.py sid [W] — round 31 vs round 32 transcript, aligned by her messages: prints only turns whose ai/sys lines differ (+ final 📜 diff)
import sys,json,glob,re,difflib
B='/tmp/claude-0/s/967059300564/scratchpad/tour1_polya'; s=sys.argv[1]; W=int(([a for a in sys.argv[2:] if a.isdigit()] or ['700'])[0])
def norm(t): t=re.sub(r'pb_l_[a-z0-9]+|achat_[a-z0-9]+|[a-z]{2,8}_[a-z0-9]{10,}','ID',t); return t
def turns(R):
    fs=sorted(glob.glob(f'{B}/{R}/{s}/out/s*.json'),key=lambda x:int(re.findall(r's(\d+)\.json',x)[0])); T=[]; cur=None
    for f in fs:
        d=json.load(open(f))
        for m in d['newMsgs']:
            role=m.split(':')[0]; t=m[len(role)+2:]
            if role=='user': cur={'u':t,'o':[],'st':d['step']}; T.append(cur)
            else:
                if cur is None: cur={'u':'(start)','o':[],'st':d['step']}; T.append(cur)
                cur['o'].append(role+': '+t)
    return T
A=turns('round35D'); C=turns('round36D')
au=[norm(x['u']) for x in A]; cu=[norm(x['u']) for x in C]
sm=difflib.SequenceMatcher(None,au,cu,autojunk=False); nd=0
for op,i1,i2,j1,j2 in sm.get_opcodes():
    if op=='equal':
        for k in range(i2-i1):
            a=A[i1+k]; c=C[j1+k]
            if [norm(x) for x in a['o']]!=[norm(x) for x in c['o']]:
                nd+=1; print(f"## s{c['st']} (r31 s{a['st']}) [user] {c['u'][:W].replace(chr(10),' / ')}")
                for l in difflib.unified_diff([norm(x) for x in a['o']],[norm(x) for x in c['o']],lineterm='',n=0):
                    if l[:3] in('---','+++') or l.startswith('@@'): continue
                    print('  '+l[:W].replace('\n',' / '))
    else:
        for k in range(i1,i2): print(f"## r31-only s{A[k]['st']} [user] {A[k]['u'][:W]}"); [print('  -'+x[:W]) for x in A[k]['o']]
        for k in range(j1,j2): nd+=1; print(f"## r32-only s{C[k]['st']} [user] {C[k]['u'][:W]}"); [print('  +'+x[:W]) for x in C[k]['o']]
print(f'== {s}: turns r31={len(A)} r32={len(C)} changed={nd}')
if '--fin' in sys.argv:
    def ev(R):
        try: F=json.load(open(f'{B}/{R}/{s}/out/final.json'))
        except Exception: return []
        L=[]
        for p in F.get('probs',[]):
            L.append(f"PROB {p['title']} | dest={p['dest']}"); L+= ['  '+e[0]+' | '+e[2][:W] for e in p['ev']]
        for x in F.get('sess',[]):
            L.append(f"SESS {x['title']}"); L+= ['  '+e[0]+' | '+e[2][:W] for e in x['ev']]
        L.append('TODAY '+str(F.get('today'))[:W]); return [norm(x) for x in L]
    for l in difflib.unified_diff(ev('round35D'),ev('round36D'),lineterm='',n=0):
        if l[:3] in('---','+++') or l.startswith('@@'): continue
        print('F '+l)
