import json,sys,os,re
R='/tmp/claude-0/s/967059300564/scratchpad/tour1_polya/round34B'; s=sys.argv[1]; a=f'{R}/{s}/ai'
ps=sorted(int(f[1:-5]) for f in os.listdir(a) if re.match(r'p\d+\.json$',f))
out=[]
for n in ps:
    d=json.load(open(f'{a}/p{n}.json')); u=d['user']; j=u.rfind('# نوبتِ تازه'); t=u[j+13:].strip().replace('\n',' ')[:60]
    out.append(f'| p{n} | {d.get("task")} | {t} |')
print('| turn | task | her words (start) |\n|---|---|---|'); print('\n'.join(out))
