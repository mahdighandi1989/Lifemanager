# score_dump.py SID : sealed label (read-only copy) beside the page's own lines per her turn, and the store's rows at the end
import json,sys
R='/tmp/claude-0/s/967059300564/scratchpad/ml2fc_run4'; s=sys.argv[1]
L=json.load(open(f'{R}/labels/{s}.json'))
print(s,'cap',L.get('cap_q'),'req',L.get('required_q_turns'),'allow',L.get('allowed_q_turns'),'forb',L.get('forbidden_q_turns'))
print(' calib',L.get('calib'),'|',L.get('calib_note','')[:400])
m=json.load(open(f'{R}/{s}/transcript.json')); per={}; t=0
for x in m:
    if x['role']=='user': t+=1
    elif x['role']!='ai': per.setdefault(t,[]).append(x['text'][:330])
lab={x['t']:x for x in L['turns']}
for t in sorted(set(lab)|set(per)):
    x=lab.get(t,{})
    print(f"t{t} [{x.get('lab')}] {x.get('fc','')} {x.get('verdict','')} q={x.get('q','')} | {str(x.get('extra',''))[:250]} | DEEP {str(x.get('deep',''))[:250]}")
    for l in per.get(t,[]): print('     PAGE:',l)
fc=json.load(open(f'{R}/{s}/fc_end.json'))
for r in fc['fc']: print('  ROW',json.dumps({k:r.get(k) for k in ('q','p','due','res','settled','outcome','verdict')},ensure_ascii=False)[:300])
print('  HELD',json.dumps(fc.get('held'),ensure_ascii=False)[:300])
