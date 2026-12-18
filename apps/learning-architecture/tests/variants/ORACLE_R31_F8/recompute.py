"""Reference recompute for the round-31 F8 oracle (ruling C205 (3)).

Written by the independent oracle builder from the rulings and the transcripts only; it never reads
the page code.  Model:

* A context holds DATA (her stated quantities, each with an identity: noun phrase, unit, role) and
  RESULTS (her lines, each the recorded relation that produced it, as an exact expression over
  quantity ids).  A result line has a BASIS: the data values it was written with.
* The page's state after a sequence of her events is recomputed exactly (Fraction):
    correct(d, v)      «X نیست، Y» — binds to the quantity her phrase names (C205 (1), C88, C143)
    range(d, a, b)     «X نیست، از a تا b» (C199)
    negate(d)          «X نیست» with no value (C200)
    takeback(d[, v])   «همون X درست بود» (C160 via C5): the earlier value returns
    accept(rid)        accepting the page's proposal for a line (C68/C87)
    fix(rid, line)     her own new line for the same quantity (C8/C86): the record of that quantity
                       is her new line, written with the current data
* Stale set = every result whose transitive data dependencies hold a value different from the
  result's basis (C47: built from the corrected value; equal digits elsewhere are not dependency,
  C66).  Results she herself refuted are never revived (B31·D17).
* Proposal = exact recomputation along the recorded relation with the CURRENT value of every datum
  (C89, C161, C67); a range datum gives «از a تا b» where the line is one monotone formula of it,
  else an ask (C199); a disputed datum gives no number and «پس چند است؟» (C200); a result whose
  relation has no stored expression is stale with an ask and no number (C47).
* Her text is never rewritten (C88, C205 (2)): every line keeps its bytes; only data change, with
  history.
"""
from fractions import Fraction as F
import math, json, copy
from fa import display, fstr, fa, num_display

class Irr:
    """√r (r a Fraction) — C67: exact form plus «≈»."""
    def __init__(self, r): self.r = F(r)
    def approx(self): return math.sqrt(self.r)
    def __repr__(self): return f"√{self.r}"

def S(x):
    x = F(x)
    n, d = x.numerator, x.denominator
    rn, rd = math.isqrt(n), math.isqrt(d)
    if rn * rn == n and rd * rd == d: return F(rn, rd)
    return Irr(x)

def is_range(v): return isinstance(v, tuple) and v and v[0] == 'range'
def is_disp(v): return isinstance(v, tuple) and v and v[0] == 'disputed'

class Ctx:
    def __init__(self, cid, title, src, rulings, data, results, collisions=(), notes=(), corpus_ids=(), observed=None):
        self.id, self.title, self.src, self.rulings = cid, title, src, list(rulings)
        self.data = {d['id']: d for d in data}
        self.results = {r['id']: r for r in results}
        self.collisions = list(collisions)
        self.notes = list(notes)
        self.corpus_ids = list(corpus_ids)
        self.observed = observed or []

def D(id, phrase, value, fmt, her, src, unit='', role='data', gen=True):
    return dict(id=id, phrase=phrase, value=(None if value is None else F(value)), fmt=fmt, her=her, src=src, unit=unit, role=role, gen=gen)

def R(id, expr, fmt, her, src, claimed=None, deps=None, kind='line', note=''):
    """kind: line | hyp_literal (disputed membership) | refuted | choice (no stored expression ⇒ ask)"""
    return dict(id=id, expr=expr, fmt=fmt, her=her, src=src, claimed=(None if claimed is None else F(claimed)), deps=deps, kind=kind, note=note)

def X(text, src, of, note):
    """A natural digit collision: her text holding the same digits as datum `of` in another quantity."""
    return dict(text=text, src=src, of=of, note=note)

# ---------------------------------------------------------------- evaluation
def _names(expr):
    import re
    return set(re.findall(r'[A-Za-z_][A-Za-z_0-9]*', expr)) - {'S', 'F', 'None', 'if', 'else', 'is', 'not'}

