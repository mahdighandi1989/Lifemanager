// Pólya tour batch 1, round-37 rebuild «date37» (date / plan / recurring / deadline reader) — replay suite (brief runners/REBUILD37.md §3).
//  The page is really run over the recorded turns of the round-36 runs (tests/fixtures/r37_date37, packed with r36_pack.js; A_s01 from r35_tour),
//  model replies are the recorded ones. Every INSTANCE is one inventoried defect instance (reports/rebuild37/date37_inventory.md) with the check of
//  the need the finding states (not today's output); every LOOK-ALIKE is a neighbouring turn that passes today and must keep passing.
//  Output: per case OK / DEFECT / BROKEN, and the totals «instances defective n/N · look-alikes broken m/M». Exit 1 when a look-alike is broken or,
//  with LLA_R37_TARGET=1, when defective instances > ⅓ of LLA_R37_BASE (the base build's count).
//  LLA_FILE = another build (red-first: the base build); LLA_Q31=RB37_DATE37_OLD (flag two-sided: the old behaviour comes back); ONLY=id,…; LLA_R37_JSON=out.json.
//  date37b: the two A_s02 «بارگیری افتاد شنبه ۱۴ آذر» lines left LOOKALIKES.json — they are the A33-7 instance's own turn (now «(به‌جای ۱۲ آذر)» and one 📌).
//  No calendar date is hard-coded: days come from the fixture clock and APP.today().
const path = require('path'), fs = require('fs');
const DIRS = { r37: path.join(__dirname, 'fixtures', 'r37_date37'), r35: path.join(__dirname, 'fixtures', 'r35_tour') };
const Q31 = (process.env.LLA_Q31 || '').split(',').filter(Boolean);
const LA = JSON.parse(fs.readFileSync(path.join(__dirname, 'fixtures', 'r37_date37', 'LOOKALIKES.json'), 'utf8'));
const want = (c) => !process.env.ONLY || process.env.ONLY.split(',').some(x => x === c.id || x === c.run);

/* in-page helpers (string, evaluated after the replay) */
const HELP = `window.__H37 = (() => { const s = () => APP.ASSIST.cur();
  const userIdx = (re) => { const M = s().msgs || []; let k = -1; M.forEach((m, i) => { if (m.role === 'user' && re.test(String(m.text || ''))) k = i; }); return k; };
  const after = (re) => { const M = s().msgs || [], k = userIdx(re); if (k < 0) return null; const L = []; for (let i = k + 1; i < M.length; i++) { if (M[i].role === 'user') break; if (M[i].role === 'sys') L.push(String(M[i].text || '')); } return L; };
  const items = () => [].concat(...(APP.PR.datePends(s()) || []).map(P => (P.items || []).map(it => Object.assign({ _st: P.state }, it))));
  const today = () => { try { return (APP.dueList() || []).map(x => String(x.txt || '') + ' / ' + String(x.sub || '')); } catch (e) { return []; } };
  const jday = (d) => { try { return +new Intl.DateTimeFormat('en-US-u-ca-persian', { day: 'numeric', timeZone: 'UTC' }).format(new Date(d + 'T12:00:00Z')).replace(/\\D/g, ''); } catch (e) { return -1; } };
  const real = (d) => /^\\d{4}-\\d\\d-\\d\\d$/.test(String(d || ''));
  const on37 = () => !!(APP.D37 && APP.D37.on());
  const allPlans = () => { const o = []; (APP.S.all('achat') || []).forEach(x => (x.plans || []).forEach(p => o.push(p))); return o; };
  return { s, after, items, today, jday, real, on37, plans: () => s().plans || [], allPlans }; })(); true`;

/* ---------- cases ---------- (kind: inst | like; fx: r37 | r35; upto = steps replayed; fn = page expression returning {bad, why}) */
const C = [];
const inst = (id, run, upto, fn, o) => C.push(Object.assign({ kind: 'inst', id, run, upto, fn, fx: 'r37' }, o || {}));
const like = (id, run, upto, fn, o) => C.push(Object.assign({ kind: 'like', id, run, upto, fn, fx: 'r37' }, o || {}));

