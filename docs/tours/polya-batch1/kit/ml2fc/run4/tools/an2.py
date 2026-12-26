# an2.py SID : NEW (switch ON) per-turn FC view from the recorded shadow turns + the page's own lines in the transcript
import json,glob,os,sys
R='/tmp/claude-0/s/967059300564/scratchpad/ml2fc_run4'; sid=sys.argv[1]; D=f'{R}/{sid}'
recs={}
for f in sorted(glob.glob(f'{D}/ml2rec/*.json')):
    r=json.load(open(f)); recs.setdefault(r['turn'],[]).append(r)
def short(e):
    p=e.get('payload',{}); return e['kind']+' '+json.dumps({x:p[x] for x in ('fc_id','id','q','p','due','outcome','verdict','target','field','answers_q','reopen') if x in p},ensure_ascii=False)[:300]
tot={}
for t in sorted(recs):
    for r in recs[t]:
        print(f"--- t{t} {r['msg_id']} ok={r['ok']} | {r['ctx']['msg']['text'][:150]}")
        for e in r['events']:
            if any(k in e['kind'] for k in ('orecast','Fcast','Verdict','Hold','Answer','Reopen','Retract')): print('   EV', short(e), '| span:', str(e.get('span',''))[:60])
        for d in r['dropped']:
            if 'fcast' in json.dumps(d): print('   DROP', json.dumps(d,ensure_ascii=False)[:300])
        for d in r['skipped']:
            if 'fcast' in json.dumps(d): print('   SKIP', json.dumps(d,ensure_ascii=False)[:300])
        if r.get('ask'): print('   ASK ', json.dumps({k:r['ask'].get(k) for k in ('id','kind','field','vars')},ensure_ascii=False)[:400])
        for b in r.get('bound',[]): print('   BOUND', json.dumps(b,ensure_ascii=False)[:200])
        o=r.get('out') or {}
        for f in ('fcast','fcast_update','fcast_verdict','uncertain','retract'):
            for it in o.get(f,[]) or []:
                if f in ('uncertain','retract') and 'fcast' not in json.dumps(it): continue
                print('   OUT', f, json.dumps(it,ensure_ascii=False)[:300])
for f in glob.glob(f'{D}/gem_usage.jsonl'):
    for l in open(f):
        u=json.loads(l).get('usage') or {}
        for k,v in u.items():
            if isinstance(v,(int,float)): tot[k]=tot.get(k,0)+v
print('TOKENS', tot, 'calls', sum(1 for _ in open(f'{D}/gem_usage.jsonl')))
m=json.load(open(f'{D}/transcript.json'))
print('=== page lines (role not user/assistant):')
for i,x in enumerate(m):
    if x['role'] not in ('user','assistant'): print(i, x['role'], x['text'][:300].replace('\n',' / '))
