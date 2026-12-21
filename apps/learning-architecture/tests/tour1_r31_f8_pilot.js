// تورِ پولیا، دستهٔ ۱، دورِ ۳۱ — پایلوتِ F8 (اصلاح‌ها): ابزارِ جواب‌های تازهٔ یخ‌زدهٔ مدل (ابزار؛ آزمون نیست — آزمونش test_tour1_r31_f8_pilot.js).
//  situations.json (tests/variants/F8_PILOT_R31/) = ۱۳ موقعیتِ F8 از اجراهای دورِ ۳۱ (step = گامِ fixture ِ tests/fixtures/r31_tour/<run>.json).
//    node tests/tour1_r31_f8_pilot.js capture --out DIR      ⇒ پرامپتِ واقعیِ مربی در همان نوبت (sys + user) ⇒ DIR/<id>.prompt.json (برای نوشتنِ جوابِ تازه؛ بازپخش با جواب‌های ضبط‌شده تا همان نوبت)
//    node tests/tour1_r31_f8_pilot.js run [--out FILE.json]  ⇒ هر موقعیت با جوابِ یخ‌زدهٔ replies.json به‌جای جوابِ ضبط‌شدهٔ همان نوبت؛ رده: corrected / asked / wrong_store / dropped
//  LLA_FILE: ساختِ دیگر (BASE). LLA_BROWSER_JOBS: موازی (پیش‌فرض ۱).
const fs = require('fs'), path = require('path');
const BOOT = require('./lla_boot.js');
const { replayRun } = require('./tour1_r31_fullreplay.js');
const DIR = path.join(__dirname, 'variants', 'F8_PILOT_R31');
const SIT = JSON.parse(fs.readFileSync(path.join(DIR, 'situations.json'), 'utf8')).list;
const tail = (u) => String(u || '').split('# نوبتِ تازه').pop();
const nz = (t) => String(t || '').replace(/[\s‌]+/g, ' ').trim();
const isHer = (payload, her) => { const t = nz(tail(payload.user)); return t.indexOf(nz(her).slice(0, 40)) >= 0 && !/^\s*\[سامانه/.test(t); };

async function capture(out) {
  fs.mkdirSync(out, { recursive: true }); const b = await BOOT.chromium.launch(); const byRun = {};
  SIT.forEach(x => { (byRun[x.run] = byRun[x.run] || []).push(x); });
  for (const run of Object.keys(byRun)) { const L = byRun[run], upto = Math.max(...L.map(x => x.step)) + 1, got = {};
    const R = await replayRun(b, run, { upto, rich: false, onAsk: (payload) => { L.forEach(x => { if (!got[x.id] && isHer(payload, x.her)) { got[x.id] = 1; fs.writeFileSync(path.join(out, x.id + '.prompt.json'), JSON.stringify({ id: x.id, run, step: x.step, sys: payload.sys, user: payload.user }, null, 1)); } }); } });
    console.log(run, 'captured', Object.keys(got).join(','), 'of', L.map(x => x.id).join(',')); await R.close(); }
  await b.close();
}

/* وضعِ صفحه پس از همان نوبت: دفترِ اصلاح‌های همان پیام، پرسشِ بستهٔ باز، سطرهای سامانه پس از پیامِ او */
const STATE = (her) => { const S = APP.ASSIST.sessions(), out = { retracts: [], ask31: null, sys: [], sessRet: [] }; const nz = (t) => String(t || '').replace(/[\s‌]+/g, ' ').trim(), h = nz(her).slice(0, 40);
  S.forEach(s => { const M = s.msgs || [], i = M.findIndex(m => m && m.role === 'user' && nz(m.text).indexOf(h) >= 0); if (i < 0) return; const um = M[i], mid = APP.ASSIST.msgId(um), C = s.coach || {};
    out.retracts = (C.retracts || []).filter(x => x && x.cur === mid).map(x => ({ ok: x.ok, err: x.err || '', ask31: x.ask31 || '', frag: x.frag || (x.x || {}).msg || '', fix: x.fix || (x.x || {}).fix || '', changes: (x.changes || []).slice(0, 6) }));
    out.ask31 = C.corrAsk31 && C.corrAsk31.cur === mid ? { q: C.corrAsk31.q, state: C.corrAsk31.state } : null;
    for (let j = i + 1; j < M.length && !(M[j].role === 'user' && !/^\s*\[سامانه/.test(String(M[j].text || ''))); j++) if (M[j].role === 'sys') out.sys.push(String(M[j].text || '').slice(0, 600));
    out.sessRet = (s.retracts || []).filter(x => x && String(x.at || '') >= String(um.at || '')).map(x => ({ refused: !!x.refused, err: x.err || '', n: (x.changed || []).length })); });
  return out; };

function classify(x, st, reply) {
  let rt = null; try { const a = JSON.parse(reply).actions || []; rt = a.map(y => y && (y.retract || (y.do === 'retract' ? y : null))).filter(Boolean)[0] || null; } catch (e) { }
  const ok = st.retracts.filter(r => r.ok), ask = st.retracts.filter(r => r.ask31 || /کدام/.test(r.err)), dg = (t) => String(t || '').replace(/[۰-۹]/g, c => String(c.charCodeAt(0) - 1776)).replace(/٫/g, '.');
  const fixN = (dg(x.expect.fix).match(/\d+(?:\.\d+)?/g) || []), chT = dg(ok.map(r => r.fix + ' ' + (r.changes || []).join(' ')).join(' ') + ' ' + st.sys.join(' '));
  if (!rt) return { cls: 'no_report', why: 'the fresh reply has no retract' };
  if (ok.length) return fixN.every(n => new RegExp('(^|[^0-9.])' + n.replace('.', '\\.') + '(?![0-9])').test(chT)) ? { cls: 'corrected' } : { cls: 'wrong_store', why: chT.slice(0, 300) };
  if (ask.length || st.ask31) return { cls: 'asked', why: (st.ask31 && st.ask31.q) || ask.map(r => r.err).join(' | ') };
  return { cls: 'dropped', why: st.retracts.map(r => r.err).join(' | ') || 'no retract entry' };
}

async function run(outFile) {
  const RP = JSON.parse(fs.readFileSync(path.join(DIR, 'replies.json'), 'utf8')).replies; const b = await BOOT.chromium.launch(); const res = [];
  const jobs = +(process.env.LLA_BROWSER_JOBS || 1), Q = SIT.filter(x => RP[x.id] && (!process.env.ONLY || process.env.ONLY.split(',').includes(x.id)));
  const one = async (x) => { const reply = typeof RP[x.id] === 'string' ? RP[x.id] : JSON.stringify(RP[x.id]); let used = 0;
    const R = await replayRun(b, x.run, { upto: x.step + 1, rich: false, reply: (payload) => { if (!used && isHer(payload, x.her)) { used = 1; return reply; } return null; } });
    let st = null; try { st = await R.p.evaluate(STATE, x.her); } catch (e) { st = { err: String(e.message || e) }; }
    const c = st.err ? { cls: 'harness', why: st.err } : classify(x, st, reply); const r1 = Object.assign({ id: x.id, run: x.run, used: !!used }, c, { state: st }); res.push(r1); await R.close();
    console.log(x.id, r1.cls, used ? '' : '(reply not used!)', String(r1.why || '').slice(0, 160)); if (outFile) fs.appendFileSync(outFile + '.part', JSON.stringify(r1) + '\n'); };
  for (let i = 0; i < Q.length; i += jobs) await Promise.all(Q.slice(i, i + jobs).map(one));
  await b.close(); res.sort((a, c) => a.id < c.id ? -1 : 1);
  const sum = {}; res.forEach(r => { sum[r.cls] = (sum[r.cls] || 0) + 1; });
  if (outFile) fs.writeFileSync(outFile, JSON.stringify({ sum, res }, null, 1));
  console.log(JSON.stringify(sum)); return { sum, res };
}

if (require.main === module) { const a = process.argv.slice(2), o = {}; for (let i = 1; i < a.length; i++) if (a[i].startsWith('--')) o[a[i].slice(2)] = a[i + 1];
  (a[0] === 'capture' ? capture(o.out || 'f8_prompts') : run(o.out)).catch(e => { console.error(e); process.exit(1); }); }
module.exports = { run, SIT, DIR };
