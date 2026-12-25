# bq.py SID : the BASE page's closed questions (old engine) from the transcript: sys lines that ask (؟) — FC = 🎯 lines
import json,sys
m=json.load(open(f'/tmp/claude-0/s/967059300564/scratchpad/ml2fc_run2/{sys.argv[1]}/transcript.json'))
fc=oth=0; t=0
for x in m:
    if x['role']=='user': t+=1
    if x['role']=='sys' and '؟' in x['text'] and 'بی‌جواب ماند' not in x['text']:
        k='FC' if '🎯' in x['text'] else 'other'; fc+=k=='FC'; oth+=k!='FC'; print(f'  t{t} {k}: {x["text"][:140]}')
print(f'BASE closed questions: FC {fc}, other {oth}')
