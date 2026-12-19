import json,re,datetime
from jcal import *
k=json.load(open('../work/f6k.json'))
FUT=r'(می‌?رم|میرم|می‌?زنم|میزنم|می‌?کنم|میکنم|می‌?دم|میدم|می‌?گیرم|میگیرم|می‌?خرم|میخرم|می‌?ذارم|میذارم|می‌?برم|می‌?دوزم|می‌?نویسم|می‌?پرسم|می‌?خونم|می‌?بینم|می‌?ریم|میریم|می‌?دیم|می‌?کنیم|می‌?گیریم|می‌?خریم|می‌?فرستم|می‌?شینم|می‌?سازم|می‌?پزم|می‌?چینم|می‌?شمارم|می‌?ریزم|می‌?بندم|می‌?رسونم|می‌?رسم|می‌?سنجم|برمی‌?دارم|می‌?کشم|می‌?آرم|میارم|می‌?گم|میگم)\b'
PAST=r'(رفتم|دادم|زدم|گرفتم|خریدم|کردم|بردم|نوشتم|دوختم|فرستادم|پختم|آوردم|کشیدم|برداشتم|ساختم|دیدم|خوندم|پرسیدم|انداختم|ریختم|چیدم|بستم|تموم کردم|انجام دادم)\b'
OTHER=r'^(داداشم|برادرم|خواهرم|مامانم|مادرم|بابام|پدرم|نوه‌?م|همسرم|شوهرم|پسرم|دخترم|صاحبخونه|وکیل|کارشناس|فروشنده|معلم|استاد|همکارم|دکتر|خاله‌?م|عمه‌?م)'
FC=r'(درصد|٪)'
def classify(o,prev):
    s=o['say']; t=datetime.date.fromisoformat(o['iso'])
    res=resolve(t,s)
    if s.startswith('[اصلاحِ پیامِ قبلی]'): return 'M', res, 'edit'
    if re.search(r'تولد|متولد|به دنیا اومدم|به دنیا آمدم',s) and not re.search(FUT,s): return 'A', res, dict(code='X', why='C19 birth sentence: no date ask')
    if re.search(FC,s) and re.search(r'مطمئن|احتمال|فکر کنم|شانس',s) and res:
        return 'M', res, 'forecast'
    if len(s.split())<=6 and re.match(r'^(آره|باشه|بله|نه|تاریخ درسته|تاریخ نه)',s): return 'M', res, 'answer'
    if not res: return 'M', res, 'nores'
    if re.search(r'^اگه|\bاگه\b',s): return 'M', res, 'hyp'
    fut=re.search(FUT,s); past=re.search(PAST,s)
    if past and not fut:
        ds=[g for e,g,n in res]
        if len(ds)==1 and ds[0]<=t: return 'A', res, dict(code='PAST', date=jstr(ds[0]), why='C146/C182: a past act ⇒ one 📜 «کارِ گذشته — <day>» line, no ask, closes no future plan')
        return 'M', res, 'past?'
    if fut and not past and not re.search(OTHER,s) and len(res)==1 and res[0][2] in ('rel','weekday','date','numeric','idiom') and 'نه' not in s.split():
        e,g,n=res[0]
        if g>t or (g==t and e not in ('امشب',)):
            return 'A', res, dict(code='P', date=jstr(g), why='C12/C1/C50: her own plan with one day ⇒ one ask «<day> — درست است؟»')
    return 'M', res, 'other'
out=[]; prev=None
for i,o in enumerate(k):
    c,res,info=classify(o,prev); out.append((i,c,info))
import collections
print(collections.Counter(c for i,c,info in out), collections.Counter(info if isinstance(info,str) else info['code'] for i,c,info in out))
json.dump([dict(i=i,c=c,info=info) for i,c,info in out],open('auto.json','w'),ensure_ascii=False)
