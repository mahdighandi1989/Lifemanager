"""Generate the C205 (3) property set from contexts.py with the reference recompute (recompute.py).

    python generate.py          # writes properties.json and prints counts

Each property: id, context, kind, src (her run/turn, or the generator + the context's source),
ruling, setup (her earlier sentences), sentence, and expect = {bound, datum_after, stale (exact set,
each with her line, its proposal exact and in her scale), stale_disputed (membership the coordinator
must rule, see DISPUTED.md), not_stale, must_not_change (digit-collision texts), her_text_unchanged,
ask}.
"""
import json, sys, os, copy
from fractions import Fraction as F
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from recompute import State, show, jval, is_range, is_disp, Irr, R
from fa import display, dec_exact, fa, fstr, terminating, round2
import contexts

def her_texts(ctx, st):
    out = []
    for rid in ctx.results:
        for t in st.lines.get(rid, []):
            if t and t not in out: out.append(t)
    return out

def all_texts(ctx):
    t = ' '.join([r['her'] or '' for r in ctx.results.values()] + [d['her'] or '' for d in ctx.data.values()] + [x['text'] for x in ctx.collisions])
    return t

def unit_of(v):
    s = dec_exact(v)
    if '.' in s:
        return F(1, 10 ** len(s.split('.')[1]))
    n = int(abs(v)); z = 0
    while n and n % 10 == 0: n //= 10; z += 1
    if v < 100: return F(1)
    if v < 1000: return F(10) if z >= 1 else F(1)
    if v < 1000000: return F(10 ** min(z, 2))
    return F(10 ** max(z - 1, 0))

def pick(ctx, d, v, avoid):
    u = unit_of(v)
    txt = all_texts(ctx)
    for m in (3, 2, 4, 6, 7, 8, 9, 11, 13, 1):
        y = v + m * u
        if y <= 0 or y in avoid: continue
        disp = display(y, d['fmt'])
        core = disp.split(' ')[0]
        if core in txt: continue
        if not _ok(ctx, d, y): continue
        return y
    return v + u

def _ok(ctx, d, y):
    st = State(ctx)
    try:
        st.correct(d['id'], y); st.stale_info(); return True
    except (ZeroDivisionError, ValueError, TypeError):
        return False

def pick_range(ctx, d, v):
    u = unit_of(v)
    for m in (1, 2, 3, 5):
        a, b = v - m * u, v + m * u
        if a > 0: return a, b
    return v / 2, v * 2

def dshow(d, v):
    if is_range(v): return f"از {display(v[1], d['fmt'])} تا {display(v[2], d['fmt'])}"
    if is_disp(v): return 'disputed («پس چند است؟»)'
    return display(v, d['fmt'])

def _lat(s):
    from fa import to_latin
    return to_latin(s or '').replace('\u200c', '')
def _forms(v, claimed=None):
    """the written forms of a value: exact decimal / her claimed figure, Latin digits"""
    out = set()
    for x in (v, claimed):
        if x is None or isinstance(x, (Irr, tuple)): continue
        x = F(x)
        if terminating(x): out.add(dec_exact(x))
        out.add(round2(x))
    return {o for o in out if o not in ('0',)}
def _c9(claim, exact):
    """C9: her written value is the exact value rounded or truncated at the digits she wrote"""
    if claim is None or exact is None or isinstance(exact, (Irr, tuple)): return None
    claim = F(claim); exact = F(exact)
    if claim == exact: return True
    k = 0
    while (claim * 10 ** k).denominator != 1 and k < 12: k += 1
    q = F(10) ** k
    return claim in (F(round(exact * q)) / q, F(int(exact * q)) / q)
def _num_in(line, form):
    import re
    return re.search(r'(?<![\d.])' + re.escape(form) + r'(?![\d])', line) is not None

