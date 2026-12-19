"""Independent reader of her arithmetic clauses (oracle builder). Exact Fractions; C9/C16/C44 verdicts."""
import re
from fractions import Fraction as F
FA='۰۱۲۳۴۵۶۷۸۹'; AR='٠١٢٣٤٥٦٧٨٩'
def lat(s):
    o=[]
    for c in s:
        if c in FA: o.append(str(FA.index(c)))
        elif c in AR: o.append(str(AR.index(c)))
        elif c=='٫': o.append('.')
        elif c=='٬': o.append('')
        else: o.append(c)
    return ''.join(o)
ORDW={'دوم':2,'سوم':3,'چهارم':4,'پنجم':5,'ششم':6,'هفتم':7,'هشتم':8,'نهم':9,'دهم':10,'یازدهم':11,'دوازدهم':12}
SC={'هزار':1000,'میلیون':10**6,'میلیارد':10**9}
TOK=re.compile(r'(?P<frac>(?<![/\d.])\d+/\d+(?![/\d]))|(?P<num>\d+(?:\.\d+)?)|(?P<op>[×x\*÷/+\-−=≈%٪^()√²·]|تقسیم\s*بر|ضرب\s*در|منهای|به‌علاوهٔ|به‌علاوه|بعلاوه)|(?P<eq>می‌شه|میشه|می\sشه|میشن|می‌شود|یعنی)|(?P<w>[^\s\d×÷+\-−=≈%٪^()√²*/·]+)|(?P<sp>\s+)')
UNITS={'تومن','تومان','متر','لیتر','کیلو','کیلوگرم','گرم','سانت','مترمربع','ساعت','دقیقه','ثانیه','روز','ماه','نفر','تا','بسته','وات','ولت','آمپر','کیلووات','کیلووات‌ساعت','وات‌ساعت','مترمکعب','میلی‌متر','درصد','پنل','قسط','میز','برش','تیکه','گالن','بطری','لیتری'}
APPROX={'حدود','حدودِ','تقریباً','تقریبا','≈','حدوداً'}
def tokens(s):
    s=lat(s)
    out=[]
    for m in TOK.finditer(s):
        k=m.lastgroup; v=m.group(0)
        if k=='sp': continue
        if k=='frac':
            a,b=v.split('/'); out.append(['num',str(F(int(a),int(b))) if int(b)!=0 else a,'frac']); continue
        out.append([k,v])
    return out
