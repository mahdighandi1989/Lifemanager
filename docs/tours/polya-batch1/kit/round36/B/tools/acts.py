import json,sys,os,re
d=sys.argv[1]; a=f'{d}/ai'
for n in sorted(int(f[1:-4]) for f in os.listdir(a) if re.match(r'r\d+\.txt$',f)):
    try: r=json.load(open(f'{a}/r{n}.txt'))
    except Exception: print(n,'RAW'); continue
    acts=[{k:v for k,v in x.items()} for x in r.get('actions',[])]
    for x in acts:
        if x.get('do')=='coach_state':
            for k in ('do','said','ans','stuck','fail','role','nat'): x.pop(k,None)
    print(f'r{n}', json.dumps(acts,ensure_ascii=False)[:int(os.environ.get('L','600'))])
