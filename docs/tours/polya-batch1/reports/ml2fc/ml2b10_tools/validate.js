// ml2-b10 validate.js — the run 1–5 kit records, every probe_b8, probe_b9 and probe_b10 output — was: ml2-b9 validate.js — the run 1–4 kit records, every probe_b8 and probe_b9 output — was: ml2-b8 validate.js — every record of the run 1 / 2 / 3 / 4 kits (and every probe_b8 output) — was: ml2-b7 validate.js — every record of the run 1 / 2 / 3 kits is ok with every key and its out validates with X48.validate, and every
// probe_b7 output validates too (the real model's answers this builder replayed)
'use strict';
const fs = require('fs'), path = require('path');
const R = require(path.join(__dirname, '../../../../../../apps/learning-architecture/tests/ml2_fc_replay.js'));
const X = R.load([]).X, K = path.join(R.KIT0, '..'); let n = 0; const bad = [], per = {};
const chk = (f, out) => { n++; const v = X.validate(out); const okv = v === true || (v && (v.ok === true || (Array.isArray(v.errors) && !v.errors.length) || (Array.isArray(v) && !v.length))); if (!okv) bad.push(f + ' ' + JSON.stringify(v).slice(0, 200)); };
['run', 'run2', 'run3', 'run4', 'run5'].forEach(k => { per[k] = 0; fs.readdirSync(path.join(K, k)).forEach(sid => { const D = path.join(K, k, sid, 'ml2rec'); if (!fs.existsSync(D)) return;
  fs.readdirSync(D).forEach(f => { const r = JSON.parse(fs.readFileSync(path.join(D, f), 'utf8')); per[k]++; const miss = ['v', 'sid', 'turn', 'msg_id', 'ok', 'out', 'events', 'dropped', 'asks', 'skipped'].filter(x => !(x in r));
    if (miss.length || !r.ok) bad.push(k + '/' + sid + '/' + f + ' keys/ok ' + miss); else chk(k + '/' + sid + '/' + f, r.out); }); }); });
['probe_b8', 'probe_b9', 'probe_b10'].forEach(d => { const P = path.join(K, d); per[d] = 0; fs.readdirSync(P).forEach(f => { const y = JSON.parse(fs.readFileSync(path.join(P, f), 'utf8')); per[d]++; if (!y.ok) bad.push(d + '/' + f + ' not ok'); else chk(d + '/' + f, y.out); }); });
console.log(JSON.stringify({ per, checked: n, bad: bad.length })); bad.forEach(b => console.log(' ' + b));
