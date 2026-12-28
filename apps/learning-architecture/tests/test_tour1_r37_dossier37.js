// Pólya tour batch 1, rebuild37 · dossier37 — replay suite of the family «📜 dossier rows, labels, binding of records to problem/tool, 🧭 stage bar».
//  The page really runs over the recorded round-36 turns (frozen fixtures tests/fixtures/r37_dossier37, packed by r37_dossier37_pack.js; the same
//  tour1_r31_fullreplay.replayRun with LLA_FX_DIR). The model is recorded; nothing here calls it.
//  Every check is one of:
//    I  — an inventoried defect instance (id · sid · p): the expected page behaviour comes from the finding's stated need, not from today's output;
//    L  — a look-alike turn that passes today and must keep passing;
//    F  — the flag side: Q31.RB37_DOSSIER37_OLD set ⇒ the old (defective) behaviour comes back.
//  Red-first: on the base build (LLA_FILE=<base build>) the I checks fail and the L checks pass.
//  Output: per check PASS/FAIL, then «instances defective: n / N · look-alikes broken: m / M · flag sides failing: k / K».
//  ONLY=s25,oA1 (case tags) · JOBS=2 (parallel replays) · LLA_FILE = another build.
const path = require('path');
process.env.LLA_FX_DIR = process.env.LLA_FX_DIR || path.join(__dirname, 'fixtures', 'r37_dossier37');
const { chromium } = require('./lla_boot.js');
const { replayRun } = require('./tour1_r31_fullreplay.js');
const OLD = ['RB37_DOSSIER37_OLD'];

/* facts read from the page at the end of a replay (read-only) */
const FACTS = () => {
  const s = APP.ASSIST.cur() || {}, C = s.coach || {}, o = {};
  const live = (APP.liveAll ? APP.liveAll() : []).map(r => ({ id: r.p.id, t: String(r.p.title || '') }));
  o.live = live.map(r => r.t);
  o.dos = {}; o.vis = {}; o.dmv = {};
  live.forEach(r => { try { o.dos[r.t] = (APP.dossier(r.id).events || []).map(e => [e.k, e.title || '', (e.lines || []).join(' ¦ ')].join(' | ')); } catch (e) { o.dos[r.t] = ['ERR ' + e]; }
    try { APP.go('dossier', r.id); const m = document.getElementById('main'); o.vis[r.t] = m ? m.innerText : ''; o.dmv[r.t] = m ? m.querySelectorAll('.lp-dmv').length : 0; o.dmvL = (o.dmvL || '') + (m ? [...m.querySelectorAll('.lp-dmv')].map(x => x.textContent).join(' ¦ ') : ''); } catch (e) { o.vis[r.t] = 'ERR ' + e; } });
  try { o.dos.__sess = (APP.dossier(s.id).events || []).map(e => [e.k, e.title || '', (e.lines || []).join(' ¦ ')].join(' | ')); } catch (e) { o.dos.__sess = []; }
  o.sys = (s.msgs || []).filter(m => m.role === 'sys').map(m => String(m.text || ''));
  try { o.pend = (s.plans || []).filter(q => q && q.when === 'next-session' && q.whenPend && /^\d{4}-\d\d-\d\d$/.test(String(q.whenPend.date || '')) && !q.done).map(q => [String(q.text || ''), APP.fdate(q.whenPend.date)]); } catch (e) { o.pend = []; }
  try { o.probs = APP.STORY.probs26(s).map(x => x.kind + ':' + x.id + ':' + x.title); } catch (e) { o.probs = ['ERR ' + e]; }
  try { o.focus = APP.STORY.focus26(s); } catch (e) { }
  try { const id = APP.ROUTE.openId(s); o.open = id === s.id ? 'sess' : id ? 'live:' + ((live.filter(r => r.id === id)[0] || {}).t || id) : ''; } catch (e) { o.open = 'ERR ' + e; }
  try { const M = APP.ROUTE.model(s.id); o.sessDest = M ? String(M.dest || '') : ''; o.sessTitle = M ? String(M.title || '') : ''; } catch (e) { o.sessDest = 'ERR ' + e; }
  return o;
};

const has = (L, re) => (L || []).some(x => re.test(x));
const pick = (L, re) => (L || []).filter(x => re.test(x));
const J = (x) => JSON.stringify(x).slice(0, 600);
const PIVOT = (prompts, frag) => prompts.filter(u => u.split('# نوبتِ تازه').pop().indexOf(frag) >= 0);

/* CASES: [tag, fixture, upto, q31, checks(F, prompts) ⇒ [[kind, id, ok, detail], …]] */
const CASES = [];
const add = (tag, fx, upto, q31, fn, patch) => CASES.push({ tag, fx, upto, q31, fn, patch });
/* dossier37b: the recorded reply of one turn, with the fields the coordinator's rulings add (as the coach would send them under the new contract text).
   P = [{ m: piece of her message, cs: (o, U) ⇒ fields merged into coach_state (U = the prompt of that turn, to read the ids it showed) , fix: (o, U) ⇒ other edits }] */
const idOf = (U, word) => { const re = /«([^»]*)»[^«\n]{0,80}?(?:→ view=e_prob arg=(pb_l_[a-z0-9]+)|\[prob: ([^\]]+)\])/g; let m; while ((m = re.exec(U))) if (m[1].indexOf(word) >= 0) return m[2] || m[3]; return null; };
const patcher = (P, log) => (payload, at, t) => { if (t == null) return null; const U = String(payload.user || ''), tail = U.split('# نوبتِ تازه').pop();
  for (const p of P) { if (tail.indexOf(p.m) < 0) continue; const o = JSON.parse(t); o.actions = o.actions || []; if (!o.actions.some(x => x.do === 'coach_state')) o.actions.push({ do: 'coach_state' });
    o.actions.forEach(x => { if (x.do === 'coach_state' && p.cs) Object.assign(x, p.cs(o, U)); }); if (p.fix) p.fix(o, U); if (log) log.push([p.m.slice(0, 24), JSON.stringify(o.actions.filter(x => x.do === 'coach_state')).slice(0, 300)]); return JSON.stringify(o); }
  return null; };

