# helpers to write author files compactly: python3 mk.py <spec.py> <out.json>
import json,sys
E={"span":"","hour":"","iso":""}
def W(span="",iso="",hour=""): return {"span":span,"hour":hour,"iso":iso}
def D(i,span,name,value,vs,unit="",pr="@P1",rep=""): return {"id":i,"span":span,"name":name,"value":str(value),"value_span":vs,"unit":unit,"problem_ref":pr,"replaces":rep}
def C(i,span,expr,inputs,result,rs,pr="@P1",rep="",approx=""): return {"id":i,"span":span,"expr":expr,"inputs":inputs,"result":str(result),"result_span":rs,"approx":bool(approx),"approx_span":approx,"problem_ref":pr,"replaces":rep}
def R(span,kind,value="",pr="@P1",calc=""): return {"span":span,"kind":kind,"value":str(value),"problem_ref":pr,"step":"","calc_id":calc}
def P(span,what,when=None,pr="@P1",rep=None,same="",held="",on_guess=""): return {"span":span,"what_span":what,"when":when or W(),"repeat":rep or {"per":"","n":0},"same_as":same,"on_guess":on_guess,"step_id":"","problem_ref":pr,"held_id":held}
def DL(span,what,when,pr="@P1",rep="",held=""): return {"span":span,"what_span":what,"when":when,"problem_ref":pr,"replaces":rep,"held_id":held}
def FIX(span,kind,tid,old,fix,val="",msg="",when=None,rng=None,expr=""): return {"span":span,"mode":"fix","target":{"kind":kind,"id":tid,"msg_id":msg,"old_span":old},"fix_span":fix,"fix_value":str(val),"fix_expr":expr,"when":when or W(),"rests":[],"fix_range":rng or {"lo":"","hi":""}}
def UNDO(span,kid): return {"span":span,"mode":"undo","target":{"kind":"correction","id":kid,"msg_id":"","old_span":""},"fix_span":"","fix_value":"","fix_expr":"","when":W(),"rests":[],"fix_range":{"lo":"","hi":""}}
def parts(data=(),unknown=(),cond=(),whole=""): return {"unknown":list(unknown),"data":list(data),"conditions":list(cond),"whole":whole}
def FC(span,p,ps,due=None,oc="",v=""): return {"span":span,"p":p,"p_span":ps,"due":due or W(),"outcome":{"span":oc,"verdict":v}}
def PD(pid,span,when=None,done=True): return {"plan_id":pid,"done":done,"span":span,"when":when or W()}
def DD(did,span,when=None,outcome="",how="done"): return {"deadline_id":did,"how":how,"span":span,"when":when or W(),"outcome":{"span":outcome}}
def NP(span,kind="find",nat="practical",own="her",key="new:1"): return {"key":key,"statement_span":span,"kind":kind,"nat":nat,"own":own}
def G(span,pr="@P1"): return {"span":span,"problem_ref":pr}
def CK(span,pr="@P1"): return {"span":span,"problem_ref":pr}
def O(span,kind): return {"span":span,"kind":kind}
def PA(span,when=None): return {"span":span,"when":when or W()}
TURNS=[]
TEXTS=[]
def T(text,**f):
    if isinstance(text,int): text=TEXTS[text-1]
    TURNS.append({"t":text,"fields":f})
spec=open(sys.argv[1],encoding='utf8').read()
if len(sys.argv)>3: TEXTS=json.load(open(sys.argv[3],encoding='utf8'))
exec(spec)
out={"run":RUN,"by":"runner-opus","model":"runner-opus","deep":DEEP,"note":"ml2rec35: written code-blind from the X48 prompt of each turn (her message, the context, the schema ml2.x5); ids of earlier turns as the context lists them","turns":TURNS}
json.dump(out,open(sys.argv[2],'w',encoding='utf8'),ensure_ascii=False,indent=0)
print(len(TURNS),'turns')