def snapshot(ctx, st, bound, ask=None, extra=None):
    stale, rechecked, waits = [], [], []
    info = st.stale_info()
    cur_env = st.env_with()
    for rid, p in info.items():
        r = ctx.results[rid]
        base_env = st.env_with(st.basis[rid])
        base_v = st.eval(rid, base_env) if r['expr'] else None
        disp = show(p['proposal'], r['fmt']) if p['proposal'] is not None else None
        item = dict(rid=rid, her_line=st.lines[rid][-1], her_claimed=jval(r['claimed']) if len(st.lines[rid]) == 1 else None, recorded=jval(base_v), recorded_display=show(base_v, r['fmt']) if base_v is not None else None,
                    proposal_kind=p['kind'], proposal=jval(p['proposal']), proposal_display=disp)
        if p['kind'] == 'ask_no_number' and p.get('requirement') is not None:
            rq = ctx.results.get(p['requirement_of'])
            item['ask_shows_new_basis'] = dict(of=p['requirement_of'], exact=jval(p['requirement']), display=show(p['requirement'], rq['fmt'] if rq else None),
                                               rule='C231/C235: the ask names her choice, its old basis and the new exact basis; the page proposes no number')
        if p['kind'] == 'declined':
            item['declined_proposal'] = jval(p.get('declined_proposal')); item['rule'] = 'C225: stays «⟳ کهنه»; proposal in history «پیشنهاد — نپذیرفتی», not re-offered'
        # C226: same value
        if p['kind'] == 'value' and base_v is not None and not isinstance(base_v, Irr) and not isinstance(p['proposal'], Irr) and p['proposal'] == base_v:
            line = _lat(st.lines[rid][-1]); quoted = []
            for dname in st.result_deps(rid):
                if dname in ctx.data:
                    bv = st.basis[rid].get(dname); cv = st.cur[dname]; cl = None
                else:
                    bv = st.eval(dname, base_env); cv = st.eval(dname, cur_env); cl = ctx.results[dname]['claimed']
                if bv is None or isinstance(bv, tuple) or bv == cv: continue
                if any(_num_in(line, f) for f in _forms(bv, cl)): quoted.append(dname)
            if quoted:
                item['quotes_changed_operands'] = sorted(quoted)
                item['proposal_display'] = (disp or '') + ' — نتیجه همان'
                item['rule'] = 'C226 (b): her line quotes an operand whose value changed ⇒ stays «⟳ کهنه», showing the new operands and «نتیجه همان»'
            else:
                rechecked.append(dict(rid=rid, her_line=st.lines[rid][-1], exact=jval(base_v), display=show(base_v, r['fmt']),
                                      rule='C226 (a): re-checked with the new value, unchanged ✓ — never «⟳ کهنه», no accept action'))
                continue
        # C227/C9: her approximate figure still holds
        hl = st.lines[rid][-1]
        if p['kind'] == 'value' and r['claimed'] is not None and len(st.lines[rid]) == 1 and any(w in hl for w in ('حدود', '≈', 'تقریباً')) and _c9(r['claimed'], p['proposal']):
            item['her_approx_still_holds'] = f"her «{show(r['claimed'], r['fmt'])}» still holds under C9 (C227)"
        # C232: a ✗ intermediate of hers on the path
        bad = []
        def walk(x, seen):
            for dn in st.result_deps(x):
                if dn in ctx.results and dn not in seen:
                    seen.add(dn)
                    rr = ctx.results[dn]
                    if rr['claimed'] is not None and rr['expr'] and len(st.lines[dn]) == 1:
                        ev = st.eval(dn, base_env)
                        if _c9(rr['claimed'], ev) is False and not any(w in rr['her'] for w in ('حدود', '≈', 'تقریباً')): bad.append(dn)
                    walk(dn, seen)
        walk(rid, set())
        if bad:
            item['base_note'] = dict(through_her_x_lines=sorted(set(bad)), rule='C232: the proposal is built on the page\'s own computation of these steps; their exact values are never printed')
        # C230: the basis her words recorded
        for k in bound:
            if r.get('basis_phrase', {}).get(k): item['basis_phrase'] = r['basis_phrase'][k]
        if p['kind'] == 'waits_on_choice':
            item['rule'] = 'C231: waits on her count; no number, no separate ask; exact proposals after her answer'
        stale.append(item)
    stale.sort(key=lambda x: x['rid']); rechecked.sort(key=lambda x: x['rid'])
    stale_ids = {x['rid'] for x in stale} | {x['rid'] for x in rechecked}
    data_after = {}
    for k in bound:
        d = ctx.data[k]
        data_after[k] = dict(phrase=d['phrase'], value=jval(st.cur[k]), display=dshow(d, st.cur[k]),
                             history=[jval(v) if not (isinstance(v, tuple) and v and v[0] == 'disputed' and len(v) == 1) else 'disputed' for v in st.hist[k]])
    premise_notes = []
    for rid, r in ctx.results.items():
        if r['kind'] == 'premise' and any(k in r.get('premise_names', []) for k in bound):
            premise_notes.append(dict(rid=rid, her_line=r['her'], note='فرضِ «اگه …» ِ تو با مقدارِ قبلی نوشته شده بود — دست نخورد', rule='C223: listed once, no ⟳, no number, no question'))
    e = dict(bound=bound, datum_after=data_after, stale=stale, stale_disputed=[],
             not_stale=sorted(r for r in ctx.results if r not in stale_ids and ctx.results[r]['kind'] != 'refuted'),
             refuted_never_revived=sorted(r for r in ctx.results if ctx.results[r]['kind'] == 'refuted'),
             must_not_change=[x['text'] for x in ctx.collisions] + [r['her'] for r in ctx.results.values() if r['kind'] in ('premise', 'not_dep')],
             her_text_unchanged=her_texts(ctx, st), ask=ask)
    if rechecked: e['rechecked_same'] = rechecked
    if premise_notes: e['premise_note'] = premise_notes
    ans = [dict(rid=r, her_line=st.lines[r][-1], rule='C222/C227: her own re-check in the correcting message answers it (C9) — not waiting for acceptance') for r in st.answered if r in ctx.results and r not in {x['rid'] for x in stale}]
    if ans: e['answered_by_her'] = ans
    if extra: e.update(extra)
    return e

