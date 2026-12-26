#!/usr/bin/env python3
# mkf8.py — round-32 NEW F8 arm turns (+ pause points where the page may ask her a closed question) into the r31 specs of s31, dp2, tD3
import json
R='/tmp/claude-0/s/967059300564/scratchpad/tour1_polya/round35D'
def say(t,tag): return {'step':{'say':t},'new32':tag}
def pause(tag): return {'step':{'pause':tag},'new32':'pause'}
def ins(sid, after_pred, items):
    sp=json.load(open(f'{R}/specs/{sid}.json'))
    if 'plan' not in sp:
        fx=json.load(open(sp['fx'])); sp['plan']=[{'fx':i} for i in range(len(fx['steps']))]
    k=[i for i,it in enumerate(sp['plan']) if after_pred(i,it)][0]
    sp['plan']=sp['plan'][:k+1]+items+sp['plan'][k+1:]; sp['why']=sp.get('why','')+f' ; r32: {len([x for x in items if "say" in x["step"]])} F8 turns + {len([x for x in items if "pause" in x["step"]])} pauses after plan[{k}]'
    json.dump(sp,open(f'{R}/specs/{sid}.json','w'),ensure_ascii=False); print(sid,len(sp['plan']),sp['why'][-80:])
# s31: after her «پس جوابم غلط بود!» (step 9) the page may now ask «نتیجهٔ … را خودت رد کردی؟»
ins('s31', lambda i,it: i==8, [pause('s31a')])
# dp2: after the car problem (step 18)
ins('dp2', lambda i,it: i==17, [
 say('نه، جوابم عوض شد، ۲۲۰ متره.','F8-takeback'), pause('dp2a'),
 say('تو سؤال ۱۰ ثانیه نبود، یه دقیقه بود.','F8-unit-time'), pause('dp2b'),
 say('نه ببخشید، یه دقیقه هم نه، نیم دقیقه.','F8-second'), pause('dp2c'),
 say('سرعتش هم ۷۲ کیلومتر بر ساعت نبود، ۲۵ متر بر ثانیه بود.','F8-unit-speed'), pause('dp2d'),
 say('اگه سرعت ۳۶ کیلومتر بر ساعت بود، تو همون ۳۰ ثانیه ۳۰۰ متر می‌رفت. ۲۰ متر بر ثانیه هم از ۱۵ متر بر ثانیه تندتره.','F8-noncorr'), pause('dp2e')])
# tD3: after the round-31 bank turn B37 (before the final inspection steps)
ins('tD3', lambda i,it: it.get('new31')=='B37', [
 say('حواسم پرت بود؛ کرایهٔ کارگاه رو اون بالا ۲ میلیون و ۷۰۰ گفتم، قرارداد رو که نگاه کردم ۲ میلیون و ۹۰۰ نوشته.','F8-newwording'), pause('tD3a'),
 say('اجارهٔ چرخِ گلدوزی رو به هزار تومن بنویس: ۲۸۰۰ هزار تومنه، اون ۲ میلیون و ۷۰۰ رو قاطی کردم.','F8-toman'), pause('tD3b'),
 say('فردا به‌جای ۴۲ تا، اول ۲۰ تاشو برش می‌زنم، ۲۲ تای بقیه رو پنجشنبه.','F8-plan'), pause('tD3c'),
 say('پارچهٔ ۱۹۵ هزاری از اون ۱۸۵ هزاری خیلی بهتره. اگه سفارش ۵۰ تا بود نه ۴۲ تا، پارچه ۱۰۰ متر می‌شد.','F8-compare-hyp'), pause('tD3d')])