// — answer binding —
inst('B35·D2', 'B_nB1', 11, `(() => { const L = __H37.after(/^آره\\. برای قفسه/) || []; return { bad: !L.some(x => /^✓ به گفتهٔ خودت ثبت شد/.test(x) && /نصبِ سرامیک/.test(x)) || L.some(x => /جوابِ کدام پرسش بود؟/.test(x)), why: L }; })()`);
like('B35·D2~other-plan-asked', 'B_nB1', 11, `(() => { const L = __H37.after(/^آره\\. برای قفسه/) || []; return { bad: !L.some(x => /سفارش رو تا ۱۴۰۵\\/۹\\/۱۵ می‌دم/.test(x) && /درست است؟/.test(x)), why: L }; })()`);
inst('R36-D-22', 'D_aD2', 11, `(() => { const L = __H37.after(/آره آخر آبان یادم بنداز/) || [], P = __H37.plans(), p1 = P.filter(q => /رباتیک سه‌شنبه/.test(q.text))[0] || {}, p2 = P.filter(q => /آزمونکامو نگاه/.test(q.text))[0] || {};
  return { bad: L.some(x => /\\(به‌جای/.test(x)) || __H37.items().some(i => /^آره آخر آبان/.test(String(i.what))) || (p1.whenPend && p2.when && p1.whenPend.date === p2.when), why: L }; })()`);
like('R36-D-22~booked-asked-day', 'D_aD2', 11, `(() => { const L = __H37.after(/آره آخر آبان یادم بنداز/) || []; return { bad: !L.some(x => /^✓ به گفتهٔ خودت ثبت شد/.test(x) && /آخر آبان نمره آزمونکامو/.test(x)), why: L }; })()`);
inst('R35-D-11', 'D_aD2', 11, `(() => { const P = __H37.plans(); return { bad: !P.some(q => /امشب بهش میگم/.test(q.text)), why: P.map(q => q.text) }; })()`);
like('R35-D-11~cond-commitment-veto', 'D_aD2', 11, `(() => { const ok = !__H37.on37() || APP.D37.condVeto('اگه با یه سنسور نشه، یه سنسورِ دیگه می‌خرم'); return { bad: !ok, why: ok }; })()`);
inst('B33·D20', 'B_dB3', 19, `(() => { const L = __H37.after(/پیامِ قبلیم نرفته بود/) || []; return { bad: L.some(x => /با هم نمی‌خوانند|کدام یکی/.test(x)), why: L }; })()`);
inst('B34·D14', 'B_dB3', 35, `(() => { const T = __H37.today().map(x => x.split(' / ')[0]).filter(x => /رفعِ اشکالِ اکسل/.test(x)); return { bad: T.some(x => /(گذشت|کدام|نمی‌خوانند)/.test(x)), why: T }; })()`);
like('B34·D14~meeting-booked', 'B_dB3', 19, `(() => { const P = __H37.plans(), q = P.filter(x => /اکسل/.test(x.text))[0]; return { bad: !(q && __H37.real(q.when)), why: q }; })()`);
inst('R35-D-27', 'D_tD4', 50, `(() => { const L = __H37.after(/^آره، جمعه درسته/) || []; return { bad: L.some(x => /داروخونه/.test(x) && /ثبت شد/.test(x)), why: L }; })()`);

// — done-suggestion —
inst('A36-3', 'A_s03', 153, `(() => { const L = __H37.after(/امروز برهانِ پنج نقطه/) || []; return { bad: L.some(x => /همان «.*» بود؟ انجام شد؟/.test(x)), why: L }; })()`);
like('A36-3~practice-filed', 'A_s03', 153, `(() => { const L = __H37.after(/امروز برهانِ پنج نقطه/) || [], P = __H37.plans(); return { bad: !L.some(x => /^✓ جلسهٔ/.test(x)) || !P.some(q => /برهانِ کاملشو/.test(q.text) && !q.done), why: L }; })()`);

// — deadline_done —
inst('B36·D1/s14', 'B_s14', 44, `(() => { const I = __H37.items().filter(i => /میان‌ترم/.test(i.what) && !/پایانی/.test(i.what)), T = __H37.today().filter(x => /میان‌ترم/.test(x) && /گذشت/.test(x)); return { bad: I.length > 0 || T.length > 0, why: { I, T } }; })()`);
inst('B36·D1/dB3', 'B_dB3', 21, `(() => { const I = __H37.items().filter(i => /بیمه/.test(i.what)), T = __H37.today().filter(x => /بیمه/.test(x) && /(گذشت|تأیید نشده)/.test(x)); return { bad: I.length > 0 || T.length > 0, why: { I, T } }; })()`);

