# an.py SID : NEW (shadow, flags A11/A13/FCKEEP on, live) per-turn FC view — opens the sealed outputs; run only AFTER labels/<SID>.json exists
import json,glob,os,sys,re
R='/tmp/claude-0/s/967059300564/scratchpad/ml2fc_run3'; sid=sys.argv[1]; D=f'{R}/{sid}'
assert os.path.exists(f'{R}/labels/{sid}.json'), 'label first'
recs={}
for f in sorted(glob.glob(f'{D}/ml2rec/*.json')):
    r=json.load(open(f)); recs.setdefault(r['turn'],[]).append(r)
FCK=('Forecast','ForecastUpdate','ForecastVerdict','FcastUpdate','FcastVerdict')
def short(e): 
    p=e.get('payload',{}); k=e['kind']
    return k+' '+json.dumps({x:p[x] for x in ('rid','fc_id','id','q','p','due','outcome','verdict','target') if x in p},ensure_ascii=False)[:260]
for t in sorted(recs):
    for r in recs[t]:
        print(f"--- t{t} {r['msg_id']} ok={r['ok']} | {r['ctx']['msg']['text'][:110]}")
        for e in r['events']:
            if 'orecast' in e['kind'] or 'Fcast' in e['kind'] or e['kind'] in ('Answer',): print('   EV', short(e))
        for d in r['dropped']:
            if 'fcast' in json.dumps(d): print('   DROP', json.dumps(d,ensure_ascii=False)[:300])
        for d in r['skipped']:
            if 'fcast' in json.dumps(d) or 'FC' in json.dumps(d): print('   SKIP', json.dumps(d,ensure_ascii=False)[:300])
        for a in r['asks']: print('   ASKC', json.dumps(a,ensure_ascii=False)[:300])
        if r.get('ask'): print('   ASK ', json.dumps(r['ask'],ensure_ascii=False)[:400])
        for b in r.get('bound',[]): print('   BOUND', json.dumps(b,ensure_ascii=False)[:200])
        o=r.get('out') or {}
        for f in ('fcast','fcast_update','fcast_verdict','answers'):
            for it in o.get(f,[]) or []: print('   OUT', f, json.dumps(it,ensure_ascii=False)[:260])
sh=json.load(open(f'{D}/sealed_end.json'))
for k,b in sh['sh']['sessions'].items():
    print('=== final shadow store, session',k)
    # refold to get state
print('page fcast records (BASE):')
for x in sh['fc']: print('  ', json.dumps({k:x.get(k) for k in ('id','q','p','due','settled','res','outcome','hist')},ensure_ascii=False)[:300])
