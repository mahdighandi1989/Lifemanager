#!/usr/bin/env python3
# nd33.py sid n [-f|-c] — digest of one pending model call: task, step, the page's turn-question line, live blocks, last chat, new turn
import sys,json,re
R='/tmp/claude-0/s/967059300564/scratchpad/tour1_polya/round36D'; s=sys.argv[1]; n=sys.argv[2]
p=json.load(open(f'{R}/{s}/ai/p{n}.json')); u=p['user']
print(f'=== {s} p{n} task={p["task"]} step={p["step"]} len={len(u)} sys={p["sys"]}')
if '-f' in sys.argv: print(u); sys.exit()
if p['task'] not in ('lla_coach','lla_assistant'):
    print(u[-3500:]); sys.exit()
parts=re.split(r'\n(?=# )',u)
skip=('# نقشهٔ سامانه','# پرونده‌های تمرینِ باز','# پیش‌نیاز','# دانسته‌های قلمرو','# 🔭 مسئلهٔ حل‌نشدهٔ خودم (قاعده','# فهرست‌های جاری','# صفحهٔ فعلی','# مخاطب','# برگه‌های بازِ','# سشن','# امروز','# 🧭 نقشهٔ مسیرِ')
print('HEADS:',' | '.join(x.split('\n')[0][:50] for x in parts))
for x in parts:
    h=x.split('\n')[0]
    if h.startswith('# امروز'): print(x.split('\n')[1][:40])
    if h.startswith('# سشن'): print(x.replace('\n',' / ')[:400])
    if h.startswith('# دانسته‌های قلمرو'):
        import re as _r; print('----- DOMAIN:', ' | '.join(_r.findall(r'\] (pr_\w+ «[^»]+»)',x))[:600])
    if any(h.startswith(k) for k in skip): continue
    if h.startswith('# گفت‌وگو تا این لحظه'):
        L=x.split('\n')[1:]; print('----- CHAT (last 8 of %d)'%len(L)); [print('  '+l[:700]) for l in L[-8:]]; continue
    if h.startswith('# مربیِ حل'):
        print('-----',h[:200]);
        for l in x.split('\n'):
            if 'پرسشِ این نوبت همین است' in l or 'پیشنهادِ این نوبت' in l: print('  >>', l[:1200])
        continue
    if h.startswith('# گزارشِ وضع') and '-c' not in sys.argv: print('-----',h[:60],'(contract hidden; -c to show)'); continue
    if h.startswith('# نوبتِ تازه'): continue
    if h.startswith('# مسئلهٔ زندهٔ') or h.startswith('# مسئلهٔ حل‌شدهٔ مرتبط') or h.startswith('# مسئلهٔ واقعیِ حل‌نشده'):
        L=[l for l in x.split('\n') if not any(k in l for k in ('- پرسش‌های همین مرحله','از کتاب برای همین مرحله','پاسخِ این مسئله را هیچ‌کس','مسئلهٔ عملی: داده‌ها بی‌شمار','این گفت‌وگو به همین مسئله بسته است','کاربر یک مسئله، تصمیم'))]
        print('-----'); print('\n'.join(L)[:2000]); continue
    print('-----'); print(x[:2500])
print('===== NEW TURN:'); print(u.split('# نوبتِ تازه')[-1].strip()[:2500])
