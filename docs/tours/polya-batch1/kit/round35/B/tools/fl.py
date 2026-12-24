#!/usr/bin/env python3
"""fl.py sid 'pN|field|exp|sent|ver|eff|note' ... : append field-audit rows to sid/fields.tsv"""
import sys
R='/tmp/claude-0/s/967059300564/scratchpad/tour1_polya/round35B'; sid=sys.argv[1]
f=open(f'{R}/{sid}/fields.tsv','a',encoding='utf-8')
for a in sys.argv[2:]:
    c=a.split('|'); c+=['']*(7-len(c)); f.write('\t'.join(c[:7])+'\n')
