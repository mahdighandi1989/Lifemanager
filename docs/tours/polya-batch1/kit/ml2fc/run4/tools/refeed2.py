# refeed2.py NEWSID OLDDIR : replay an earlier try in a fresh harness — her steps in ctl order, the coach's recorded reply per prompt,
# with every fc_ id remapped from the old prompt's open list to the new one by claim text. Stops at the first prompt with no old reply.
import json,os,re,sys,time,subprocess
R='/tmp/claude-0/s/967059300564/scratchpad/ml2fc_run4'; N,O=sys.argv[1],sys.argv[2]; D=f'{R}/{N}'
def opens(u): return {m.group(1):m.group(2) for m in re.finditer(r'(fc_[a-z0-9]+) «([^»]*)»',u)}
def turn(u): return u[u.rfind('# نوبتِ تازه'):]
old=[]
i=1
while os.path.exists(f'{O}/ai/p{i}.json'):
    u=json.load(open(f'{O}/ai/p{i}.json'))['user']; r=f'{O}/ai/r{i}.txt'
    old.append((turn(u),opens(u),open(r).read() if os.path.exists(r) else None)); i+=1
used=set()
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
        used.add(j); rr=old[j][2]; inv={v:k2 for k2,v in opens(u).items()}
        for oid,claim in old[j][1].items():
            if claim in inv: rr=rr.replace(oid,inv[claim])
        open(f'{D}/ai/r{p}.txt','w').write(rr); time.sleep(2)
print('refed all')