// ===== C31-45 (C s25 p18–p22, blocking): her system question «این الگویی که موقعِ بازنگری ساختم … ثبته؟ کجا می‌بینمش؟» became chat problem «۳)» and the focus
//       although the coach's verified prob named the existing pattern problem =====
add('s25', 'C_s25', 130, [], (F, P) => { const next = PIVOT(P, 'سه تا حسابِ دیگه برای نوه'); return [
  ['I', 'C31-45 s25 p18', !has(F.probs, /این الگویی/), 'probs: ' + J(F.probs)],
  ['I', 'C31-45 s25 p19 prompt', next.length > 0 && !/«این الگویی که موقعِ بازنگری[^\n]{0,120}⟵ کانون/.test(next[0]), 'next prompt has the system question as focus: ' + J((next[0] || '').match(/مسئله‌های این گفت‌وگو[^\n]{0,400}/))],
  ['L', 'C31-45 look-alike: both registered problems stay', F.probs.filter(x => /^live:/.test(x)).length === 2, J(F.probs)],
  ['L', 'C31-45 look-alike: the prompt still lists the registered problems with their prob ids', next.length > 0 && /\[prob: pb_l_/.test(next[0]) || P.some(u => /\[prob: pb_l_/.test(u)), ''],
  ['L', 'C31-45 look-alike: the pattern problem keeps its statement row', has(dosOf(F, '1·2·3'), /^stmt/), '']]; });
add('s25_OLD', 'C_s25', 130, OLD, (F) => [['F', 'C31-45 flag: the chat problem stays', has(F.probs, /این الگویی/), J(F.probs)]]);

// ===== A34-28 (A oA1 p16–p17, S2): prob c:0 (the handshake chat problem the prompt listed) was resolved to the job problem; the handshake check
//       «نفرِ دوم ۱ دست … = ۶۶» was filed in the job 📜 =====
const JOB = 'پیشنهادِ کار', HS = 'دست‌دادن', MEET = 'جلسه';
/* the dossier (of a live problem) that has a row matching re and none matching not */
const dosBy = (F, re, not) => { const k = Object.keys(F.dos).filter(t => t !== '__sess' && F.dos[t].some(l => re.test(l)) && !(not && F.dos[t].some(l => /^stmt/.test(l) && not.test(l))))[0]; return k ? F.dos[k] : []; };
const dosOf = (F, w) => { const k = Object.keys(F.dos).filter(t => t.indexOf(w) >= 0)[0]; return k ? F.dos[k] : []; };
add('oA1', 'A_oA1', 999, [], (F) => [
  ['I', 'A34-28 oA1 p17 (check in job 📜)', !has(dosOf(F, JOB), /نفرِ دوم ۱ دست/), J(pick(dosOf(F, JOB), /نفرِ دوم ۱ دست/).map(x => x.slice(0, 80)))],
  ['I', 'A34-28 oA1 p16 (handshake calc in job 📜)', !has(dosOf(F, JOB), /۱۲ × ۱۱ ÷ ۲ = ۶۶/), J(pick(dosOf(F, JOB), /۶۶/).map(x => x.slice(0, 80)))],
  ['I', 'A34-28 oA1 (meeting correction in handshake 📜)', !has(dosOf(F, HS), /۴۵ − ۳۰ = ۲۵/), J(pick(dosOf(F, HS), /۴۵ − ۳۰/).map(x => x.slice(0, 80)))],
  ['I', 'A34-8 oA1 (📜 plan row «موعد: جلسهٔ بعد»)', !Object.keys(F.dos).some(k => has(F.dos[k], /موعد: جلسهٔ بعد/)), J(Object.keys(F.dos).map(k => pick(F.dos[k], /جلسهٔ بعد/).length))],
  ['L', 'A34-28 look-alike: the job 📜 keeps its own data', has(dosOf(F, JOB), /۶ هزار کاربرِ فعال/), J(dosOf(F, JOB).slice(0, 4).map(x => x.slice(0, 60)))],
  ['L', 'A34-28 look-alike: the handshake 📜 keeps its statement', has(dosOf(F, HS), /مهمونیِ ۱۲ نفره/), J(dosOf(F, HS).slice(0, 2).map(x => x.slice(0, 60)))],
  ['L', 'A34-28 look-alike: the meeting 📜 keeps its statement', has(dosOf(F, MEET), /۴۵ دقیقه/), ''],
  ['L', 'A34-28 look-alike: the job 📜 keeps its plan «تا پنج‌شنبه باید جواب بدم»', has(dosOf(F, JOB), /تا پنج‌شنبه باید جواب بدم/), ''],
  /* p16 is ONE message with her job decision and the handshake calc; the coach reported prob c:0 (handshake) for it. The page files a message under one problem,
     so the decision sentence follows the calc into the handshake 📜 (base: the calc followed the decision into the job 📜). Recorded, not hidden: CHANGED, needs a
     per-item prob in the contract (ruling request in the hand-back). */
  ['C', 'A34-28 oA1 p16 mixed message (her job decision sentence now inside the handshake row)', !has(dosOf(F, HS), /^cres[^\n]*گزینهٔ رفتن ضعیف شد/), '']]);
add('oA1_OLD', 'A_oA1', 999, OLD, (F) => [['F', 'A34-28 flag: the check is back in the job 📜', has(dosOf(F, JOB), /نفرِ دوم ۱ دست/), '']]);

// ===== A36-2 (s01 p19, s03 p19, s06 p15, s09 p16/p30): correction rows label her calculation «شرط به حرفِ خودت» and cut values («میلیون.» ⇐ «هزار.») =====
add('s01', 'A_s01', 999, [], (F) => [
  ['I', 'A36-2 s01 p19 (cut value)', !has(F.sys, /«میلیون\.?» \(اصلاح شد ⇐ «هزار\.?»\)/), J(pick(F.sys, /۲۱۶/).map(x => x.slice(0, 300)))],
  /* dossier37d F37-1 (FILTER37, A_s01 r31 t243 «آهان، ۲۱۶ میلیون، هزار رو اشتباه نوشتم»): the pair of her record is grown at the change — «۲۱۶ میلیون» ⇐ «۲۱۶ هزار», never «۱۸ میلیون» (the first «میلیون») */
  ['I', 'F37-1 s01 t243 (record pair grown at the change)', has(F.sys, /ثبتِ «از گفت‌وگو»: «۲۱۶ میلیون» \(اصلاح شد ⇐ «۲۱۶ هزار»\)/) && !has(F.sys, /«۱۸ میلیون» \(اصلاح شد ⇐ «۲۱۶ هزار»\)/), J(pick(F.sys, /اصلاح شد ⇐ «۲۱۶ هزار»/).map(x => x.slice(0, 300)))],
  ['I', 'A36-2 s01 p19 (label)', !has(F.sys, /شرط به حرفِ خودت: «۲۱۶ میلیون»/) && has(F.sys, /حسابِ تو: «۲۱۶ میلیون»/), J(pick(F.sys, /۲۱۶ میلیون/).map(x => x.slice(0, 200)))],
  ['L', 'A36-2 look-alike s01 p68: a data correction keeps «داده به حرفِ خودت»', has(F.sys, /داده به حرفِ خودت: «۲ میلیون و ۴۰۰» \(اصلاح شد ⇐ «۲ میلیون و ۷۰۰»\)/), ''],
  ['L', 'look-alike s01 p71: «۱۹ میلیون» data correction', has(F.sys, /داده به حرفِ خودت: «۱۹ میلیون» \(اصلاح شد ⇐ «۱۸ میلیون و ۵۰۰»\)/), ''],
  ['L', 'look-alike s01 p65: «۲ میلیون و ۷۰۰» correction of her calc line (⟳ کهنه with the whole quantity)', has(F.sys, /«۲ میلیون و ۴۰۰» اصلاح شد \(⇒ «۲ میلیون و ۷۰۰»\)/), ''],
  ['L', 'look-alike s01: landed 📜 correction heads keep «(اصلاح شد ⇐ …)»', allL(F).length >= 2, J(allL(F).length)],
  /* dossier37e look-alike: a head that is already a whole quantity on both sides stays exactly as it was */
  ['L', 'look-alike s01 (dossier37e): whole 📜 heads stay whole', Object.keys(F.dos).some(k => F.dos[k].some(l => /^retract \| [^|]* \| «[^«»]*[۰-۹][^«»]*» \(اصلاح شد ⇐ «[^«»]*[۰-۹][^«»]*»\)( ¦|$)/.test(l))), ''],
  ['L', 'look-alike s01: dated 📜 plan rows keep «موعد: <day>»', Object.keys(F.dos).some(k => has(F.dos[k], /موعد: [۰-۹]+ /)), '']]);
add('s03', 'A_s03', 999, [], (F) => [
  ['I', 'A36-2 s03 p19 (label)', !has(F.sys, /شرط به حرفِ خودت: «۵۵»/) && has(F.sys, /حسابِ تو: «۵۵» \(اصلاح شد ⇐ «۵۰»\)/), J(pick(F.sys, /«۵۵»/).map(x => x.slice(0, 200)))],
  ['I', 'A34-8 s03 (📜 plan row «موعد: جلسهٔ بعد»)', !Object.keys(F.dos).some(k => has(F.dos[k], /موعد: جلسهٔ بعد/)), ''],
  ['L', 'A36-2 look-alike s03 p23: «داده به حرفِ خودت: «۴۹»»', has(F.sys, /داده به حرفِ خودت: «۴۹» \(اصلاح شد ⇐ «۴۸»\)/), ''],
  ['L', 'look-alike s03: dated 📜 plan row «موعد: ۱ اردیبهشت ۱۴۰۶»', Object.keys(F.dos).some(k => has(F.dos[k], /موعد: ۱ اردیبهشت ۱۴۰۶/)), '']]);
add('s03_OLD', 'A_s03', 999, OLD, (F) => [['F', 'A36-2 flag: «شرط به حرفِ خودت: «۵۵»» back', has(F.sys, /شرط به حرفِ خودت: «۵۵»/), '']]);
add('s06', 'A_s06', 999, [], (F) => [
  ['I', 'A36-2 s06 p15 (label of her count)', !has(F.sys, /شرط به حرفِ خودت/), J(pick(F.sys, /به حرفِ خودت/).map(x => x.slice(0, 220)))],
  /* merge37 (INTERACTION with engine37 A36-4): p15's take-back of the pending ❓ no longer lands «۷ ⇐ ۸»; the pair that lands is p16's «۸» — the look-alike is the pair, whole, either way */
  /* dossier37d (FILTER37 ruling 3): the exact pair, not any mix of the two digits */
  ['L', 'look-alike s06: the corrected pair stays whole («۷» ⇐ «۸» or «۸» ⇐ «۷»)', has(F.sys, /«۷» \(اصلاح شد ⇐ «۸»\)|«۸» \(اصلاح شد ⇐ «۷»\)/), '']]);
add('s09', 'A_s09', 999, [], (F) => [
  ['I', 'A36-2 s09 p16/p30 (label of her result)', !has(F.sys, /شرط به حرفِ خودت/), J(pick(F.sys, /به حرفِ خودت/).map(x => x.slice(0, 220)))],
  ['I', 'A36-2 s09 p30 (cut «۸ میلیون ⇐ ۷ میلیون» for ۸٬۶۸ ⇐ ۷٬۶۸)', !has(F.sys, /«۷ میلیون» \(اصلاح شد ⇐ «۸ میلیون»\)/), J(pick(F.sys, /۷ میلیون/).map(x => x.slice(0, 220)))],
  ['I', 'A35-1 s09 (📜 head «اصلاح شد» for a pending correction)', !Object.keys(F.dos).some(k => F.dos[k].some(l => /^retract/.test(l) && /\(اصلاح شد ⇐[^¦]*¦ پرسشِ صفحه \(چیزی عوض نشد/.test(l))), ''],
  ['I', 'A34-8 s09 (📜 plan row «موعد: جلسهٔ بعد»)', !Object.keys(F.dos).some(k => has(F.dos[k], /موعد: جلسهٔ بعد/)), ''],
  ['L', 'look-alike s09: data correction «۴۰۰ هزار» ⇐ «۳۸۰ هزار» keeps «داده به حرفِ خودت»', has(F.sys, /داده به حرفِ خودت: «۴۰۰ هزار» \(اصلاح شد ⇐ «۳۸۰ هزار»\)/), ''],
  ['L', 'look-alike s09: data correction «۳۳» ⇐ «۳۲»', has(F.sys, /داده به حرفِ خودت: «۳۳» \(اصلاح شد ⇐ «۳۲»\)/), '']]);

// ===== A35-1 (s02, s05, s08, s09, s03, pA2): 📜 correction rows head «… (اصلاح شد ⇐ …)» for a correction that was asked, refused or changed nothing =====
const notLanded = (L) => (L || []).filter(l => /^retract/.test(l) && /\(اصلاح شد ⇐/.test(l.split(' ¦ ')[0]) && /¦ (?:پرسشِ صفحه \(چیزی عوض نشد|صفحه نپذیرفت|چیزی عوض نشد)/.test(l));
const landed = (L) => (L || []).filter(l => /^retract/.test(l) && /\(اصلاح شد ⇐/.test(l.split(' ¦ ')[0]) && !/¦ (?:پرسشِ صفحه \(چیزی عوض نشد|صفحه نپذیرفت|چیزی عوض نشد)/.test(l));
const allNL = (F) => [].concat.apply([], Object.keys(F.dos).map(k => notLanded(F.dos[k])));
const allL = (F) => [].concat.apply([], Object.keys(F.dos).map(k => landed(F.dos[k])));
add('s02', 'A_s02', 999, [], (F) => [
  ['I', 'A35-1 s02 (heads of not-landed corrections)', allNL(F).length === 0, J(allNL(F).map(x => x.slice(0, 160)))],
  ['I', 'A34-8 s02 (📜 plan row «موعد: جلسهٔ بعد»)', !Object.keys(F.dos).some(k => has(F.dos[k], /موعد: جلسهٔ بعد/)), ''],
  ['L', 'A35-1 look-alike s02: landed corrections keep «(اصلاح شد ⇐ …)»', allL(F).length >= 3, J(allL(F).length)]]);
add('s02_OLD', 'A_s02', 999, OLD, (F) => [['F', 'A35-1 flag: the «اصلاح شد» heads are back', allNL(F).length > 0, '']]);
add('pA2', 'A_pA2', 999, [], (F) => [['I', 'A35-1 pA2 («۱۸۷٫۵» asked)', allNL(F).length === 0, J(allNL(F).map(x => x.slice(0, 160)))], ['L', 'look-alike pA2: landed «۱۸۰ جفت»', allL(F).some(x => /۱۸۰ جفت/.test(x)), '']]);
add('s05', 'A_s05', 999, [], (F) => [['I', 'A35-1 s05', allNL(F).length === 0, J(allNL(F).map(x => x.slice(0, 160)))], ['L', 'look-alike s05: a landed correction head', allL(F).length >= 1, '']]);
add('s08', 'A_s08', 999, [], (F) => [['I', 'A35-1 s08', allNL(F).length === 0, J(allNL(F).map(x => x.slice(0, 160)))],
  /* A34-15 (s08 p11–p15): her side calcs (۷ + ۱۱, pitchers) filed under the «۵ و ۹» problem — no prob was reported for those messages (model-missed); kept as an instance */
  ['I', 'A34-15 s08 (side calcs under «۵ و ۹»)', !has(dosOf(F, '۵ و ۹'), /^ccalc[^\n]*(?:۷ \+ ۱۱|پارچِ ۱۱|۷ × ۲ = ۱۴)/), J(pick(dosOf(F, '۵ و ۹'), /^ccalc/).length)],
  ['L', 'look-alike s08: the «۵ و ۹» 📜 keeps its own solution and check', has(dosOf(F, '۵ و ۹'), /^verdict/) && has(dosOf(F, '۵ و ۹'), /^stmt/), '']]);

// ===== B32·D13 (B s11, s14, aB2, bp1, nB1, nB2, nB3, oB1): «↪ این سطر مالِ مسئلهٔ «…» است» under her own rows, tens of times =====
const VIS = /↪ (?:این سطر|گامِ \S+) مالِ مسئلهٔ «/g;
const visN = (F) => Object.keys(F.vis).reduce((n, k) => n + ((String(F.vis[k]).match(VIS) || []).length), 0);
const dmvN = (F) => Object.keys(F.dmv).reduce((n, k) => n + (F.dmv[k] || 0), 0);
[['nB2', 'B_nB2'], ['nB1', 'B_nB1'], ['s14', 'B_s14'], ['aB2', 'B_aB2'], ['bp1', 'B_bp1'], ['s11', 'B_s11'], ['nB3', 'B_nB3'], ['oB1', 'B_oB1']].forEach(([tag, fx]) => add(tag, fx, 999, [], (F, P) => {
  const out = [['I', 'B32·D13 ' + tag + ' (visible move claims under own rows)', visN(F) === 0, 'visible: ' + visN(F)], ['L', 'B32·D13 look-alike ' + tag + ': the move offers still exist (folded) where she has ≥ 2 live problems', F.live.length < 2 || dmvN(F) > 0, 'live: ' + F.live.length + ' lp-dmv: ' + dmvN(F)]];
  if (tag === 'nB1') { const fl = dosBy(F, /سرامیک|کارتن/, /قفسه‌های آشپزخونه‌ی کافه\. دیوار ۳ متره/), sh = dosBy(F, /^stmt \| صورتِ مسئله \| قفسه‌های آشپزخونه/);
    out.push(['I', 'B28·D9 nB1 (the shelves «کارِ پیشینِ تو» ledger in the floor 📜)', !has(fl, /^cprior[^\n]*۵ تا ۶۰ تا/), J(pick(fl, /^cprior/).map(x => x.slice(0, 90)))]);
    out.push(['I', 'B28·D9 nB1 (the shelves statement as «کارِ تو» in the floor 📜)', !has(fl, /^chatwork[^\n]*قفسه‌های آشپزخونه‌ی کافه/), '']);
    out.push(['I', 'B32·D21 nB1 (🎯 «۲۲ کارتن بسه» has its own row in the floor 📜)', has(fl, /^fcast[^\n]*۲۲ کارتن/), J(pick(fl, /^fcast/).map(x => x.slice(0, 80)))]);
    out.push(['L', 'B28·D9 look-alike nB1: the shelves 📜 keeps its own ledger', has(sh, /^cprior[^\n]*۵ تا ۶۰ تا/), J(sh.slice(0, 3).map(x => x.slice(0, 60)))]); }
  if (tag === 'aB2') { const D0 = dosBy(F, /^stmt/); out.push(['L', 'look-alike aB2: each 📜 keeps its statement row', Object.keys(F.dos).filter(k => k !== '__sess').every(k => has(F.dos[k], /^stmt/)), '']); }
  out.push(['L', 'look-alike ' + tag + ': every live 📜 still has rows', Object.keys(F.dos).filter(k => k !== '__sess').every(k => F.dos[k].length > 0), '']);
  if (tag === 'bp1') out.push(['I', 'B29·D15 bp1 (the n²−1 dossier carries the bar of her opening sentence)', !Object.keys(F.vis).some(k => /🧭 «امروز تو تمرین‌های کتاب/.test(F.vis[k])), J(Object.keys(F.vis).map(k => (String(F.vis[k]).match(/🧭 «[^»]{0,40}/) || [''])[0]))]);
  if (tag === 'oB1') { out.push(['I', 'B34·D18 oB1 (move offers name the chat problem «اگه یه شب خوابم نبرد…»)', !/اگه یه شب خوابم نبرد/.test(F.dmvL || ''), J(((F.dmvL || '').match(/[^¦]*اگه یه شب خوابم نبرد[^¦]*/) || [''])[0])])
    /* B27·D14 (B oB1 p37): «او مسئله‌ای را نام برد …» for «این آخری توی کدوم مسئله نشست؟» (a question about the page, naming no problem) */
    const q = PIVOT(P, 'این آخری توی کدوم مسئله نشست');
    out.push(['I', 'B27·D14 oB1 p37 (prompt claims she named a problem)', q.length > 0 && !/او مسئله‌ای را نام برد/.test(q[0]), 'prompts: ' + q.length + ' ' + J((q[0] || '').match(/\*\*این نوبت:\*\*[^\n]{0,200}/))]);
    out.push(['L', 'B27·D14 look-alike: the coach still gets the page\'s word guess and may answer with prob', q.length > 0 && /حدسِ صفحه/.test(q[0]) && /"prob"/.test(q[0]), '']); }
  return out; }));
add('nB2_OLD', 'B_nB2', 999, OLD, (F) => [['F', 'B32·D13 flag: the visible column is back', visN(F) > 0, 'visible: ' + visN(F)]]);

// ===== B36·D8 (B oB1 p8): 🧭 «مقصد» = her opening meta-question «از اول بگو چیکار کنیم — ولی قبلش بگو: …», not her goal (model said:["u"] p2) =====
add('oB1p8', 'B_oB1', 10, [], (F) => [['I', 'B36·D8 oB1 p8 (route destination)', F.sessDest && !/از اول بگو|قبلش بگو|اگه وسط کار/.test(F.sessDest), 'dest: ' + F.sessDest],
  ['I', 'B36·D8 oB1 p8 (the destination names her goal)', /پنج روز|۶ بیدار|بیدار شم|مطالعه/.test(F.sessDest), 'dest: ' + F.sessDest],
  ['L', 'B36·D8 look-alike: the route title stays her problem', /روش پولیا|بیدار|مطالعه/.test(F.sessTitle), F.sessTitle]]);
add('oB1p8_OLD', 'B_oB1', 10, OLD, (F) => [['F', 'B36·D8 flag: the question sentence is back', /از اول بگو|قبلش بگو|اگه وسط کار/.test(F.sessDest), 'dest: ' + F.sessDest]]);
// ===== B36·D7 (B dB3 p4–p14): the «شما» register pass rewrote «تو» inside her quoted 🎯 text in the coach prompt =====
add('dB3', 'B_dB3', 999, [], (F, P) => { const fc = P.filter(u => /آزمونِ نمونه‌ی پنجشنبه ۱۲ تا/.test(u)); return [
  ['I', 'B36·D7 dB3 (her quoted 🎯 text re-registered)', fc.length > 0 && !fc.some(u => /«شما آزمونِ نمونه‌ی پنجشنبه/.test(u)), 'prompts with «شما آزمون…»: ' + fc.filter(u => /«شما آزمونِ نمونه‌ی پنجشنبه/.test(u)).length + ' / ' + fc.length],
  ['L', 'B36·D7 look-alike: page questions in the turn line are still re-registered for «شما»', P.some(u => /پرسشِ این نوبت همین است[^\n]*«[^»\n]*(?:تان|ید)[ »]/.test(u)), ''],
  ['L', 'B36·D7 look-alike: the open-🎯 list still carries her other forecast verbatim', fc.some(u => /«فرمولِ VLOOKUP تا هفته‌ی بعد یادم بمونه»/.test(u)), '']]; });

// ===== C34-16 (C aC3 p39–p45): the 10-item plan-id window dropped the open monthly plan pl1 =====
add('aC3', 'C_aC3', 999, [], (F, P) => { const L = P.map(u => (u.match(/# برنامه‌های بازِ خودش \(شناسه‌ها\)[^\n]*\n[^\n]*/) || [''])[0]).filter(Boolean), late = L.slice(-6), bad = late.filter(x => !/pl1:/.test(x)); return [
  ['I', 'C34-16 aC3 (open recurring pl1 out of the coach\'s id list)', late.length > 0 && bad.length === 0, 'late prompts without pl1: ' + bad.length + ' / ' + late.length],
  ['L', 'C34-16 look-alike: the id list still carries the newest plans', late.length > 0 && late.every(x => (x.match(/\bpl\d+:/g) || []).length >= 2), ''],
  ['L', 'C34-16 look-alike: the list stays bounded (≤ 10 + open recurring plans)', late.every(x => (x.match(/\bpl\d+:/g) || []).length <= 14), J(late.map(x => (x.match(/\bpl\d+:/g) || []).length))]]; });

// ===== C36-5 (C tC1 p18–p19): after her take-back «اشتباهی گفتم نه؛ … همون بود» in a two-tool tie, the step she then did with that tool was recorded «از راهِ دیگری» =====
add('tC1', 'C_tC1', 999, [], (F) => [
  ['I', 'C36-5 tC1 p19 (step recorded «از راهِ دیگری» after she used the arrived tool)', !has(F.sys, /سنجیدنِ قیمتِ واقعیِ خرید[^\n]{0,10}» از راهِ دیگری برداشته شد/), J(pick(F.sys, /قیمتِ واقعیِ خرید/).map(x => x.slice(0, 160)))],
  ['I', 'C36-5 tC1 (the step is no longer shown as waiting at the end)', (() => { const l = pick(F.sys, /سنجیدنِ قیمتِ واقعیِ خرید/).pop() || ''; return !!l && !/^⏸|منتظر می‌ماند|منتظرِ برگهٔ #۱۰۲ ماند/.test(l); })(), J(pick(F.sys, /سنجیدنِ قیمتِ واقعیِ خرید/).slice(-2).map(x => x.slice(0, 120)))]]);

// ===== dossier37b ruling 2 — per-item prob (A oA1 p16: her job decision AND the handshake calc in one message) =====
const P16 = [{ m: 'گزینهٔ رفتن ضعیف شد', cs: (o, U) => ({ prob: idOf(U, 'پیشنهادِ کار'), probs: { result: idOf(U, 'یه مسئله‌ست که از دیشب') }, result: 'برای ۱۲ نفر با فرمولم می‌شه ۱۲ × ۱۱ ÷ ۲ = ۶۶' }) }];
const p16 = (F) => [
  ['I', 'A34-28 oA1 p16 per-item prob (her job decision sentence not inside the handshake row)', !has(dosOf(F, HS), /^cres[^\n]*گزینهٔ رفتن ضعیف شد/), J(pick(dosOf(F, HS), /^cres/).map(x => x.slice(0, 90)))],
  ['I', 'A34-28 oA1 p16 per-item prob (the handshake calc «۶۶» is a result row of the handshake 📜)', has(dosOf(F, HS), /^cres[^\n]*۱۲ × ۱۱ ÷ ۲ = ۶۶/), J(F.__log)],
  ['I', 'A34-28 oA1 p16 per-item prob (the job 📜 has no handshake calc)', !has(dosOf(F, JOB), /^cres[^\n]*۶۶/), ''],
  ['L', 'look-alike oA1 p16: the job 📜 keeps its plan «تا پنج‌شنبه باید جواب بدم»', has(dosOf(F, JOB), /تا پنج‌شنبه باید جواب بدم/), '']];
add('oA1p16', 'A_oA1', 999, [], p16, P16);
add('oA1p16_OLD', 'A_oA1', 999, OLD, (F) => [['F', 'ruling 2 flag: per-item prob ignored (the whole row follows the turn prob)', !has(dosOf(F, HS), /^cres[^\n]*۱۲ × ۱۱ ÷ ۲ = ۶۶/) || has(dosOf(F, JOB), /^cres[^\n]*۶۶/), '']], P16);
/* look-alike: an item prob that names no listed id is unverifiable ⇒ the turn prob files it, no question */
add('oA1p16_bad', 'A_oA1', 999, [], (F) => [['L', 'look-alike oA1 p16: an unverifiable item prob changes nothing (row stays with the turn)', has(dosOf(F, JOB), /^cres[^\n]*۶۶/) && !has(F.sys, /کدام مسئله/), '']],
  [{ m: 'گزینهٔ رفتن ضعیف شد', cs: (o, U) => ({ prob: idOf(U, 'پیشنهادِ کار'), probs: { result: 'pb_l_zzzzzzzzzzzz' } }) }]);

// ===== dossier37b ruling 1 — prob "new" (A oA1 u16 «یه مسئلهٔ سومِ کوتاه هم دارم: … جلسهٔ هفتگیِ ۴۵ دقیقه‌ای …») =====
const NEWQ = 'برای تیم یه جلسهٔ هفتگیِ ۴۵ دقیقه‌ای می‌خوام که ۶ نفر هر کدوم ۵ دقیقه گزارش بدن و بقیه‌ش بحث باشه';
const PNEW = [{ m: 'یه مسئلهٔ سومِ کوتاه هم دارم', cs: () => ({ prob: 'new', new_prob: { title: 'جلسهٔ هفتگیِ ۴۵ دقیقه‌ای', quote: NEWQ } }) }];
add('oA1new', 'A_oA1', 999, [], (F, P) => { const nx = PIVOT(P, 'آخ، ۴۵ − ۳۰ = ۱۵'); return [
  ['I', 'A34-28 oA1 meeting (prob "new": her meeting calc not in the handshake 📜)', !has(dosOf(F, HS), /حساب کردم: ۶ × ۵ = ۳۰/), J(pick(dosOf(F, HS), /۶ × ۵/).map(x => x.slice(0, 80)))],
  ['I', 'A34-28 oA1 meeting (prob "new": the meeting 📜 has her calc)', has(dosOf(F, MEET), /۶ × ۵ = ۳۰/), J(dosOf(F, MEET).slice(0, 6).map(x => x.slice(0, 70)))],
  ['I', 'ruling 1: the next prompt lists the new problem by the model\'s title', nx.length > 0 && /«جلسهٔ هفتگیِ ۴۵ دقیقه‌ای[^»]*»[^\n]{0,40}\[prob: c:/.test(nx[0]), J((nx[0] || '').match(/مسئله‌های این گفت‌وگو[^\n]{0,300}/))],
  ['L', 'look-alike oA1 (prob "new"): the handshake 📜 keeps its own check', has(dosOf(F, HS), /نفرِ دوم ۱ دست/), '']]; }, PNEW);
add('oA1new_bad', 'A_oA1', 999, [], (F) => [['L', 'look-alike: prob "new" with a quote that is not in her message opens nothing (old binding)', has(dosOf(F, HS), /حساب کردم: ۶ × ۵ = ۳۰/), '']],
  [{ m: 'یه مسئلهٔ سومِ کوتاه هم دارم', cs: () => ({ prob: 'new', new_prob: { title: 'جلسه', quote: 'یه جلسهٔ ماهانهٔ دو ساعته می‌خوام' } }) }]);
add('oA1new_OLD', 'A_oA1', 999, OLD, (F) => [['F', 'ruling 1 flag: prob "new" not read', has(dosOf(F, HS), /حساب کردم: ۶ × ۵ = ۳۰/), '']], PNEW);

// ===== dossier37b ruling 3 — tool in sys_fit / sys_done (C tC1 p18–p19, the two-tool tie) =====
const CV = 'اعتبارسنجیِ ایده با مشتری: رفتارِ گذشته، نه نظر';
const fitTool = (n) => ({ fix: (o) => o.actions.forEach(x => { if (x.do === 'coach_state' && x.sys_fit) x.sys_fit.tool = n; }) });
const doneTool = (n) => ({ fix: (o) => o.actions.forEach(x => { if (x.do === 'coach_state' && x.sys_done) x.sys_done.tool = n; }) });
const STEP = /سنجیدنِ قیمتِ واقعیِ خرید/;
add('tC1fit', 'C_tC1', 999, [], (F) => [
  ['I', 'C36-5 tC1 p18 (sys_fit.tool binds her take-back to the named tool)', F.sys.some(x => /ابزارِ لازم آمد|«نه» پس گرفته شد|رسید|از سر گرفت/.test(x) && x.indexOf(CV.slice(0, 20)) >= 0) && !F.sys.slice(-6).some(x => /هم‌امتیاز با/.test(x) && /اشتباهی|پس گرفت/.test(x)), J(F.sys.slice(-6).map(x => x.slice(0, 110)))],
  ['I', 'C36-5 tC1 p19 (the step is not recorded «از راهِ دیگری»)', !has(F.sys, /سنجیدنِ قیمتِ واقعیِ خرید» از راهِ دیگری برداشته شد/), J(pick(F.sys, STEP).slice(-3).map(x => x.slice(0, 110)))]],
  [Object.assign({ m: 'اشتباهی گفتم نه' }, fitTool(CV))]);
add('tC1done', 'C_tC1', 999, [], (F) => [
  ['I', 'C36-5 tC1 p19 (sys_done.tool names the tool she used)', has(F.sys, new RegExp('با ابزارِ «' + CV.slice(0, 18))), J(pick(F.sys, STEP).slice(-3).map(x => x.slice(0, 120)))]],
  [Object.assign({ m: 'از سه تا باغدار پرسیدم' }, doneTool(CV))]);
add('tC1bad', 'C_tC1', 999, [], (F) => [['L', 'look-alike tC1: a tool name the page never showed binds nothing (the «کدام؟» ask stays)', F.sys.some(x => /هم‌امتیاز با/.test(x)) && !has(F.sys, /با ابزارِ «/), '']],
  [Object.assign({ m: 'اشتباهی گفتم نه' }, fitTool('ابزارِ ناموجود'))]);
add('tC1_OLD', 'C_tC1', 999, OLD, (F) => [['F', 'ruling 3 flag: the tool field is not read', !has(F.sys, /با ابزارِ «/), '']], [Object.assign({ m: 'از سه تا باغدار پرسیدم' }, doneTool(CV))]);

// ===== dossier37d W1 (FILTER37, D_pwD1 r31 t6): a 📜 correction row that changed nothing says «چیزی عوض نشد» once =====
const twice = (F) => Object.keys(F.dos).reduce((o, k) => o.concat(F.dos[k].filter(l => /^retract/.test(l) && (l.match(/چیزی عوض نشد/g) || []).length > 1)), []);
add('pwD1', '../r31_tour/D_pwD1', 8, [], (F) => [
  ['I', 'W1 pwD1 t6 (no-op said once in the 📜 row)', !twice(F).length, J(twice(F).map(x => x.slice(0, 300)))],
  ['L', 'look-alike pwD1 t6: the row still says why («از آن تکه رکوردی ساخته نشده بود») and that nothing changed', Object.keys(F.dos).some(k => F.dos[k].some(l => /^retract/.test(l) && /چیزی عوض نشد/.test(l) && /از آن تکه رکوردی ساخته نشده بود/.test(l))), '']]);
/* the doubled line came with dossier37's head (retHead); with the flag the old row comes back whole: pair head, body «چیزی عوض نشد — از آن تکه …» */
add('pwD1_OLD', '../r31_tour/D_pwD1', 8, OLD, (F) => [['F', 'W1 flag: the old row (pair head, body «چیزی عوض نشد — از آن تکه …»)', Object.keys(F.dos).some(k => F.dos[k].some(l => /^retract/.test(l) && / ¦ چیزی عوض نشد — از آن تکه رکوردی ساخته نشده بود/.test(l))) && !twice(F).length, '']]);
// ===== dossier37c — R36-D-43 (D tD4 p15–p18): pl2 «… بیمهٔ ماشین» and pl3 «فردا بانک», confirmed and not yet due, left the coach's id list (10-item window) =====
const PBLK = (u) => (u.match(/# برنامه‌های بازِ خودش \(شناسه‌ها\)[^\n]*\n[^\n]*/) || [''])[0];
add('tD4', '../r37_date37/D_tD4', 999, [], (F, P) => { const L = ['سه‌شنبه‌ی هفته‌ی بعد، ۱۲ آذر', 'فکر کنم ۷۰ درصد تعمیرکار'].map(m => PBLK(PIVOT(P, m)[0] || '')); return [
  ['I', 'R36-D-43 tD4 p16/p18 (confirmed pl2 / pl3 stay in the coach\'s id list)', L.every(x => x && /بیمه/.test(x) && /بانک/.test(x)), J(L.map(x => (x.match(/\bpl\d+:/g) || []).join(' ')))],
  ['L', 'look-alike tD4: the newest plans are still listed (pl11 at p16, pl12 at p18)', /\bpl11:/.test(L[0]) && /\bpl12:/.test(L[1]), J(L.map(x => (x.match(/\bpl\d+:/g) || []).join(' ')))],
  ['L', 'look-alike tD4: a done plan is not listed as open', !L.some(x => /اداره‌ی پست/.test(x)), '']]; });
add('tD4_OLD', '../r37_date37/D_tD4', 999, OLD, (F, P) => { const x = PBLK(PIVOT(P, 'فکر کنم ۷۰ درصد تعمیرکار')[0] || ''); return [['F', 'R36-D-43 flag: the 10-item window drops them again', !(/بیمه/.test(x) && /بانک/.test(x)), '']]; });
// ===== dossier37c — A34-8 / C35-1: a 📜 plan row whose open date question holds a day shows that day (not «جلسهٔ بعد» / «روزی برایش ثبت نشده») =====
const PENDOK = (F) => (F.pend || []).filter(x => !Object.keys(F.dos).some(k => F.dos[k].some(l => /^cplan/.test(l) && l.indexOf(x[0].slice(0, 20)) >= 0 && l.indexOf(x[1]) >= 0)));

(async () => {
  const b = await chromium.launch(); const want = (n) => !process.env.ONLY || process.env.ONLY.split(',').some(x => n === x || n.indexOf(x + '_') === 0);
  const todo = CASES.filter(c => want(c.tag)), res = []; let k = 0;
  const run = async () => { while (k < todo.length) { const c = todo[k++]; const P = []; let R = null, F = null;
    const LOG = []; try { R = await replayRun(b, c.fx, { rich: false, upto: c.upto, q31: c.q31, onAsk: (p) => P.push(String(p.user || '')), reply: c.patch ? patcher(c.patch, LOG) : undefined }); F = await R.page.evaluate(FACTS); F.__log = LOG;
      /* dossier37e: no 📜 correction-row head pair has a bare-unit side («میلیون» ⇐ «هزار») — in every case */
      if (!/_OLD$|_bad$/.test(c.tag)) { const BU = /^(?:هزار|میلیون|میلیارد|تومن|تومان|ریال|درصد|٪|%)$/, sp = (t) => String(t || '').replace(/^[\s.،,؛!؟?«»]+|[\s.،,؛!؟?«»]+$/g, ''), bare = (t) => { const x = sp(t); return !!x && !/[0-9۰-۹٠-٩]/.test(x) && x.split(/\s+/).every(w => BU.test(sp(w))); };
        const bad = Object.keys(F.dos).reduce((o, k) => o.concat(F.dos[k].filter(l => /^retract/.test(l)).map(l => (l.split(' | ')[2] || '').split(' ¦ ')[0]).filter(h => { const m = /«([^«»]*)» (?:\(اصلاح شد ⇐ «([^«»]*)»\)|به‌جای «([^«»]*)»)/.exec(h); return m && (bare(m[1]) || bare(m[2] != null ? m[2] : m[3])); })), []);
        res.push({ tag: c.tag, kind: 'I', id: 'dossier37e ' + c.tag + ' (no bare-unit 📜 head pair)', ok: !bad.length, d: J(bad) }); if (bad.length) console.error('[r37 dossier37] fail I dossier37e ' + c.tag + ' :: ' + J(bad)); }
      if (!/_OLD$|_bad$/.test(c.tag) && (F.pend || []).length) { const bad = PENDOK(F); res.push({ tag: c.tag, kind: 'I', id: 'A34-8/C35-1 ' + c.tag + ' (📜 plan rows show the day her open ask holds)', ok: !bad.length, d: J(bad) }); console.error('[r37 dossier37] ' + (bad.length ? 'fail' : 'pass') + ' I A34-8/C35-1 ' + c.tag + ' :: ' + J(bad)); }
      c.fn(F, P).forEach(x => { res.push({ tag: c.tag, kind: x[0], id: x[1], ok: !!x[2], d: x[3] }); console.error('[r37 dossier37] ' + (x[2] ? 'pass ' : 'fail ') + x[0] + ' ' + x[1] + (x[2] ? '' : ' :: ' + String(x[3]).slice(0, 300))); }); }
    catch (e) { res.push({ tag: c.tag, kind: 'E', id: c.tag + ' exception', ok: false, d: String(e && e.stack || e).split('\n').slice(0, 3).join(' | ') }); }
    if (R) await R.close().catch(() => { }); console.error('[r37 dossier37] done ' + c.tag); } };
  await Promise.all(Array.from({ length: Math.max(1, +process.env.JOBS || 2) }, run));
  await b.close();
  const order = { I: 0, L: 1, F: 2, C: 3, E: 4 }; res.sort((x, y) => order[x.kind] - order[y.kind] || (x.tag < y.tag ? -1 : 1));
  res.forEach(r => console.log((r.ok ? 'PASS ' : 'FAIL ') + r.kind + ' ' + r.id + (r.ok ? '' : ' :: ' + r.d)));
  const n = (kd, ok) => res.filter(r => r.kind === kd && (ok == null || r.ok === ok)).length;
  console.log('instances defective: ' + n('I', false) + ' / ' + n('I') + ' · look-alikes broken: ' + n('L', false) + ' / ' + n('L') + ' · flag sides failing: ' + n('F', false) + ' / ' + n('F') + ' · changed (recorded, not counted as fixed): ' + n('C', false) + ' / ' + n('C') + ' · exceptions: ' + n('E'));
  if (process.env.RED_FIRST) process.exit(n('L', false) || n('E') ? 1 : 0);   /* on the base build: instances are expected to fail */
  process.exit(n('I', false) || n('L', false) || n('F', false) || n('E') ? 1 : 0);
})();
