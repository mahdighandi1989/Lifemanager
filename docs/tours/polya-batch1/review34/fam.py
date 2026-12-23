# scenario -> list of (family) for each blocking defect row (hand-tagged from round33{A,B,C,D}/defects.md)
S={
# A
'A.s01':'MIND DATE DATE TK ST DISP DISP DISP','A.s02':'ST TK ST DATE ARITH MODEL','A.s03':'TK STORY ST TK',
'A.s04':'ST ST ST ST MODEL','A.s05':'FC DATE','A.s06':'STORY ARITH','A.s07':'ST ST ST','A.s08':'TK TK TK ST ARITH',
'A.s09':'PERSIST TK TK TK ST DATE ARITH DISP','A.s10':'TK','A.pA1':'STAGE','A.pA2':'ST DISP','A.pwA1':'TK PRIOR',
'A.aA1':'STAGE','A.aA2':'PRACT','A.oA1':'ST','A.tA1':'LOOP',
# B
'B.aB2':'STORY STAGE STORY','B.aB3':'FC ST ST STORY STORY STORY','B.aB4':'STAGE STORY STORY PRIV',
'B.bp1':'STAGE ARITH STORY STAGE STORY STORY','B.bp2':'ST TK TK PREREQ DISP ST','B.bp3':'PRACT',
'B.dB1':'FC FC FCM TK','B.dB2':'FC DATE STORY','B.dB3':'FC FC DATE TK','B.nB1':'STORY STORY STORY FC STORY DISP FC',
'B.nB2':'ST STORY ST DATE DISP MODEL','B.nB3':'ST ST STORY ST ST','B.oB1':'TK DISP FC FC ASSIST ASSIST TK',
'B.pwB1':'ST ARITH ST','B.pwB2':'DATE STORY TK DATE','B.s11':'ST STORY','B.s12':'STORY STORY STORY','B.s14':'TK TK',
'B.s15':'DISP','B.s16':'ST','B.s17':'ST ST STORY','B.s18':'DISP TK','B.s19':'ST TK DISP TK TK DISP','B.s20':'STAGE',
'B.tB1':'LOOP LOOP','B.tB1y':'LOOP','B.tB1z':'LOOP DISP',
# C
'C.s21':'KIT DISP','C.s26':'STORY STORY','C.aC4':'STAGE DATE DATE STORY','C.aC2':'STAGE STORY CHECK DISP',
'C.pC1':'FORM FORM','C.pC3':'DISP DISP','C.s29':'STORY PRACT ARITH ARITH ST','C.tC1':'LOOP','C.tC1t':'LOOP',
'C.s25':'ARITH STORY DISP','C.oC1':'TK TK DISP DISP','C.s22':'DATE DATE DISP DATE','C.aC1':'STORY DISP',
'C.pwC2':'FC FC STORY FC FORM DISP FC','C.pwC1':'ST ST ST ST TK TK ST DISP','C.aC3':'TK TK DATE STAGE',
'C.s23':'STAGE ST ST ST ST DISP TK TK PRACT',
# D
'D.s30':'STORY MODEL','D.s31':'STORY DISP MODEL','D.s32':'RUN MODEL','D.s33':'RUN MODEL','D.s34':'RUN ST MODEL','D.s35':'RUN DISP',
'D.s36':'STORY STORY ST MODEL','D.s37':'STAGE MODEL STORY FCP','D.s38':'TK STAGE ST FCP','D.arD2':'DISP MODEL',
'D.pwD1':'PRIOR ST PRIOR DISP TK','D.pwD2':'PRIOR PRIOR MODEL','D.dp1':'MODEL','D.dp2':'TK ST ST MODEL','D.dp3':'DATE DISP MODEL',
'D.aD1':'MODEL','D.aD2':'DATE MODEL','D.aD3':'PRIOR MODEL','D.aD4':'STORY MODEL','D.oD1':'ST LOOP DATE MODEL',
'D.oD1e':'RUN LOOP','D.oD1e2':'RUN LOOP','D.oD1t':'RUN LOOP','D.oD1t2':'RUN LOOP','D.oD1x':'RUN LOOP LOOP',
'D.oD1f':'LOOP','D.oD1u':'LOOP','D.tD1':'FC ST ST ST MODEL','D.tD2':'FC FC MODEL',
'D.tD3':'ST ST ST ST ST ST ST FCP ST DISP TK MODEL','D.tD4':'DATE FC FC DATE MODEL',
}
from collections import Counter
print('non-PASS scenarios',len(S))
rows=Counter(); scen=Counter()
for k,v in S.items():
    f=v.split(); rows.update(f); scen.update(set(f))
print('rows per family',rows.most_common())
print('scenarios touched per family',scen.most_common())
fixed={'FC','ST','TK'}
flip=[k for k,v in S.items() if set(v.split())<=fixed]
flipM=[k for k,v in S.items() if set(v.split())<=fixed|{'MODEL','FCM'} and k not in flip]
only1=Counter(); 
for k,v in S.items():
    s=set(v.split())
    if len(s)==1: only1[list(s)[0]]+=1
print('flip if FC/ST/TK fully fixed:',len(flip),flip)
print('flip if also model slips vanish:',len(flipM),flipM)
print('single-family scenarios',only1.most_common())
# what would flip with additional families
for extra in [{'MODEL','FCM'},{'MODEL','FCM','RUN'},{'MODEL','FCM','RUN','STORY'},{'MODEL','FCM','RUN','STORY','DISP'},{'MODEL','FCM','RUN','STORY','DISP','DATE'},{'MODEL','FCM','RUN','STORY','DISP','DATE','STAGE','LOOP'}]:
    print(sorted(extra), sum(1 for v in S.values() if set(v.split())<=fixed|extra))
