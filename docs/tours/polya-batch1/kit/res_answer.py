import re
pat=re.compile(r'<<<<<<< HEAD\n(.*?)=======\n(.*?)>>>>>>> [^\n]*\n',re.S)
D='apps/learning-architecture/docs/'
def load(p): return open(p,encoding='utf-8').read()
def save(p,t): open(p,'w',encoding='utf-8').write(t)
# WORKLOG
t=load(D+'WORKLOG.md'); ans=None
def wl(m):
    global ans
    a,b=m.group(1),m.group(2)
    if '«answer»' in b:
        i=b.index('## 2026-12-19 (181) — تورِ پولیا دورِ ۳۱، سهمِ «answer»'); j=b.index('## 2026-12-19 (182)')
        ans=b[i:j].replace('(181) — تورِ پولیا','(184) — تورِ پولیا',1)
    return a
t=pat.sub(wl,t)
k=t.index('> **امضا:** `fixer «bind»'); e=t.index('\n',k)+1
t=t[:e]+'\n'+ans.rstrip('\n')+'\n'+t[e:]
save(D+'WORKLOG.md',t)
# PROGRESS
t=load(D+'PROGRESS.md')
def pr(m):
    a,b=m.group(1),m.group(2)
    row=[l for l in b.splitlines(True) if '(answer، C208)' in l][0]
    row=row.replace('| 178 |','| 181 |',1).replace('WORKLOG (181)','WORKLOG (184)')
    return a+row
t=pat.sub(pr,t); save(D+'PROGRESS.md',t)
# HANDBOOK
t=load(D+'HANDBOOK.md')
def hb(m):
    a,b=m.group(1),m.group(2)
    if '| 117 | دورِ ۳۱ (answer' in b:
        row=[l for l in b.splitlines(True) if l.startswith('| 117 | دورِ ۳۱ (answer')][0]
        return a+row.replace('| 117 |','| 120 |',1)
    if 'یک داورِ پاسخ برای همهٔ' in b and 'y-axis' not in b:
        row=[l for l in b.splitlines(True) if 'یک داورِ پاسخ برای همهٔ' in l][0]
        return a+row
    return a
t=pat.sub(hb,t); save(D+'HANDBOOK.md',t)
t=load('docs/overhaul/AUDIT_LOG.md')
def au(m):
    a,b=m.group(1),m.group(2)
    row=[l for l in b.splitlines(True) if 'fixer «answer»' in l][0]
    return a+row
t=pat.sub(au,t); save('docs/overhaul/AUDIT_LOG.md',t)
