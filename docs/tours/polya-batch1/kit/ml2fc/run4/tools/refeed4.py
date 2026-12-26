# refeed4.py NEWSID OLDDIR (run4): replay run 3's her steps (ctl order) and run 3's coach replies in a fresh harness.
# - a new coach prompt is matched to the run-3 prompt with the same «# نوبتِ تازه» text (first unused, in order);
# - every coach `fcast_verdict` action is removed (the store decides; brief ML2FC_RUN3) and logged in new_replies.md;
# - fc ids are remapped by claim text;
# - the reply is reused only when the FC-visible context of the prompt is the same as in run 2 (the 🎯 section and the page
#   («سامانه:») lines since the coach's last reply, ids normalised). Otherwise PAUSE: the runner decides by hand —
#   `touch D/ok/p<N>` (run 2's prose still true ⇒ reuse) or writes D/ai/r<N>.txt itself (fresh coach reply, logged), then re-runs.
import json,os,re,sys,time,difflib
R='/tmp/claude-0/s/967059300564/scratchpad/ml2fc_run4'; N,O=sys.argv[1],sys.argv[2]; D=f'{R}/{N}'
os.makedirs(D+'/ok',exist_ok=True)
def turn(u): return u[u.rfind('# نوبتِ تازه'):]
def norm(s): return re.sub(r'fc_ml2_[A-Za-z0-9]+_[A-Za-z0-9]+_(u\d+_fc\d+)',r'fc_\1',re.sub(r'fc_ml2_achat_[A-Za-z0-9]+_','fc_',s))
def fcctx(u):
    secs=re.split(r'(?m)^(?=# )',u); out=[]
    for s in secs:
        h=s.split('\n',1)[0]
        if '🎯' in h and 'پیش‌بینی' in h: out+= ['🎯 «%s» (%s)'%(m.group(1).rstrip('.'),m.group(2)) for m in re.finditer(r'«([^»]*)» \(([^)]*)\)',s.split('\n',2)[-1])]
        if h.startswith('# گفت'):
            ls=[l for l in s.split('\n')[1:] if l.strip()]
            k=max([i for i,l in enumerate(ls) if l.startswith('دستیار:')]+[-1])
            out+= [l for l in ls[k+1:] if l.startswith('سامانه:')]
    return [re.sub(r'\.»','»',norm(x)) for x in out]
def opens(u): return {m.group(1):m.group(2) for m in re.finditer(r'(fc_[A-Za-z0-9_]+) «([^»]*)»',u)}
old=[]; i=1
while os.path.exists(f'{O}/ai/p{i}.json'):
    u=json.load(open(f'{O}/ai/p{i}.json'))['user']; r=f'{O}/ai/r{i}.txt'
    old.append((turn(u),opens(u),open(r).read() if os.path.exists(r) else None,fcctx(u))); i+=1
def strip(rr,u,p):
    try: o=json.loads(rr)
    except Exception: return rr,[]
    acts=[];log=[]
    for a in o.get('actions',[]):
        if a.get('do')=='coach_state' and 'fcast' in a:
            a=dict(a); a.pop('fcast'); log.append('removed coach_state.fcast (ignored under ML2_FC; the prompt says not to give it)')
            if len(a)==1: continue
        if a.get('do')=='fcast_verdict': log.append('removed fcast_verdict %s'%json.dumps({k:a[k] for k in a if k!='id'},ensure_ascii=False)); continue
        acts.append(a)
    o['actions']=acts
    return json.dumps(o,ensure_ascii=False),log
def pending():
    ps=sorted(int(f[1:-5]) for f in os.listdir(D+'/ai') if re.match(r'p\d+\.json$',f)); rs=set(int(f[1:-4]) for f in os.listdir(D+'/ai') if re.match(r'r\d+\.txt$',f))
    pp=[x for x in ps if x not in rs]; return pp[0] if pp else None
used=set()
for f2 in sorted((int(x[1:-5]) for x in os.listdir(D+'/ai') if re.match(r'p\d+\.json$',x))):
    if not os.path.exists(f'{D}/ai/r{f2}.txt'): continue
    t2=turn(json.load(open(f'{D}/ai/p{f2}.json'))['user']); j=next((j for j,(ot,oo,rr,cx) in enumerate(old) if j not in used and ot==t2 and rr), None)
    if j is not None: used.add(j)
done=len([x for x in os.listdir(D+'/ctl') if re.match(r'c\d+\.json$',x)])
ctls=sorted((int(f[1:-5]),f) for f in os.listdir(O+'/ctl') if re.match(r'c\d+\.json$',f))
def log(p,s): open(f'{D}/new_replies.md','a').write('- p%d: %s\n'%(p,s))
def serve(c):
    quiet=0
    while True:
        p=pending()
        if p is None and os.path.exists(f'{D}/out/s{c}.json'):
            quiet+=1
            if quiet>=12: return
            time.sleep(1); continue
        if p is None: time.sleep(1); continue
        u=json.load(open(f'{D}/ai/p{p}.json'))['user']; t=turn(u)
        j=next((j for j,(ot,oo,rr,cx) in enumerate(old) if j not in used and ot==t and rr), None)
        if j is None:
            print('STOP: no run-3 reply for new prompt p%d (ctl c%d) — write the coach reply by hand'%(p,c)); sys.exit(0)
        nc=fcctx(u)
        fcw=re.search(r'دفتر|پیش‌بینی|٪|درصد|ردیف|🎯|کالیبراسیون|داوری|\bشد\b|نشد|درست درآمد|اطمینان',json.loads(old[j][2]).get('reply','')) if old[j][2] else None
        same=(nc==old[j][3])
        if (not same) and not os.path.exists(f'{D}/ok/p{p}'):
            print('PAUSE p%d (run-3 p%d, ctl c%d): %s'%(p,j+1,c,'FC context differs' if nc!=old[j][3] else 'run-3 reply speaks of FC — check it is true'))
            print('  her:', t[:600])
            for l in difflib.unified_diff(old[j][3],nc,'run3','run4',lineterm='',n=0): print('  ',l[:700])
            print('  run-3 reply:', json.loads(old[j][2]).get('reply','')[:900] if old[j][2] else '')
            json.dump({'p':p,'old':j+1,'c':c},open(D+'/pause.json','w')); sys.exit(0)
        used.add(j); rr=old[j][2]; inv={m.group(2):m.group(1) for m in re.finditer(r'(fc_ml2_[A-Za-z0-9_]+) «([^»]*)»',u)}
        for oid,claim in old[j][1].items():
            if claim in inv: rr=rr.replace(oid,inv[claim])
        rr,lg=strip(rr,u,p)
        if os.path.exists(f'{D}/ok/p{p}'): lg.append('run-3 prose checked by hand against the page (FC context / FC words), still true, reused')
        elif fcw: lg.append('run-3 reply speaks of FC; FC-visible context identical to run 3 (where it was checked true), reused')
        lg.insert(0,'run-3 p%d' % (j+1)); log(p,'; '.join(lg))
        open(f'{D}/ai/r{p}.txt','w').write(rr); time.sleep(2)
if done>0: serve(done)
for k,f in ctls:
    cmd=json.load(open(f'{O}/ctl/{f}'))
    if not ('say' in cmd or 'clock' in cmd): continue
    if done > 0: done -= 1; continue
    c=len([x for x in os.listdir(D+'/ctl') if re.match(r'c\d+\.json$',x)])+1
    json.dump(cmd,open(f'{D}/ctl/c{c}.json','w'),ensure_ascii=False)
    serve(c)
print('refed all')
