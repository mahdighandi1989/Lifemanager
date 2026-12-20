import re
pat=re.compile(r'<<<<<<< HEAD\n(.*?)=======\n(.*?)>>>>>>> [^\n]*\n',re.S)
D='apps/learning-architecture/docs/'
L=lambda p: open(p,encoding='utf-8').read()
def S(p,t): open(p,'w',encoding='utf-8').write(t)
blk=None
def wl(m):
    global blk
    a,b=m.group(1),m.group(2)
    if 'سهمِ «file»' in b:
        i=b.index('## 2026-12-19 (183) — تورِ پولیا دورِ ۳۱، سهمِ «file»')
        blk=b[i:].replace('(183) — تورِ','(185) — تورِ',1)
    return a
t=pat.sub(wl,L(D+'WORKLOG.md'))
k=t.index('> **امضا:** `fixer «answer»'); e=t.index('\n',k)+1
t=t[:e]+'\n'+blk.rstrip('\n')+'\n'+t[e:]; S(D+'WORKLOG.md',t)
def pr(m):
    a,b=m.group(1),m.group(2); r=[l for l in b.splitlines(True) if '(file، ' in l][0]
    return a+r.replace('| 180 |','| 182 |',1).replace('WORKLOG (183)','WORKLOG (185)')
S(D+'PROGRESS.md',pat.sub(pr,L(D+'PROGRESS.md')))
def hb(m):
    a,b=m.group(1),m.group(2)
    if 'y-axis' in a or 'نقطه‌ها' in a: return a
    r=[l for l in b.splitlines(True) if '(file)' in l or 'یک جمله یک بار' in l]
    return a+''.join(x.replace('| 119 | دورِ ۳۱ (file)','| 121 | دورِ ۳۱ (file)',1) for x in r)
S(D+'HANDBOOK.md',pat.sub(hb,L(D+'HANDBOOK.md')))
def au(m):
    a,b=m.group(1),m.group(2); r=[l.replace('LLA WORKLOG 183','LLA WORKLOG 185') for l in b.splitlines(True) if '«file»' in l]
    return a+''.join(r)
S('docs/overhaul/AUDIT_LOG.md',pat.sub(au,L('docs/overhaul/AUDIT_LOG.md')))
