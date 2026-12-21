#!/usr/bin/env python3
"""run.py sid : advance scenario <sid> through seq.json until an AI call is pending or the seq ends; print digest.
seq entries: {"k":"<src>:<n>"} (kit ctl round27B/<src>/ctl/c<n>.json) or {"ctl":{...}}."""
import json, os, sys, time, re, subprocess
R = '/tmp/claude-0/s/967059300564/scratchpad/tour1_polya/round32B'; K = '/tmp/claude-0/s/967059300564/scratchpad/tour1_polya/round31B'
sid = sys.argv[1]; D = f'{R}/{sid}'
def jl(f): return json.load(open(f, encoding='utf-8'))
def alive():
    try: os.kill(int(open(f'{D}/pid.txt').read()), 0); return True
    except Exception: return False
def pending():
    a = f'{D}/ai'
    if not os.path.isdir(a): return None
    ps = sorted(int(f[1:-5]) for f in os.listdir(a) if re.match(r'p\d+\.json$', f))
    return next((n for n in ps if not os.path.exists(f'{a}/r{n}.txt')), None)
def nctl(): return len([x for x in os.listdir(f'{D}/ctl') if re.match(r'c\d+\.json$', x)]) if os.path.isdir(f'{D}/ctl') else 0
def start():
    os.makedirs(D, exist_ok=True)
    if not os.path.exists(f'{D}/inject.js'): open(f'{D}/inject.js', 'w').write(open(f'{R}/tools/inject.js').read())
    if not os.path.exists(f'{D}/base.txt'):
        import datetime; open(f'{D}/base.txt', 'w').write(str((datetime.date(2026, 10, 25) - datetime.datetime.utcnow().date()).days))
    lg = open(f'{D}/harness.log', 'a')
    env = dict(os.environ)
    if os.path.exists(f'{D}/page.txt'): env['PAGE'] = 'file://' + open(f'{D}/page.txt').read().strip()
    p = subprocess.Popen(['node', f'{R}/tools/harness.js', D], stdout=lg, stderr=lg, start_new_session=True, env=env)
    open(f'{D}/pid.txt', 'w').write(str(p.pid)); open(f'{R}/pids.txt', 'a').write(f'{p.pid} harness {sid}\n')
    for i in range(60):
        time.sleep(1)
        if os.path.exists(f'{D}/out/view_pre_today.png'): break
    time.sleep(1)
    print('started harness', p.pid)
W = int(os.environ.get('W', '700'))
def short(o):
    s = []
    if o.get('error'): s.append('ERR ' + str(o['error'])[:200])
    if 'eval' in o: s.append('eval=' + str(o['eval'])[:int(os.environ.get('EL', '300'))])
    if o.get('log'): s.append('LOG ' + str(o['log'])[:200])
    m = (o.get('state') or {}).get('msgs') or []
    return ' | '.join(s), m
def ctltext(e):
    if 'ctl' in e: return json.dumps(e['ctl'], ensure_ascii=False)
    if 'k' not in e: return '{"eval":"1"}'
    src, n = e['k'].split(':'); c = open(f'{K}/{src}/ctl/c{n}.json', encoding='utf-8').read()
    old = set(re.findall(r'pb_l_[a-z0-9]{8,}', c))
    if old:
        cnt = {}
        for f in os.listdir(f'{D}/out'):
            if re.match(r's\d+\.json$', f):
                for y in re.findall(r'pb_l_[a-z0-9]{8,}', open(f'{D}/out/{f}', encoding='utf-8').read()): cnt[y] = cnt.get(y, 0) + 1
        mp = {}
        if os.path.exists(f'{D}/idmap.json'): mp = json.load(open(f'{D}/idmap.json'))
        for x in old:
            if x in cnt: continue
            y = mp.get(x) or (max(cnt, key=cnt.get) if cnt else None)
            if y: c = c.replace(x, y)
    return c
