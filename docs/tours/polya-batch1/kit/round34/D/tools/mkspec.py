#!/usr/bin/env python3
# mkspec.py — build specs/<sid>.json for the round-30 D set from the repo fixtures (rebuilt kit) and round27D ctl
import json,glob,os,re
FX='/home/user/Lifemanager/apps/learning-architecture/tests/fixtures'
R='/tmp/claude-0/s/967059300564/scratchpad/tour1_polya/round34D'; K='/tmp/claude-0/s/967059300564/scratchpad/tour1_polya/round27D'
SIDS='s30 s31 s32 s33 s34 s35 s36 s37 s38 arD1 arD2 pwD1 pwD2 dp1 dp2 dp3 aD1 aD2 aD3 aD4 oD1 oD1b oD1e oD1e2 oD1f oD1g oD1n oD1r oD1t oD1t2 oD1u oD1x tD1 tD2 tD3 tD4'.split()
def best(sid):
    c=[]
    for f in glob.glob(f'{FX}/r*/D_{sid}.json')+glob.glob(f'{FX}/r*/R*D_{sid}.json'):
        d=json.load(open(f)); rnd=int(re.findall(r'round(\d+)',d.get('from','round0'))[0])
        c.append((rnd, any(s.get('exit') for s in d['steps']), len(d['steps']), len(d['replies']), f))
    c.sort(reverse=True); return c
def kitsteps(sid):
    fs=sorted(glob.glob(f'{K}/{sid}/ctl/c*.json'),key=lambda x:int(re.findall(r'c(\d+)\.json',x)[0]))
    return [json.load(open(f)) for f in fs]
out={}
for s in SIDS:
    c=best(s); spec={}
    kit=kitsteps(s) if os.path.isdir(f'{K}/{s}/ctl') else []
    if c and c[0][0]==30:
        spec={'fx':c[0][4]}; why=f'r30 fixture {os.path.relpath(c[0][4],FX)} steps={c[0][2]} replies={c[0][3]}'
    elif c:
        f=c[0][4]; d=json.load(open(f))
        if len(kit)>len(d['steps'])+2:
            # older fixture covers part: steps from kit, replies from fixture keys
            spec={'fx':None,'t0':d['t0'],'inject':d.get('inject'),'base':d.get('base',0),'plan':[{'step':x} for x in kit],'extraReplies':{k:v for k,v in zip(d['keys'],d['replies'])} if d.get('keys') else {}}
            why=f'kit ctl {len(kit)} steps + replies of {os.path.relpath(f,FX)} ({len(d["replies"])}, keyed={bool(d.get("keys"))})'
        else:
            spec={'fx':f}; why=f'r{c[0][0]} fixture {os.path.relpath(f,FX)} steps={c[0][2]} replies={c[0][3]}'
    else:
        spec={'fx':None,'t0':'2026-10-17T09:00:00','inject':None,'base':0,'plan':[{'step':x} for x in kit]}
        why=f'kit ctl only ({len(kit)} steps), all replies fresh; t0 rebuilt 2026-10-17'
    spec['why']=why
    if spec.get('plan') and not any(p['step'].get('exit') for p in spec['plan']): spec['plan'].append({'step':{'exit':True}})
    json.dump(spec,open(f'{R}/specs/{s}.json','w'),ensure_ascii=False)
    out[s]=why; print(s,why)