def read_numbers(toks):
    """merge number phrases: «۲ میلیون و ۴۰۰ هزار», «۳ و نیم», «۴ و ۵ دهم», «۸۸ و ۸ نهم»; returns list of items."""
    items=[]; i=0
    while i<len(toks):
        k,v=toks[i][0],toks[i][1]
        if k=='num':
            isfrac = len(toks[i])>2 and toks[i][2]=='frac'
            val=F(v); dec=(len(v.split('.')[1]) if '.' in v else 0) if not isfrac else 0; txt=v; j=i+1; scale=None; prec=F(1,10**dec)
            # fraction words
            if j+2<len(toks) and toks[j][:2]==['w','و'] and toks[j+1][0]=='num' and toks[j+2][0]=='w' and toks[j+2][1] in ORDW:
                val=val+F(toks[j+1][1])/ORDW[toks[j+2][1]]; j+=3; dec=0
            elif j+1<len(toks) and toks[j][:2]==['w','و'] and toks[j+1][:2]==['w','نیم']:
                val=val+F(1,2); j+=2
            if j<len(toks) and toks[j][0]=='w' and toks[j][1] in SC:
                scale=toks[j][1]; val=val*SC[scale]; prec=prec*SC[scale]; j+=1
                # «و N» or «و N هزار» after میلیون/میلیارد
                while j+1<len(toks) and toks[j][:2]==['w','و'] and toks[j+1][0]=='num' and not (len(toks[j+1])>2):
                    sub=F(toks[j+1][1]); jj=j+2
                    if jj<len(toks) and toks[jj][0]=='w' and toks[jj][1] in SC and SC[toks[jj][1]]<SC[scale]:
                        sub=sub*SC[toks[jj][1]]; prec=F(SC[toks[jj][1]]); jj+=1
                    else:
                        sub=sub*(SC[scale]//1000); prec=F(SC[scale]//1000)
                    val+=sub; j=jj
            items.append(['num',val,dec,scale,prec,isfrac])
            i=j; continue
        items.append([k,v]); i+=1
    return items
OPS={'·':'*','×':'*','x':'*','*':'*','ضرب در':'*','÷':'/','/':'/','تقسیم بر':'/','+':'+','به‌علاوهٔ':'+','به‌علاوه':'+','بعلاوه':'+','-':'-','−':'-','منهای':'-'}
def opn(v): return OPS.get(re.sub(r'\s+',' ',v))
def evaluate(nums, ops):
    # precedence: * / then + -
    vals=[nums[0]]; os=[]
    for o,n in zip(ops,nums[1:]):
        if o in '*/':
            if o=='*': vals[-1]=vals[-1]*n
            else:
                if n==0: return None
                vals[-1]=vals[-1]/n
        else: vals.append(n); os.append(o)
    r=vals[0]
    for o,n in zip(os,vals[1:]): r = r+n if o=='+' else r-n
    return r
def verdict(exact, claim, dec, approx, prec=F(1), fraction_literal=False):
    """C9/C16/C44: returns ('✓'|'✗'|'؟', detail). prec = the unit of her last written digit."""
    if exact==claim: return '✓','exact'
    q=1/F(prec)
    rnd=F(round(exact*q))/q; trunc=F(int(exact*q))/q
    if dec>0 or approx:
        if claim in (rnd,trunc): return '✓','C9 rounding at her digits'
        return '✗','C9: neither rounding nor truncation at her digits'
    if fraction_literal: return '✗','C16: a fraction identity is exact (13/12 is not 1)'
    if exact.denominator!=1 and claim in (rnd,trunc):
        return '؟','C16/C44: an integer written for a non-integer value with no approximation word ⇒ the page gives the exact value and asks whether she rounded'
    return '✗','exact'
def normalize(s):
    s=lat(s)
    s=re.sub(r'(\d) (?:رو|را) (تقسیم بر|ضرب در)', r'\1 \2', s)
    s=re.sub(r'کردم[،,]?\s*شد\b', 'میشه', s)
    return s
def clauses(s):
    s0=normalize(s)
    parts=[p.strip() for p in re.split(r'[،؛:\n]|(?<!\d)\.(?!\d)|\.(?=\s)|\.$', s0) if p and p.strip()]
    out=[]
    for p in parts:
        if out and re.match(r'^(یعنی|پس)\s*[\d−-]', p) and re.search(r'(خرده|یه چیزی)', out[-1]): out[-1]=out[-1]+' '+p
        else: out.append(p)
    return out
STOPW={'و','که','از','با','پس','یعنی','هم','ولی','اگه','برای','رو','را','میشه','می‌شه','بود','شد','هر','نه','آره','این','اون','یه','دو','سه'}
LATIN=re.compile(r'[A-Za-zπ…]')
SPECIAL={'^','√','(',')','²'}
def _expr(it,i):
    """NUM (OP NUM)* with unit words between; returns dict or None"""
    if i>=len(it) or it[i][0]!='num': return None
    nums=[it[i][1]]; ops=[]; scl=[it[i][3]]; fr=[it[i][5]]; pcts=[False]; j=i+1
    def pct_after(jj):
        return jj<len(it) and ((it[jj][0]=='op' and it[jj][1] in ('%','٪')) or (it[jj][0]=='w' and it[jj][1] in ('درصد','درصدِ')))
    if j+1<len(it) and it[j][0]=='w' and it[j][1] in ('درصدِ',) and it[j+1][0]=='num':
        nums=[nums[0]/100, it[j+1][1]]; ops=['*']; scl=[None,it[j+1][3]]; fr=[False,it[j+1][5]]; pcts=[False,False]; j=j+2
    elif pct_after(j): pcts[0]=True
    while True:
        jj=j
        if jj<len(it) and pct_after(jj): jj+=1
        nw=0
        while jj<len(it) and it[jj][0]=='w' and (it[jj][1] in UNITS or (it[jj][1] not in STOPW and nw<2)): jj+=1; nw+=1
        if jj+2<len(it) and it[jj][0]=='w' and it[jj][1] in ('درصدِ','درصد') and it[jj+1][0]=='num' and j==i+1:
            ops.append('*'); nums[-1]=nums[-1]/100; nums.append(it[jj+1][1]); scl.append(it[jj+1][3]); fr.append(it[jj+1][5]); pcts.append(False); j=jj+2; continue
        if jj+1<len(it) and it[jj][0]=='op' and opn(it[jj][1]) and it[jj+1][0]=='num':
            ops.append(opn(it[jj][1])); nums.append(it[jj+1][1]); scl.append(it[jj+1][3]); fr.append(it[jj+1][5])
            j=jj+2; pcts.append(pct_after(j))
        else: break
    if j<len(it) and pct_after(j): j+=1
    return dict(nums=nums,ops=ops,scl=scl,fr=fr,pcts=pcts,end=j,start=i)
def _value(e):
    nums=list(e['nums'])
    # «X + p٪» / «X − p٪» : percent of the running base
    if any(e['pcts'][1:]):
        r=nums[0]
        for o,n,p in zip(e['ops'],nums[1:],e['pcts'][1:]):
            if p and o in '+-': r = r*(1+n/100) if o=='+' else r*(1-n/100)
            elif o=='*': r=r*(n/100 if p else n)
            elif o=='/': r=r/n if n else None
            elif o=='+': r=r+n
            else: r=r-n
            if r is None: return None
        return r
    return evaluate(nums,e['ops'])
def _scale_fix(e, cscale):
    scs=e['scl']
    if any(z in ('میلیون','میلیارد') for z in scs+[cscale]):
        nn=list(e['nums'])
        for ii in range(len(nn)):
            o_prev=e['ops'][ii-1] if ii>0 else (e['ops'][0] if e['ops'] else '')
            o_next=e['ops'][ii] if ii<len(e['ops']) else ''
            if scs[ii] is None and nn[ii]<1000 and (o_prev in '+-') and (o_next in ('','+','-')) and (o_prev or o_next) and not e['pcts'][ii]:
                big=[z for z in scs if z in ('میلیون','میلیارد')]
                nn[ii]=nn[ii]*(SC[big[0]]//1000 if big else 1000)
        e=dict(e); e['nums']=nn
    return e
import itertools
def _bare_additive(e):
    scs=e['scl']; idx=[]
    for ii in range(len(e['nums'])):
        o_prev=e['ops'][ii-1] if ii>0 else (e['ops'][0] if e['ops'] else '')
        o_next=e['ops'][ii] if ii<len(e['ops']) else ''
        if scs[ii] is None and (o_prev in '+-') and (o_next in ('','+','-')) and (o_prev or o_next) and not e['pcts'][ii]:
            idx.append(ii)
    return idx
def _neighbour(scales):
    for z in ('میلیارد','میلیون','هزار'):
        if z in scales: return z
    return None
def scale_readings(vals, bare_idx, S):
    """C244: each bare amount beside amounts in scale S is read in S and in the next lower named scale.
    Yields (label, values): all-lower first (C102: no question), then all-S, then the mixed ones (C155)."""
    lo = F(SC[S])/1000 if S!='هزار' else F(1); hi = F(SC[S])
    if not bare_idx: yield ('single', list(vals)); return
    combos = list(itertools.product((lo, hi), repeat=len(bare_idx)))
    order = [tuple([lo]*len(bare_idx)), tuple([hi]*len(bare_idx))] + [c for c in combos if len(set(c))>1]
    for c in order:
        v=list(vals)
        for ii,m in zip(bare_idx,c): v[ii]=v[ii]*m
        lab = 'lower' if all(m==lo for m in c) else ('neighbour' if all(m==hi for m in c) else 'mixed')
        yield (lab, v)
def pick_reading(results):
    """results: list of (label, verdict, why, exact). C244 (a)–(d)."""
    if len(results)==1: return results[0][1], results[0][2], results[0][3], ''
    low=[r for r in results if r[0]=='lower'][0]; hi=[r for r in results if r[0]=='neighbour'][0]
    if low[1]=='✓': return '✓', low[2], low[3], ' (C244 (a): right under the lower-scale reading — no question)'
    if hi[1]=='✓': return '✓', hi[2], hi[3], ' (C244 (b): right only under the neighbouring-scale reading — the page names it)'
    mixed=[r for r in results if r[0]=='mixed' and r[1]=='✓']
    if mixed: return '؟', 'C244 (d)/C155: right only under a mixed reading of several bare amounts ⇒ «؟» naming the readings and an ask', mixed[0][3], ''
    vals=', '.join(f"{r[0]} {r[3]}" for r in results if r[0] in ('lower','neighbour'))
    return ('✗' if low[1]=='✗' and hi[1]=='✗' else low[1]), low[2], low[3], f' (C244 (c): wrong under every reading — {vals})'
def read_equations(clause, ctx=None):
    ctx = ctx if ctx is not None else []
    it=read_numbers(tokens(clause))
    res=[]; i=0
    while i<len(it):
        if it[i][0]!='num': i+=1; continue
        prev=it[i-1] if i>0 else None
        half = prev is not None and prev[0]=='w' and prev[1] in ('نصفِ','نصف')
        lhs=_expr(it,i)
        if not lhs or (not lhs['ops'] and not lhs['fr'][0]): i+=1; continue
        span=it[max(0,i-1):lhs['end']+1]
        if (prev is not None and prev[0]=='op' and prev[1] not in ('=',)) or (prev is not None and prev[0]=='w' and LATIN.search(prev[1])) \
           or any((t[0]=='op' and t[1] in SPECIAL) or (t[0]=='w' and LATIN.search(str(t[1]))) for t in it[i:lhs['end']+1]):
            res.append(dict(unread=True, why='symbols/letters in the expression (C17: «نسنجیده» unless the engine reads it)')); i=lhs['end']; continue
        k=lhs['end']; approx=False
        while k<len(it) and it[k][0]=='w' and it[k][1] not in APPROX and it[k][1]!='و' and k-lhs['end']<3: k+=1
        if not (k<len(it) and (it[k][0]=='eq' or (it[k][0]=='op' and it[k][1] in ('=','≈')))):
            i=lhs['end']; continue
        if it[k][1]=='≈': approx=True
        k+=1
        while k<len(it) and ((it[k][0]=='w' and it[k][1] in APPROX) or (it[k][0]=='op' and it[k][1]=='≈')): approx=True; k+=1
        neg=False
        if k+1<len(it) and it[k][0]=='op' and it[k][1] in ('-','−') and it[k+1][0]=='num': neg=True; k+=1
        if not (k<len(it) and it[k][0]=='num'): i=k; continue
        rhs=_expr(it,k)
        claim_item=it[k]; claim=_value(rhs) if rhs['ops'] else claim_item[1]
        if neg and claim is not None: claim=-claim
        cscale=claim_item[3] if not rhs['ops'] else None; prec=claim_item[4]; dec=claim_item[2]; cfrac=claim_item[5]
        kk=rhs['end']
        tail=[t[1] for t in it[kk:kk+4] if isinstance(t[1],str)]
        if kk<len(it) and it[kk]==['w','و'] and kk+1<len(it) and isinstance(it[kk+1][1],str) and (it[kk+1][1].startswith('خرده') or it[kk+1][1]=='یه'):
            approx=True; kk+=2 if it[kk+1][1].startswith('خرده') else 3
        elif kk<len(it) and it[kk][0]=='w' and isinstance(it[kk][1],str) and it[kk][1].startswith('خرده'): kk+=1; approx=True
        if approx and kk<len(it) and it[kk][0]=='eq' and kk+1<len(it) and it[kk+1][0]=='num':
            ci=it[kk+1]; claim=ci[1]; dec=ci[2]; cscale=ci[3]; prec=ci[4]; cfrac=ci[5]; kk+=2
        pct = rhs['pcts'][0] and not rhs['ops']
        L=dict(lhs)
        S=_neighbour([z for z in lhs['scl']]+[cscale])
        bidx=_bare_additive(lhs) if S else []
        claim_bare = S is not None and cscale is None and not rhs['ops'] and bool(bidx or any(z for z in lhs['scl'])) and any(o in '+-' for o in lhs['ops'])
        ex=_value(L)
        if ex is None: i=kk; continue
        if half: ex=ex/2
        exv = ex*100 if (pct and L['ops'] and L['ops'][-1]=='/') else ex
        # quotient with remainder: «a ÷ b = q و r تا می‌مونه»
        qr=None
        if len(L['ops'])==1 and L['ops'][0]=='/' and kk+1<len(it) and it[kk]==['w','و'] and it[kk+1][0]=='num':
            rest=' '.join(str(t[1]) for t in it[kk+2:kk+6])
            if re.search(r'می‌مونه|میمونه|موند|باقی', rest):
                a,b=L['nums']; q=claim; r=it[kk+1][1]
                ok = b!=0 and q==(a//b) and r==a-b*q
                res.append(dict(nums=[str(n) for n in L['nums']],ops=L['ops'],claim=f"{q} r {r}",pct=False,approx=False,exact=f"{a//b} r {a-b*(a//b)}" if b else None,
                                verdict='✓' if ok else '✗', why='quotient with remainder (C141): a = b·q + r, 0 ≤ r < b', clause=clause[:120]))
                ctx.append((claim,dec,prec,approx)); i=kk+2; continue
        # scale: bare operands, scaled claim (her scale implicit)
        why_scale=''
        if all(z is None for z in L['scl']) and cscale:
            for m in (F(1),F(1000),F(10**6),F(10**9)):
                if verdict(exv*m,claim,dec,approx,prec)[0]=='✓': exv=exv*m; why_scale=' (C15/C244: all operands bare, the scale word only on the result — one consistent reading)'; break
            else:
                exv=exv*SC[cscale]//SC[cscale] if False else exv
                if exv<claim/1000: exv=exv*(SC[cscale] if cscale!='هزار' else 1000)
        frac_any = any(L['fr']) or cfrac
        if not L['ops'] and L['fr'][0] and not rhs['ops'] and not cfrac and claim==ex: pass
        # C13: an operand equal to her own earlier approximate value in the same message
        c13=False
        for (cv,cd,cp,ca) in ctx:
            if (ca or cd>0) and cv in L['nums']:
                lo=dict(L); hi=dict(L)
                idx=L['nums'].index(cv); w=cp/2
                lo_n=list(L['nums']); hi_n=list(L['nums']); lo_n[idx]=cv-w; hi_n[idx]=cv+w
                v1=evaluate(lo_n,L['ops']); v2=evaluate(hi_n,L['ops'])
                if v1 is not None and v2 is not None:
                    a1,a2=min(v1,v2),max(v1,v2)
                    if a1-prec/2<=claim<=a2+prec/2 and verdict(exv,claim,dec,approx,prec)[0]!='✓': c13=True
        v,why=verdict(exv,claim,dec,approx,prec,frac_any)
        if S and (bidx or claim_bare) and not pct and not half and not (all(z is None for z in lhs['scl']) and cscale):
            rr=[]
            allv=list(lhs['nums'])+[claim]; idx2=list(bidx)+([len(allv)-1] if claim_bare else [])
            for lab,vv in scale_readings(allv, idx2, S):
                L2=dict(lhs); L2['nums']=vv[:-1]; e2=_value(L2); c2=vv[-1]
                if e2 is None: continue
                p2 = prec*(vv[-1]/claim) if (claim_bare and claim) else prec
                vv2,why2=verdict(e2,c2,dec,approx,p2,frac_any)
                rr.append((lab,vv2,why2,str(e2) if not claim_bare else f"{e2} vs {c2}"))
            v,why,exs,why_scale=pick_reading(rr)
            exv=exs
            L['nums']=lhs['nums']
        if c13: v,why='؟','C13/B31·D23: an operand is her own rounded value from earlier in the message; the result fits its interval but not the exact value ⇒ the page asks (never ✓, never ✗)'
        res.append(dict(nums=[str(n) for n in L['nums']],ops=L['ops'],claim=str(claim),pct=pct,approx=approx,exact=str(exv),verdict=v,why=why+why_scale,clause=clause[:120]))
        ctx.append((claim,dec,prec,approx))
        # chain «a = b = c»: continue from the claim expression
        i = k if (rhs['ops'] and kk<len(it) and (it[kk][0]=='eq' or it[kk][1]=='=')) else kk
    return res

REM=re.compile(r'(می‌مونه|میمونه|می‌مونن|موند|می‌ماند|کم دارم|کم داریم|کم میاد|کم میارم|کم میارن|اضافه میاد|اضافه می‌مونه)')
EQM=re.compile(r'=|میشه|می‌شه|یعنی')
def nums_of(t): return [x[1] for x in read_numbers(tokens(t)) if x[0]=='num']
def numsc_of(t): return [(x[1],x[3]) for x in read_numbers(tokens(t)) if x[0]=='num']
def same_scale(a,b):
    (va,sa),(vb,sb)=a,b
    if sa and not sb and vb<1000: vb=vb*SC[sa]
    if sb and not sa and va<1000: va=va*SC[sb]
    return va,vb
def read_remainders(sentence, eqs_flat=None):
    """C85/C108/C141/C180/C191/C215: a remainder clause read against the SAME sentence only.
    Exact expectation only for the clean shapes; otherwise the oracle states the rule, not a number."""
    out=[]
    text=normalize(sentence)
    segs=[]; start=0
    for m in re.finditer(r'[،؛\n]|\.(?!\d)', text):
        segs.append((start, text[start:m.start()], m.group(0))); start=m.end()
    segs.append((start, text[start:], ''))
    last_eq=None; pool=[]   # pool: (value, scale, segment_text) — one number per earlier segment
    for st,seg,sep in segs:
        mk=REM.search(seg)
        eqs=[e for e in read_equations(seg) if not e.get('unread')] if EQM.search(seg) else []
        if mk and not eqs:
            pre=seg[:mk.start()]
            nsc=numsc_of(pre)
            tail = re.split(r'\d', pre)[-1] if nsc else pre
            if nsc and 'یکی' in tail: claim=F(1); others=nsc
            elif nsc: claim=nsc[-1][0]; others=nsc[:-1]
            elif 'یکی' in pre: claim=F(1); others=[]
            elif 'هیچ' in pre: claim=F(0); others=[]
            else: continue
            rec=dict(marker=mk.group(1), claim=str(claim), clause=seg.strip()[:90])
            if re.search(r'تقسیم|÷', text[:st+mk.start()]) and re.search(r'یه چیزی|خرده', seg): continue
            short = 'کم' in mk.group(1)
            # C215: a distribution with a share in this or the previous segment
            sent_start=max(text.rfind('.',0,st), -1)+1
            scope = text[sent_start:st+mk.start()]
            sh=re.search(r'(\d+)[^\d]{0,30}?(?:بین|برای)\s*(\d+)\s*(?:تا)?\s*[^\s،\d]*\s*[^\s،\d]*\s*(?:پخش کردم\s*)?هر\s*کدوم\s*(\d+)', scope)
            if sh:
                M,N,k=F(sh.group(1)),F(sh.group(2)),F(sh.group(3)); ex=M-N*k
                rec.update(reading='C215 (a distribution with a share)', operands=[str(M),str(N),str(k)], exact=str(ex), verdict='✓' if ex==claim else '✗')
                out.append(rec); pool=[]; last_eq=None; continue
            refsc = _neighbour([z for (_,z,_) in pool]+[z for (_,z) in others]+([nsc[-1][1]] if nsc else []))
            claim_z = nsc[-1][1] if (nsc and claim==nsc[-1][0] and 'یکی' not in tail) else None
            def compute(sc):
                ex=None; ops=None
                if len(others)==1 and last_eq is not None and re.search(r'(^|\s)از\s', pre):
                    ex = sc(others[0][0],others[0][1]) - last_eq; ops=[sc(others[0][0],others[0][1]), last_eq]
                elif len(others)==2 and re.search(r'(^|\s)از\s', pre):
                    a_,b_=[sc(v,z) for v,z in others]; ex=a_-b_; ops=[a_,b_]
                elif not others and len(pool)>=2 and all(p[0] is not None for p in pool):
                    vals=[sc(v,z) for v,z,_ in pool]; segs_t=[t for _,_,t in pool]
                    if short and re.search(r'لازم', segs_t[0]) and re.search(r'دار|داشت', segs_t[1]) and len(pool)==2: ex=vals[0]-vals[1]
                    elif short and re.search(r'دار|داشت', segs_t[0]) and re.search(r'لازم', segs_t[1]) and len(pool)==2: ex=vals[1]-vals[0]
                    elif not short and re.search(r'داشت|دارم|داریم|خرید|گرفت|(^|\s)از\s|تاش', segs_t[0]+(' '+segs_t[1] if len(segs_t)>1 and segs_t[1]==segs_t[0] else '')): ex=vals[0]-sum(vals[1:])
                    ops=vals
                elif len(others)==1 and len(pool)==1 and re.search(r'(^|\s)از\s', pre) and pool[0][0] is not None:
                    a_=sc(others[0][0],others[0][1]); b_=sc(pool[0][0],pool[0][1]); ex=a_-b_; ops=[a_,b_]
                elif len(others)==1 and len(pool)==1 and re.search(r'داشت|دارم|داریم|(^|\s)از\s', pool[0][2]):
                    a_=sc(pool[0][0],pool[0][1]); b_=sc(others[0][0],others[0][1]); ex=a_-b_; ops=[a_,b_]
                return ex, ops, sc(claim, claim_z)
            bare=set()
            if refsc:
                for v,z in list(others)+[(p[0],p[1]) for p in pool if p[0] is not None]+[(claim,claim_z)]:
                    if z is None and v is not None: bare.add(v)
            # a count («N تا …») is never re-scaled
            def _is_count(v):
                for t in [seg]+[p[2] for p in pool]:
                    for m_ in re.finditer(r'(\d+(?:\.\d+)?)\s*تا', t):
                        if F(m_.group(1))==v: return True
                return False
            bare={v for v in bare if not _is_count(v)}
            readings=[]
            if bare and refsc:
                lo = F(SC[refsc])/1000 if refsc!='هزار' else F(1); hi=F(SC[refsc]); bl=sorted(bare)
                combos=[tuple([lo]*len(bl)), tuple([hi]*len(bl))]+[c for c in itertools.product((lo,hi),repeat=len(bl)) if len(set(c))>1]
                for c in combos:
                    mp=dict(zip(bl,c))
                    lab='lower' if all(m==lo for m in c) else ('neighbour' if all(m==hi for m in c) else 'mixed')
                    readings.append((lab, compute(lambda v,z,mp=mp: v*mp[v] if (z is None and v in mp) else v)))
            else:
                readings.append(('single', compute(lambda v,z: v)))
            ex,ops,claimv=readings[0][1]
            if ex is not None:
                rs=[(lab, '✓' if e_==c_ else '✗', '', f"{e_} vs {c_}") for lab,(e_,o_,c_) in readings if e_ is not None]
                v_,_,exs,why_s=pick_reading(rs)
                chosen=[r for r in readings if r[0]==('neighbour' if 'C244 (b)' in why_s else ('mixed' if v_=='؟' else readings[0][0]))][0][1]
                ex,ops,claimv=chosen
                rec.update(reading='C108/C141/C180 (total and parts in the same sentence)', operands=[str(x) for x in ops], exact=str(ex), claim=str(claimv), verdict=v_)
                if why_s: rec['why']=why_s.strip(' ()')
                if len(readings)>1 and 'C244 (c)' in why_s:
                    rec['exact']=' | '.join(f"{lab}: {e_}" for lab,(e_,o_,c_) in readings if lab in ('lower','neighbour'))
                if len(readings)>1: rec['readings']=[dict(reading=lab, exact=str(e_), claim=str(c_)) for lab,(e_,o_,c_) in readings if lab in ('lower','neighbour')]
            elif len(others)+len(pool)+(1 if last_eq is not None else 0) < 2:
                rec.update(reading='C180', verdict='؟ نسنجیده', why='no total in the same sentence; if the live statement holds the total the clause is judged against it, else «؟ نسنجیده»')
            else:
                rec.update(reading='C180/C191 (not a unique reading for the oracle)', verdict='never ✓ unread', why='the sentence holds several numbers per part (e.g. a count × a price); the page judges it only if it reads every part exactly, else «؟ نسنجیده» (C138, C191)')
            out.append(rec); pool=[]; last_eq=None
            continue
        if eqs:
            good=[e for e in eqs if ' r ' not in str(e.get('claim'))]
            last_eq=F(good[-1]['claim']) if good and not good[-1]['pct'] else None; pool=[]
        else:
            n2=numsc_of(seg)
            if len(n2)==1: pool.append((n2[0][0],n2[0][1],seg))
            elif len(n2)==2 and re.search(r'\d+\s*تا\s+\S+ِ\s*\d', seg):
                pool.append((n2[0][0]*n2[1][0], n2[1][1], seg))
            elif len(n2)>=2:
                mz=re.search(r'(\d+)\s*تا\s*از\s*(\d+)', seg)
                if mz and len(n2)==2: n2=[n2[1],n2[0]]; seg=seg+' از '
                for x in n2: pool.append((x[0],x[1],seg))
        if sep=='.' or sep=='\n': last_eq=None; pool=[]
    return out
