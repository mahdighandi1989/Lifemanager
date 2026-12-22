# o.py sid N [N..] [W=] -> print eval/eval0/shotjs/error of out/sN.json
import sys,json,os
R='/tmp/claude-0/s/967059300564/scratchpad/tour1_polya/round33C'
sid=sys.argv[1]; W=int(os.environ.get('W','1500'))
for n in sys.argv[2:]:
    f=f'{R}/{sid}/out/s{n}.json'
    if not os.path.exists(f): print('s'+n,'missing'); continue
    r=json.load(open(f))
    for k in ['error','eval0','eval','shot','shotjs','shotErr','log']:
        if r.get(k): print(f's{n} {k}:',json.dumps(r[k],ensure_ascii=False)[:W])
    if os.environ.get('M'):
        for m in r.get('state',{}).get('msgs',[])[-int(os.environ['M']):]: print('   MSG',m[:W])
