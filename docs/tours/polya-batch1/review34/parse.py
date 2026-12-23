import re,sys,json
rows=[]
def cells(l): return [c.strip() for c in l.strip().strip('|').split('|')]
# A: id|sid|sev|p|family|root|summary
for l in open('round33A/defects.md'):
    if l.startswith('| ') and not l.startswith('| id') and not l.startswith('|---'):
        c=cells(l)
        if len(c)>=7: rows.append(dict(g='A',id=c[0],sid=c[1],sev=c[2],fam=c[4],root=c[5],what=c[6][:160]))
for l in open('round33B/defects.md'):
    if l.startswith('| ') and not l.startswith('| id') and not l.startswith('|---'):
        c=cells(l)
        if len(c)>=8: rows.append(dict(g='B',id=c[0],sid=c[1],sev=c[2],fam=c[5],root=c[6],what=c[7][:160]))
for l in open('round33C/defects.md'):
    if l.startswith('| ') and not l.startswith('| id') and not l.startswith('|---'):
        c=cells(l)
        if len(c)>=5: rows.append(dict(g='C',id=c[0],sid=c[1].split()[0],sev=c[2],fam='',root=c[3],what=c[4][:160]))
sec=0
for l in open('round33D/defects.md'):
    if l.startswith('## ۱'): sec=1
    if l.startswith('## ۲'): sec=2
    if l.startswith('## ۳'): sec=3
    if l.startswith('| ') and not l.startswith('|---') and not l.startswith('| id') and not l.startswith('| سناریو'):
        c=cells(l)
        if sec==1 and len(c)>=4:
            sids=re.findall(r'\b(s\d+|[a-z]+D\d+[a-z0-9]*|tD\d|dp\d|arD\d|pwD\d|aD\d|oD1[a-z0-9]*)\b',c[3])
            for s in set(sids): rows.append(dict(g='D',id=c[0],sid=s,sev=c[1],fam='',root=c[2],what=c[3][:80]))
        elif sec==2 and len(c)>=6 and c[2].startswith(('STILL','CHANGED')):
            rows.append(dict(g='D',id=c[1],sid=c[0],sev='?',fam='',root=c[5],what=(c[2]+' '+c[4])[:160]))
json.dump(rows,open('/tmp/claude-0/s/967059300564/scratchpad/review34/rows.json','w'),ensure_ascii=False,indent=0)
print(len(rows))
