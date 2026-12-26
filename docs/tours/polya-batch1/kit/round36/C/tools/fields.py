# fields.py sid -> sid/fields.tsv from man/<sid>/f<N>.json + man/<sid>/ver.json ({"pN":{"field":[verified,effect,note]}, "*":{"field":[v,e,note]}})
import json,glob,os,sys
R='/tmp/claude-0/s/967059300564/scratchpad/tour1_polya/round36C'; s=sys.argv[1]
V=json.load(open(f'{R}/man/{s}/ver.json')) if os.path.exists(f'{R}/man/{s}/ver.json') else {}
AUD=['fcast','fcast_verdict','past','plan','plan_done','deadline','deadline_done','goal_update','retract','register','guess']
rows=['p\tfield\texpected\tsent\tverified-by-page\teffect-ok\tnote']
fs=sorted(glob.glob(f'{R}/man/{s}/f*.json'),key=lambda x:int(x.split('/f')[-1][:-5]))
tot={}
for f in fs:
    n=int(f.split('/f')[-1][:-5]); j=json.load(open(f)); exp=set(j['exp']); sent=set(j['sent'])
    flds=[x for x in AUD if x in exp or x in sent]+sorted((exp|sent)-set(AUD))
    if not flds: rows.append(f'p{n}\t(none)\tno\tno\tna\tna\t{j.get("note","")}'); continue
    for k in flds:
        v=V.get(f'p{n}',{}).get(k) or V.get('*',{}).get(k)
        if k not in sent: v=['na','yes' if k not in exp else 'no',(v or ['','',''])[2] if v else ('model-missed' if k in exp else '')]
        v=v or ['?','?','']
        rows.append(f'p{n}\t{k}\t{"yes" if k in exp else "no"}\t{"yes" if k in sent else "no"}\t{v[0]}\t{v[1]}\t{v[2] if len(v)>2 else ""} {j.get("note","") if k==flds[0] else ""}'.rstrip())
        t=tot.setdefault(k,[0,0,0,0]); t[0]+=k in exp; t[1]+=k in sent; t[2]+=v[0]=='yes'; t[3]+=v[1]=='yes' and k in sent
open(f'{R}/{s}/fields.tsv','w').write('\n'.join(rows)+'\n')
json.dump(tot,open(f'{R}/{s}/fields_tot.json','w'))
print('\n'.join(rows)); print('TOT',tot)