// — open-plan lifetime —
inst('R36-D-1/tD2', 'D_tD2', 36, `(() => { const P = __H37.allPlans().filter(q => q.state === 'expired'); return { bad: P.length > 0, why: P.map(q => q.id + ':' + q.text) }; })()`);
inst('R36-D-1/tD4', 'D_tD4', 58, `(() => { const P = __H37.allPlans().filter(q => q.state === 'expired'); return { bad: P.length > 0, why: P.map(q => q.id + ':' + q.text) }; })()`);
/* (R36-D-1 look-alike «a plan_done closes» dropped: tD4 has no plan_done in the recorded turns — it was broken on the base build) */

// — recurring —
inst('R36-D-3/xR', 'D_xR', 12, `(() => { const P = __H37.plans(), p1 = P.filter(q => /هر دوشنبه/.test(q.text))[0] || {}, p2 = P.filter(q => /یک روز در میان/.test(q.text))[0] || {}, M = (__H37.s().msgs || []).map(m => String(m.text || '')), T = __H37.today();
  return { bad: !p2.every || [].concat(M, T).some(x => /(هر دوشنبه|یک روز در میان)/.test(x) && /روزش \\(.*\\) گذشت/.test(x)), why: { p1: [p1.when, p1.every], p2: [p2.when, p2.every] } }; })()`);
inst('R36-D-4/xR', 'D_xR', 12, `(() => { const P = __H37.plans(), p1 = P.filter(q => /هر دوشنبه/.test(q.text))[0] || {}, I = __H37.items().filter(i => i.plan === p1.id); return { bad: I.length > 0 || !__H37.real(p1.when) || (p1.whenPend && p1.whenPend.date !== p1.when), why: { when: p1.when, pend: p1.whenPend, I } }; })()`);
like('R36-D-3~one-off-asked', 'D_xR', 3, `(() => { const L = __H37.after(/پنج‌شنبه می‌رم باشگاهِ محله/) || []; return { bad: !L.some(x => /باشگاهِ محله/.test(x) && /درست است؟/.test(x)), why: L }; })()`);
inst('B36·D3', 'B_aB3', 21, `(() => { const q = __H37.plans().filter(x => x.every && x.every.unit === 'month')[0]; if (!q) return { bad: true, why: 'no monthly plan' }; const D = (q.occ || []).filter(o => o.by === 'done' || o.by === 'notdone');
  return { bad: !D.length || D.some(o => String(o.was || '') > APP.localDay(o.at)), why: q.occ }; })()`);
inst('C36-8', 'C_aC3', 118, `(() => { const q = __H37.plans().filter(x => x.every && /هر ماه/.test(x.text))[0]; if (!q) return { bad: true, why: 'no monthly plan' }; const I = __H37.items().filter(i => i.plan === q.id);
  return { bad: (__H37.real(q.when) && __H37.jday(q.when) !== 1) || I.length > 0, why: { when: q.when, occ: q.occ, I } }; })()`);
inst('B36·D2', 'B_s19', 112, `(() => { const T = __H37.today().filter(x => /هر دوشنبه/.test(x)), I = __H37.items().filter(i => /هر دوشنبه/.test(i.what)); return { bad: T.some(x => /گذشت/.test(x)) || I.some(i => String(i.date) < APP.today()), why: { T, I } }; })()`);
inst('C36-6', 'C_oC1', 58, `(() => { const q = __H37.plans().filter(x => x.every)[0]; if (!q) return { bad: true, why: 'no weekly plan' }; const I = __H37.items().filter(i => i.plan === q.id); return { bad: !__H37.real(q.when) && !I.length, why: { when: q.when, I } }; })()`);
inst('NS37/tD4', 'D_tD4', 10, `(() => { const R = __H37.plans().filter(x => x.every); const lab = (q) => __H37.on37() && APP.PR.dueOf37 ? APP.PR.dueOf37(q, true) : String(q.when || ''); return { bad: !R.length || R.some(q => /next-session/.test(lab(q))), why: R.map(q => [q.text, q.when, lab(q)]) }; })()`);
inst('NS37/s34', 'D_s34', 42, `(() => { const R = __H37.plans().filter(x => x.every); const lab = (q) => __H37.on37() && APP.PR.dueOf37 ? APP.PR.dueOf37(q, true) : String(q.when || ''); return { bad: R.some(q => /next-session/.test(lab(q))), why: R.map(q => [q.text, q.when, lab(q)]) }; })()`);
like('REC~non-recurring-gone-row', 'B_s14', 43, `(() => { const T = __H37.today(); return { bad: !T.some(x => /میان‌ترم/.test(x) && /گذشت/.test(x)), why: T }; })()`);

