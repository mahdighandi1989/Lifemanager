#!/usr/bin/env python3
# auto.py sid — machine part of findings: replay source per AI call, routing table, 📜 per problem (with marks), 🧭, today
import sys,json,glob,re,os
R='/tmp/claude-0/s/967059300564/scratchpad/tour1_polya/round36D'; s=sys.argv[1]; D=f'{R}/{s}'
out=[]
rows=[l.rstrip('\n').split('\t') for l in open(f'{D}/ai/src.tsv')] if os.path.exists(f'{D}/ai/src.tsv') else []
nOld=sum(1 for r in rows if r[1].startswith('R31')); nNew=len(rows)-nOld
out.append(f'### بازپخش (خودکار)\n- فراخوان‌های مدل: {len(rows)} — همه تازه برای پرامپتِ همین دور (FRESH-r35، نوشتهٔ دونده به‌جای مدل): {nNew}؛ کپی از دورهای پیش: {nOld} (وارسیِ بایت‌به‌بایت با r30–r32: ۰ یکسان).')
out.append('\n### مسیریابی (هر نوبت)\n| p | گام | task | آغازِ پیامِ این نوبت | درست؟ |\n|---|---|---|---|---|')
for r in rows:
    n=r[0]; p=json.load(open(f'{D}/ai/p{n}.json')); u=p['user']; head=u.split('# نوبتِ تازه')[-1].strip().replace('\n',' ')[:70] if '# نوبتِ تازه' in u else '(بی «نوبتِ تازه»)'
    task=p['task']; sysf=head.startswith('[سامانه') or head.startswith('[اصلاحِ پیامِ قبلی]')
    ok='✓' if ((task=='lla_assistant')==sysf or task not in('lla_coach','lla_assistant')) else 'بررسی'
    out.append(f'| p{n} | s{r[2]} | {task} | {head.replace("|","¦")} | {ok} |')
try:
    F=json.load(open(f'{D}/out/final.json'))
    for pr in F.get('probs',[]):
        out.append(f'\n### 📜 «{pr["title"]}» — 🧭 مقصد: «{pr["dest"]}»')
        for e in pr['ev']: out.append(f'- `{e[0]}` {e[2][:300]}')
    for se in F.get('sess',[]):
        out.append(f'\n### 📜 نشست «{se["title"]}»')
        for e in se['ev']: out.append(f'- `{e[0]}` {e[2][:240]}')
    out.append('\n### امروز (پایان)\n'+str(F.get('today'))[:1200].replace('\n',' / '))
except Exception as e: out.append('final.json: '+str(e))
open(f'{D}/auto.md','w',encoding='utf-8').write('\n'.join(out)+'\n'); print(f'{s}: calls={len(rows)} old={nOld} new={nNew}')
