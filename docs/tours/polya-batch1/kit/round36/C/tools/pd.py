# pd.py sid N [M] -> block diff of user prompt r31 pM (default N) vs r32 pN; prints changed blocks' differing lines; exit code 0 if same
import json,re,sys,difflib
T='/tmp/claude-0/s/967059300564/scratchpad/tour1_polya'
s,n=sys.argv[1],sys.argv[2]; m=sys.argv[3] if len(sys.argv)>3 else n
W=int(__import__('os').environ.get('W','260'))
def reg(x):
    x=re.sub(r'پیشنهادِ این نوبت: «[^»]*»','پیشنهادِ این نوبت: «Q»',x)
    x=x.replace(' [در گفت‌وگو پاسخ گرفته — دوباره نپرس]','').replace('هم‌گام با صفحه (همان که صفحه همین حالا می‌پرسد؛','(برای وضعِ همین نوبت؛ کارتِ صفحه پرسشِ دیگری نشان می‌دهد — این را بپرس، نه آن را؛')
    x=re.sub(r'«✅ حل شد — بازنگری» که در بخشِ «۳\) اجرا» است و هنوز در صفحه‌اش نیست[^»]*»[^»]*»[^)]*\)?[^،.]*','«✅ حل شد»',x)
    for a,b in (('برگردید','برگرد'),('جای شما','جای تو'),('دادید','دادی'),('برایتان','برایت'),('خودتان','خودت'),('کنید','کن'),('شما','تو'),('تان','ت')): x=x.replace(a,b)
    x=re.sub(r'«?✅ ح.*','✅',x); x=x.replace('(بعد در صفحه ','(بعد: ')
    if __import__('os').environ.get('LOOPNORM'):
        x=re.sub(r' · ⏸ منتظرِ برگهٔ #[۰-۹]+','',x); x=re.sub(r' \(گامِ [۰-۹]+ منتظرِ برگه است و سرِ جایش می‌ماند\)','',x); x=x.replace('[answered','[open')
        if 'گام‌های منتظرِ برگه (کمبودِ سامانه)' in x: x=''
    return x
def norm(x): return reg(re.sub(r'pb_l_[a-z0-9]+|achat_[a-z0-9]+|\d{4}-\d\d-\d\dT[\d:.]+Z|lv_[a-z0-9]+|sh\d+|[a-z]+_[a-z0-9]{8,}|\d\d:\d\d(:\d\d)?|\d+ (دقیقه|ثانیه)','X',x))
def blocks(u):
    d={}
    for pt in re.split(r'(?m)^(?=# )',u):
        h=pt.split('\n',1)[0]
        if not h.startswith('# '): continue
        k=norm(h)[:40]; d[k]=[y for y in (norm(l) for l in pt.split('\n') if l.strip()) if y.strip() and y.strip()!='-' and 'استدلالِ اکتشافی (چند حالت' not in y]
        if k.startswith('# صفحهٔ فعلی'): d[k]=[re.sub(r'(k\d+=«.{0,14})[^،]*','\\1',l) for l in d[k] if not l.startswith('[سامانه: بقیهٔ فهرست')]; d[k]=[l[:60] if l.startswith('- k') else l for l in d[k]]
    return d
try: a=json.load(open(f'{T}/round31C/{s}/ai/p{m}.json'))
except Exception: print('NO r31 p'+m); sys.exit(2)
b=json.load(open(f'{T}/round36C/{s}/ai/p{n}.json'))
A=blocks(a['user']); B=blocks(b['user']); ch=0
if a.get('task')!=b.get('task'): print('TASK',a.get('task'),'->',b.get('task')); ch=1
IGN=('# پیام‌های اخیر','# نقشهٔ سامانه','# گفت‌وگو تا','# سنجشِ استاندارد','# کارنامهٔ ذهن','# حافظهٔ')
for k in sorted(set(A)|set(B)):
    if k.startswith(IGN) or any(k.startswith(x) for x in __import__('os').environ.get('IGNB','').split('|') if x): continue
    if k not in A: print('+ BLOCK',k); [print('   +',l[:W]) for l in B[k][1:6]]; ch=1; continue
    if k not in B: print('- BLOCK',k); ch=1; continue
    if A[k]!=B[k]:
        ch=1; print('~',k)
        dl=[l for l in difflib.unified_diff(A[k],B[k],lineterm='',n=0) if not l.startswith(('---','+++','@@'))]
        mi=[l[1:] for l in dl if l.startswith('-')]; pl=[l[1:] for l in dl if l.startswith('+')]
        for i in range(max(len(mi),len(pl))):
            x=mi[i] if i<len(mi) else ''; y=pl[i] if i<len(pl) else ''
            j=0
            while j<min(len(x),len(y)) and x[j]==y[j]: j+=1
            st=max(0,j-40)
            print('    -',x[st:st+W]); print('    +',y[st:st+W])
sys.exit(1 if ch else 0)