_TURNS = None
def her_corpus(ctx):
    """all her sentences of the context's run (round-31 transcript dump made by R31_corpus_tools/extract.py)"""
    global _TURNS
    if _TURNS is None:
        _TURNS = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'her_sentences.json')))
    run = ctx.src[0].split(' ')[0]
    txt = ' '.join(_TURNS.get(run, []))
    return txt + ' ' + ' '.join(o['say'] for o in ctx.observed)
def _norm(s):
    import re
    s = s.replace('\u200c', '').replace('ِ', '').replace('ٔ', '').replace('ـ', '')
    s = s.replace('گلدون', 'گلدان').replace('مهمونا', 'مهمان').replace('مهمون', 'مهمان')
    return re.sub(r'\s+', ' ', s)
QUAL = {'تعداد', 'قد', 'قیمت', 'ارتفاع', 'عرض', 'طول', 'مساحت', 'قطر', 'آب', 'هر', 'زمان', 'نسبت', 'پول', 'دستمزد'}
def phrase_test(ctx, phrase):
    """C234: her | normalised | builder_only"""
    corpus = _norm(her_corpus(ctx))
    ph = _norm(phrase)
    if ph in corpus: return 'her'
    words = [w for w in ph.split(' ') if w]
    heads = [w for w in words if w not in QUAL] or words
    head = heads[0]
    for stem in {head, head[:-2] if head.endswith('ها') else head, head[:-1] if head.endswith('ی') else head}:
        if len(stem) >= 2 and stem in corpus: return 'normalised'
    return 'builder_only'
def apply_phrase_test(ctx, prop, phrase):
    t = phrase_test(ctx, phrase)
    prop['phrase_test'] = t
    if t == 'builder_only':
        prop['expect'] = dict(bound=[], datum_after={}, stale=[], stale_disputed=[], not_stale=sorted(ctx.results), must_not_change=[x['text'] for x in ctx.collisions],
                              her_text_unchanged=her_texts(ctx, State(ctx)), ask=f'کدام «{phrase}»؟',
                              note='C234: the builder\'s phrase names no quantity of hers ⇒ the page asks «کدام …؟» and changes nothing until she answers')
        prop['ruling'] = sorted(set(prop['ruling'] + ['C234']))
    return prop

def phr(d): return d['phrase']
def unit(d): return (' ' + d['unit']) if d['unit'] else ''

