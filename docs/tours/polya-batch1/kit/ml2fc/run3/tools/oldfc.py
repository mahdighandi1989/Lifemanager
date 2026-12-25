# oldfc.py OLDDIR : run-1 forecast ids (with claim) and every coach FC action in the recorded replies (prompt number, her turn text)
import json,os,re,sys
O=sys.argv[1]; ids={}
i=1
while os.path.exists(f'{O}/ai/p{i}.json'):
    u=json.load(open(f'{O}/ai/p{i}.json'))['user']
    for m in re.finditer(r'(fc_[a-z0-9]+) «([^»]*)»',u): ids.setdefault(m.group(1),m.group(2))
    r=f'{O}/ai/r{i}.txt'
    if os.path.exists(r):
        try: a=json.loads(open(r).read()).get('actions',[])
        except Exception: a=[]
        fa=[x for x in a if 'fcast' in json.dumps(x)]
        if fa: print(f'p{i} her: {u[u.rfind("# نوبتِ تازه")+13:][:90]!r}'); [print('    ',json.dumps(x,ensure_ascii=False)[:300]) for x in fa]
    i+=1
for k,v in ids.items(): print('ID',k,v[:90])
