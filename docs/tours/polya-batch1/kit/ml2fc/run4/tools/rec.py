# rec.py SID T : the recorded shadow turn T — model FC items, events, dropped, asks
import json,sys,glob
R='/tmp/claude-0/s/967059300564/scratchpad/ml2fc_run4'; s,t=sys.argv[1],int(sys.argv[2])
f=sorted(glob.glob(f'{R}/{s}/ml2rec/t{t:03d}_*.json'))
for x in f:
    r=json.load(open(x)); o=r.get('out') or {}
    print(x.split('/')[-1],'ok',r.get('ok'),'tries',r.get('tries'))
    for k in ('fcast','fcast_update','fcast_verdict','retract','answers','guess','uncertain'):
        if o.get(k): print(' ',k,json.dumps(o[k],ensure_ascii=False)[:700])
    for k in ('events','dropped','asks','skipped','ask','bound','unbound'):
        if r.get(k): print(' ',k.upper(),json.dumps(r[k],ensure_ascii=False)[:900])
