#!/usr/bin/env python3
# nd34.py sid n — compact digest: special blocks only, last chat lines, new turn
import sys,json,re
R='/tmp/claude-0/s/967059300564/scratchpad/tour1_polya/round36D'; s=sys.argv[1]; n=sys.argv[2]
p=json.load(open(f'{R}/{s}/ai/p{n}.json')); u=p['user']
print(f'=== {s} p{n} task={p["task"]} step={p["step"]}')
if p['task'] not in ('lla_coach','lla_assistant'):
    print(u[-2500:]); sys.exit()
parts=re.split(r'\n(?=# )',u)
skip=('# نقشهٔ سامانه','# پیش‌نیاز','# 🔭 مسئلهٔ حل‌نشدهٔ خودم (قاعده','# صفحهٔ فعلی','# مخاطب','# 🧭 نقشهٔ مسیرِ','# سنجشِ استاندارد','# عادت و برنامه','# مرحلهٔ خطا','# گزارشِ وضع','# نوبتِ تازه','# برگه‌های بازِ','# فرمول','# پرونده‌های تمرینِ باز: هنوز','# اصلاحِ پیامِ پیشین (شاید)','# پس از شکست')
for x in parts:
    h=x.split('\n')[0]
    if h.startswith('# امروز'): print(x.split('\n')[1][:30]); continue
    if h.startswith('# سشن'): print(x.replace('\n',' / ')[:300]); continue
    if h.startswith('# وضعِ کنونی'): print(x.split('\n')[1][:300]); continue
    if any(h.startswith(k) for k in skip): continue
    if h.startswith('# گفت‌وگو تا این لحظه'):
        L=[l for l in x.split('\n')[1:] if l.strip()]; print('-- CHAT (last 5 of %d)'%len(L)); [print('  '+l[:500]) for l in L[-5:]]; continue
    if h.startswith('# فهرست‌های جاری'):
        for l in x.split('\n'):
            if 'موردهای بازِ' in l: print('-- LISTS:', l[:600])
        continue
    if h.startswith('# مربیِ حل'):
        for l in x.split('\n'):
            if 'پرسشِ این نوبت همین است' in l: print('  >>', l[:600])
            elif 'پیشنهادِ این نوبت:' in l: i=l.find('پیشنهادِ این نوبت:'); print('  >> SUG', l[i:i+250])
        continue
    if h.startswith('# دانسته‌های قلمرو'):
        print('-- DOMAIN:', ' | '.join(re.findall(r'\] (\w+ «[^»]+»)',x))[:400]); continue
    if h.startswith('# مسئلهٔ زندهٔ'):
        L=[l for l in x.split('\n') if ('یک** پرسش' in l or l.startswith('# ') or 'باز مانده' in l or 'پرسشِ دیگری' in l)]
        print('-- '+'\n   '.join(l[:500] for l in L)); continue
    print('-- '+x[:1200].replace('\n','\n   '))
print('===== NEW TURN:'); print(u.split('# نوبتِ تازه')[-1].strip()[:2000])
