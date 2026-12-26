#!/usr/bin/env python3
# mkspec33.py — round-33 specs = the round-32 kit's her-side steps (round32D/specs, «from r32 kit») + r32 pause insertions as DEFAULTS
# (pre/<sid>/pause_<tag>.json, decided again at each pause), + {"exit":true} at the end, + NEW-FIELD arms (b)/(f) in tD4 («new»). No replies.
import json,glob,os,re
B='/tmp/claude-0/s/967059300564/scratchpad/tour1_polya'; R=B+'/round36D'; P=B+'/round32D'
for f in sorted(glob.glob(P+'/specs/*.json')):
    sid=os.path.basename(f)[:-5]; sp=json.load(open(f))
    if 'html' in sp: sp['html']=sp['html'].replace('round32D','round36D')
    if 'plan' not in sp:
        fx=json.load(open(sp['fx'])); sp['plan']=[{'fx':i} for i in range(len(fx['steps']))]
    for it in sp['plan']: it.setdefault('r33','from r32 kit')
    # r32 pause insertions (her side) as defaults
    ins={}
    for g in glob.glob(f'{P}/{sid}/out/s*.json'):
        d=json.load(open(g)); pl=d.get('plan') or {}
        tag=str(pl.get('new32',''))
        if tag.startswith('pause-'): ins.setdefault(tag[6:],[]).append((d['step'],pl['step']))
    for tag,L in ins.items():
        os.makedirs(f'{R}/pre/{sid}',exist_ok=True); L.sort()
        json.dump([x[1] for x in L],open(f'{R}/pre/{sid}/pause_{tag}.json','w'),ensure_ascii=False)
    fx=json.load(open(sp['fx'])) if sp.get('fx') else {'steps':[]}
    last=sp['plan'][-1]; st=fx['steps'][last['fx']] if 'fx' in last else last.get('step',{})
    if not st.get('exit'): sp['plan'].append({'step':{'exit':True},'r33':'new (exit)'})
    if sid=='tD4':
        def say(t,tag): return {'step':{'say':t},'r33':'new '+tag}
        k=[i for i,it in enumerate(sp['plan']) if it.get('new31')=='T37b'][0]
        sp['plan'].insert(k+1, say('ماهِ پیش هم رفتم داروخونه و نسخهٔ قبلیم رو گرفتم.','NF-f'))
        k=[i for i,it in enumerate(sp['plan']) if 'fx' in it and fx['steps'][it['fx']].get('say','').startswith('تقریباً مطمئنم هفتهٔ بعد')][0]
        sp['plan'].insert(k+1, say('اگه ۹۰ درصد مطمئن باشم که بیمه تا آخرِ آذر ارزون‌تر میشه، بهتره تمدید رو عقب بندازم؟','NF-b'))
    sp['why']=sp.get('why','')+' ; r33: her side from r32 kit, fresh replies only'
    json.dump(sp,open(f'{R}/specs/{sid}.json','w'),ensure_ascii=False)
    print(sid,len(sp['plan']),sorted(ins))