def gen_ctx(ctx):
    props = []
    base = State(ctx)
    nums = [k for k, d in ctx.data.items() if d['gen'] and d['value'] is not None]
    srcref = f"generated from {ctx.id} (context source: {', '.join(ctx.src)})"
    for k in nums:
        d = ctx.data[k]; v = d['value']
        y = pick(ctx, d, v, {v}); z = pick(ctx, d, y, {v, y})
        a, b = pick_range(ctx, d, v)
        X = d['her']
        # 1 correction
        st = State(ctx); st.correct(k, y)
        props.append(dict(kind='correction', context=ctx.id, datum=k, src=srcref, ruling=['C205(1)', 'C205(2)', 'C88', 'C47', 'C89', 'C161', 'C45'],
                          setup=[], sentence=f"{phr(d)} {X} نیست، {display(y, d['fmt'])}{unit(d)}.", expect=snapshot(ctx, st, [k])))
        # 2 digit-collision look-alikes
        nat = [x for x in ctx.collisions if x['of'] == k]
        for x in nat:
            st = State(ctx); st.correct(k, y)
            props.append(dict(kind='lookalike_natural', context=ctx.id, datum=k, src=f"{x['src']} (collision) + {srcref}", ruling=['C205(1)', 'C66', 'C47', 'C143'],
                              setup=[], sentence=f"{phr(d)} {X} نیست، {display(y, d['fmt'])}{unit(d)}.",
                              expect=snapshot(ctx, st, [k], extra=dict(collision_text=x['text'], collision_note=x['note']))))
        partners = [p for p in nums if p != k and ctx.data[p]['value'] != v]
        if not nat and partners:
            same = [p for p in partners if ctx.data[p]['fmt'] == d['fmt']]
            p = (same or partners)[0]; e = ctx.data[p]
            st = State(ctx); st.correct(p, v)
            props.append(dict(kind='lookalike_synthetic', context=ctx.id, datum=k, src=srcref, ruling=['C205(1)', 'C66', 'C47'],
                              setup=[], sentence=f"{phr(e)} {e['her']} نیست، {display(v, e['fmt'])}{unit(e)}.",
                              expect=snapshot(ctx, st, [p], extra=dict(note=f"the new value of «{phr(e)}» has the digits of «{phr(d)}» ({X}); «{phr(d)}» and its dependants stay as they are"))))
        # 3 second correction
        st = State(ctx); st.correct(k, y); st.correct(k, z)
        props.append(dict(kind='second_correction', context=ctx.id, datum=k, src=srcref, ruling=['C142', 'C89', 'C205(1)'],
                          setup=[f"{phr(d)} {X} نیست، {display(y, d['fmt'])}{unit(d)}."],
                          sentence=f"نه ببخشید، {phr(d)} {display(y, d['fmt'])} هم نیست، {display(z, d['fmt'])}{unit(d)}.", expect=snapshot(ctx, st, [k])))
        # 4 take-back
        st = State(ctx); st.correct(k, y); before = st.stale_info(); st.takeback(k)
        sup = [dict(rid=r, superseded_proposal=jval(p['proposal'])) for r, p in before.items()]
        props.append(dict(kind='takeback', context=ctx.id, datum=k, src=srcref, ruling=['C160', 'C5', 'C205(2)'],
                          setup=[f"{phr(d)} {X} نیست، {display(y, d['fmt'])}{unit(d)}."],
                          sentence=f"نه ببخشید، {phr(d)} همون {X} درست بود.", expect=snapshot(ctx, st, [k], extra=dict(superseded=sup))))
        # 5 range
        st = State(ctx); st.rng(k, a, b)
        props.append(dict(kind='range', context=ctx.id, datum=k, src=srcref, ruling=['C199', 'C143'],
                          setup=[], sentence=f"{phr(d)} {X} نیست، از {display(a, d['fmt'])} تا {display(b, d['fmt'])}{unit(d)}.", expect=snapshot(ctx, st, [k])))
        # 6 no-value negation
        st = State(ctx); st.negate(k)
        props.append(dict(kind='negation', context=ctx.id, datum=k, src=srcref, ruling=['C200'],
                          setup=[], sentence=f"نه، {phr(d)} {X} نیست.", expect=snapshot(ctx, st, [k], ask='پس چند است؟')))
    for p in props:
        if p['kind'] in ('correction', 'lookalike_natural', 'second_correction', 'takeback', 'range', 'negation'):
            apply_phrase_test(ctx, p, ctx.data[p['datum']]['phrase'])
        elif p['kind'] == 'lookalike_synthetic':
            apply_phrase_test(ctx, p, ctx.data[p['expect']['bound'][0]]['phrase'] if p['expect']['bound'] else '')
    # observed sequences (the runners' own sentences)
    st = State(ctx)
    for step in ctx.observed:
        bound, ask, extra = [], step.get('ask'), dict(step.get('extra', {}))
        for ev in step['events']:
            op = ev[0]
            if op == 'correct': st.correct(ev[1], ev[2]); bound.append(ev[1])
            elif op == 'range': st.rng(ev[1], ev[2], ev[3]); bound.append(ev[1])
            elif op == 'negate': st.negate(ev[1]); bound.append(ev[1])
            elif op == 'takeback':
                before = st.stale_info()
                st.takeback(ev[1], ev[2] if len(ev) > 2 else None); bound.append(ev[1])
                extra.setdefault('superseded', []).extend(dict(rid=r, superseded_proposal=jval(p['proposal'])) for r, p in before.items())
            elif op == 'accept':
                info = st.stale_info(); rid = ev[1]
                cur = info.get(rid, {}).get('proposal')
                shown = F(ev[2]) if len(ev) > 2 and ev[2] is not None else None
                if shown is not None and cur is not None and not isinstance(cur, (Irr, tuple)) and shown != cur:
                    extra.setdefault('accept_stale_base', []).append(dict(rid=rid, she_accepted=fstr(shown), current_proposal=jval(cur),
                        current_display=show(cur, ctx.results[rid]['fmt']), rule='C87/C111: name the stale base and its current value; rewrite nothing'))
                else:
                    st.accept(rid); extra.setdefault('accepted', []).append(dict(rid=rid, value=jval(cur), display=show(cur, ctx.results[rid]['fmt'])))
            elif op == 'fix': st.fix(ev[1], ev[2])
            elif op == 'decline': st.decline(ev[1])
            elif op == 'answer': st.answer(ev[1], ev[2])
            elif op == 'add':
                r = ev[1]; ctx.results[r['id']] = r
                st.basis[r['id']] = {kk: st.cur[kk] for kk in st.data_deps(r['id'])}; st.lines[r['id']] = [r['her']]
            elif op == 'none': pass
        props.append(dict(kind='observed', context=ctx.id, datum=','.join(bound) or None, src=step['src'], ruling=step['ruling'],
                          setup=[], sentence=step['say'], expect=snapshot(ctx, st, bound, ask=ask, extra=extra), note=step.get('note', '')))
    # results added by observed sequences belong to the observed run only: drop them again
    for step in ctx.observed:
        for ev in step['events']:
            if ev[0] == 'add': ctx.results.pop(ev[1]['id'], None)
    return props