// — intake —
inst('A32-7', 'A_s05', 256, `(() => { const L = __H37.after(/جلسهٔ شنبه یک ساعت و نیم نبود/) || []; return { bad: L.some(x => /جلسهٔ شنبه یک ساعت و نیم نبود/.test(x) && /درست است؟/.test(x)), why: L }; })()`);
inst('A33-3', 'A_s09', 234, `(() => { const L = __H37.after(/^امروز ۲۰ آذره/) || []; return { bad: L.some(x => /«امروز ۲۰ آذره»/.test(x)), why: L }; })()`);
like('A33-3~fcast-verdict-kept', 'A_s09', 234, `(() => { const L = __H37.after(/^امروز ۲۰ آذره/) || []; return { bad: !L.some(x => /⇐ نشد/.test(x)), why: L }; })()`);
like('A32-7~correction-line', 'A_s05', 256, `(() => { const L = __H37.after(/جلسهٔ شنبه یک ساعت و نیم نبود/) || []; return { bad: !L.length, why: L }; })()`);
inst('R35-D-3', 'D_s34', 42, `(() => { const M = (__H37.s().msgs || []).filter(m => m.role === 'sys').map(m => String(m.text || '')); return { bad: M.some(x => /فردا صبح کلاس دارم/.test(x) && /(درست است؟|بود؟)/.test(x)), why: M.filter(x => /کلاس/.test(x)) }; })()`);
inst('C31-19', 'C_aC3', 40, `(() => { const L = __H37.after(/^عید هم/) || __H37.after(/عید/) || []; return { bad: !L.some(x => /عید/.test(x) && /(درست است؟|کدام روز)/.test(x)), why: L }; })()`);
inst('R35-D-26', 'D_tD4', 20, `(() => { const I = __H37.items().filter(i => /آزمایشگاه/.test(i.what)), P = __H37.plans().filter(q => /آزمایشگاه/.test(q.text) && __H37.real(q.when)); return { bad: !I.length && !P.length, why: { I, P: P.map(q => q.when) } }; })()`);

// — ✏️ / correction of a day —
inst('B31·D43', 'B_dB2', 15, `(() => { const M = (__H37.s().msgs || []).filter(m => m.role === 'sys').map(m => String(m.text || '')); const td = APP.fdate(APP.today()); return { bad: M.some(x => /گذشته — کدام روز؟/.test(x) && x.indexOf(td) >= 0), why: M.filter(x => /کدام روز/.test(x)) }; })()`);
inst('R36-D-32', 'D_tD2', 29, `(() => { const L = __H37.after(/^\\[اصلاحِ پیامِ قبلی\\]/) || []; const P = __H37.plans().filter(q => __H37.real(q.when) && q.when < APP.today() && !q.done); return { bad: !L.some(x => /گذشته/.test(x)) && P.length > 0, why: { L, P: P.map(q => [q.text, q.when]) } }; })()`);
inst('C31-49', 'C_s22', 103, `(() => { const L = __H37.after(/منظورم شنبه بود/) || []; return { bad: L.some(x => /اصلاح شد/.test(x) && /شنبه/.test(x)) && !L.some(x => /کدام شنبه|کدام روز/.test(x)), why: L }; })()`);
inst('C31-47', 'C_s22', 166, `(() => { const L = __H37.after(/تا شنبه‌ست/) || []; return { bad: L.some(x => /چیزی برای عوض کردن نبود/.test(x)), why: L }; })()`);
inst('C33-9', 'C_s22', 175, `(() => { const T = __H37.today(); return { bad: T.some(x => /۵ آبان/.test(x) && /(گذشت|دوباره می‌سنجمش)/.test(x)), why: T.filter(x => /آبان/.test(x)) }; })()`);
inst('C22-5', 'C_s22', 175, `(() => { const T = __H37.today().concat(__H37.items().map(i => i.what)); return { bad: T.some(x => /^📅 «مهلتش تا [^»]*شنبه‌ست»/.test(x) || /^مهلتش تا [^ ]*شنبه‌ست$/.test(x)), why: T.filter(x => /مهلت/.test(x)) }; })()`);

