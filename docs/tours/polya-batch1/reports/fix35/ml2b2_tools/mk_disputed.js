const fs=require('fs');const d=JSON.parse(fs.readFileSync('disputed.json','utf8'));
const GO13={label:'goal_update.text = her span\'s words (the schema field: «the goal in her words»)',model:'ml2.x2 changelog row go13: for a parameter-only change goal_update.text = the open goal\'s words with her changed part (V50.goalWordsOk accepts it, ml2-b1 item 5)'};
const OUTC={label:'deadline_done.outcome "" = «she says nothing about how it went» (ml2.x4)',model:'ml2.x4 changelog: deadline_done.outcome = how the closed exam / deadline went, in her exact words (STATE ruling 4 of «ml2-s4 DONE»)'};
const R2={label:'the close without a day (the label predates or ignores R2)',model:'ml2.x3 ruling R2: plan_done.when / deadline_done.when = the day she gives; the closed row is the timeline record, so the day moves onto the close'};
const X2W={label:'retract of a plan/deadline with the day in fix_span only',model:'ml2.x2 changelog: retract[].when = a fix of the day of a plan, deadline or forecast (EV49 open item 3); the calendar checks it'};
const RULE={
 'goal_taste-go08':GO13,'goal_taste-go10':GO13,'goal_taste-go16':Object.assign({},GO13,{note:'the model also carries «از آزمونِ پارسال» onto problem 5 — an inference that problem 5 is from the same exam'}),'openings_story_loop_goal-goal01':GO13,
 'plan_date-dd03':OUTC,'plan_date-dd16':OUTC,'openings_story_loop_goal-dd01':Object.assign({},OUTC,{note:'«۱۴ گرفتم» is both the close\'s span and its outcome'}),
 'plan_date-pd08':R2,'plan_date-pd12':R2,'openings_story_loop_goal-dd02':R2,'r31_dates-past05':R2,'r31_dates-close01':R2,'r31_dates-close03':R2,'r31_dates-close04':R2,
 'uncertain-un13':{label:'uncertain[fcast_verdict] — «نصفش» of «هر دو» is two readings (the label holds it)',model:'fcast_verdict: «both» not met is a miss by the forecast\'s own words («هر دو مسئله را حل می‌کنم»)'},
 'r28_r29_forecast-f29_214':{label:'goal_update only when she changes the session\'s goal (none open); the label books only the quoted forecast',model:'goal_update: a stated session goal with no open goal is a goal (the model books «می‌خوام ببینم پیش‌بینی‌هام چقدر درست درمیان»)'},
 'r31_dates-move02':X2W,'r31_dates-move04':X2W,'r31_dates-move05':X2W,'retract-inf_11':X2W,
 'retract-inf_06':{label:'target.id f_unknown (the label names an id)',model:'«Refer to records only by the ids listed» (X48 rules) + V50.checkIds: the context lists no f_unknown (OPEN is empty), so no output could name it; the model leaves id ""'},
 'retract-inf_23':{label:'nothing to retract (a feeling re-worded)',model:'retract target kind said (a fix of her own words by message span) is schema-valid; the fold rewrites the said text'},
 'r34_tour_A_oA1-achat_mvaqlq0i3ng60-t017':{label:'(authored) her fix goes to retract only; the round question is left open',model:'answers: her reply to the OPEN closed question of the page (context.questions) — «آخ» + the corrected line = «no»'},
 'r34_tour_A_s02-achat_mvaqlq30xmtk5-t012':{label:'(authored) the corrected line only',model:'answers: «ممیز رو جا انداختم» answers the open round question with no'},
 'r34_tour_A_s02-achat_mvaqlq30xmtk5-t014':{label:'(authored) «۱۳/۱۲ = ۱٫۰۸» is a new calc line',model:'retract fix of the calc «۱۳/۱۲ = ۱» (a restatement with a new value is a correction ⇒ retract)'},
 'r34_tour_A_s02-achat_mvaqlq30xmtk5-t022':{label:'(authored) nothing bound',model:'answers: a bare «آره» to the one open round question is literally yes'},
 'r34_tour_B_dB1-achat_mwtqaxcg1s234-t005':{label:'(authored) «دوشنبه» = 2026-11-30',model:'«دوشنبه» = 2026-11-23; both readings pass V50.whenCheck — by the design (§3.4 «two readings stay possible ⇒ uncertain») it should be ONE closed question; neither side follows it'},
 'r34_tour_B_dB1-achat_mwtqaxcg1s234-t009':{label:'(authored) uncertain — «بعد از عیدِ نوروز» stays unresolved',model:'retract of the plan\'s day with when iso «unresolved» (ml2.x2: a day the calendar cannot fix is booked unresolved)'},
 'r34_tour_B_dB1-achat_mwtqaxcg1s234-t010':{label:'(authored) a plan + uncertain',model:'goal_update: a stated end-of-year goal of hers'},
 'r34_tour_B_dB2-achat_mwtqleuawxwpr-t009':{label:'(authored) plan_done of the bank plan directly',model:'answers: «به بانک» answers the which-question by its id — the designed path (Q51 binds by question_id; §3.4)'},
 'r34_tour_B_dB2-achat_mwtqleuawxwpr-t011':{label:'(authored) the day only as a plan/deadline fix',model:'answers: the which-question (option 2) answered by its id'},
 'r34_tour_B_dB2-achat_mwtqleuawxwpr-t015':{label:'(authored) no answer',model:'answers: the same which-question answered again (Q51 refuses a second answer — «not open»)'},
 'r34_tour_B_dB3-achat_mvob5cl3bzm8j-t009':{label:'(authored) plan_done directly',model:'answers: «به داروخونه» answers the which-question by its id'},
 'r34_tour_B_nB3-achat_mvoa0a5gf2sis-t002':{label:'(authored) the corrected calc only',model:'answers: her corrected line answers the open round question with her value'},
 'r34_tour_B_nB3-achat_mvoa0a5gf2sis-t014':{label:'(authored) a said-text fix',model:'ml2.x5 ruling 1: retract.fix_range on the stored price DATUM (1 100 000 ⇒ 1 000 000..1 300 000)'},
 'r34_tour_B_pwB2-achat_mvo87hpyedkow-t006':{label:'(authored) nothing booked',model:'retract of the invented datum with no new value; the schema has no slot for withdrawing a datum, so the fold refuses it (no value) — a contract gap, not a meaning error'},
 'r34_tour_C_pwC2-achat_my0m7s1ds7rre-t026':{label:'(authored) a direct fcast_verdict',model:'answers: «پس شد» answers the which-question (option «شد») by id'},
 'r34_tour_D_dp2-achat_mvdnmi5dljttt-t010':{label:'(authored) target t6#n2, the original datum',model:'target t9#n1, the datum that holds «یه دقیقه» now (created by the previous fix) — the current record'},
 'r34_tour_D_tD1-achat_mwiwyq4zcr2ii-t026':{label:'(authored) fix_value 170 (bare)',model:'ml2-b1 G15 (ruling 3b for a fix): «۱۷۰» for «متری ۱۶۰ هزار» reads 170 000 — the authored reference predates G15'},
 'r34_tour_D_tD2-achat_mwiwyq5ew7gc0-t019':{label:'(authored) uncertain',model:'an explicit «[اصلاحِ پیامِ قبلی]» day edit = retract of the plan\'s day with when (ml2.x2)'},
 'r34_tour_D_tD2-achat_mwrhqw9c96j1k-t015':{label:'(authored) nothing booked',model:'retract target said: she withdraws her objection «… قبول ندارم؛ نشد» — a said-text fix is one valid shape; a verdict re-flip has no dedicated kind'},
};
const J=x=>'`'+JSON.stringify(x).replace(/`/g,"'")+'`';
const L=[];
L.push('# ml2b2 — disputed labels and references (Q3: relabelled NOTHING; for an independent reviewer)');L.push('');
L.push('Coordinator ruling Q3 (ML2B2.md): the 22 eval cases and the 19 r34 turns that ml2-b1 classed «disputed label / disputed reference» are written');
L.push('here one by one — her message, the label (eval: the ruled label; r34: the runner-authored reference), the model\'s item (gemini-3.5-flash, run b1,');
L.push('`tests/ml2_eval/recorded/gemini-3.5-flash.b1/` and `….r34/`), and the contract rule each side rests on. Every score in the ml2-b2 hand-back is on the');
L.push('CURRENT labels; none of these was changed. Source of the list: `ml2b1_harmful.json` (class ≠ span-boundary / real). Generated by');
L.push('`S/b2/gen_disputed.js` + `mk_disputed.js` (S = the session scratchpad), from the b1 records and the labels as they stand.');L.push('');
L.push('Reading key: **label side** = what the label / reference rests on; **model side** = the rule the model\'s item follows. A reviewer rules per case:');
L.push('relabel, keep, or a contract change. Groups with one rule: go13 parameter-only goals (4), deadline outcome (3), R2 day on the close (7), x2 `retract.when` (4).');L.push('');
for(const s of ['eval','r34']){ L.push('## '+(s==='eval'?'Eval set (986 cases) — 22':'r34 recorded turns (465) — 19'));L.push('');
 d[s].forEach((x,k)=>{const r=RULE[x.id]||{};L.push('### '+(k+1)+'. `'+x.id+'` — '+x.field);
  L.push('- her message: «'+x.msg.replace(/\n/g,' ')+'»'); if(x.prev&&x.prev.length) L.push('- previous: «'+x.prev.slice(-1)[0].replace(/\n/g,' ').slice(0,300)+(x.prev.slice(-1)[0].length>300?' …':'')+'»');
  const op=x.open||{};const keys=['questions','last_question','plans','deadlines','fcasts','goal'].filter(k=>op[k]); if(keys.length) L.push('- context: '+keys.map(k=>k+' '+J(op[k]).slice(0,400)).join('; '));
  L.push('- label / reference: '+(typeof x.label==='string'?x.label:J(x.label)));
  L.push('- model: '+J(x.model));
  L.push('- label side: '+(r.label||'?')); L.push('- model side: '+(r.model||'?')); if(r.note) L.push('- note: '+r.note);
  L.push('- b1 reading: '+x.reason); L.push('');});}
fs.writeFileSync(process.argv[2],L.join('\n')+'\n');console.log('written',L.length);