class State:
    def __init__(self, ctx):
        self.ctx = ctx
        self.cur = {k: d['value'] for k, d in ctx.data.items()}
        self.hist = {k: [d['value']] for k, d in ctx.data.items()}
        self.prev = {}                       # for takeback: value before the last change
        self.basis = {}                      # rid -> dict of data values the recorded line holds for
        self.lines = {}                      # rid -> list of her lines (texts) recorded for the quantity
        self.accepted = {}                   # rid -> value accepted
        self.shown = {}                      # rid -> proposal value last shown (for C87)
        self.superseded = []
        self.declined = {}                   # rid -> data snapshot at which she declined the proposal (C225)
        self.answered = {}                   # rid -> her own re-check line in the correcting message (C222/C227)
        self.responses = []
        for rid in ctx.results:
            self.basis[rid] = {k: self.cur[k] for k in self.data_deps(rid)}
            self.lines[rid] = [ctx.results[rid]['her']]

    def result_deps(self, rid):
        r = self.ctx.results[rid]
        if r['deps'] is not None: return set(r['deps'])
        return {n for n in _names(r['expr'] or '') if n in self.ctx.data or n in self.ctx.results}

    def data_deps(self, rid, seen=None):
        seen = seen or set()
        out = set()
        for n in self.result_deps(rid):
            if n in self.ctx.data: out.add(n)
            elif n in self.ctx.results and n not in seen:
                seen.add(n); out |= self.data_deps(n, seen)
        return out

    def eval(self, rid, env):
        r = self.ctx.results[rid]
        if r['expr'] is None: return None
        loc = {}
        for n in self.result_deps(rid):
            if n in self.ctx.data: loc[n] = env[n]
            elif n in self.ctx.results: loc[n] = self.eval(n, env)
            if loc.get(n, 0) is None and n in self.ctx.data and self.ctx.data[n]['value'] is not None: return None
        loc['S'] = S; loc['F'] = F
        try:
            return eval(r['expr'], {'__builtins__': {}}, loc)
        except TypeError:
            return None

    def env_with(self, override=None):
        env = dict(self.cur)
        if override: env.update(override)
        return env

    # ---- events
    def correct(self, d, v):
        self.prev[d] = self.cur[d]
        self.cur[d] = F(v); self.hist[d].append(F(v))
    def rng(self, d, a, b):
        self.prev[d] = self.cur[d]
        self.cur[d] = ('range', F(a), F(b)); self.hist[d].append(('range', F(a), F(b)))
    def negate(self, d):
        self.prev[d] = self.cur[d]
        self.cur[d] = ('disputed', self.cur[d]); self.hist[d].append(('disputed',))
    def takeback(self, d, v=None):
        back = F(v) if v is not None else self.prev.get(d, self.ctx.data[d]['value'])
        self.prev[d] = self.cur[d]
        self.cur[d] = back; self.hist[d].append(back)
    def fix(self, rid, line):
        self.lines[rid].append(line)
        self.basis[rid] = {k: self.cur[k] for k in self.data_deps(rid)}
    def decline(self, rid):
        st = self.stale_info()
        self.declined[rid] = dict(snapshot={k: self.cur[k] for k in self.data_deps(rid)}, proposal=st.get(rid, {}).get('proposal'))
    def answer(self, rid, line):
        self.lines[rid].append(line)
        self.answered[rid] = {k: self.cur[k] for k in self.data_deps(rid)}
    def accept(self, rid):
        """C68/C87: accept the CURRENT proposal for rid.  Returns 'accepted' or the stale-base answer."""
        st = self.stale_info()
        if rid not in st: return 'not_stale'
        self.basis[rid] = {k: self.cur[k] for k in self.data_deps(rid)}
        self.accepted[rid] = st[rid]['proposal']
        return 'accepted'

    # ---- queries
    def is_stale(self, rid):
        r = self.ctx.results[rid]
        if r['kind'] in ('refuted', 'premise', 'not_dep'): return False
        if rid in self.answered and self.answered[rid] == {k: self.cur[k] for k in self.data_deps(rid)}: return False
        b = self.basis[rid]
        return any(self.cur[k] != b[k] for k in b)

    def stale_info(self):
        out = {}
        for rid, r in self.ctx.results.items():
            if not self.is_stale(rid): continue
            out[rid] = self.proposal(rid)
        return out

    def proposal(self, rid):
        r = self.ctx.results[rid]
        deps = self.data_deps(rid)
        if r['kind'] == 'waits_on_choice':
            return dict(kind='waits_on_choice', proposal=None)
        if r['kind'] == 'choice' or r['expr'] is None:
            req = None
            if r['deps']:
                d0 = r['deps'][0]
                if d0 in self.ctx.results:
                    try: req = self.eval(d0, self.env_with())
                    except Exception: req = None
            return dict(kind='ask_no_number', proposal=None, requirement=req, requirement_of=(r['deps'][0] if r['deps'] else None))
        if rid in self.declined and self.declined[rid]['snapshot'] == {k: self.cur[k] for k in deps}:
            return dict(kind='declined', proposal=None, declined_proposal=self.declined[rid]['proposal'])
        disp = [k for k in deps if is_disp(self.cur[k])]
        if disp:
            return dict(kind='ask_disputed', proposal=None, disputed=sorted(disp))
        rngs = [k for k in deps if is_range(self.cur[k])]
        if rngs:
            if len(rngs) > 1:
                return dict(kind='ask_two_ranges', proposal=None)
            k = rngs[0]; _, a, b = self.cur[k]
            vals = []
            for i in range(0, 11):
                x = a + (b - a) * F(i, 10)
                v = self.eval(rid, self.env_with({k: x}))
                vals.append(v.approx() if isinstance(v, Irr) else float(v))
            inc = all(vals[i] <= vals[i + 1] for i in range(10)); dec = all(vals[i] >= vals[i + 1] for i in range(10))
            if not (inc or dec):
                return dict(kind='ask_not_monotone', proposal=None)
            lo = self.eval(rid, self.env_with({k: a})); hi = self.eval(rid, self.env_with({k: b}))
            if dec: lo, hi = hi, lo
            return dict(kind='range', proposal=('range', lo, hi))
        v = self.eval(rid, self.env_with())
        return dict(kind='value', proposal=v)

def show(v, fmt):
    if v is None: return None
    if isinstance(v, Irr):
        r = v.r
        rr = fa(str(r.numerator)) if r.denominator == 1 else fa(f"{r.numerator}/{r.denominator}")
        from fa import round2
        return f"√{rr} ≈ {fa(round2(F(v.approx()).limit_denominator(10**9)))}" + ('' if not fmt or not fmt.startswith('u:') else ' ' + fmt[2:])
    if is_range(v):
        return f"از {show(v[1], fmt)} تا {show(v[2], fmt)}"
    if is_disp(v):
        return 'disputed'
    return display(v, fmt)

def jval(v):
    if v is None: return None
    if isinstance(v, Irr): return {'sqrt': fstr(v.r), 'approx': round(v.approx(), 6)}
    if is_range(v): return {'range': [jval(v[1]), jval(v[2])]}
    if is_disp(v): return {'disputed_was': jval(v[1]) if len(v) > 1 else None}
    return fstr(v)
