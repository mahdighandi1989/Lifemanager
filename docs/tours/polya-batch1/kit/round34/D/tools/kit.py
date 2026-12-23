#!/usr/bin/env python3
# kit.py sid — her steps (say / form evals summarized)
import sys,json
R='/tmp/claude-0/s/967059300564/scratchpad/tour1_polya/round34D'; s=sys.argv[1]
d=json.load(open(f'{R}/specs/{s}.json')); fx=json.load(open(d['fx'])) if d.get('fx') else {'steps':[]}
for i,x in enumerate(d['plan'],1):
    st=fx['steps'][x['fx']] if 'fx' in x else x['step']
    if 'say' in st: print(i,'SAY',st['say'][:260].replace('\n',' '), '' if x.get('r34','').startswith('from r33 kit') and x.get('r34')=='from r33 kit' else x.get('r34',''))
    elif 'pause' in st: print(i,'PAUSE',st['pause'])
    elif 'clock' in st: print(i,'CLOCK',st['clock'])
    else:
        v=str(st.get('eval') or st.get('html') or '')
        import re
        ids=sorted(set(re.findall(r'__(?:setf|seli)\("(\w+)"',v)))[:8]
        if ids or 'APP.go(' in v[:80] or 'newSession' in v: print(i,'EVAL',(' '.join(ids) or v[:100]).replace('\n',' '))
