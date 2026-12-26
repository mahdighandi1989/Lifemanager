import json,re,sys,os
R='/tmp/claude-0/s/967059300564/scratchpad/tour1_polya/round36A'; s=sys.argv[1]
ns=sorted(int(m.group(1)) for f in os.listdir(f'{R}/{s}/ai') for m in [re.match(r'p(\d+)\.json$',f)] if m); n=ns[-1]
u=json.load(open(f'{R}/{s}/ai/p{n}.json'))['user']
for m in re.finditer(r'(fc_[a-z0-9]+ «[^»]*» \([^)]*\))',u): print('FC',m.group(1))
for m in re.finditer(r'(?m)(pl\d+: «[^»]*»[^—]*)',u): print('PL',m.group(1)[:160])
print('PRC',sorted(set(re.findall(r'prc_[a-z0-9]+',u))))
for m in re.finditer(r'(مسئلهٔ من «[^»]*» → view=e_prob arg=pb_l_[a-z0-9]+)',u): print('PB',m.group(1))
for m in re.finditer(r'(\d\) «[^»]*»[^\[]*\[prob: [^\]]+\][^؛]*)',u): print('PROB',m.group(1)[:200])
for m in re.finditer(r'(\bg\d+: «[^»]*»)',u): print('G',m.group(1)[:160])
