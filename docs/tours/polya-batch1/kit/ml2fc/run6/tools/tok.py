# tok.py DIR... : real token sums from gem_usage.jsonl (usageMetadata)
import json,sys
for d in sys.argv[1:]:
    n=t=pr=o=th=ca=0; bad=0
    for l in open(d+'/gem_usage.jsonl'):
        x=json.loads(l); n+=1
        if x['status']!=200: bad+=1
        u=x.get('usage') or {}
        t+=u.get('totalTokenCount',0); pr+=u.get('promptTokenCount',0); o+=u.get('candidatesTokenCount',0); th+=u.get('thoughtsTokenCount',0); ca+=u.get('cachedContentTokenCount',0)
    print(d.split('/')[-1],'calls',n,'non200',bad,'total',t,'prompt',pr,'out',o,'thoughts',th,'cached',ca)
