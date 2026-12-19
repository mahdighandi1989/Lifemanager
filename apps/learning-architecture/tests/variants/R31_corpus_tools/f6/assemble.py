import json,re,datetime,sys
from jcal import *
k=json.load(open('../work/f6k.json')); keep=json.load(open('keep.json'))
r30=json.load(open('/tmp/claude-0/s/967059300564/scratchpad/tour1_polya/corpus30/CORPUS_R30_F6.json'))
norm=lambda s: re.sub(r'\s+',' ',s.replace('\u200c','')).strip()
m30={}
for e in r30: m30.setdefault(norm(e['sentence']),[]).append(e['id'])
dec={}
for f in ['dec1.txt','dec2.txt','dec3.txt','dec4.txt','over.txt']:
    for L in open(f):
        L=L.rstrip('\n')
        if not L.strip(): continue
        p=L.split('|'); i=int(p[0]); code=p[1]; rest=p[2:]
        note=rest[-1]; dates=[x for x in rest[:-1] if x]
        dec[i]=(code,dates,note)
WDS='شنبه|یکشنبه|دوشنبه|سه‌شنبه|چهارشنبه|پنجشنبه|جمعه'
DRE=re.compile(rf'(?:({WDS}) )?([۰-۹]{{1,2}}) ({"|".join(MON)}) ([۰-۹]{{4}})')
fixes=[]
def fixwd(s, where):
    def rep(m):
        d=int(lat(m.group(2))); mo=MON.index(m.group(3))+1; y=int(lat(m.group(4)))
        g=j2g(y,mo,d); wd=WDN[g.weekday()]
        if m.group(1) and m.group(1)!=wd: fixes.append((where, m.group(0), wd))
        return (wd+' ' if m.group(1) else '')+m.group(2)+' '+m.group(3)+' '+m.group(4)
    return DRE.sub(rep, s)
def iso_of(s):
    m=DRE.search(s)
    if not m: return None
    return j2g(int(lat(m.group(4))),MON.index(m.group(3))+1,int(lat(m.group(2)))).isoformat()
RUL=re.compile(r'C\d{1,3}')
SHAPE={'P':'ask','ASK':'ask','ASKS':'asks','BOOK':'book','MOVE':'move','PAST':'past_act_line','PASTDAY':'past_day_ask','WHICHDAY':'which_day','MISMATCH':'which_one','TODAYORNEXT':'today_or_next','TODAYORNEXT2':'today_or_next_per_act','DUE':'forecast_due','DUE2':'forecast_dues','DUEASK':'forecast_due_which_day','AGAIN':'ask_again','NOOP':'nothing','CLOSE':'close','WHICHACT':'which_act','WITHDRAW':'withdraw','DISP':'disputed'}
out=[]; n=0
prev_page={}
for x in keep:
    i=x['i']; o=k[i]
    if i in dec: code,dates,note=dec[i]
    else:
        inf=x['info']; code=inf['code'] if inf['code']!='X' else 'NOOP'; dates=[inf['date']] if inf.get('date') else []; note=inf['why']
    if code=='DROP': continue
    n+=1
    t=datetime.date.fromisoformat(o['iso'])
    note=fixwd(note, i); dates=[fixwd(d,i) for d in dates]
    rul=sorted(set(RUL.findall(note)), key=lambda c:int(c[1:]))
    run=o['run']; grp=run.split('/')[0]
    e=dict(id=f"F6R31-{n:03d}", family='F6', src=f"round31{run} p{o['p']}",
           clock=dict(jalali=jstr(t), iso=o['iso']),
           sentence=o['say'],
           expected=note,
           expected_shape=dict(kind='+'.join(SHAPE.get(c,c) for c in code.split('+')), days=[dict(text=d, iso=iso_of(d)) for d in dates]),
           ruling=rul or ['C12'],
           round31_page=o['page'],
           )
    r30id=m30.get(norm(o['say']))
    if r30id: e['same_sentence_in_r30']=r30id
    if code=='DISP':
        e['needs_ruling']=f"see DISPUTED_R31.md {dates[0] if dates else ''}"; e['expected']=None; e['expected_shape']['days']=[]
        e['decided_part']=note
    if 'clock confounded' in note or (run.startswith('D/tD4') and o['iso']<'2026-10-16'):
        e['note']='page clock confounded by the fixture (C217 (b), D31-15): dates computed from the clock the page showed'
    # automatic round-31 verdict (only where it can be read mechanically)
    pg=' '.join(o['page'])
    v='unknown'
    if code in ('ASK','MOVE') and dates:
        dd=re.sub(rf'^({WDS}) ','',dates[0])
        v='held' if (dd in pg and 'درست است' in pg) else ('failed (no ask line)' if not pg.strip() else 'failed or other (see round31_page)')
    elif code=='BOOK' and dates:
        dd=re.sub(rf'^({WDS}) ','',dates[0])
        v='held' if (dd in pg and ('📌' in pg or '⏰' in pg)) else 'failed or other (see round31_page)'
    elif code in ('WHICHDAY',):
        v='held' if 'کدام روز' in pg else 'failed or other (see round31_page)'
    elif code=='PAST':
        v='held' if 'کارِ گذشته' in pg else 'failed (no «کارِ گذشته» line)'
    elif code=='NOOP':
        v='held' if not re.search(r'📅|📌|⏰',pg) or 'بی‌جواب ماند' in pg else 'failed or other (see round31_page)'
    elif code=='MISMATCH':
        v='held' if 'کدام یکی' in pg else 'failed (no «کدام یکی؟»)'
    elif code=='AGAIN':
        v='held' if 'نتوانستم بخوانم' in pg else 'unknown'
    e['verdict_in_round31_auto']=v
    out.append(e)
json.dump(out,open('f6_entries.json','w'),ensure_ascii=False,indent=1)
print(len(out),'entries; weekday fixes:',len(fixes))
for f in fixes: print('  fix',f)
import collections
print(collections.Counter(e['verdict_in_round31_auto'].split(' ')[0] for e in out))
print(collections.Counter(e['expected_shape']['kind'] for e in out).most_common(12))
