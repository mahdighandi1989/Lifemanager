import json,sys
sid,n,text=sys.argv[1],sys.argv[2],sys.argv[3]
B=f'/tmp/claude-0/s/967059300564/scratchpad/tour1_polya/round36A/{sid}/sheets/sh{n}.json'
s=json.load(open(B)); k=len(s['notes'])
s['notes'].append({'id':'r'+str(k),'by':'routine','at':'2026-12-21T05:5%d:%02d.000Z'%(4+k//6,(k*7)%60),'text':text}); s['status']='answered'
json.dump(s,open(B,'w'),ensure_ascii=False,indent=1); print('note',n,k)