def main():
    allp = []
    for ctx in contexts.CONTEXTS:
        ps = gen_ctx(ctx)
        for i, p in enumerate(ps, 1):
            p['id'] = f"O8-{ctx.id}-{i:03d}"
        allp.extend(ps)
    for i, n in enumerate(contexts.NEGATIVES, 1):
        allp.append(dict(id=f"O8-NEG-{i:03d}", kind='negative', context=None, datum=None, src=n['src'], ruling=n['ruling'], setup=[], sentence=n['say'],
                         expect=dict(bound=[], datum_after={}, stale=[], stale_disputed=[], no_correction=True, her_text_unchanged=[n['say']], note=n['expect'])))
    for cid in contexts.CARRIED_R30:
        allp.append(dict(id=f"O8-R30-{cid}", kind='carried_r30', context=None, datum=None, src=f"CORPUS_R30_F8 {cid}", ruling=['C178'], setup=[], sentence=None,
                         expect=dict(see=f"tests/variants/CORPUS_R30_F8.json#{cid}", note='non-numeric or confidence look-alike: its R30 expectation stands unchanged')))
    ctxs = []
    for c in contexts.CONTEXTS:
        ctxs.append(dict(id=c.id, title=c.title, src=c.src, rulings=c.rulings, corpus_ids=c.corpus_ids, notes=c.notes,
                         data={k: dict(phrase=d['phrase'], value=jval(d['value']), display=(display(d['value'], d['fmt']) if d['value'] is not None else None), her=d['her'], src=d['src'], unit=d['unit']) for k, d in c.data.items()},
                         results={k: dict(expr=r['expr'], her=r['her'], src=r['src'], kind=r['kind'], claimed=jval(r['claimed']), note=r['note']) for k, r in c.results.items()},
                         collisions=c.collisions))
    out = os.path.dirname(os.path.abspath(__file__))
    json.dump(dict(version='R31', contexts=ctxs), open(os.path.join(out, 'contexts.json'), 'w'), ensure_ascii=False, indent=1)
    json.dump(allp, open(os.path.join(out, 'properties.json'), 'w'), ensure_ascii=False, indent=1)
    from collections import Counter
    c = Counter(p['kind'] for p in allp)
    print(len(contexts.CONTEXTS), 'contexts;', len(allp), 'properties;', dict(c))

if __name__ == '__main__':
    main()
