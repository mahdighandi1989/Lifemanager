# blind.py SID : code-blind transcript = her + coach turns only (page «sys» lines removed): [{t, role: her|coach, at, text}], t = her message number
import json,sys
R='/tmp/claude-0/s/967059300564/scratchpad/ml2fc_run5'; B='/tmp/claude-0/s/967059300564/scratchpad/ml2fc5/blind'; s=sys.argv[1]
m=json.load(open(f'{R}/{s}/transcript.json')); out=[]; t=0
for x in m:
    if x['role']=='user': t+=1; out.append({'t':t,'role':'her','at':x.get('at',''),'text':x['text']})
    elif x['role']=='ai': out.append({'t':t,'role':'coach','at':x.get('at',''),'text':x['text']})
json.dump(out,open(f'{B}/{s}.json','w'),ensure_ascii=False,indent=1); print(s,len(out),'turns,',t,'her')
