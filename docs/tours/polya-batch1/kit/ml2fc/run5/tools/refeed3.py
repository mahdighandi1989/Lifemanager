# refeed3.py NEWSID OLDDIR (run2): as refeed2, plus maps/<sid>.json for the coach's fcast_verdict ids under the switch
#   {old_fc_id: 'uN_fcK' (the NEW row booked from her message uN) | 'DROP' (the action is false under NEW)}; every change logged in new_replies.md
# refeed2.py NEWSID OLDDIR : replay an earlier try in a fresh harness — her steps in ctl order, the coach's recorded reply per prompt,
# with every fc_ id remapped from the old prompt's open list to the new one by claim text. Stops at the first prompt with no old reply.
import json,os,re,sys,time,subprocess
R='/tmp/claude-0/s/967059300564/scratchpad/ml2fc_run5'; N,O=sys.argv[1],sys.argv[2]; D=f'{R}/{N}'
def opens(u): return {m.group(1):m.group(2) for m in re.finditer(r'(fc_[a-z0-9]+) «([^»]*)»',u)}
def turn(u): return u[u.rfind('# نوبتِ تازه'):]
old=[]
i=1
while os.path.exists(f'{O}/ai/p{i}.json'):
    u=json.load(open(f'{O}/ai/p{i}.json'))['user']; r=f'{O}/ai/r{i}.txt'
    old.append((turn(u),opens(u),open(r).read() if os.path.exists(r) else None)); i+=1
used=set()
MAP=json.load(open(f'{R}/maps/{N}.json')) if os.path.exists(f'{R}/maps/{N}.json') else {}
PAUSE=set(MAP.get('_pause',[])); TAKEN={k:v for k,v in MAP.items() if not k.startswith('_') and v!='DROP'}
OLDC={}
for _t,_o,_r in old: OLDC.update(_o)
def remap(rr,u,p):
    try: o=json.loads(rr)
    except Exception: return rr
    acts=[];log=[]
    for a in o.get('actions',[]):
        if a.get('do')=='fcast_verdict' and a.get('id') and not a['id'].startswith('fc_ml2_') and a['id'] not in MAP:
            # auto: the NEW row (open or settled list of this prompt) whose claim shares most words with the run-1 claim; a collision ⇒ pause
            oc=OLDC.get(a['id'],''); W=lambda t:set(re.findall(r'[\w\u200c]+',t))
            nl={m.group(1):m.group(2) for m in re.finditer(r'(fc_ml2_[A-Za-z0-9_]+) «([^»]*)»',u)}
            sc=sorted(((len(W(oc)&W(c))/max(1,len(W(oc)|W(c))),k) for k,c in nl.items()),reverse=True)
            if sc and sc[0][0]>=0.4:
                k=sc[0][1]; suf=k.split('_',4)[-1]; suf='_'.join(k.split('_')[-2:])
                if suf in TAKEN.values() and TAKEN.get(a['id'])!=suf: print('PAUSE: collision %s -> %s'%(a['id'],k)); sys.exit(0)
                TAKEN[a['id']]=suf; MAP[a['id']]=suf
            else: MAP[a['id']]='DROP'; log.append('no NEW row fits %s «%s»'%(a['id'],oc))
        if a.get('do')=='fcast_verdict' and a.get('id') in MAP:
            m=MAP[a['id']]
            if m=='DROP': log.append('dropped %s'%json.dumps(a,ensure_ascii=False)); continue
            nid=[x for x in re.findall(r'fc_ml2_[A-Za-z0-9_]+',u) if x.endswith('_'+m)]
            if nid: log.append('id %s -> %s'%(a['id'],nid[0])); a=dict(a,id=nid[0])
            else: log.append('no NEW row %s for %s — dropped'%(m,a['id'])); continue
        acts.append(a)
    o['actions']=acts
    if log: open(f'{D}/new_replies.md','a').write('- p%d: '%p+'; '.join(log)+'\n')
    return json.dumps(o,ensure_ascii=False)
def pending():
    ps=sorted(int(f[1:-5]) for f in os.listdir(D+'/ai') if re.match(r'p\d+\.json$',f)); rs=set(int(f[1:-4]) for f in os.listdir(D+'/ai') if re.match(r'r\d+\.txt$',f))
    pp=[x for x in ps if x not in rs]; return pp[0] if pp else None
# resume: mark old prompts matched by new prompts already answered, skip the steps already sent
for f2 in sorted((int(x[1:-5]) for x in os.listdir(D+'/ai') if re.match(r'p\d+\.json$',x))):
    if not os.path.exists(f'{D}/ai/r{f2}.txt'): continue
    t2=turn(json.load(open(f'{D}/ai/p{f2}.json'))['user']); j=next((j for j,(ot,oo,rr) in enumerate(old) if j not in used and ot==t2 and rr), None)
    if j is not None: used.add(j)
done=len([x for x in os.listdir(D+'/ctl') if re.match(r'c\d+\.json$',x)])
ctls=sorted((int(f[1:-5]),f) for f in os.listdir(O+'/ctl') if re.match(r'c\d+\.json$',f))
for k,f in ctls:
    cmd=json.load(open(f'{O}/ctl/{f}'))
    if not ('say' in cmd or 'clock' in cmd): continue
    if done > 0: done -= 1; continue
    c=len([x for x in os.listdir(D+'/ctl') if re.match(r'c\d+\.json$',x)])+1
    json.dump(cmd,open(f'{D}/ctl/c{c}.json','w'),ensure_ascii=False)
    while True:
        if os.path.exists(f'{D}/out/s{c}.json'): break
        p=pending()
        if p is None: time.sleep(1); continue
        u=json.load(open(f'{D}/ai/p{p}.json'))['user']; t=turn(u)
        j=next((j for j,(ot,oo,rr) in enumerate(old) if j not in used and ot==t and rr), None)
        if j is None: print('STOP: no old reply for new prompt p%d'%p); sys.exit(0)
        if j in PAUSE: print('PAUSE at old prompt %d (new p%d) — write the coach reply by hand'%(j+1,p)); sys.exit(0)
        used.add(j); rr=old[j][2]; inv={m.group(2):m.group(1) for m in re.finditer(r'(fc_ml2_[A-Za-z0-9_]+) «([^»]*)»',u)}
        for oid,claim in old[j][1].items():
            if claim in inv: rr=rr.replace(oid,inv[claim])
        rr=remap(rr,u,p); open(f'{D}/ai/r{p}.txt','w').write(rr); time.sleep(2)
print('refed all')