// — superseded rows / labels —
inst('A33-7', 'A_s02', 251, `(() => { const T = __H37.today(); return { bad: T.some(x => /۱۲ آذر/.test(x) && /(درست است؟|گذشت|تأیید نشده)/.test(x)), why: T.filter(x => /آذر/.test(x)) }; })()`);
inst('A33-26', 'A_s01', 400, `(() => { const T = __H37.today().filter(x => /امضا|دفترخونه|اجاره/.test(x)); const sign = T.filter(x => /امضا|دفترخونه/.test(x)); return { bad: sign.length > 1 || T.some(x => /اجاره/.test(x) && /تأیید نشده/.test(x)), why: T }; })()`, { fx: 'r35' });
inst('R35-D-6', 'D_s34', 17, `(() => { const P = __H37.plans().filter(q => /اسکیس/.test(q.text) && /فردا صبح/.test(q.text) && __H37.real(q.when) && q.when !== APP.addDays(APP.localDay(q.at), 1)); return { bad: P.length > 0, why: P.map(q => [q.text, q.when]) }; })()`);
inst('R36-D-10', 'D_s35', 52, `(() => { const M = (__H37.s().msgs || []).filter(m => m.role === 'sys').map(m => String(m.text || '')); return { bad: M.some(x => /مهلتش هم ۱۵ آبانه/.test(x) && /به‌جای ۱۵ آبان/.test(x)), why: M.filter(x => /مهلتش هم/.test(x)) }; })()`);

// — date37b (ruling_date37 §2): coach_state.fcast[].when — her own day words for the outcome, kept only when they are in her message (D31-27) —
const FCW = (k, t, f, chk) => `(() => { const s = __H37.s(); s.msgs.push({ role: 'user', text: ${JSON.stringify(t)}, at: new Date(Date.now() + ${k} * 61000).toISOString() }); APP.ASSIST._turnSession = s;
  try { APP.ASSIST.DO.coach_state({ fcast: [${JSON.stringify(f)}] }); } catch (e) { return { bad: true, why: 'coach_state: ' + e }; }
  const y = (((s.coach || {}).preds) || []).filter(z => z && z.text === ${JSON.stringify(f.text)}).slice(-1)[0] || null, td = APP.today(); return (${chk})(y, td); })()`;
inst('D31-27', 'D_xR', 3, FCW(3, '۷۰ درصد مطمئنم مشتری قرارداد رو امضا می‌کنه؛ تا پس‌فردا خبرش میاد.', { text: 'مشتری قرارداد رو امضا می‌کنه', p: 70, when: 'تا پس‌فردا' },
  '(y, td) => ({ bad: !(y && (y.due === APP.addDays(td, 2) || y.duePend === APP.addDays(td, 2))), why: y })'));
like('D31-27~when-not-hers', 'D_xR', 3, FCW(5, '۶۰ درصد مطمئنم همسایه باغچه رو آب میده؛ تا پس‌فردا برمی‌گرده.', { text: 'همسایه باغچه رو آب میده', p: 60, when: 'تا جمعه' },
  '(y) => ({ bad: !y || !!(y.due || y.duePend || y.dueAmb), why: y })'));
like('D31-27~no-when', 'D_xR', 3, FCW(7, '۵۵ درصد مطمئنم داداشم ماشین رو می‌فروشه؛ تا پس‌فردا خبر میده.', { text: 'داداشم ماشین رو می‌فروشه', p: 55 },
  '(y) => ({ bad: !y || !!(y.due || y.duePend || y.dueAmb), why: y })'));
like('D31-27~day-in-text', 'D_xR', 3, FCW(9, '۴۰ درصد مطمئنم فردا بارون میاد.', { text: 'فردا بارون میاد', p: 40 },
  '(y, td) => ({ bad: !(y && (y.due === APP.addDays(td, 1) || y.duePend === APP.addDays(td, 1))), why: y })'));
