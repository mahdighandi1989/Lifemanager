import json,sys
for s in sys.argv[1:]:
    j=json.load(open(f'/tmp/claude-0/s/967059300564/scratchpad/tour1_polya/round32D/{s}/j32.json'))
    print('=====',s,j['result'])
    for r in j.get('old',[]): print(' OLD',' | '.join(str(x) for x in r)[:300])
    for r in j.get('new',[]): print(' NEW',' | '.join(str(x) for x in r)[:300])
    for r in j.get('f8',[]) or []: print(' F8',' · '.join(str(x) for x in r)[:200])
