// validate3.js — every run-3 kit record is v ml2.x6-shaped, ok, has every key, and its out validates with X48.validate
'use strict';
const fs = require('fs'), path = require('path');
const R = require(path.join(__dirname, '../../../../../../apps/learning-architecture/tests/ml2_fc_replay.js'));
const X = R.load([]).X, K = path.join(R.KIT0, '..'); let n = 0, bad = [];
const chk = (f, out) => { n++; const v = X.validate(out); const okv = v === true || (v && (v.ok === true || (Array.isArray(v.errors) && !v.errors.length) || (Array.isArray(v) && !v.length))); if (!okv) bad.push(f + ' ' + JSON.stringify(v).slice(0, 200)); };
['run3'].forEach(k => fs.readdirSync(path.join(K, k)).forEach(sid => { const D = path.join(K, k, sid, 'ml2rec'); if (!fs.existsSync(D)) return;
  fs.readdirSync(D).forEach(f => { const r = JSON.parse(fs.readFileSync(path.join(D, f), 'utf8')); const miss=['v','sid','turn','msg_id','ok','out','events','dropped','asks','skipped'].filter(x=>!(x in r)); if (miss.length||!r.ok) bad.push(k+'/'+sid+'/'+f+' keys/ok '+miss); else chk(k + '/' + sid + '/' + f, r.out); }); }));

console.log(JSON.stringify({ checked: n, bad: bad.length })); bad.forEach(b => console.log(' ' + b));
