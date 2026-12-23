// ml2 ST prep (builder ml2-stprep; STATE ruling Q2 of «ml2-s6 DONE», a gate item of the ST switch): the coach sees the STORED verdict of her
// arithmetic. a46 adds a prompt block «# حساب‌های ثبت‌شده» rendered from the ML2 store (APP.ML2_STORE(s), else the shadow store), behind
// APP.Q31.ML2 (default off). Browser test over the frozen round-33 fixtures (tests/fixtures/r33_tour, the same replay as the r33 tests).
//   A. flag OFF ⇒ the prompt is unchanged, over three round-33 runs:
//      A1 no prompt of the replay carries the block; the block function returns "" even with a store injected, and touches nothing;
//      A2 (when LLA_BASE_FILE names the page built from the base commit) every prompt of the replay equals the base build's prompt at the
//         same call — byte for byte, except inside record ids / clock tokens (a record id carries the wall-clock millisecond of the replay),
//         which the replay's own normaliser masks (the base side is replayed in a child process: lla_boot.js reads LLA_FILE once per process).
//   B. flag ON with an injected store (events built with the page's own APP.EV49) ⇒ the prompt that is actually sent (after every filter)
//      lists: a ✗ that feeds nothing (her numbers, the correct value only in the coach-only part under «عددِ درست را لو نده»); a correct
//      rounding with «≈»; a stale calc with the result she built on it; her span, never expr ($k); the cap drops the oldest correct lines first.
//      Two-sided: flag on but no store ⇒ no block.
//   RUNS=A_s09,… overrides the three runs; ONLY_A=1 runs part A only. Both builds replay with the same seeded Math.random (record ids). --dump <file>: write the flag-off prompts of the runs as JSON (used for the base side of A2).
// Exit code 1 on any failure; prints «NO ERRORS» otherwise.
'use strict';
const path = require('path');
const fs = require('fs');
const cp = require('child_process');
process.env.LLA_FX_DIR = process.env.LLA_FX_DIR || path.join(__dirname, 'fixtures', 'r33_tour');
const { chromium } = require('./lla_boot.js');
const { replayRun, normalizer } = require('./tour1_r31_fullreplay.js');

const RUNS = (process.env.RUNS || 'B_s14,C_aC3,A_s09').split(',');
const HEAD = '# حساب‌های ثبت‌شده';
const argv = process.argv.slice(2), dumpAt = argv.indexOf('--dump');
let pass = 0; const fails = []; const sect = {}; let cur = '';
function section(n) { cur = n; sect[n] = sect[n] || { pass: 0, fail: 0 }; }
function ok(c, what) { if (c) { pass++; sect[cur].pass++; } else { fails.push('[' + cur + '] ' + what); sect[cur].fail++; } }

// the same pseudo-random sequence in every document of both builds (record ids carry Math.random digits), so the two replays can be compared
// byte for byte; the clock is already the fixture's (tour1_r31_fullreplay installs it)
const SEED_JS = '(function(){var a=20261223>>>0;Math.random=function(){a=(a+0x6D2B79F5)>>>0;var t=a;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return((t^(t>>>14))>>>0)/4294967296;};})();';
const seeded = (b) => ({ newContext: async (o) => { const c = await b.newContext(o); await c.addInitScript(SEED_JS); return c; } });
async function flagOffPrompts(b, run) {
  const R = await replayRun(seeded(b), run, { rich: false });
  const users = R.calls.map(c => c.user);
  const probe = await R.page.evaluate((HEAD) => {
    const ST = APP.STORY, s = APP.ASSIST.cur(), before = JSON.stringify(s);
    const o = { flag: !!(APP.Q31 && APP.Q31.ML2), fn: typeof (ST && ST.ml2CoachBlock) === 'function', blk: null, store: null, same: null };
    if (o.fn) { APP.ML2_STORE = () => ({ calcs: [{ id: 'c', span: 'x', result: '2', value: '3', ok: false, exact: false }], results: [] });
      o.blk = ST.ml2CoachBlock(s); o.store = ST.ml2Store(s); delete APP.ML2_STORE; }
    o.same = JSON.stringify(s) === before; o.arith = 0; return o; }, HEAD);
  await R.close().catch(() => { });
  return { users, probe, unmatched: R.unmatched.length };
}