// — date37b look-alikes for the cheap fixes —
/* merge37 (INTERACTION with engine37 A35-4): this turn is engine37's A35-4 instance — the correction now lands beside the 🎯 evidence; the look-alike is «the correction's own line is there, and no date question is asked for it» */
like('C31-47~nothing-moved-line', 'A_s05', 256, `(() => { const L = __H37.after(/جلسهٔ شنبه یک ساعت و نیم نبود/) || []; return { bad: !L.some(x => /چیزی برای عوض کردن نبود|^✓ اصلاح شد/.test(x)) || L.some(x => /درست است؟/.test(x) && /جلسهٔ شنبه/.test(x)), why: L }; })()`);
like('A33-7~new-day-booked', 'A_s02', 251, `(() => { const M = (__H37.s().msgs || []).map(m => String(m.text || '')); return { bad: !M.some(x => /^✓ به گفتهٔ خودت ثبت شد/.test(x) && /بارگیری افتاد شنبه ۱۴ آذر/.test(x)), why: M.filter(x => /بارگیری/.test(x)) }; })()`);
like('R35-D-3~sketch-still-asked', 'D_s34', 42, `(() => { const M = (__H37.s().msgs || []).filter(m => m.role === 'sys').map(m => String(m.text || '')); return { bad: !M.some(x => /اسکیس/.test(x) && /درست است؟/.test(x)), why: M.filter(x => /اسکیس/.test(x)) }; })()`);

module.exports = { CASES: C };

if (require.main === module) (async () => {
  const { chromium } = require('./lla_boot.js'); const b = await chromium.launch(); const res = [];
  const groups = {}; C.filter(want).forEach(c => { const k = c.fx + '|' + c.run + '|' + c.upto; (groups[k] = groups[k] || []).push(c); });
  for (const fx of ['r37', 'r35']) {
    process.env.LLA_FX_DIR = DIRS[fx]; Object.keys(require.cache).filter(k => /tour1_r31_fullreplay\.js$/.test(k)).forEach(k => delete require.cache[k]);
    const { replayRun } = require('./tour1_r31_fullreplay.js');
    for (const k of Object.keys(groups).filter(x => x.split('|')[0] === fx)) {
      const L = groups[k], [, run, upto] = k.split('|'); let R = null;
      try { R = await replayRun(b, run, { rich: false, upto: +upto, q31: Q31 }); await R.page.waitForTimeout(2500); await R.page.evaluate(HELP);
        for (const c of L) { let v; try { v = await R.page.evaluate(c.fn); } catch (e) { v = { bad: true, why: 'eval error: ' + String(e).slice(0, 200) }; }
          res.push({ id: c.id, kind: c.kind, run, upto: +upto, bad: !!(v && v.bad), why: v && v.why }); }
        /* recorded look-alikes: every booking «✓ به گفتهٔ خودت ثبت شد …» and date question «📅 از حرفِ خودت …» the base build made in this run up to this step
           (fixtures/r37_date37/LOOKALIKES.json, from the base dump; lines named by an instance excluded) must still be there */
        if (fx === 'r37') for (const la of LA.filter(x => x.run === run && x.upto === +upto)) { const has = await R.page.evaluate((ln) => (APP.ASSIST.cur().msgs || []).some(m => m.role === 'sys' && String(m.text || '').slice(0, 160) === ln), la.line);
          if (want({ id: 'LA', run })) res.push({ id: 'LA:' + run + ':' + la.line.slice(0, 60), kind: 'like', run, upto: +upto, bad: !has, why: la.line }); }
      } catch (e) { L.forEach(c => res.push({ id: c.id, kind: c.kind, run, upto: +upto, bad: true, err: String(e && e.stack || e).split('\n').slice(0, 2).join(' | ') })); }
      if (R) await R.close().catch(() => { });
    }
  }
  await b.close();
  const I = res.filter(r => r.kind === 'inst'), K = res.filter(r => r.kind === 'like'), nI = I.filter(r => r.bad).length, nK = K.filter(r => r.bad).length;
  res.forEach(r => console.log((r.kind === 'inst' ? (r.bad ? 'DEFECT ' : 'OK     ') : (r.bad ? 'BROKEN ' : 'OK     ')) + r.kind + ' ' + r.id + (r.err ? ' — ' + r.err : r.bad ? ' :: ' + JSON.stringify(r.why).slice(0, 400) : '')));
  console.log('TOTAL instances defective ' + nI + '/' + I.length + ' · look-alikes broken ' + nK + '/' + K.length + (Q31.length ? ' · q31=' + Q31.join(',') : ''));
  if (process.env.LLA_R37_JSON) fs.writeFileSync(process.env.LLA_R37_JSON, JSON.stringify({ q31: Q31, file: process.env.LLA_FILE || 'dist', res }, null, 1));
  const base = +(process.env.LLA_R37_BASE || 0);
  process.exit(nK > 0 || (process.env.LLA_R37_TARGET && base && nI * 3 > base) ? 1 : 0);
})();