def main():
    k0=nctl()
    if k0 and os.path.exists(f'{D}/out/s{k0}.json') and jl(f'{D}/out/s{k0}.json').get('exit'): print('ALREADY EXITED at c',k0); return
    if not alive(): start()
    seq = jl(f'{D}/seq.json'); t0 = time.time(); lastsay = None
    while True:
        p = pending()
        if p and os.path.exists(f'{D}/replay_keys.json') and not os.environ.get('NOKEY'):
            rk = jl(f'{D}/replay_keys.json'); u = jl(f'{D}/ai/p{p}.json').get('user', '')
            def nb(t): return re.sub(r'[\U00010000-\U0010FFFF]', '', re.sub(r'pb_l_[a-z0-9]{6,}', 'PID', str(t).strip()))
            key = nb(u.split('# نوبتِ تازه')[-1])[:240] if '# نوبتِ تازه' in u else 'RAW:' + nb(u)[:120]
            hit = None
            if '[سامانه — وارسیِ صفحه' not in u:
                for j, e in enumerate(rk):
                    if not e.get('used') and e['key'] == key: hit = j; break
            if hit is not None:
                rep = rk[hit]['reply']; rk[hit]['used'] = p
                cur = re.findall(r'pb_l_[a-z0-9]{6,}', u); mp = jl(f'{D}/pidmap.json') if os.path.exists(f'{D}/pidmap.json') else {}
                for o in re.findall(r'pb_l_[a-z0-9]{6,}', rep):
                    if o not in mp:
                        cand = [c for c in dict.fromkeys(cur) if c not in mp.values()]
                        if cand: mp[o] = cand[0]
                    if o in mp: rep = rep.replace(o, mp[o])
                json.dump(mp, open(f'{D}/pidmap.json', 'w')); json.dump(rk, open(f'{D}/replay_keys.json', 'w'), ensure_ascii=False)
                open(f'{D}/ai/r{p}.txt', 'w').write(rep); print('keyed p', p, '←', hit, key[:60].replace(chr(10), ' ')); time.sleep(1); continue
        if p and os.path.exists(f'{D}/replay/r{p}.txt'):
            open(f'{D}/ai/r{p}.txt','w').write(open(f'{D}/replay/r{p}.txt').read()); print('replayed p',p); time.sleep(1); continue
        if p:
            os.system(f'python3 {R}/tools/pq2.py {sid} {p}'); return
        k = nctl()
        if k and not os.path.exists(f'{D}/out/s{k}.json'):
            if time.time() - t0 > float(os.environ.get('TMO', '300')): print('TIMEOUT at c', k); return
            time.sleep(0.5); continue
        if k:
            o = jl(f'{D}/out/s{k}.json')
            if o.get('exit'): print('EXITED at c', k); return
            if not os.environ.get('QUIET') or o.get('error'):
                a, m = short(o); c = ctltext(seq[k-1]) if k <= len(seq) else ''
                print(f'c{k} {c[:110]} :: {a}')
                if '"say"' in c:
                    for x in m[-int(os.environ.get('NM', '1')):]: print('   ', x[:W].replace('\n', ' ⏎ '))
        if k >= len(seq): print('SEQ END at', k); return
        if 'hook' in seq[k] and not os.path.exists(f'{D}/hook_{k}.done'):
            r = subprocess.run(seq[k]['hook'], shell=True, capture_output=True, text=True, cwd=R)
            print('HOOK', k, seq[k]['hook'][:120], '=>', (r.stdout + r.stderr)[-200:].replace(chr(10), ' '))
            open(f'{D}/hook_{k}.done', 'w').write('1')
            if seq[k].get('restart'):
                try: os.kill(int(open(f'{D}/pid.txt').read()), 9)
                except Exception: pass
                time.sleep(2); start()
        c = ctltext(seq[k]) if ('k' in seq[k] or 'ctl' in seq[k]) else '{"eval":"1"}'; json.loads(c)
        open(f'{D}/ctl/c{k+1}.json', 'w', encoding='utf-8').write(c); t0 = time.time()
main()
