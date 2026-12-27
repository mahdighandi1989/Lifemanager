# sd6.py SID : sealed run-6 label (read-only copy) beside the page's own lines per her turn, and the store's rows at the end
import json,sys
R='/tmp/claude-0/s/967059300564/scratchpad/ml2fc_run6'; s=sys.argv[1]
L=json.load(open(f'{R}/labels/{s}.json'))
print(s,'cap',L.get('cap_q'),'calib',L.get('calib'))
m=json.load(open(f'{R}/{s}/transcript.json')); per={}; co={}; her={}; t=0
for x in m:
    if x['role']=='user': t+=1; her[t]=x['text']
    elif x['role']=='ai': co[t]=x['text']
    else: per.setdefault(t,[]).append(x['text'][:400])
lab={x['t']:x for x in L['turns']}
full='-v' in sys.argv
for t in sorted(set(lab)|set(per)):
    x=dict(lab.get(t,{})); l=x.pop('lab',None); x.pop('t',None); need=x.pop('need',''); deep=x.pop('deep','')
    if l=='NONE' and t not in per and not full: continue
    print(f"t{t} [{l}] {json.dumps(x,ensure_ascii=False)[:500]}")
    print(f"   HER: {her.get(t,'')[:300]}")
    if full: print(f"   COACH: {co.get(t,'')[:400]}")
    print(f"   NEED: {need[:300]}"+(f" | DEEP: {deep[:300]}" if deep else ''))
    for l2 in per.get(t,[]): print('     PAGE:',l2)
fc=json.load(open(f'{R}/{s}/fc_end.json'))
for r in fc['fc']: print('  ROW',json.dumps({k:r.get(k) for k in ('q','p','due','outcome','disputed','count')},ensure_ascii=False)[:300])
print('  HELD',json.dumps(fc.get('held'),ensure_ascii=False)[:300])
