import json,sys,os,re
d=f'/tmp/claude-0/s/967059300564/scratchpad/tour1_polya/round34B/{sys.argv[1]}/out'
f=sorted([x for x in os.listdir(d) if re.match(r's\d+\.json$',x)],key=lambda x:int(x[1:-5]))
for fn in f[-int(sys.argv[2]) if len(sys.argv)>2 else -1:]:
  m=json.load(open(f'{d}/{fn}')).get('state',{}).get('msgs',[])
  # print sys msgs after last ai
  i=max([k for k,x in enumerate(m) if x.startswith('ai:')] or [0])
  for x in m[i+1:]: print(fn,x[:1600])
