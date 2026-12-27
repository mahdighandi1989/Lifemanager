# v.py D N : condensed view of coach prompt pN (dynamic parts only)
import json,sys,re
D,N=sys.argv[1],sys.argv[2]
p=json.load(open(f'{D}/ai/p{N}.json')); u=p['user']; print('task:',p.get('task'),'sys',len(p['sys']),'user',len(u))
secs=re.split(r'(?m)^(?=# )',u)
want=('# امروز','# سشن','# وضعِ کنونی','# 🎯','# پیش','# کارِ پیشین','# گزارشِ وضع','# صفحهٔ فعلی','# نوبتِ تازه','# اصلاح','# پاسخ','# پرسش','# موعد')
for s in secs:
    h=s.split('\n',1)[0]
    if h.startswith('# گفت'):
        lines=[l for l in s.split('\n')[1:] if l.strip()]; print('# گفت‌وگو (last 2):'); print('\n'.join(x[:700] for x in lines[-2:])); continue
    if h.startswith('# نقشهٔ سامانه') or h.startswith('# پرونده‌های تمرین') or h.startswith('# فهرست‌های جاری') or h.startswith('# مخاطب') or h.startswith('# پیش‌نیاز') or h.startswith('# 🧭 نقشهٔ مسیر') or h.startswith('# مسئلهٔ واقعیِ حل‌نشده') or h.startswith('# امروز') or h.startswith('# دانسته') or h.startswith('# تور') or h.startswith('# غربال') or h.startswith('# مربیِ حل') or h.startswith('# 🔭') or h.startswith('# برگه'): print(h[:80],'…',len(s)); continue
    lim=400 if h.startswith('# صفحهٔ فعلی') else 5000 if any(k in h for k in ('🎯','پیش‌بینی','نوبتِ تازه','گزارشِ وضع')) else 1800
    if h.startswith('# گزارشِ وضع'): 
        i=s.find('fcast'); print(h[:60]); print('  …fcast part:', s[i-100:i+200] if i>0 else '-'); 
        # extra lines after the base contract
        rest=[l for l in s.split('\n')[1:] if l.strip() and not l.startswith('- زمینه')]; print('\n'.join(x[:900] for x in rest)); continue
    print(s[:lim])
import re as _re
print('OPEN🎯:', ' ; '.join(_re.findall(r'fc_[a-z0-9]+ «[^»]*» \([^)]*\)', u)))
