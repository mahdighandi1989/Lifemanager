// ml2 (round-34 cycle): function-level inventory of the page's Persian regex literals — which page function DECIDES meaning,
// its family, and the ML2 extractor field that replaces it. Reproducible, read-only (never part of the gate: no test* name).
//   node apps/learning-architecture/tests/ml2_eval/inventory.js [src/app dir] [out.json]
// Needs acorn + acorn-walk (ACORN / ACORN_WALK env, default /opt/node-tools/node_modules/…). Counting rule = a regex literal whose
// pattern holds a character in U+0600–U+06FF (the review's rx.py counted 2,848 by a regex scan; this AST walk finds 2,845).
// Classification: `hand` = a hand-read function (name ⇒ family below); otherwise a keyword rule on the name + the 3 comment lines above it.
const fs = require('fs'), path = require('path');
const acorn = require(process.env.ACORN || '/opt/node-tools/node_modules/acorn');
const walk = require(process.env.ACORN_WALK || '/opt/node-tools/node_modules/acorn-walk');
const DIR = process.argv[2] || path.join(__dirname, '..', '..', 'src', 'app');
const OUT = process.argv[3] || path.join(__dirname, 'inventory.json');
const FILES = (process.env.FILES || 'a27_tour.js,a38_live.js,a41_practice.js,a44_route.js,a45_story.js,a46_arith.js,a47_answer.js').split(',');
const FA = /[\u0600-\u06FF]/;
// family -> [category, ML2 replacement]; M = decides meaning of HER words; V = normalization kept in the verifier;
// L = lint of the COACH's text / prompt assembly (not her meaning; out of ML2 scope); D = display
const FAM = {
  ST: ['M', 'calc[] inputs ⇒ derivation edges; staleness = reachability'], STORY: ['M', 'problem_ref on every event; new_problems[]'],
  TK: ['M', 'retract[] {mode fix|undo, target id}'], DATE: ['M', 'when {span, iso} on plans/deadlines/past/fcast.due'],
  PLAN: ['M', 'plans[] / plan_done[]'], FC: ['M', 'fcast[] / fcast_update[] / fcast_verdict[]'], ASK: ['M', 'answers[] {question_id}'],
  LOOP: ['M', 'sys[] / rhythm / answers[]'], STAGE: ['M', 'results[] / steps[] / check[] / stuck (stage inputs; routing becomes a pure function of records)'],
  GUESS: ['M', 'guess[] / guess_res[]'], GOAL: ['M', 'goal_update'], REG: ['M', 'register'], TASTE: ['M', 'taste / best_q'], DEFER: ['M', 'defer[]'],
  PREREQ: ['M', 'prereq[] / cause / learned[]'], ROLE: ['M', 'role / new_problems[].kind|nat'], STMT: ['M', 'parts {unknown, data, conditions, whole}'],
  ARITH: ['M', 'calc[] {expr, inputs, result} (the page evaluates expr; it no longer reads which operation she meant)'],
  OTHER_M: ['M', '(unassigned by the keyword rule — read before the family switch)'],
  NORM: ['V', 'verifier normalization (digits, ZWNJ, kaf/yeh, harakat) — closed class'],
  LINT: ['L', 'kept: lint of the coach reply / prompt assembly'], DISP: ['D', 'renderer'],
};
const MAN = JSON.parse("{\"retractCheck\": \"TK\", \"retractApply\": \"TK\", \"retractRun20\": \"TK\", \"subst19b\": \"TK\", \"subst20\": \"TK\", \"fixQ22\": \"TK\", \"plainErr20\": \"TK\", \"numOnly29\": \"TK\", \"nTok20\": \"TK\", \"tok20\": \"NORM\", \"exactIn22\": \"NORM\", \"SELF_CORR\": \"TK\", \"contrastOld\": \"TK\", \"liveRes20\": \"TK\", \"fixVal0\": \"TK\", \"PR.herDates\": \"DATE\", \"herDays27\": \"DATE\", \"PR.whenInfo\": \"DATE\", \"clauseOk26\": \"DATE\", \"PR.R27_QUARANTINE.dateAnswer26\": \"DATE\", \"PR.dateAnswer\": \"DATE\", \"dayless31\": \"DATE\", \"idiom27\": \"DATE\", \"dayConf31\": \"DATE\", \"nrm26\": \"NORM\", \"ordDay26\": \"DATE\", \"verbs28\": \"DATE\", \"which29\": \"DATE\", \"PR.pastDay\": \"DATE\", \"PR.herLater\": \"DATE\", \"planDate\": \"DATE\", \"hourOf\": \"DATE\", \"PR.predVerdict\": \"FC\", \"read28\": \"FC\", \"apply28\": \"FC\", \"FV27\": \"FC\", \"outcome27\": \"FC\", \"verdict28\": \"FC\", \"PR.predExplicit\": \"FC\", \"CONF28\": \"FC\", \"clean28\": \"FC\", \"trim31\": \"FC\", \"val28\": \"FC\", \"cmp28\": \"FC\", \"strip28\": \"FC\", \"isRep28\": \"FC\", \"multi27\": \"FC\", \"outcome28\": \"FC\", \"ann25\": \"ST\", \"staleCore25\": \"ST\", \"occX\": \"ST\", \"lex\": \"ST\", \"wordRel\": \"ST\", \"numOccs\": \"ST\", \"runs25\": \"ST\", \"RATE26\": \"ST\", \"canTok\": \"ST\", \"range31\": \"ST\", \"qual30Of\": \"ST\", \"named28\": \"ST\", \"tryRep\": \"ST\", \"frames26\": \"STORY\", \"readReply\": \"STORY\", \"wholeSaid\": \"STMT\", \"dataOf\": \"STMT\", \"onState\": \"STORY\", \"priorTurn25\": \"STORY\", \"whyNow27\": \"STORY\", \"attr28\": \"STORY\", \"ST.advice30\": \"STORY\", \"otherProb30\": \"STORY\", \"pagePrior30\": \"STORY\", \"bareQ28\": \"STORY\", \"ORD26\": \"STORY\", \"normM\": \"ARITH\", \"remains30\": \"ARITH\", \"trailOf\": \"ARITH\", \"m2Pick\": \"ARITH\", \"units\": \"ARITH\", \"remains29\": \"ARITH\", \"disowned\": \"ARITH\", \"cands\": \"ARITH\", \"OFW29\": \"ARITH\", \"stmtAnte31\": \"ARITH\", \"UNIT\": \"ARITH\", \"arithChk\": \"ARITH\", \"calcSpan30\": \"ST\", \"calcsR25\": \"ST\", \"calcs\": \"ST\", \"unitsCheck1\": \"ARITH\", \"measParse\": \"ARITH\", \"finiteW\": \"ARITH\", \"AS.replyCheck\": \"LINT\", \"stripIntro23\": \"LINT\", \"unfit23\": \"LINT\", \"twoQ20\": \"LINT\", \"AS.oneTurnQ22\": \"LINT\", \"onlySysQ28\": \"LINT\", \"pageTQs22\": \"LINT\", \"liveMomentLine\": \"LINT\", \"idPrefix25\": \"LINT\", \"quotesNotHers23\": \"LINT\", \"tqLine25\": \"LINT\", \"demote\": \"LINT\", \"demote22\": \"LINT\", \"SPOKEN21\": \"LINT\", \"metaMsg22\": \"LINT\", \"claimText21\": \"LINT\", \"plural26\": \"LINT\", \"tk22\": \"NORM\", \"fbSigns\": \"LINT\", \"pageAsk26\": \"LINT\", \"A.ROUTE.model\": \"STAGE\", \"coachCore\": \"STAGE\", \"coachPhase0\": \"STAGE\", \"nextItem22\": \"STAGE\", \"sysLines\": \"LOOP\", \"CORE\": \"STAGE\", \"headRef\": \"STAGE\", \"stepCls\": \"STAGE\", \"podWord\": \"ROLE\", \"statesProblem\": \"STMT\", \"unsolvedNow\": \"STAGE\", \"manyUnknowns\": \"STMT\", \"qParts\": \"STMT\", \"AS.notProblem\": \"ROLE\", \"narr27\": \"STORY\", \"storyAns24\": \"STORY\", \"guessWhy\": \"GUESS\", \"PR.guessOwnTest\": \"GUESS\", \"opinionGuess\": \"GUESS\", \"deferCand\": \"DEFER\", \"PR.rhythmIn\": \"LOOP\", \"named\": \"ASK\", \"fNorm\": \"NORM\", \"no3sg21\": \"REG\", \"herSpan22\": \"NORM\", \"norm\": \"NORM\", \"nz\": \"NORM\", \"zn\": \"NORM\", \"zk\": \"NORM\", \"impEnd\": \"STAGE\", \"refNote\": \"ST\", \"bareLabel\": \"DISP\", \"REP_FRAME\": \"ST\", \"qPart31\": \"STAGE\"}");
// hand-read: every function holding ≥ 4 literals that the first pass left to the keyword rule (review of 2026-12-23)
Object.assign(MAN, { etoks: 'LOOP', negOf25: 'GUESS', 'PR.predVerdictIn': 'FC', 'PR.fcastOk32': 'FC', 'PR.fcast33': 'FC', 'PR.bookPred': 'FC', cmp27: 'FC', perf29: 'FC', ell30: 'FC',
  pastHabit30: 'DATE', tk24: 'LOOP', filingParts: 'LOOP', noFitSpan: 'LOOP', 'PRE.sysFit': 'LOOP', 'ST.planPiecesR23': 'PLAN', algebra30: 'ARITH', lbField: 'TASTE', span29: 'STORY',
  digs: 'NORM', pageFix: 'TK', newProb28: 'STORY', leadOf: 'ARITH', stmt29: 'ARITH', gap31: 'ARITH', 'ST.arithClauses': 'ARITH', 'ARB.lead': 'ASK' });
