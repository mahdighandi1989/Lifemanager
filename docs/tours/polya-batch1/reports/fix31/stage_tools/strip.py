import json,sys,re
# usage: strip.py DUMP.json [pattern]  -> per turn: last user msg (short), strip lines
d=json.load(open(sys.argv[1])); pat=sys.argv[2] if len(sys.argv)>2 else 'مبدأ'
last=None
for t in d['turns']:
    r=t.get('r',{}); x=r.get('x') or ''
    L=[l for l in str(x).split('\n') if re.search(pat,l)]
    m=r.get('m') or []
    u=[s for s in m if s.startswith('user:')]
    s=' || '.join(L)
    if s!=last:
        print('T%s'%t['c'], (u[-1][:90] if u else ''), '\n    ', s[:600]); last=s
