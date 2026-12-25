// validate.js — every recorded ML2FC kit record (run 1, run 2) and every b6 probe output validates with the page's own X48.validate (ml2.x6)
'use strict';
const fs = require('fs'), path = require('path');
const R = require(path.join(__dirname, '../../../../../../apps/learning-architecture/tests/ml2_fc_replay.js'));
const X = R.load([]).X, K = path.join(R.KIT0, '..'); let n = 0, bad = [];
const chk = (f, out) => { n++; const v = X.validate(out); const okv = v === true || (v && (v.ok === true || (Array.isArray(v.errors) && !v.errors.length) || (Array.isArray(v) && !v.length))); if (!okv) bad.push(f + ' ' + JSON.stringify(v).slice(0, 200)); };
['run', 'run2'].forEach(k => fs.readdirSync(path.join(K, k)).forEach(sid => { const D = path.join(K, k, sid, 'ml2rec'); if (!fs.existsSync(D)) return;
  fs.readdirSync(D).forEach(f => { const r = JSON.parse(fs.readFileSync(path.join(D, f), 'utf8')); if (r.ok) chk(k + '/' + sid + '/' + f, r.out); }); }));
const P = path.join(K, 'probe_b6'); fs.readdirSync(P).forEach(f => { const r = JSON.parse(fs.readFileSync(path.join(P, f), 'utf8')); if (r.ok) chk('probe_b6/' + f, r.out); else bad.push('probe_b6/' + f + ' not ok'); });
console.log(JSON.stringify({ checked: n, bad: bad.length })); bad.forEach(b => console.log(' ' + b));
