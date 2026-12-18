import json,re,sys
from fnum import *
c=json.load(open('f2cand.json'))
DATE=re.compile(r'\d{4}/\d{1,2}/\d{1,2}')
first={}
for o in c:
    first.setdefault(o['say'],[]).append(f"round31{o['run']} p{o['p']}")
ents=[]; n=0; seen=set()
for o in c:
    s=o['say']
    if s in seen: continue
    seen.add(s)
    eqs=[]; rems=[]; unread=[]; ctx=[]
    for cl in clauses(s):
        e=read_equations(cl, ctx)
        for x in e: x['clause']=cl[:120]
        unread+= [cl[:120] for x in e if x.get('unread')]
        e=[x for x in e if not x.get('unread')]
        eqs+=e
        if re.search(r'[π√^²]',cl) and cl[:120] not in unread: unread.append(cl[:120])
        if not e and re.search(r'=|میشه|می‌شه',lat(cl)) and len(re.findall(r'\d',lat(DATE.sub('',lat(cl)))))>=2 and re.search(r'[×÷+\-−*/^√²]|تقسیم|ضرب|منهای|درصدِ|نصف|برابر',lat(cl)):
            unread.append(cl[:120])
    rems=read_remainders(s)
    from c245 import C245
    k_=0
    for x in rems:
        if x['verdict']=='never ✓ unread':
            key=(f"F2R31-{n+1:03d}", k_); k_+=1
            if key in C245:
                ops_,cl_,ex_,v_,why_=C245[key]
                x.update(reading='C245 exact reading (oracle builder, by hand)', operands=ops_, claim=cl_, exact=ex_, verdict=v_, why=why_,
                         page_may=('the exact verdict or «؟ نسنجیده»; never ✓ unread, never ✗ from a partial reading (C245)' if v_ in ('✓','✗') else 'no remainder mark'))
    unread=list(dict.fromkeys(unread))
    if not eqs and not rems and not unread: continue
    n+=1
    parts=[]
    for x in eqs:
        op=' '.join(sum([[a,b] for a,b in zip(x['nums'],x['ops']+[''])],[])).strip()
        parts.append(f"«{x['clause'][:60]}…»: exact {x['exact']}{'%' if x['pct'] else ''} vs her {x['claim']} ⇒ {x['verdict']} ({x['why']})")
    for x in rems:
        if x.get('reading','').startswith('C245'): parts.append(f"remainder «{x['clause'][:50]}…»: C245 {x['why']} ⇒ {x['verdict']} (or «؟ نسنجیده»; never ✓ unread, never ✗ from a partial reading)")
        elif 'exact' in x: parts.append(f"remainder «{x['clause'][:50]}…»: {x['reading']} {' − '.join(x['operands'][:2]) if 'operands' in x and len(x['operands'])>=2 else ''} = {x['exact']} vs her {x['claim']} ⇒ {x['verdict']}")
        else: parts.append(f"remainder «{x['clause'][:50]}…»: {x['verdict']} ({x['reading']}: {x['why']})")
    for u in unread: parts.append(f"«{u[:60]}…»: a numeric claim the oracle's reader does not parse ⇒ the page reads it correctly or gives «؟ نسنجیده» beside it (C17/C138); never ✓ unread; any page ✓/✗ here needs a second independent exact reading before it counts (C246)")
    rul=['C9','C16','C18','C138']+(['C246'] if unread else [])+(['C244'] if any('C244' in (x.get('why') or '') for x in eqs+rems) else [])+(['C245'] if any(x.get('reading','').startswith('C245') for x in rems) else [])+(['C15'] if any('C15/' in (x.get('why') or '') for x in eqs) else [])+(['C85','C108','C141','C180'] if rems else [])+(['C191'] if any(r.get('reading','').startswith('C191') for r in rems) else [])+(['C215'] if any('C215' in r.get('reading','') for r in rems) else [])+(['C44'] if any(x['pct'] for x in eqs) else [])+(['C13'] if False else [])
    ents.append(dict(id=f"F2R31-{n:03d}", family='F2', src=first[s][0], also_in=first[s][1:], context='her chat message (no earlier record assumed unless named in the sentence)',
        sentence=s, expected=' · '.join(parts)+' · one mark per clause; never a sentence-wide ✓ while a clause is unread (C138)',
        clauses=dict(equations=eqs, remainders=rems, unread_by_oracle=unread), **({'second_reading_required_if_page_judges': True} if unread else {}), ruling=sorted(set(rul),key=lambda c:int(c[1:])),
        verdict_in_round31=None, reader='oracle builder\'s independent reader (fnum.py): exact Fractions; C9 rounding/truncation at her digits; C16/C44 integer for a non-integer ⇒ «؟»; remainders against the same sentence only (C180)'))
json.dump(ents,open('f2_entries.json','w'),ensure_ascii=False,indent=1)
import collections
print(len(ents),'entries;', sum(len(e['clauses']['equations']) for e in ents),'equations;', sum(len(e['clauses']['remainders']) for e in ents),'remainders;', sum(len(e['clauses']['unread_by_oracle']) for e in ents),'unread')
print(collections.Counter(x['verdict'] for e in ents for x in e['clauses']['equations']), collections.Counter(x['verdict'] for e in ents for x in e['clauses']['remainders']))
