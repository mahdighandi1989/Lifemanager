import re,sys,glob,os
pat=re.compile(r'(?:(?<=[=(,:!&|?;{}\[])|(?<=return)|(?<=^))\s*/(?![/*])((?:\\.|\[(?:\\.|[^\]\\])*\]|[^/\\\n\[])+)/[gimsuy]*',re.M)
fa=re.compile(r'[\u0600-\u06FF]')
tot=0;rows=[]
for f in sorted(glob.glob('a*.js')):
    s=open(f,encoding='utf8').read()
    n=sum(1 for m in pat.finditer(s) if fa.search(m.group(1)))
    lines=s.count('\n'); rows.append((n,f,lines,len(s))); tot+=n
for r in sorted(rows,reverse=True)[:14]: print(r)
print('total persian regex literals in a*.js',tot)
