import re,sys
def res(path, fn):
    t=open(path,encoding='utf-8').read()
    pat=re.compile(r'<<<<<<< HEAD\n(.*?)=======\n(.*?)>>>>>>> [^\n]*\n',re.S)
    t=pat.sub(lambda m: fn(m.group(1),m.group(2)),t)
    open(path,'w',encoding='utf-8').write(t)
D='apps/learning-architecture/docs/'
res(D+'WORKLOG.md', lambda a,b: a+b.replace('(181) — تورِ پولیا دورِ ۳۱، سهمِ «bind»','(183) — تورِ پولیا دورِ ۳۱، سهمِ «bind»',1))
res(D+'PROGRESS.md', lambda a,b: a+b.replace('| 178 |','| 180 |',1))
def hb(a,b):
    if 'xychart' in a or 'x-axis' in a or 'نقطه‌ها' in a: return a
    if a.startswith('| 117 |'): return a+b.replace('| 117 |','| 119 |',1)
    return a+b
res(D+'HANDBOOK.md', hb)
res('docs/overhaul/AUDIT_LOG.md', lambda a,b: a+b.replace('WORKLOG 181 / PROGRESS 178','WORKLOG 183 / PROGRESS 180',1))
res('apps/learning-architecture/tests/tour1_r31_fullreplay.js', lambda a,b: b.splitlines(True)[0]+a.replace('page: p, calls };','page: p, p, calls };'))
