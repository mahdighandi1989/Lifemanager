#!/usr/bin/env python3
# fields34.py sid — build <sid>/fields.tsv: one row per (coach turn, field) with expected / sent / page echo / effect
# effect: y = page echoed the intended effect; silent = field has no page echo by design (judged from next turns);
#         n = expected effect missing; manual overrides from <sid>/overrides.tsv (pN<TAB>field<TAB>effect<TAB>note)
import sys, json, glob, re, os
R = '/tmp/claude-0/s/967059300564/scratchpad/tour1_polya/round35D'
s = sys.argv[1]; D = f'{R}/{s}'
CS = ['plan', 'plan_done', 'deadline_done', 'goal_update', 'retract', 'register', 'guess', 'guess_res', 'past', 'fcast',
      'result', 'prior', 'prereq', 'learned', 'err_stage', 'step', 'sys_fit', 'sys_done', 'taste', 'defer', 'check']
MARK = {'plan': ['📅', '📌', '⏰', 'برنامه'], 'fcast': ['🎯'], 'fcast_verdict': ['⇐'], 'live_new': ['🔭 مسئله ثبت'],
        'retract': ['اصلاح'], 'gap': ['🛎', 'برگهٔ فوری'], 'birth': ['تاریخِ تولد'], 'chat_solved': ['حل شد'],
        'sys_fit': ['⚠️', 'همان است', 'جواب نداد', 'از سر'], 'sys_done': ['برداشته شد', 'دیگر منتظر'], 'go': ['باز شد'],
        'prereq': ['🧩'], 'start_practice': ['🧪', 'پرونده'], 'practice_log': ['🧪', 'جلسه'], 'chat_lookback': ['بازنگری', 'مرور'],
        'chat_invent': ['ساختی', 'ابداع'], 'list_add': ['فهرست', '✓'], 'list_update': ['فهرست', '✓'], 'plan_done': ['انجام', '✓'],
        'past': ['جلسه', '🧪'], 'learned': ['آموخت', 'یاد'], 'guess': ['حدس'], 'guess_res': ['حدس', 'سرانجام']}
SILENT = {'result', 'prior', 'guess', 'guess_res', 'err_stage', 'step', 'check', 'taste', 'defer', 'learned', 'register', 'plan_done', 'goal_update'}
src = {}
for l in open(f'{D}/ai/src.tsv', encoding='utf-8'):
    a = l.rstrip('\n').split('\t')
    if len(a) >= 3: src[int(a[0])] = int(a[2])
outs = {}
for f in glob.glob(f'{D}/out/s*.json'):
    n = int(re.findall(r's(\d+)\.json', f)[0]); outs[n] = json.load(open(f, encoding='utf-8'))
def sys_after(step):
    # system messages produced in this step and the following non-say steps
    res = []; k = step
    while k in outs:
        d = outs[k]
        if k != step and 'say' in d['cmd']: break
        res += [m.split(': ', 1)[1] if ': ' in m else m for m in d['newMsgs'] if m.startswith('sys')]
        k += 1
    return res
ov = {}
if os.path.exists(f'{D}/overrides.tsv'):
    for l in open(f'{D}/overrides.tsv', encoding='utf-8'):
        a = l.rstrip('\n').split('\t')
        if len(a) >= 4: ov[(a[0], a[1])] = (a[2], a[3])
rows = []; used = set()
for f in sorted(glob.glob(f'{D}/ai/r*.txt'), key=lambda x: int(re.findall(r'r(\d+)\.txt', x)[0])):
    n = int(re.findall(r'r(\d+)\.txt', f)[0])
    try: r = json.load(open(f, encoding='utf-8'))
    except Exception: continue
    if 'reply' not in r: continue   # verifier turn
    exp = open(f'{D}/ai/exp{n}.txt', encoding='utf-8').read().strip() if os.path.exists(f'{D}/ai/exp{n}.txt') else '-'
    sent = []
    for a in r.get('actions', []):
        if a.get('do') == 'coach_state':
            for k in CS:
                if k in a and a[k] not in (None, [], {}, ''): sent.append(k)
        elif a.get('do'): sent.append(a['do'])
    if r.get('gap'): sent.append('gap')
    st = src.get(n); sm = sys_after(st) if st else []
    # verifier answer may come one call later: include next step's sys for gap
    if 'gap' in sent and st:
        sm += sys_after(st + 1)
    expl = [x for x in re.split(r'[,،]', exp) if x and x != '-']
    base = lambda x: re.sub(r'\(.*\)|×\d', '', x).strip()
    fields = list(dict.fromkeys([base(x) for x in expl] + sent))
    if not fields: fields = ['-']
    for fl in fields:
        isexp = 'y' if fl in [base(x) for x in expl] else ('-' if fl == '-' else 'n')
        issent = 'y' if fl in sent else ('-' if fl == '-' else 'n')
        echo = ''
        for m in sm:
            if any(k in m for k in MARK.get(fl, [])): echo = m[:140].replace('\t', ' ').replace('\n', ' '); break
        if not echo and issent == 'y' and os.path.exists(f'{D}/ai/p{n+1}.json'):
            nxt = json.load(open(f'{D}/ai/p{n+1}.json', encoding='utf-8')).get('user', '')
            acts = [a for a in r.get('actions', []) if a.get('do') == fl or (a.get('do') == 'coach_state' and fl in a)]
            probe = ''
            for a in acts:
                v = a.get(fl) if a.get('do') == 'coach_state' else a
                if isinstance(v, list) and v: v = v[0]
                if isinstance(v, dict): probe = v.get('text') or v.get('concept') or v.get('view') or v.get('value') or v.get('title') or ''
                if fl == 'go': probe = 'نما: ' + (a.get('view') or '')
                if fl in ('fill', 'highlight', 'click'): probe = a.get('value') or a.get('f') or a.get('k') or ''
            probe = str(probe)[:18]
            if probe and probe in nxt: echo = '(next prompt) ' + probe
        if fl == '-': eff = 'n/a'
        elif issent == 'n': eff = 'n'
        elif echo: eff = 'y'
        elif fl in SILENT: eff = 'silent'
        else: eff = '?'
        note = ''
        if (f'p{n}', fl) in ov: eff, note = ov[(f'p{n}', fl)]; used.add((f'p{n}', fl))
        rows.append([f'p{n}', fl, isexp, issent, echo or '—', eff, note])
for (pn, fl), (eff, note) in ov.items():
    if (pn, fl) not in used: rows.append([pn, fl, 'y', 'n', '—', eff, note])
rows.sort(key=lambda x: int(x[0][1:]))
with open(f'{D}/fields.tsv', 'w', encoding='utf-8') as o:
    o.write('p<N>\tfield\texpected\tsent\tverified-by-page\teffect-ok\tnote\n')
    for x in rows: o.write('\t'.join(x) + '\n')
c = {}
for x in rows: c[x[5]] = c.get(x[5], 0) + 1
print(s, len(rows), c)
