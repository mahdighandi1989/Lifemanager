# rp.py sid N  (stdin JSON: {"r":reply,"cs":{coach_state}|null,"a":[actions],"exp":[fields expected],"note":"", + top-level overrides}) -> full reply JSON on stdout; field note in man/<sid>/f<N>.json
import sys,json,os
R='/tmp/claude-0/s/967059300564/scratchpad/tour1_polya/round36C'
sid,N=sys.argv[1],sys.argv[2]
p=json.loads(sys.stdin.read())
u=json.load(open(f'{R}/{sid}/ai/p{N}.json'))['user']
turn=u.split('# نوبتِ تازه')[-1].strip()
os.makedirs(f'{R}/man/{sid}',exist_ok=True)
mf=f'{R}/man/{sid}/mem.json'
M=json.load(open(mf)) if os.path.exists(mf) else {'title':'','pinned':'','mem':[]}
if p.get('title'): M['title']=p.pop('title')
if p.get('pinned'): M['pinned']=p.pop('pinned')
if not turn.startswith('[سامانه'): M['mem'].append('کاربر: '+turn[:90].replace('\n',' '))
M['mem'].append('دستیار: '+p['r'][:70]); M['mem']=M['mem'][-14:]
json.dump(M,open(mf,'w'),ensure_ascii=False)
exp=p.pop('exp',[]); note=p.pop('note','')
acts=list(p.pop('a',[]) or []); cs=p.pop('cs',None)
if cs is not None:
    base={"do":"coach_state","ph":"u","said":[],"ans":[],"stuck":False,"fail":False,"role":"self","nat":"?"}; base.update(cs); acts.append(base)
d={"reply":p.pop('r'),"title":M['title'] or 'گفت‌وگو',"pinned":M['pinned'] or M['title'],"memory":' / '.join(M['mem']),"status":"related","next":False,"outside":"","know":[],"steps":[],"actions":acts}
d.update(p)
F=['fcast','fcast_verdict','past','plan','plan_done','deadline','deadline_done','goal_update','retract','register','guess','guess_res','step','prereq','check','result','sys_done','defer','taste','chat_lookback','prior','pinned','sys_fit','practice_log','prereq_res']
sent=[]
for a in acts:
    if a.get('do') in F: sent.append(a['do'])
    if a.get('do')=='coach_state':
        for k in F:
            if k in a: sent.append(k)
json.dump({'turn':turn[:300],'exp':exp,'sent':sorted(set(sent)),'note':note,'cs':cs is not None},open(f'{R}/man/{sid}/f{N}.json','w'),ensure_ascii=False)
print(json.dumps(d,ensure_ascii=False))
