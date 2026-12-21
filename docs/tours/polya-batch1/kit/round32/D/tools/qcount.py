#!/usr/bin/env python3
# qcount.py sid — the page's own closed questions to her in round 32 (sys lines), with step and her next message
import sys,json,glob,re
R='/tmp/claude-0/s/967059300564/scratchpad/tour1_polya/round32D'; s=sys.argv[1]
Q=re.compile(r'(درست است؟|❓|کدام یکی؟|کدام روز؟|کدام پیش‌بینی؟|کدام عدد|شد یا نشد|«شد» یا «نشد»|این‌جا هم عوض شود؟|حساب شده بود؟|کدام سر؟|رد کردی؟|منظورت|بله / نه)')
fs=sorted(glob.glob(f'{R}/{s}/out/s*.json'),key=lambda x:int(re.findall(r's(\d+)\.json',x)[0])); L=[]
for f in fs:
    d=json.load(open(f))
    for m in d['newMsgs']:
        role=m.split(':')[0]; t=m[len(role)+2:]; L.append((d['step'],role,t))
n=0
for i,(st,role,t) in enumerate(L):
    if role!='sys': continue
    for seg in t.split(' · '):
        if Q.search(seg) and 'بی‌جواب ماند' not in seg:
            n+=1; nxt=next((x[2] for x in L[i+1:] if x[1]=='user'),'—')
            print(f'Q{n} s{st}: {seg[:260]}\n     her next: {nxt[:120]}')
print(f'== {s}: page closed questions = {n}')
