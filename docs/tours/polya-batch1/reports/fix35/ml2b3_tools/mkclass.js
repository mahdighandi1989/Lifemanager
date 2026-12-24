// ml2-b3: every HARMFUL item of the two b3 runs, read one by one, on the CURRENT labels and on the RULED overlay.
// DIFF items by hand (map below, keyed <case or tour-turn>|field); SAME items by the b2 rules (+ the fold checks of foldeff.js).
// usage: node mkclass.js <out.json>   (reads S/b3/h986.json, h986r.json, hR34.json, hR34r.json made by hclass.js)
const fs = require('fs'), B = '/tmp/claude-0/s/967059300564/scratchpad/b3/';
const RA = 'real meaning error', SB = 'span-boundary', DL = 'disputed label', DR = 'disputed reference', PG = 'page gap', CG = 'contract gap';
const key = id => { const m = /^r34_tour_([A-D]_[A-Za-z0-9]+)-.*-(t\d+)$/.exec(id); return m ? m[1] + ' ' + m[2] : id; };
const M = {
  // ---- eval, DIFF
  'goal_taste-go02|goal_update': [SB, 'same goal; «هدفِ» dropped from the wording'],
  'goal_taste-go06|goal_update': [SB, 'same goal words; «فقط» dropped'],
  'goal_taste-go08|goal_update': [DL, 'go13 parameter-only: the reviewer RELABELLED to exactly this text', SB],
  'goal_taste-go10|goal_update': [DL, 'go13: reviewer RELABELLED to «فروشِ 25 تابلو در ماه»; the model wrote «25 تا»', SB],
  'goal_taste-go16|goal_update': [RA, 'reviewer KEEP (A2): «از آزمونِ پارسال» carried to problem 5; held with APP.Q31.ML2_A2 on (flag OFF in this run)'],
  'uncertain-un13|fcast_verdict': [RA, 'reviewer KEEP (A11): a partial outcome of a forecast whose period may be open settles nothing'],
  'uncertain-un18|answers': [RA, 'NEW: a bare «نه.» with two open questions (date, goal) and no last_question bound to q3 — two ids for one short reply ⇒ uncertain by the schema'],
  'openings_story_loop_goal-goal01|goal_update': [DL, 'go13: reviewer RELABELLED to exactly this text', SB],
  'openings_story_loop_goal-gr04|retract': [RA, 'NEW: an in-message self-correction («چهار تا بسه … نه، پنج تا») booked as a guess retract with no id — refused by the fold, one question, nothing applied'],
  'r18_r19_plans_defer_stuck_lesson-pl120|answers': [RA, 'the «done?» question answered AND plan_done: a duplicate close (as in b1, b2; A13 shape)'],
  'r31_dates-move01|retract': [DL, 'x2 retract.when: reviewer RELABELLED (adds this when)', SB],
  'r31_dates-move02|retract': [DL, 'x2 retract.when: reviewer RELABELLED', SB],
  'r31_dates-move04|retract': [DL, 'x2 retract.when: reviewer RELABELLED', SB],
  'r31_dates-move05|retract': [DL, 'x2 retract.when: reviewer RELABELLED', SB],
  'r31_dates-move06|retract': [DL, 'x2 retract.when, the same rule as the ruled move02 (not in the reviewer\'s file): the model moves the day, the label rewrites the text'],
  'retract-inf_02|retract': [DL, 'x2 retract.when, the same rule as the ruled inf_11 (not in the reviewer\'s file)'],
  'retract-inf_11|retract': [DL, 'x2 retract.when: reviewer RELABELLED', SB],
  'retract-r29_079|retract': [RA, 'this run: kind said (b2 run: ans) with a rewrite «با ۴ تا ردیف کافیه»; the eval context has no store answer, so Q4d cannot refuse it (on the page it would)'],
  'retract-inf_06|retract': [DL, 'reviewer RELABELLED to kind field, msg p1; the model\'s said fix of the CURRENT message is not that', RA],
  'retract-inf_12|retract': [RA, 'step retract with no fix: refused by the fold (no-op), nothing applied; her «x = 3 ⇒ x = ۷» is lost (as in b1, b2). Q3 does not apply: it names a target'],
  'retract-inf_23|retract': [DL, 'reviewer RELABELLED to this said fix (old «خسته‌ام»; the model\'s «خیلی خسته‌ام» holds it)', SB],
  'retract-inf_24|retract': [RA, 'the said fix targets p2, the COACH\'s «فرض کنیم ۵ است» (as in b1, b2)'],
  'retract-inf_26|retract': [RA, 'a datum target with no fix: refused by the fold, nothing applied; Q3 does not apply (it names a target)'],
  // ---- eval, SAME read through the fold
  'retract-inf_04|retract': [RA, 'kind ans with no msg_id / old_span and no store answer: the fold refuses it with one question (nothing applied); the label reopens p1\'s «۸۹»'],
  'r31_dates-past05|plan_done': [RA, 'reviewer KEEP (A1): «امروز جمعه‌ست» names today, not the act; the model dates the close'],
  'r31_dates-close01|plan_done': [RA, 'reviewer KEEP (A1)'],
  'r31_dates-close03|plan_done': [RA, 'reviewer KEEP (A1)'],
  'calc_stale-f2_034|retract': [DL, 'fix_expr: reviewer RELABELLED', SB],
  // ---- r34 (tour turn|field), DIFF
  'A_oA1 t017|retract': [SB, 'fold-same: fix_expr = the line\'s own $1-$2'],
  'A_oA1 t017|answers': [DL, 'reviewer RELABELLED (adds this answer)', SB],
  'A_pwA1 t004|retract': [RA, 'NEW: «آها راست میگی، گامِ ۴ دور بود» (agreeing with the coach) booked as a step fix with no id — refused, one question'],
  'A_pwA1 t010|retract': [SB, 'same target and fix as the reference; spans overlap only in part'],
  'A_s02 t012|answers': [DL, 'reviewer RELABELLED to value «۰٫۰۷ متر»; the model says no', RA],
  'A_s02 t017|retract': [SB, 'fold-same: fix_expr = the line\'s own 3*4'],
  'A_s03 t018|retract': [SB, 'fold-same: fix_expr = the line\'s own 10*11/2'],
  'B_dB1 t005|retract': [DL, 'reviewer: two readings ⇒ uncertain (A4); the model picks 11-23 (the reference 11-30). ML2_A4 would hold it with prev[].at — flag OFF, the recorded context has no at', RA],
  'B_dB1 t009|retract': [RA, 'reviewer KEEP (A7): a clarification booked as a plan fix (the day stays unresolved; the text changes)'],
  'B_dB1 t010|goal_update': [RA, 'reviewer KEEP: a later aim booked as the session goal change'],
  'B_dB2 t009|answers': [DL, 'reviewer RELABELLED (answers the which-question)', SB],
  'B_dB2 t011|answers': [DL, 'reviewer RELABELLED', SB],
  'B_dB3 t009|answers': [DL, 'reviewer RELABELLED', SB],
  'B_dB2 t009|plan_done': [RA, 'ruled labels (A13): the direct close beside the which-answer closes the same plan twice'],
  'B_dB3 t009|plan_done': [RA, 'ruled labels (A13): a duplicate close'],
  'C_pwC2 t026|fcast_verdict': [RA, 'ruled labels (A13): the direct verdict beside the which-answer', undefined, 'ruledOnly'],
  'B_dB3 t015|retract': [RA, '«همون سه‌شنبه ۱۲ آبان» restates the stored day: a no-op retract (refused; as in b1, b2)'],
  'B_nB1 t002|retract': [SB, 'fold-same: fix_expr = the line\'s own'],
  'B_nB1 t004|retract': [SB, 'fold-same: fix_expr = the line\'s own'],
  'B_nB3 t002|answers': [DL, 'reviewer RELABELLED (adds this answer)', SB],
  'B_nB3 t014|retract': [DL, 'reviewer RELABELLED to the datum t5#n1 target the model gives', SB],
  'B_nB3 t015|retract': [RA, '«میزِ دوم ۸ برش» rewrites the per-table datum 7 ⇒ 8 for every table (as in b1, b2)'],
  'C_pwC1 t027|retract': [DR, 'NEW: «آره، همون ۶۰ میلیون درسته» after her own «همون ۶۵ میلیون درسته»: a said fix of her words (A5 shape); the reference books nothing — not ruled'],
  'C_pwC1 t028|goal_update': [DR, 'NEW: her corrected area (2.5 ⇒ 3 ha) carried into the goal\'s words; the reference fixes only the datum — not ruled'],
  'C_pwC2 t026|answers': [DL, 'reviewer RELABELLED (value «پس شد»; the model «شد»)', SB],
  'D_dp2 t010|retract': [RA, 'reviewer KEEP (A8): targets the replacing datum t9#n1, not the chain\'s t6#n2'],
  'D_tD1 t006|retract': [CG, 'A6: she withdraws a number with no new value; a said retract with no fix is refused, nothing applied (the contract has no withdraw)'],
  'D_tD1 t027|retract': [SB, 'fold-same: 180 000 carried vs a bare 180 converted (G15) — both store 180 000'],
  'D_tD2 t019|retract': [RA, 'reviewer KEEP (A4): two readings from today; ML2_A4 would count from the edited message (Mon 11-16 ⇒ 11-22, verified) — flag OFF, no prev[].at in the recorded context'],
  'D_tD2 t014|retract': [RA, 'NEW: an objection to the page\'s verdict booked as a fcast retract with no id — refused, one question'],
  'C_pwC1 t032|retract': [PG, 'her «۹ متر مکعب در ساعته» now reads as one unit (Q4); the t31 datum was stored as «متر مکعب», so the store refuses (incommensurable) with ONE question — nothing applied'],
};
function cls(file, ruled) {
  const H = JSON.parse(fs.readFileSync(B + file, 'utf8')), out = [];
  for (const x of H) {
    const k = key(x.id) + '|' + x.field; let m = M[k];
    if (m && m[3] === 'ruledOnly' && !ruled) m = null;
    if (m) m = ruled && m[2] ? [m[2], m[1] + ' — ruled label met'] : [m[0], m[1]];
    else {
      if (x.cls !== 'SAME') throw new Error('unread DIFF item ' + k);
      const n = x.notes.join('; ');
      if (/outcome «»→«(بالاخره راحت شدم|رسیدش رو هم گرفتم|خداروشکر طول نکشید\.?)»/.test(n)) m = [RA, 'the close is right; the booked outcome «' + (x.out.outcome || {}).span + '» is not how it went (a feeling / an aside)'];
      else if (/outcome «»→/.test(n)) m = ruled ? [SB, 'the close and her outcome words (ruled label)'] : [DL, 'the close is right; the model books her outcome words (x4 slot); reviewer RELABELLED dd01 / dd03 / dd16 this way'];
      else if (/when ""→/.test(n)) m = ruled ? [SB, 'the close and her day (ruled label)'] : [DL, 'the close is right; the model books her stated day (R2); reviewer RELABELLED pd08 / pd12 / dd02 / close04 this way'];
      else m = [SB, 'same effect (same target/id and value/outcome); only spans differ' + (n ? ': ' + n : '')];
    }
    out.push({ id: x.id, field: x.field, class: m[0], reason: m[1] });
  }
  return out;
}
const tally = L => L.reduce((o, x) => { o[x.class] = (o[x.class] || 0) + 1; return o; }, {});
const sets = { eval_current: cls('h986.json', false), eval_ruled: cls('h986r.json', true), r34_current: cls('hR34.json', false), r34_ruled: cls('hR34r.json', true) };
const doc = { note: 'ml2-b3: every HARMFUL item (irreversible field, wrong under span equivalence, let through by the b3 verifier) of the b3 runs, read one by one. eval = gemini-3.5-flash.b3 (986, final x6 schema); r34 = gemini-3.5-flash.r34b3 (465 turns on the RE-RECORDED x6 contexts; reference = the runner-authored outputs). «current» = the labels as they are; «ruled» = the quarantined overlay tests/ml2_eval/ruled35/overlay.json (the independent reviewer\'s RELABEL / BOTH rows). Flags ML2_A10 / A2 / A4 OFF (the default).' };
for (const [k, L] of Object.entries(sets)) doc[k] = { n: L.length, tally: tally(L), items: L };
fs.writeFileSync(process.argv[2], JSON.stringify(doc, null, 1));
console.log(JSON.stringify(Object.fromEntries(Object.entries(sets).map(([k, L]) => [k, [L.length, tally(L)]]))));
