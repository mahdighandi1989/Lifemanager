#!/usr/bin/env python3
# mkoD1.py — oD1 family specs: r30 (oD1: r28) fixture + REBUILT routine notes on the gap sheet (host side, as «نظارت و سرکشی» would)
# before each 125-s sweep, and the scratch build with the registry areas each branch used in rounds 26–30 (v2..v6).
import json
R='/tmp/claude-0/s/967059300564/scratchpad/tour1_polya/round31D'; FX='/home/user/Lifemanager/apps/learning-architecture/tests/fixtures'
def note(text,num=None,st='answered'):
    sel=('"sh%d"'%num) if num else 'Object.keys(S).filter(k=>/کمبودِ سامانه/.test(S[k].text||"")).sort((a,b)=>S[a].number-S[b].number).pop()'
    return {'eval':'(async()=>{const S=window.__sheets||{};const id=%s;if(!id||!S[id])return "NO SHEET "+JSON.stringify(Object.keys(S));const s=S[id];s.notes.push({id:"r"+s.notes.length,by:"routine",at:new Date().toISOString(),text:%s.replace("#N","#"+s.number)});s.status="%s";window.__save28&&window.__save28();return "routine note on #"+s.number+" ("+s.status+")"})()'%(sel,json.dumps(text,ensure_ascii=False),st)}
CH='«آشکارسازیِ تغییرِ ماندگار (پله) در دادهٔ نویزیِ حسگر»'
B={
 'oD1':('r28_forecast/D_oD1.json','v2',[('پاسخ به برگهٔ دستیار #N: ساخته شد — حوزهٔ '+CH+' (pr_change_detection) با پنجرهٔ پایداری، خط‌مبنای متحرک و آستانه.',None),
        ('پاسخ به برگهٔ دستیار #N: کتابِ همراه هنوز نوشته نشده؛ وقتی نوشته شد، در «📖 کتاب» ِ همین صفحه با مثال‌های کارشده (فارسی و انگلیسی) می‌آید.',102)]),
 'oD1b':('r30_surface/D_oD1b.json',None,[]),
 'oD1e':('r30_surface/D_oD1e.json','v6',[('پاسخ به برگهٔ دستیار #N: ساخته شد — دو حوزهٔ تازه.',None)]),
 'oD1e2':('r30_surface/D_oD1e2.json','v6',[('پاسخ به برگهٔ دستیار #N: ساخته شد — دو حوزهٔ تازه: '+CH+' و «تشخیصِ پلهٔ ماندگار در دادهٔ نویزیِ حسگر».',None)]),
 'oD1f':('r30_surface/D_oD1f.json','v5',[('پاسخ به برگهٔ دستیار #N: ساخته شد — حوزهٔ «جایگاهِ ایده و برگه‌های کمبودِ سامانه» (pr_idea_place).',None)]),
 'oD1g':('r30_surface/D_oD1g.json',None,[('پاسخ به برگهٔ دستیار #N: ابزارِ تازه ساخته شد و تغییرِ لازم انجام شد.',None)]),
 'oD1n':('r30_surface/D_oD1n.json',None,[('پاسخ به برگهٔ دستیار #N: حوزهٔ موجودِ «برآورد و مسئله‌های فرمی» کامل‌تر شد.',None)]),
 'oD1r':('r30_surface/D_oD1r.json',None,[('پاسخ به برگهٔ دستیار #N: حوزهٔ «استدلالِ آماری» کامل‌تر شد — نمونه‌گیری و بازگشت به میانگین.',None)]),
 'oD1t':('r30_surface/D_oD1t.json','v3',[('پاسخ به برگهٔ دستیار #N: ساخته شد — دو حوزهٔ تازه.',None)]),
 'oD1t2':('r30_surface/D_oD1t2.json','v3',[('پاسخ به برگهٔ دستیار #N: ساخته شد — '+CH+' و «هموارسازیِ نویزِ اندازه‌گیری».',None)]),
 'oD1u':('r30_surface/D_oD1u.json','v4',[('پاسخ به برگهٔ دستیار #N: ساخته شد — حوزهٔ «هموارسازیِ نویزِ اندازه‌گیری».',None)]),
 'oD1x':('r30_surface/D_oD1x.json','v2',[('پاسخ به برگهٔ دستیار #N: ساخته شد — حوزهٔ '+CH+'.',None)]),
}
for sid,(f,v,notes) in B.items():
    d=json.load(open(f'{FX}/{f}')); plan=[]; k=0
    for i,s in enumerate(d['steps']):
        if '125000' in s.get('eval','') and k<len(notes):
            plan.append({'step':note(*notes[k]),'rebuilt':'routine note'}); k+=1
        plan.append({'fx':i})
    spec={'fx':f'{FX}/{f}','plan':plan,'why':f'{f} + {k} rebuilt routine note(s); build {v or "main dist"}'}
    if v: spec['html']=f'{R}/build/lla_{v}.html'
    json.dump(spec,open(f'{R}/specs/{sid}.json','w'),ensure_ascii=False); print(sid,spec['why'])