(async () => {
  const b = await chromium.launch();
  if (dumpAt >= 0) {   // the base side of A2: this process was started with LLA_FILE = the base page
    const out = {}; for (const run of RUNS) { const r = await flagOffPrompts(b, run); out[run] = r.users; }
    fs.writeFileSync(argv[dumpAt + 1], JSON.stringify(out)); await b.close(); return;
  }
  /* ================= A. flag off ⇒ the prompt is unchanged ================= */
  section('flag-off');
  const mine = {};
  for (const run of RUNS) {
    let r; try { r = await flagOffPrompts(b, run); } catch (e) { ok(false, run + ': replay exception ' + String(e && e.stack || e).split('\n').slice(0, 2).join(' | ')); continue; }
    mine[run] = r.users;
    const nArith = r.users.filter(u => u.indexOf('# حسابِ صفحه روی همین پیام') >= 0).length;
    console.log(run + ': ' + r.users.length + ' prompts (' + nArith + ' with the a46 calc block «# حسابِ صفحه روی همین پیام»), unmatched replies ' + r.unmatched);
    ok(r.users.length > 0, run + ': the replay sent prompts (' + r.users.length + ')');
    ok(r.users.every(u => u.indexOf(HEAD) < 0), run + ': flag off ⇒ no prompt carries «' + HEAD + '»');
    ok(!r.probe.flag, run + ': APP.Q31.ML2 is off by default');
    ok(r.probe.fn, run + ': the block function ST.ml2CoachBlock exists');
    ok(r.probe.fn && r.probe.blk === '' && r.probe.store === null, run + ': flag off ⇒ the block is "" and no store is read, even with APP.ML2_STORE injected (' + JSON.stringify([r.probe.blk, r.probe.store]) + ')');
    ok(r.probe.same, run + ': flag off ⇒ the session is untouched by the block');
  }
  if (process.env.LLA_BASE_FILE) {
    const tmp = path.join(require('os').tmpdir(), 'ml2coachctx_base_' + process.pid + '.json');
    const env = Object.assign({}, process.env, { LLA_FILE: process.env.LLA_BASE_FILE }); delete env.LLA_BASE_FILE;
    const r = cp.spawnSync(process.execPath, [__filename, '--dump', tmp], { env, stdio: ['ignore', 'inherit', 'inherit'], timeout: 0 });
    let base = null; try { base = JSON.parse(fs.readFileSync(tmp, 'utf8')); fs.unlinkSync(tmp); } catch (e) { }
    ok(r.status === 0 && base, 'A2: the base page replayed (' + process.env.LLA_BASE_FILE + ', exit ' + r.status + ')');
    // raw bytes first; a record id carries the wall-clock millisecond of its creation (the replay paces real time), so a raw difference is
    // allowed ONLY inside such tokens: after the replay's own normaliser (ids ⇒ #, ISO times ⇒ ISO, HH:MM) the prompts must be identical
    for (const run of RUNS) { if (!base || !mine[run]) continue; const A0 = base[run] || [], B0 = mine[run], nA = normalizer(), nB = normalizer();
      // and, stricter than the normaliser: split both prompts into tokens; every differing token must be a record id (prefix_<base36>)
      const SPL = /(\s+|["«»,،:;()\[\]{}=])/, IDT = /^[a-z]{1,6}(?:_[a-z])?_[a-z0-9]{8,}$/; let badTok = '';
      let raw = 0, first = -1; for (let i = 0; i < Math.max(A0.length, B0.length); i++) { if (A0[i] === B0[i]) { raw++; continue; } if (first < 0 && nA(String(A0[i] || '')) !== nB(String(B0[i] || ''))) first = i;
        const ta = String(A0[i] || '').split(SPL), tb = String(B0[i] || '').split(SPL);
        if (ta.length !== tb.length) { if (!badTok) badTok = 'call ' + i + ': token count ' + ta.length + ' ≠ ' + tb.length; }
        else for (let k = 0; k < ta.length; k++) if (ta[k] !== tb[k] && !(IDT.test(ta[k]) && IDT.test(tb[k]) && ta[k].split('_')[0] === tb[k].split('_')[0]) && !badTok) badTok = 'call ' + i + ': «' + ta[k].slice(0, 80) + '» ≠ «' + tb[k].slice(0, 80) + '»'; }
      ok(!badTok, 'A2 ' + run + ': every raw difference is a record-id token (same prefix; the wall-clock part of the id)' + (badTok ? ' — ' + badTok : ''));
      let ex = ''; if (first >= 0) { const a = nA(String(A0[first] || '')), c = nB(String(B0[first] || '')); let k = 0; while (k < a.length && a[k] === c[k]) k++; ex = ' first difference at call ' + first + ', char ' + k + ': base «' + a.slice(Math.max(0, k - 60), k + 80) + '» ≠ new «' + c.slice(Math.max(0, k - 60), k + 80) + '»'; }
      ok(first < 0 && A0.length === B0.length, 'A2 ' + run + ': flag off ⇒ all ' + B0.length + ' prompts identical to the base build (' + A0.length + '); differences only inside record ids / clock tokens' + ex);
      if (first < 0) console.log('A2 ' + run + ': ' + B0.length + ' prompts identical to the base build (' + B0.reduce((n, u) => n + u.length, 0) + ' chars): ' + raw + ' byte-for-byte, ' + (B0.length - raw) + ' differing only inside record ids / clock tokens'); }
  } else console.log('A2 skipped: set LLA_BASE_FILE to the page built from the base commit for the byte-for-byte comparison');

  /* ================= B. flag on, injected store ================= */
  section('flag-on');
  if (process.env.ONLY_A) { console.log('B skipped (ONLY_A)'); } else {
  let R = null;
  try {
    R = await replayRun(b, RUNS[0], { rich: false, upto: 12, q31: ['ML2'] });
    const n0 = R.calls.length;
    const setup = await R.page.evaluate(() => {
      const EV = APP.EV49, AS = APP.ASSIST, s = AS.cur(), U = (s.msgs || []).filter(m => m.role === 'user' && !/^\s*\[/.test(String(m.text || '')));
      const mOld = U.length ? AS.msgId(U[0]) : 'm0', T = new Date().toISOString(); let n = 0;
      const ev = (kind, o) => EV.event(kind, Object.assign({ id: 'ev_t_' + (++n), at: T, src_msg: mOld, by: 'test', run: 't' }, o));
      const log = [
        ev('Datum', { payload: { rid: 'd8', name: 'a', value: '8', unit: '' } }), ev('Datum', { payload: { rid: 'd3', name: 'b', value: '3', unit: '' } }),
        // a wrong line that feeds nothing: 8 ÷ 3 = 2
        ev('Calc', { span: '۸ ÷ ۳ = ۲', payload: { rid: 'cw', expr: '$1/$2', inputs: ['d8', 'd3'], result: '2', approx: false }, derive: { inputs: ['d8', 'd3'], result: '2', expr: '$1/$2' } }),
        // a correct rounding at her last digit: 8 ÷ 3 = 2.67
        ev('Calc', { span: '۸ ÷ ۳ میشه ۲٫۶۷', payload: { rid: 'cr', expr: '$1/$2', inputs: ['d8', 'd3'], result: '2.67', approx: false }, derive: { inputs: ['d8', 'd3'], result: '2.67', expr: '$1/$2' } }),
        // a line whose input is corrected later, with her result built on it (results[].calc_id ⇒ derive edge)
        ev('Datum', { payload: { rid: 'd12', name: 'c', value: '12', unit: '' } }), ev('Datum', { payload: { rid: 'd5', name: 'd', value: '5', unit: '' } }),
        ev('Calc', { span: '۱۲ × ۵ = ۶۰', payload: { rid: 'cs', expr: '$1*$2', inputs: ['d12', 'd5'], result: '60', approx: false }, derive: { inputs: ['d12', 'd5'], result: '60', expr: '$1*$2' } }),
        ev('Result', { span: 'جوابم ۶۰ تا', payload: { rid: 'rs', kind: 'final', value: '60', step: '', text: 'جوابم ۶۰ تا', calc_id: 'cs' }, derive: { inputs: ['cs'], result: '60', expr: '' } }),
        ev('Calc', { span: '۲ + ۲ = ۴', payload: { rid: 'ck', expr: '$1+$2', inputs: ['lit:2', 'lit:2'], result: '4', approx: false }, derive: { inputs: ['lit:2', 'lit:2'], result: '4', expr: '$1+$2' } }),
        ev('Correction', { span: '۱۳ بود نه ۱۲', payload: { corr_id: 'k1', mode: 'fix', target: { kind: 'datum', id: 'd12', msg_id: '', old_span: '' }, fix_span: '۱۳', fix_value: '13', rests: [] } }),
        // ml2-gaps (ruling 3b): her bare «۶۰۰» stored under the thousand carried from her operands (3 100 000 − 2 500 000)
        ev('Datum', { payload: { rid: 'dm', name: 'e', value: '3100000', unit: '', value_span: '۳ میلیون و ۱۰۰' } }), ev('Datum', { payload: { rid: 'db', name: 'f', value: '2500000', unit: '', value_span: '۲ میلیون و ۵۰۰' } }),
        ev('Calc', { span: '۶۰۰ کم دارم', payload: { rid: 'cc', expr: '$1-$2', inputs: ['dm', 'db'], result: '600000', result_span: '۶۰۰', said: '600', carried: 1000, approx: false }, derive: { inputs: ['dm', 'db'], result: '600000', expr: '$1-$2' } }),
        // ml2-gaps (ruling 4): a line she redid keeps its own record, marked replaced
        ev('Calc', { span: '۱۰ − ۳ = ۸', payload: { rid: 'co', expr: '$1-$2', inputs: ['lit:10', 'lit:3'], result: '8', approx: false }, derive: { inputs: ['lit:10', 'lit:3'], result: '8', expr: '$1-$2' } }),
        ev('Calc', { span: '۱۰ − ۳ = ۷', payload: { rid: 'cn', expr: '$1-$2', inputs: ['lit:10', 'lit:3'], result: '7', approx: false, replaces: 'co' }, derive: { inputs: ['lit:10', 'lit:3'], result: '7', expr: '$1-$2' } })];
      const st = EV.state(log); window.__ml2st = st;
      APP.ML2_STORE = () => window.__ml2st;
      return { flag: !!APP.Q31.ML2, mOld, stale: EV.staleIds(st), ok: st.calcs.map(c => [c.id, c.ok, c.exact, !!c.rounded, !!c.stale]) };
    });
    ok(setup.flag, 'B: APP.Q31.ML2 on (window.__llaQ31)');
    ok(JSON.stringify(setup.stale) === JSON.stringify(['cs', 'rs']), 'B: the injected store: the corrected line and her result on it are stale (' + JSON.stringify(setup.stale) + ')');
    await R.page.evaluate(async () => { const pn = document.querySelector('.as-panel'); if (!pn || pn.hidden) APP.ASSIST.toggle(true); await APP.ASSIST.send('خب، ادامه بدیم.'); });
    await new Promise(r => setTimeout(r, 1500));
    const sent = R.calls.slice(n0).map(c => c.user).filter(u => u.indexOf('# نوبتِ تازه') >= 0).pop() || '';
    ok(!!sent, 'B: a prompt was sent for her new message');
    const i0 = sent.indexOf(HEAD), blk = i0 >= 0 ? sent.slice(i0).split(/\n\n(?=# )/)[0] : '';
    console.log('--- the block as sent ---\n' + blk + '\n---');
    ok(i0 >= 0, 'B: flag on + store ⇒ the sent prompt carries «' + HEAD + '» (after every prompt filter)');
    const L = blk.split('\n');
    const lw = L.find(l => /✗ «۸ ÷ ۳ = ۲»/.test(l)) || '';
    ok(!!lw && /نتیجهٔ او ۲ نمی‌خواند/.test(lw), 'B: the ✗ line shows her span and her result :: ' + lw);
    ok(/به نتیجهٔ اعلام‌شده‌ای نرسیده/.test(lw), 'B: the ✗ that feeds nothing says so (no page question was asked about it)');
    ok(/فقط برای مربی: مقدارِ درست ۲٫۶۶۶۶۷ \(عددِ درست را لو نده؛ بگذار خودش همین تکه را دوباره حساب کند\)/.test(lw), 'B: the correct value only in the coach-only part, under «عددِ درست را لو نده»');
    ok(lw.indexOf('۲٫۶۶۶۶۷') > lw.indexOf('فقط برای مربی'), 'B: the correct value never appears before the coach-only marker');
    const lr = L.find(l => /≈ «۸ ÷ ۳ میشه ۲٫۶۷»/.test(l)) || '';
    ok(!!lr && /نتیجهٔ او ۲٫۶۷ گردِ درست است/.test(lr) && /غلط نخوان/.test(lr), 'B: the correct rounding is listed with «≈» and «not wrong» :: ' + lr);
    const ls = L.find(l => /⟳ کهنه «۱۲ × ۵ = ۶۰»/.test(l)) || '';
    ok(!!ls && /بعداً اصلاح شد \(«۱۲» شد «۱۳»\)/.test(ls) && /فقط برای مربی: با ورودیِ تازه ۶۵ می‌شود/.test(ls), 'B: the stale calc: her span, what changed, and the recompute only for the coach :: ' + ls);
    const lsr = L[L.indexOf(ls) + 1] || '';
    ok(/↳ نتیجهٔ اعلام‌شدهٔ او «جوابم ۶۰ تا» — ⟳ کهنه/.test(lsr), 'B: her result built on the stale line is listed stale under it (derive edge, ruling Q3) :: ' + lsr);
    ok(L.some(l => /✓ «۲ \+ ۲ = ۴» — نتیجهٔ او ۴ دقیق می‌خواند/.test(l)), 'B: an exact line is ✓');
    ok(L.some(l => /✓ «۶۰۰ کم دارم» — نتیجهٔ او ۶۰۰ \(یعنی ۶۰۰۰۰۰، مقیاس از عددهای خودش\) دقیق می‌خواند/.test(l)), 'B (ml2-gaps 3b): a line stored under the carried scale shows HER number and the reading it was checked under, ✓');
    const lrp = L.find(l => /«۱۰ − ۳ = ۸»/.test(l)) || '';
    ok(/↺ جایگزین‌شده «۱۰ − ۳ = ۸» — نتیجهٔ او ۸ — خودش بعداً همین را دوباره حساب کرد/.test(lrp) && !/✗/.test(lrp) && L.some(l => /✓ «۱۰ − ۳ = ۷»/.test(l)), 'B (ml2-gaps 4): the replaced line keeps her own number (8), marked replaced — not a ✗ to discuss; the new line ✓ :: ' + lrp);
    ok(L.every(l => /^# |^- زمینه \(نه پرسشِ دوم\): /.test(l)), 'B: every line of the block is context, never a page question');
    ok(!/\$\d|lit:|expr|ev_t_|\bcw\b|\bd12\b/.test(blk), 'B: her span only — no expr ($k), no ids');
    ok(!/[؟?]/.test(blk), 'B: the block holds no question mark (it can never become the turn\'s page question)');
    ok(/«فقط برای مربی» را به او نگو — عددِ درست را لو نده/.test(blk), 'B: the closing rule keeps «عددِ درست را لو نده»');
    ok(/\(پیامِ پیشین\)/.test(lw), 'B: the line names where it came from (an earlier message)');
    // the cap: the oldest CORRECT lines go first; a ✗ is kept
    const cap = await R.page.evaluate(() => { const ST = APP.STORY, mk = (i, okv) => ({ id: 'c' + i, span: 'سطر ' + i, result: String(i), value: String(okv ? i : i + 1), ok: okv, exact: okv, rounded: false, src_msg: 'm' });
      const a = ST.ml2CalcLines({ calcs: [mk(0, false)].concat(Array.from({ length: 20 }, (_, i) => mk(i + 1, true))), results: [] }, 'm');
      const c = ST.ml2CalcLines({ calcs: Array.from({ length: 14 }, (_, i) => mk(i, false)), results: [] }, 'm');
      return { a: a.lines.map(l => l.slice(0, 12)), ad: a.dropped, c: c.lines.map(l => l.slice(0, 12)), cd: c.dropped, max: ST.ML2_CTX_MAX }; });
    ok(cap.max === 12 && cap.a.length === 12 && cap.ad === 9 && /^✗ «سطر 0»/.test(cap.a[0]) && /سطر 10»/.test(cap.a[1]), 'B: cap 12 — 21 lines ⇒ the ✗ (oldest) kept, the 9 oldest correct lines dropped :: ' + JSON.stringify(cap.a.slice(0, 3)));
    ok(cap.c.length === 12 && cap.cd === 2 && /سطر 2»/.test(cap.c[0]), 'B: cap 12 with no correct line ⇒ the oldest go :: ' + JSON.stringify(cap.c.slice(0, 2)));
    ok(await R.page.evaluate(() => APP.STORY.ml2CoachBlock(APP.ASSIST.cur()).indexOf('سطرِ قدیمی‌ترِ دیگر') < 0), 'B: under the cap no «dropped» note');
    // two-sided: flag on, no store ⇒ no block
    const noStore = await R.page.evaluate(() => { delete APP.ML2_STORE; return [APP.STORY.ml2Store(APP.ASSIST.cur()), APP.STORY.ml2CoachBlock(APP.ASSIST.cur())]; });
    ok(noStore[0] === null && noStore[1] === '', 'B: flag on but no store ⇒ no block (' + JSON.stringify(noStore) + ')');
  } catch (e) { ok(false, 'B: exception ' + String(e && e.stack || e).split('\n').slice(0, 3).join(' | ')); }
  if (R) await R.close().catch(() => { }); }
  await b.close();
  for (const [n, s] of Object.entries(sect)) console.log(n.padEnd(10) + String(s.pass).padStart(5) + ' passed' + (s.fail ? '  ' + s.fail + ' FAILED' : ''));
  console.log('total: ' + pass + ' passed, ' + fails.length + ' failed');
  if (fails.length) { console.log('FAILURES:\n' + fails.join('\n')); process.exitCode = 1; } else console.log('NO ERRORS');
})();
