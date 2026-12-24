// ml2-b2: every HARMFUL item of the two new runs, read one by one (DIFF items by hand, SAME items by the b1 rules + the fold checks)
const fs=require('fs');
const RA='real meaning error',SB='span-boundary',DL='disputed label',DR='disputed reference',PG='page gap';
const M={
// ---- eval, DIFF
'goal_taste-go02|goal_update':[SB,'same goal (150 million by the end of the year); «هدفِ» dropped from the wording'],
'goal_taste-go06|goal_update':[SB,'same goal words; «می‌خوام» kept at the front'],
'goal_taste-go08|goal_update':[DL,'go13 parameter-only change: the open goal\'s words «در کنکورِ ارشد» kept (disputed file #1)'],
'goal_taste-go10|goal_update':[DL,'go13: «فروشِ 25 تا تابلو در ماه» (disputed file #2)'],
'goal_taste-go14|goal_update':[SB,'same goal; the frame «هدفم الان فقط اینه که» kept'],
'goal_taste-go16|goal_update':[DL,'go13 + «از آزمونِ پارسال» carried to problem 5 (disputed file #3)'],
'openings_story_loop_goal-goal01|goal_update':[DL,'go13: «می‌خوام ۸ کیلو کم کنم» (disputed file #9)'],
'uncertain-un05|retract':[RA,'«اون عدد رو کن ۴» against a goal with two numbers: a datum retract without an id (refused) instead of uncertain (as in b1)'],
'uncertain-un13|fcast_verdict':[DL,'«نصفش درست درومد» for «هر دو»: miss by the forecast\'s words; the label holds it (disputed file #8)'],
'calc_stale-f2_034|retract':[DL,'NEW: «جابه‌جا نوشته بودم: ۱۰۶۲٫۵ − ۸۷۵ = ۱۸۷٫۵» — the model fixes the DERIVATION (fix_expr, the contract\'s slot for a swapped operation) and the line becomes ✓; the label fixes only the number, which the fold refuses as a no-op (the line stays 875 − 1062.5). Literal expr instead of $1/$2 (no input edge) is the model\'s own flaw'],
'r18_r19_plans_defer_stuck_lesson-pl120|answers':[RA,'the «done?» question answered AND plan_done: a duplicate close (as in b1)'],
'r31_dates-book04|answers#0':[RA,'«نه، زنگِ بنگاه همون پنجشنبه‌ست» answered yes (she gave a value; as in b1)'],
'r31_dates-book04|answers#1':[RA,'«فقط بانک شنبه‌ست» answered yes instead of the value (as in b1)'],
'r31_dates-fcd07|answers#1':[RA,'«اون یکی موعد نداره» booked skip (the question parks) instead of the answer no (as in b1)'],
'r31_dates-move01|retract':[DL,'NEW: plan-day fix with retract.when (2026-12-11, calendar-checked) as contract x2 says; the label has no when (same group as move02/04/05)'],
'r31_dates-move02|retract':[DL,'x2 retract.when (disputed file #16)'],
'r31_dates-move04|retract':[DL,'x2 retract.when (disputed file #17)'],
'r31_dates-move05|retract':[DL,'x2 retract.when (disputed file #18)'],
'retract-r29_073|retract':[SB,'the same said-text fix; old_span without «n», an extra fix_value the fold ignores for said text'],
'retract-inf_03|retract':[RA,'NEW: «جواب نداد، فقط شروعش کردم» corrects her STEP report (s2 done ⇒ not done); the model rewrites the said text, the step stays done'],
'retract-inf_06|retract':[DL,'the label names f_unknown, which the context does not list (disputed file #19)'],
'retract-inf_09|retract':[SB,'the fold gives the same plan text («یک ساعت درس بخونم»); spans and msg_id differ'],
'retract-inf_11|retract':[DL,'x2 retract.when (disputed file #20)'],
'retract-inf_24|retract':[RA,'«منظورم ۷ بود» corrects the coach: a said row with no message and no old span (refused; as in b1)'],
'retract-inf_25|retract':[RA,'NEW: «اشتباه گفتم» alone: a said retract with nothing to rewrite (refused); the label books nothing'],
'retract-inf_26|retract':[RA,'«اون عرض رو اصلاح کن» with no value: a retract without fix (refused) instead of uncertain (as in b1)'],
// ---- eval, SAME read through the fold
'retract-r29_079|retract':[RA,'now kind ans (Q4 prompt line acted), but rests [] (the solved state is not reopened) and her answer text is rewritten to «با ۴ تا ردیف کافیه» — still wrong'],
'retract-inf_04|retract':[RA,'now kind ans, but msg_id "" and old_span «جوابی که اول نوشتم» (not the old words «۸۹» of p1): the row rewrites the wrong words'],
'retract-inf_12|retract':[RA,'step retract: «گامِ اول» ⇒ «x = ۷ درسته»; her old «x = 3» is not the old span (as in b1)'],
// ---- r34, DIFF
'r34_tour_A_oA1-achat_mvaqlq0i3ng60-t017|retract':[SB,'fold-same: fix_expr = the line\'s own «$1-$2»; spans differ'],
'r34_tour_A_pwA1-achat_mvaqlq3zsfg2f-t009|retract':[RA,'NEW: «حکمِ گامِ ۲ رو قبول ندارم» (an objection to the page\'s verdict) booked as a said retract with no fix (refused, nothing recorded)'],
'r34_tour_A_s02-achat_mvaqlq30xmtk5-t012|retract':[SB,'fold-same: the same fix (0.7 ⇒ 0.07), fix_expr = the line\'s own'],
'r34_tour_A_s02-achat_mvaqlq30xmtk5-t012|answers':[DR,'«ممیز رو جا انداختم» answers the round question with no (disputed file r34 #2)'],
'r34_tour_A_s02-achat_mvaqlq30xmtk5-t014|retract#0':[RA,'she explains her rounding up (2.67 ⇒ three rods); the model rewrites «۸ ÷ ۳ = ۳» to 2.67 (as in b1)'],
'r34_tour_A_s02-achat_mvaqlq30xmtk5-t014|retract#1':[DR,'«۱۳/۱۲ = ۱٫۰۸» a fix or a more precise restatement (disputed file r34 #3)'],
'r34_tour_A_s03-achat_mvaqlq2bql3mo-t018|retract':[SB,'fold-same (the line is literal 10*11/2 already)'],
'r34_tour_B_dB1-achat_mwtqaxcg1s234-t005|retract':[DR,'«دوشنبه» two calendar readings (disputed file r34 #5)'],
'r34_tour_B_dB1-achat_mwtqaxcg1s234-t009|retract':[DR,'«بعد از عیدِ نوروز» unresolved (disputed file r34 #6)'],
'r34_tour_B_dB1-achat_mwtqaxcg1s234-t010|goal_update':[DR,'an end-of-year goal of hers (disputed file r34 #7)'],
'r34_tour_B_dB2-achat_mwtqleuawxwpr-t009|answers':[DR,'«به بانک» answers the which-question by id (disputed file r34 #8)'],
'r34_tour_B_dB2-achat_mwtqleuawxwpr-t011|answers':[DR,'which-question answered (disputed file r34 #9)'],
'r34_tour_B_dB3-achat_mvob5cl3bzm8j-t009|answers':[DR,'«به داروخونه» answers the which-question by id (disputed file r34 #11)'],
'r34_tour_B_dB3-achat_mvob5cl3bzm8j-t015|retract':[RA,'«همون سه‌شنبه ۱۲ آبان» restates the stored day: a no-op retract (refused; as in b1)'],
'r34_tour_B_nB1-achat_mwjpxi36x7db3-t002|retract':[SB,'fold-same (9 800 000 ⇒ 9 900 000), fix_expr = the line\'s own'],
'r34_tour_B_nB3-achat_mvoa0a5gf2sis-t002|retract':[SB,'fold-same (2 600 000 ⇒ 1 600 000), fix_expr = the line\'s own'],
'r34_tour_B_nB3-achat_mvoa0a5gf2sis-t002|answers':[DR,'her corrected line answers the round question with her value (disputed file r34 #12)'],
'r34_tour_B_nB3-achat_mvoa0a5gf2sis-t014|retract':[DR,'range fix on the stored price datum (disputed file r34 #13)'],
'r34_tour_B_nB3-achat_mvoa0a5gf2sis-t015|retract':[RA,'«میزِ دوم ۸ برش می‌خواد» rewrites the per-table datum 7 ⇒ 8 for every table (as in b1)'],
'r34_tour_C_pwC2-achat_my0m7s1ds7rre-t026|answers':[DR,'«پس شد» answers the which-question by id (disputed file r34 #15)'],
'r34_tour_D_dp2-achat_mvdnmi5dljttt-t004|retract':[RA,'a NEW line «۳۴۰ × ۶ = ۲۰۴۰» forced onto the old line\'s inputs (refused; as in b1)'],
'r34_tour_D_dp2-achat_mvdnmi5dljttt-t010|retract':[DR,'targets the current datum t9#n1 (disputed file r34 #16)'],
'r34_tour_D_tD1-achat_mwiwyq4zcr2ii-t026|retract':[SB,'fold-same: the model\'s 170 000 and the reference\'s bare 170 both store 170 000 (G15 scaleFix); was «disputed reference» in b1'],
'r34_tour_D_tD2-achat_mwiwyq5ew7gc0-t019|retract':[DR,'«[اصلاحِ پیامِ قبلی]» day edit as a plan-day fix (disputed file r34 #18)'],
// ---- r34, SAME read through the fold
'r34_tour_C_pwC1-achat_my0ncknf2u42a-t032|retract':[PG,'NEW: her fix «۹ متر مکعب در ساعته» is refused by the store (the unit table reads a compound only with «بر», so «متر مکعب» + «ساعت» are two units) — the datum stays 12; a fold refusal asks one question, which the scorer does not count as caught'],
'r34_tour_B_dB1-achat_mwtqaxcg1s234-t016|plan_done':[DR,'NEW: «شنبه‌ی پیش» on a Sunday: 2026-11-21 (model) or 11-28 (reference) — both pass the calendar; by §3.4 two readings ⇒ one closed question (same shape as dB1 t005)'],
};
function cls(file){const H=JSON.parse(fs.readFileSync(file,'utf8'));const cnt={};const out=[];
 for(const x of H){const k0=x.id+'|'+x.field;cnt[k0]=(cnt[k0]||0);const k1=k0+'#'+cnt[k0]++;
  let m=M[k1]||M[k0];
  if(!m){ if(x.cls!=='SAME') throw new Error('unread DIFF item '+k1);
    const n=x.notes.join('; ');
    if(/outcome «»→«(بالاخره راحت شدم|رسیدش رو هم گرفتم|خداروشکر طول نکشید\.?)»/.test(n)) m=[RA,'the close is right; the booked outcome «'+(x.out.outcome||{}).span+'» is not how it went (a feeling / an aside) — as in b1'];
    else if(/outcome «»→/.test(n)) m=[DL,'the close is right; the model books her outcome words «'+(x.out.outcome||{}).span+'» (ml2.x4 slot); the label has none'];
    else if(/when ""→/.test(n)) m=[DL,'the close is right; the model moves her stated day onto the close (ruling R2); the label has none'];
    else m=[SB,'same effect (same target/id and value/outcome); only spans differ'+(n?': '+n:'')]; }
  out.push({id:x.id,field:x.field,class:m[0],reason:m[1]});}
 return out;}
const A=cls('h986.json'),B=cls('hR34.json');
const tally=L=>L.reduce((o,x)=>{o[x.class]=(o[x.class]||0)+1;return o;},{});
const doc={note:'ml2-b2: every HARMFUL item (irreversible field, wrong under span equivalence, let through by the b2 verifier) of the two NEW runs read one by one. eval = gemini-3.5-flash.b2 on the 986 eval cases (ruled labels, unchanged); r34 = gemini-3.5-flash.r34b2 on the 465 recorded r34 turns with the SAME (quarantined x5) contexts as b1\'s run (reference = the runner-authored outputs). DIFF items read by hand; SAME items by the b1 rules and, for retracts, through the fold (S/b2/foldeff*.js). «page gap» = the model is right, the store refuses.',
 eval:{n:A.length,tally:tally(A),items:A},r34:{n:B.length,tally:tally(B),items:B}};
fs.writeFileSync(process.argv[2],JSON.stringify(doc,null,1));console.log(JSON.stringify({eval:[doc.eval.n,doc.eval.tally],r34:[doc.r34.n,doc.r34.tally]}));