const TOPS = { 'a27_tour.js:2507': 'LINT', 'a41_practice.js:1613': 'LOOP', 'a44_route.js:523': 'LINT' };   // anonymous prompt filters (by position)
const RULES = JSON.parse("[[\"register|regSigns|voice|ضمیر|تو/شما|«شما»\", \"REG\"], [\"retract|undo|take33|corr32|F8[-_]|اصلاح|پس‌گرفت|TK33|chain|Corr|corr\", \"TK\"], [\"stale|کهنه|numCopy|copyC|pairs25|props29|sessCands|deriv|recompute|بازحساب|stale33|copy\", \"ST\"], [\"fcast|pred|🎯|verdict|outcome|پیش‌بینی|FC33|CONF\", \"FC\"], [\"herDates|dates32|date|Day|day|when|روز|تاریخ|hour|ساعت|ماه|هفته|deadline|موعد\", \"DATE\"], [\"plan_done|planDone|doneFrom|promise|برنامه|plan\", \"PLAN\"], [\"goal|خواستهٔ اصلی|pin\", \"GOAL\"], [\"ARB|answer|Answer|پاسخِ او به|ask32|parked|پرسشِ بسته\", \"ASK\"], [\"sys_|sysFit|sysDone|tool|ابزار|برگه|sheet|loop|rhythm|practice\", \"LOOP\"], [\"prereq|پیش‌نیاز|cause|learned|PRE\\\\.\", \"PREREQ\"], [\"guess|حدس\", \"GUESS\"], [\"taste|سلیقه|bestQ\", \"TASTE\"], [\"defer|عقب‌افت\", \"DEFER\"], [\"story|STORY|sameProblem|prior|frames|owns|otherWork|ST\\\\.|dossier|focus|داستان|کدام مسئله\", \"STORY\"], [\"ROUTE|route|stage|phase|مرحله|next|stuck|گیر|step|گام|result|solved|حل شد|check|وارسی\", \"STAGE\"], [\"arith|calc|حساب|unit|یکا|num|Num|عدد|digit|میلیون\", \"ARITH\"], [\"reply|Reply|prompt|Line|line|سطر|lint|twoQ|pageT|stripI\", \"LINT\"], [\"^nz|norm|^tok|^zn|^zk|trim|clip\", \"NORM\"], [\"statement|unknown|مجهول|صورت|stmt|Stmt|data|داده|cond\", \"STMT\"], [\"role|teacher|nat|kind|معلم\", \"ROLE\"]]").map(([r, f]) => [new RegExp(r), f]);
const out=[];
for(const f of FILES){
  const src=fs.readFileSync(path.join(DIR,f),'utf8');
  const ast=acorn.parse(src,{ecmaVersion:'latest',sourceType:'script',locations:true,allowHashBang:true,allowReturnOutsideFunction:true});
  const fnName=(node,anc)=>{ if(node.id&&node.id.name) return node.id.name; const p=anc[anc.length-2];
    if(!p) return null; if(p.type==='VariableDeclarator'&&p.id.name) return p.id.name;
    if(p.type==='AssignmentExpression'){ const src2=srcOf(p.left); return src2; }
    if(p.type==='Property'&&p.key) return (p.key.name||p.key.value); return null; };
  const srcOf=n=>src.slice(n.start,n.end).replace(/\s+/g,'');
  const fns=new Map(); let total=0;
  walk.fullAncestor(ast,(node,st,anc)=>{
    if(node.type==='Literal'&&node.regex&&FA.test(node.regex.pattern)){
      total++;
      let owner=null;
      for(let i=anc.length-1;i>=0;i--){ const a=anc[i]; if(a.type==='FunctionDeclaration'||a.type==='FunctionExpression'||a.type==='ArrowFunctionExpression'){ const nm=fnName(a,anc.slice(0,i+1)); if(nm){owner={nm,line:a.loc.start.line,start:a.start,end:a.end};break;} } }
      let key=owner?owner.nm+'@'+owner.line:'<top>';
      let top=null; // also outermost var-level regex constants
      if(!owner){ for(let i=anc.length-1;i>=0;i--){const a=anc[i]; if(a.type==='VariableDeclarator'){ key='const '+a.id.name+'@'+a.loc.start.line; owner={nm:a.id.name,line:a.loc.start.line,start:a.start,end:a.end,cst:1};break;} } }
      const e=fns.get(key)||{file:f,name:owner?owner.nm:'<top>',line:owner?owner.line:node.loc.start.line,n:0,start:owner?owner.start:node.start,end:owner?owner.end:node.end,cst:!!(owner&&owner.cst)};
      e.n++; fns.set(key,e);
    }
  });
  for(const e of fns.values()){ const body=src.slice(e.start,e.end); e.flags=[...new Set((body.match(/Q31\.[A-Z0-9_]+/g)||[]))]; e.writes=/S\.put\(|\.push\(|bookPred|S\.del\(/.test(body); e.size=body.split('\n').length; const L=src.split('\n'); e.ctx=(L.slice(Math.max(0,e.line-4),e.line-1).join(' ')+' '+L.slice(e.line-1,e.line+1).join(' ')).replace(/\s+/g,' ').slice(0,700); delete e.start; delete e.end; out.push(e); }
  console.error(f,total);
}
for (const x of out) {
  const k = x.name.split('.').pop(); let fam = MAN[x.name] || MAN[k] || TOPS[x.file + ':' + x.line]; x.hand = !!fam;
  if (!fam) { const hay = x.name + ' ' + (x.ctx || ''); for (const [r, f] of RULES) if (r.test(hay)) { fam = f; break; } }
  x.fam = fam || 'OTHER_M'; x.cat = FAM[x.fam][0]; x.field = FAM[x.fam][1]; delete x.ctx;
}
out.sort((a, b) => b.n - a.n || a.file.localeCompare(b.file) || a.line - b.line);
const sum = {}; for (const x of out) { const s = sum[x.fam] = sum[x.fam] || { cat: x.cat, field: x.field, literals: 0, functions: 0, writers: 0, flagged: 0, hand_literals: 0 };
  s.literals += x.n; s.functions++; if (x.writes) s.writers++; if (x.flags.length) s.flagged++; if (x.hand) s.hand_literals += x.n; }
const tot = out.reduce((a, x) => a + x.n, 0);
fs.writeFileSync(OUT, JSON.stringify({ about: 'ml2 inventory (see header of inventory.js)', files: FILES, literals: tot, functions: out.length, by_family: sum, rows: out }, null, 0) + '\n');
console.log('literals', tot, 'functions', out.length); for (const [f, s] of Object.entries(sum).sort((a, b) => b[1].literals - a[1].literals)) console.log(f.padEnd(8), s.cat, String(s.literals).padStart(5), 'fns', s.functions, 'writers', s.writers, 'flagged', s.flagged, 'hand', s.hand_literals);
