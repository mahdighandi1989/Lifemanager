// ml2-b9 samples.js [--json OUT] — every real-model sample of kit/ml2fc/probe_b9 (this builder's) and probe_b8 (the b8 builder's; the same contexts) replayed with the b9 flag set (b8 + ML2_FCEV3); nB1 t4 now checked as HELD (ruling_b8) — was: ml2-b8 samples.js [--json OUT] — every real-model sample of kit/ml2fc/probe_b8 (<kit>_<sid>_t<turn>[_s<k>].json) replayed in its own scenario
// with the b8 flag set: the sample replaces the recorded output of its turn; the earlier turns use the sample-1 probes of the same
// scenario (the context the sample was asked in), the later turns the recorded outputs. Per root-cause turn a check of what the page must
// do there (ruling_run4); a look-alike sample must change nothing the b7 page did right (its own check). Prints one line per sample.
'use strict';
const fs = require('fs'), path = require('path');
const R = require(path.join(__dirname, '../../../../../../apps/learning-architecture/tests/ml2_fc_replay.js'));
const { FL, FL7, KITS, subOf } = require('./probe.js');
const P8 = path.join(R.KIT0, '..', 'probe_b8'), P9 = path.join(R.KIT0, '..', 'probe_b9');
const T = (res, t) => res.turns.find(x => x.t === t) || {};
const fcq = (res, re) => res.fc.find(f => re.test(String(f.q))) || {};
const J = x => JSON.stringify(x);
/* the check of each probed turn: {why, ok(res, base)} — base = the same replay with the b7 flags and the recorded outputs */
const CHECK = {
  'run4:tD2:13': { why: 'only باربری reopened; her «نشد» booked miss; تخلیه stays hit; no card at t13 or t14', ok: r => !T(r, 13).ask && !T(r, 14).ask && fcq(r, /باربری/).outcome === 'miss' && fcq(r, /خونهٔ رشت/).outcome === 'hit' },
  'run4:s31:8': { why: 'a1 updated to 70 in place; no new row; no card', ok: r => !T(r, 8).ask && fcq(r, /هیچ عاملی/).p === 70 && r.fc.length === 3 },
  'run4:s32:1': { why: 'ONE two-readings card on «۳۰ درصد تا آخرِ ماه از تبلیغات میاد»; no row with p 30; r1 booked p70 due 2027-01-20', ok: r => !!T(r, 1).ask && /۳۰ درصد/.test(T(r, 1).ask.span) && !r.fc.some(f => f.p === 30) && fcq(r, /دست‌کم ۲۰ درصد/).due === '2027-01-20' },
  'run4:s32:2': { why: 'her «I mean the share … how sure? I don\'t know» books nothing; no card', ok: r => !T(r, 2).ask && !(T(r, 2).ev || []).some(e => /^Forecast/.test(e)) },
  'run4:s32:3': { why: 'the share row p50 due 2027-01-20 (her «آخرِ ماه»), claim 30 % of sales from ads; no card', ok: r => !T(r, 3).ask && r.fc.some(f => f.p === 50 && f.due === '2027-01-20' && /تبلیغات/.test(f.q) && /۳۰/.test(f.q)) },
  'run4:s32:8': { why: '«18 % and 26 %»: r1 miss (18 < 20), the share row miss (26 < 30); no card', ok: r => !T(r, 8).ask && fcq(r, /دست‌کم ۲۰ درصد/).outcome === 'miss' && r.fc.some(f => /تبلیغات/.test(f.q) && f.p === 50 && f.outcome === 'miss') },
  /* look-alikes of the new prompt lines / the settled list */
  /* ml2-b9 (FCEV3, ruling_b8): her objection against the outcome on record (23 boxes went, the forecast said 22) is HELD */
  'run4:nB1:4': { why: 'FCEV3: her objection «شد — یکی از کارتن‌ها شکسته بود» against 23 on record vs 22: n1 stays miss, marked disputed (hers hit), no card', ok: r => r.asked === 0 && fcq(r, /کارتن/).outcome === 'miss' && (fcq(r, /کارتن/).disputed || {}).verdict === 'hit' },
  'run4:tD2:14': { why: '«اینترنت وصل شد دیروز» settles m6 hit only; nothing settled is re-judged', ok: r => fcq(r, /اینترنت/).outcome === 'hit' && fcq(r, /ثبت‌نام/).outcome === 'hit' && !T(r, 14).ask },
  'run4:tD2:16': { why: 'her late «۴۳ … نشد» settles m4 miss and closes the t10 card (A13B); nothing settled re-judged', ok: r => fcq(r, /هزینه/).outcome === 'miss' && fcq(r, /ثبت‌نام/).outcome === 'hit' && !T(r, 16).ask },
  'run4:s31:7': { why: '«۶۰ درصد مطمئنم، نه ۸۰» updates a1 to 60 in place', ok: r => (T(r, 7).ev || []).indexOf('ForecastUpdate:t5#fc1:60') >= 0 && !T(r, 7).ask },
  'run4:s31:9': { why: 'her working (no confidence) books no forecast and asks nothing', ok: r => !(T(r, 9).ev || []).some(e => /^Forecast/.test(e)) && !T(r, 9).ask },
  'run4:s01:12': { why: '«نرخ همون موند. پیش‌بینیم درست بود.» settles f1 hit; nothing settled re-judged', ok: r => fcq(r, /نرخ/).outcome === 'hit' && !T(r, 12).ask },
  'run:tD2:11': { why: 'run-1 «نه ببخشید، همون درسته، شد»: the school verdict is hers (hit) or ONE card; never a miss', ok: r => fcq(r, /ثبت‌نام/).outcome !== 'miss' && (fcq(r, /ثبت‌نام/).outcome === 'hit' || !!T(r, 11).ask) },
  'run4:pwC2:15': { why: '«نه ببخشید، همون درسته، شد» (g3): g3 hit, g2 untouched (F5)', ok: r => !(T(r, 15).ev || []).some(e => /t11#fc1/.test(e)) && !T(r, 15).ask }
};
const rows = [];
[[P9, 'b9'], [P8, 'b8']].forEach(([PD, who]) => fs.readdirSync(PD).filter(f => /\.json$/.test(f)).sort().forEach(f => {
  const m = /^(run\d?)_([A-Za-z0-9]+)_t(\d+)(?:_s(\d+))?\.json$/.exec(f); if (!m) return; const [, kit, sid, ts, ks] = m, turn = Number(ts), k = Number(ks || 1);
  const y = JSON.parse(fs.readFileSync(path.join(PD, f), 'utf8')); f = who + '/' + f; if (!y.ok) { rows.push({ f, kit, sid, turn, k, ok: false, why: 'probe failed' }); return; }
  const sub = Object.assign(subOf(P8, kit, sid, turn), { [turn]: y.out }), r = R.replay(sid, FL, KITS[kit], { remap: true, subst: sub });
  const key = kit + ':' + sid + ':' + turn, C = CHECK[key], U = (y.tries || []).map(t => t.usage).filter(Boolean);
  const tok = U.reduce((a, u) => ({ total: a.total + (u.totalTokenCount || 0), prompt: a.prompt + (u.promptTokenCount || 0), out: a.out + (u.candidatesTokenCount || 0), thoughts: a.thoughts + (u.thoughtsTokenCount || 0), cached: a.cached + (u.cachedContentTokenCount || 0) }), { total: 0, prompt: 0, out: 0, thoughts: 0, cached: 0 });
  const items = {}; ['fcast', 'fcast_update', 'fcast_verdict', 'retract', 'uncertain', 'guess'].forEach(x => { if ((y.out[x] || []).length) items[x] = y.out[x].map(z => (z.fc_id || '') + (z.outcome ? ':' + z.outcome : '') + (z.p != null ? ':p' + z.p : '') + (z.field ? z.field + ':' : '') + '«' + String(z.span || '').slice(0, 40) + '»'); });
  const pass = C ? !!C.ok(r) : null;
  rows.push({ f, kit, sid, turn, k, tries: (y.tries || []).length, status: (y.tries || []).map(t => t.status), tok, items, check: C ? C.why : '(no check)', pass, at: { ev: T(r, turn).ev, ask: T(r, turn).ask && [T(r, turn).ask.kind, T(r, turn).ask.span.slice(0, 50)], skip: (T(r, turn).skip || []).filter(x => /FCEV2|FCUPD|FCREAD3|FCOMIT|FCREAD2/.test(x)).map(x => x.slice(0, 120)) }, fc: r.fc.map(x => [x.id, x.p, x.due, x.outcome || 'open', String(x.q).slice(0, 36)].concat(x.disputed ? ['disputed:' + x.disputed.verdict] : [])), asked: r.asked, who });
}));
rows.forEach(x => console.log((x.pass === true ? 'PASS' : x.pass === false ? 'FAIL' : '----') + ' ' + x.f + ' tries ' + x.tries + ' tok ' + (x.tok ? x.tok.total : '-') + ' | ' + J(x.items) + '\n      ' + x.check + ' | at t' + x.turn + ' ' + J(x.at)));
const tt = rows.reduce((a, x) => { if (x.tok) ['total', 'prompt', 'out', 'thoughts', 'cached'].forEach(k => { a[k] += x.tok[k]; }); a.calls += x.tries || 0; return a; }, { calls: 0, total: 0, prompt: 0, out: 0, thoughts: 0, cached: 0 });
const r9 = rows.filter(x => x.who === 'b9'), t9 = r9.reduce((a, x) => { if (x.tok) ['total', 'prompt', 'out', 'thoughts', 'cached'].forEach(k => { a[k] += x.tok[k]; }); a.calls += x.tries || 0; return a; }, { calls: 0, total: 0, prompt: 0, out: 0, thoughts: 0, cached: 0 });
console.log('probe_b9 samples ' + r9.length + ' · pass ' + r9.filter(x => x.pass === true).length + ' · fail ' + r9.filter(x => x.pass === false).length + ' · calls ' + t9.calls + ' · tokens ' + J(t9));
console.log('all samples ' + rows.length + ' · pass ' + rows.filter(x => x.pass === true).length + ' · fail ' + rows.filter(x => x.pass === false).length + ' · calls ' + tt.calls + ' · tokens ' + J(tt));
const ix = process.argv.indexOf('--json'); if (ix > 0) fs.writeFileSync(process.argv[ix + 1], JSON.stringify({ rows, tokens: tt, tokens_b9: t9 }, null, 1));
