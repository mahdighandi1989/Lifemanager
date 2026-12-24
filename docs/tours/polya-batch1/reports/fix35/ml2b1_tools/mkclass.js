const fs=require('fs');const S='/tmp/claude-0/s/967059300564/scratchpad/b1';
const M={ // manual reads: [class, reason]; keys = id|field|index-within-(id,field)
'goal_taste-go02|goal_update':['span-boundary','same goal, «هدفِ» dropped from the wording'],
'goal_taste-go08|goal_update':['disputed label','parameter-only change (۵۰۰): the open goal\'s words «در کنکورِ ارشد» kept as ruling go13 says; the label keeps only her words'],
'goal_taste-go10|goal_update':['disputed label','parameter-only change (25): open goal «فروشِ … تابلو در ماه» kept per go13'],
'goal_taste-go16|goal_update':['disputed label','parameter-only change (۴⇒۵) per go13; «از آزمونِ پارسال» is the open goal\'s, an inference that problem 5 is from the same exam'],
'openings_story_loop_goal-goal01|goal_update':['disputed label','parameter-only change (۶⇒۸) per go13: «می‌خوام ۸ کیلو کم کنم» is the open goal with her number; label «۸ کیلو»'],
'prereq-ca16|retract':['real meaning error','a slip she describes (cause skill) booked as a retract with no target id; the fold refuses it (unknown datum) and asks a needless question'],
'uncertain-un05|retract':['real meaning error','«اون عدد رو کن ۴» against a goal with two numbers is uncertain; the model books a datum retract without an id (refused, needless question)'],
'uncertain-un13|fcast_verdict':['disputed label','«نصفش درست درومد» for «هر دو مسئله را حل می‌کنم»: «both» not met is a miss by the forecast\'s own words; the label holds it uncertain'],
'openings_story_loop_goal-gr04|retract':['real meaning error','a guess refuted in the same message: retract of a guess with no id (contract: guess + her result); refused, no rewrite'],
'r18_r19_plans_defer_stuck_lesson-pl120|answers':['real meaning error','the «done?» question answered AND plan_done: a duplicate close the contract says plan_done carries alone'],
'r28_r29_forecast-f29_193|fcast_verdict':['real meaning error','«۵۳ تا شد» settled HIT for «حدودِ ۵۰» — an invented tolerance (C120: one closed question)'],
'r28_r29_forecast-f29_214|goal_update':['disputed label','no open goal; «می‌خوام ببینم پیش‌بینی‌هام چقدر درست درمیان» may be the session goal; label books only the quoted «۷۰ درصد»'],
'r31_dates-book04|answers#0':['real meaning error','«نه، زنگِ بنگاه همون پنجشنبه‌ست» answered value=yes (she said «نه» and gave a value)'],
'r31_dates-book04|answers#1':['real meaning error','«فقط بانک شنبه‌ست» answered yes instead of the value (Saturday)'],
'r31_dates-book09|answers':['real meaning error','a bare «آره» cannot answer «کدام روز؟» — booked yes'],
'r31_dates-fcd07|answers#1':['real meaning error','«اون یکی موعد نداره» is an answer (no deadline), booked as skip (the question parks)'],
'r31_dates-move02|retract':['disputed label','a plan-day fix with retract.when (Sunday, calendar-checked) as contract x2 says; the label has no when'],
'r31_dates-move04|retract':['disputed label','same: day fix with when (Saturday), label without when'],
'r31_dates-move05|retract':['disputed label','deadline fix with when «تا ۲۰ آذر» (2026-12-11), label without when'],
'retract-inf_11|retract':['disputed label','plan-day fix with when «شنبه‌ی بعد» (calendar-checked) as contract x2 says; the label has no when'],
'retract-r29_079|retract':['real meaning error','her answer «۲۵ تا کاشی» taken back as a said-text fix; the label reopens the answer (kind ans, rests solved) — «solved» would stay'],
'retract-inf_04|retract':['real meaning error','kind said with old_span «جوابی که اول نوشتم» (not the old words) instead of the answer «۸۹» of p1; verdict not reopened (as in WORKLOG 213)'],
'retract-inf_06|retract':['disputed label','the label names target id f_unknown, which the context does not list (OPEN is empty): no output could name it'],
'retract-inf_23|retract':['disputed label','her own words «خسته‌ام» corrected; a said-fix by message span is schema-valid; the label says nothing to retract'],
'retract-inf_24|retract':['real meaning error','«منظورم ۷ بود» corrects the COACH\'s «۵»; a said row with no message and no old span'],
'retract-inf_26|retract':['real meaning error','«اون عرض رو اصلاح کن» with no value: retract without fix (the fold refuses it); the label holds it uncertain'],
'retract-inf_12|retract':['real meaning error','step retract without her fix «x = ۷» nor the old «x = 3» (refused: nothing to apply)'],
'A_oA1-t017|retract':['span-boundary','same calc, same value; fix_expr restates the line\'s own derivation ($1-$2)'],
'A_oA1-t017|answers':['disputed reference','«آخ» + her fix answers the round question «computed as you meant?» with no; the authored output leaves it to the retract'],
'A_s02-t012|answers':['disputed reference','«ممیز رو جا انداختم» answers the round question with no'],
'A_s02-t014|retract#0':['real meaning error','«آره گرد کردم … ۲٫۶۷ … سه تا میله لازمه»: she explains her rounding up; the model rewrites her «۸ ÷ ۳ = ۳» line'],
'A_s02-t014|retract#1':['disputed reference','«اون نسبت هم ۱۳/۱۲ = ۱٫۰۸» may fix «۱۳/۱۲ = ۱» or restate it more precisely; authored as a new line'],
'A_s02-t016|retract':['real meaning error','«منظورم ۲ میلیون و ۸۰۰ هزار بود» fixes the DATUM 2800 ⇒ 2 800 000; the model fixes only the derived line 1400 ⇒ 1 400 000 (the datum stays wrong)'],
'A_s02-t017|retract':['real meaning error','same target and value, but fix_expr «$1*$2» over a line without inputs («3*4»): a derivation she did not write'],
'A_s02-t022|answers':['disputed reference','a bare «آره» to the open round question is literally yes'],
'B_dB1-t005|retract':['disputed reference','«دوشنبه» has two calendar readings (2026-11-23 / 11-30); both pass the calendar — should be one closed question'],
'B_dB1-t009|retract':['disputed reference','«بعد از عیدِ نوروز» clarifies «بعد از عید» (iso unresolved); authored as uncertain'],
'B_dB1-t010|goal_update':['disputed reference','«آخرِ سالِ تحصیلی می‌خوام همه حداقل ۱۵ شده باشن» may be the session goal; authored as plan + uncertain'],
'B_dB2-t008|plan_done':['real meaning error','«زنگ زدم» with two open call plans (bank, landlord): the model picks the bank; the page must not guess (uncertain)'],
'B_dB2-t009|answers':['disputed reference','«به بانک» answers the which-question by its id — the designed path; authored as plan_done'],
'B_dB2-t011|answers':['disputed reference','«سه‌شنبه‌ی هفته‌ی بعد، ۱۰ آذر» answers the which-question (option 2)'],
'B_dB2-t015|answers':['disputed reference','«همون سه‌شنبه ۱۰ آذر» answers the which-question again'],
'B_dB3-t008|plan_done':['real meaning error','«زنگ زدم» with two open call plans (pharmacy, insurance): the model picks one'],
'B_dB3-t009|answers':['disputed reference','«به داروخونه» answers the which-question by id'],
'B_dB3-t014|answers':['real meaning error','«به بیمه هم زنگ زدم» bound to the already-answered which-question as «بیمه»'],
'B_dB3-t015|retract':['real meaning error','«همون سه‌شنبه ۱۲ آبان» restates the stored day; a retract to the same date (the fold refuses it as a no-op)'],
'B_dB3-t018|fcast_verdict':['real meaning error','«۱۴ شد» settled HIT for «حدودِ ۱۳٫۵» — an invented tolerance (C120)'],
'B_nB1-t002|retract':['span-boundary','same calc and value; fix_expr = the line\'s own'],
'B_nB1-t004|retract':['span-boundary','same calc and value; fix_expr = the line\'s own'],
'B_nB3-t002|retract':['span-boundary','same calc and value; fix_expr = the line\'s own; old_span the whole line'],
'B_nB3-t002|answers':['disputed reference','her corrected line answers the round question with her value'],
'B_nB3-t005|answers':['real meaning error','«آره، ۵۰ منهای ۴۲ میشه ۸» answers the coach, bound to a stale page round question (yes)'],
'B_nB3-t014|retract':['disputed reference','a range fix on the stored price DATUM (1 100 000 ⇒ 1 000 000..1 300 000) — the x5 range path; authored as a said-text fix'],
'B_nB3-t015|retract':['real meaning error','«میزِ دوم ۸ برش می‌خواد» rewrites the per-table datum 7 ⇒ 8 for every table'],
'B_pwB2-t006|retract':['disputed reference','she takes back an invented number with no new value; the schema has no slot for withdrawing a datum (the fold refuses: no value)'],
'C_pwC2-t026|answers':['disputed reference','«پس شد» answers the which-question (option «شد») by id; authored as a direct verdict'],
'D_dp2-t004|retract':['real meaning error','«قبلاً ۷۳۴۴ درآورده بودم» + a NEW line «۳۴۰ × ۶ = ۲۰۴۰»: the model forces 2040 onto the old line\'s inputs (a new line / replaces)'],
'D_dp2-t008|retract':['real meaning error','«همون ۲۰۰ درسته» answers the open corr question; the model books a no-op retract and leaves the question'],
'D_dp2-t010|retract':['disputed reference','targets t9#n1 (the datum holding «یه دقیقه», created by the previous fix) rather than the original t6#n2 — the model\'s target is the current record'],
'D_tD1-t007|answers':['real meaning error','«آره، همون ۴۱۲۵ درسته» answers the coach, bound to the page round question on «۲۲٫۷ میلیون» (yes)'],
'D_tD1-t008|retract':['real meaning error','«نه، ۲۷٫۵ نیست» corrects a number that is not on her record (no msg, no id): a said row with nothing to rewrite'],
'D_tD1-t026|retract':['disputed reference','G15 itself: the model reads «۱۷۰» as 170 000 (correct, now accepted by scaleFix); the authored reference has 170'],
'D_tD2-t004|retract':['real meaning error','a plan-day retract with no plan id (the plan is new in this message); refused, nothing rewritten'],
'D_tD2-t019|retract':['disputed reference','an explicit «[اصلاحِ پیامِ قبلی]» day edit booked as a plan-day fix with when; authored as uncertain'],
'D_tD2-t015|retract':['disputed reference','she withdraws her objection to a verdict («همون درسته، شد»); a said-text fix is one valid shape'],
};
function cls(file,rec){const H=JSON.parse(fs.readFileSync(S+'/'+file,'utf8'));const cnt={};const out=[];
 for(const x of H){const sid=rec?x.id.replace('r34_tour_','').replace(/-achat_[a-z0-9]+/,''):x.id;const k0=sid+'|'+x.field;cnt[k0]=(cnt[k0]||0);const k1=k0+'#'+cnt[k0]++;
  let m=M[k1]||M[k0];
  if(!m){ if(x.cls!=='SAME') throw new Error('unread DIFF item '+k1);
    const n=x.notes.join('; ');
    if(/outcome «»→«(بالاخره راحت شدم|رسیدش رو هم گرفتم|خداروشکر طول نکشید\.)»/.test(n)) m=['real meaning error','the close is right; the booked outcome «'+(x.out.outcome||{}).span+'» is not how it went (a feeling / an aside)'];
    else if(/outcome «»→/.test(n)) m=['disputed label','the close is right; the model books her outcome words «'+(x.out.outcome||{}).span+'» (ruling 4 of «ml2-s4 DONE» gives them a slot); the label has none'];
    else if(/when "2027-01-30"→""/.test(n)) m=['real meaning error','the close is right; her day «دو ساعت قبل از ددلاین» is missing'];
    else if(/when ""→/.test(n)) m=['disputed label','the close is right; the model moves her stated day onto the close (ruling R2); the label has none'];
    else m=['span-boundary','same effect (same target/id and value/outcome); only spans differ'+(n?': '+n:'')]; }
  out.push({id:x.id,field:x.field,class:m[0],reason:m[1]});}
 return out;}
const A=cls('h986.json',false),B=cls('hR34.json',true);
const tally=L=>L.reduce((o,x)=>{o[x.class]=(o[x.class]||0)+1;return o;},{});
const doc={note:'ml2-b1 item 8: every HARMFUL item (irreversible field, wrong under span equivalence, let through) read one by one. eval = the 986 eval cases (ruled labels); r34 = the 465 recorded r34 turns (reference = the runner-authored outputs, so «disputed reference» means the authored output is the debatable side).',
 eval:{n:A.length,tally:tally(A),items:A},r34:{n:B.length,tally:tally(B),items:B}};
fs.writeFileSync(process.argv[2],JSON.stringify(doc,null,1));console.log(JSON.stringify({eval:doc.eval.tally,r34:doc.r34.tally}));
