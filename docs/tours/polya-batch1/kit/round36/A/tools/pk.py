# pk.py SID N : key page blocks of pN (arith, dates, corrections, prior, forecast)
import json,sys,re
R='/tmp/claude-0/s/967059300564/scratchpad/tour1_polya/round36A'
s,n=sys.argv[1],sys.argv[2]; u=json.load(open(f'{R}/{s}/ai/p{n}.json'))['user']
heads=[l for l in u.split('\n') if l.startswith('# ')]
keep=('# حسابِ صفحه','# کارِ پیشینِ تو','# تاریخ','# پیگیری','# اصلاح','# دو مسئله','# پیش‌بینی','# 🎯','# نتیجهٔ صفحه','# مسئلهٔ زندهٔ','# مسئلهٔ گفت','# بستن','# پرسشِ دربارهٔ','# برنامه','# گزارشِ','# کارِ دیگری','# پرسش‌های تشخیصی','# مسئلهٔ دوم','# دفتر')
for h in heads:
    if h.startswith(keep):
        i=u.find(h); j=u.find('\n# ',i+3); b=u[i:j if j>0 else len(u)]
        print(b[:int(sys.argv[3]) if len(sys.argv)>3 else 1400].replace('- زمینه (نه پرسشِ دوم): ','· ')); print('--')
print('HEADS:',[h[:30] for h in heads])
i=u.find('# نوبتِ تازه'); print(u[i:i+900])
