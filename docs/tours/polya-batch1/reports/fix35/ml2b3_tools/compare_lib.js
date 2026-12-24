// ml2-b3: the ruled-label overlay applier (shared by compare.js and hclass.js)
const copy = x => JSON.parse(JSON.stringify(x));
function applyOps(c, ops, out) {
  const ex = c.expect = copy(c.expect || {});
  for (const o of ops) {
    const [op, f] = o;
    if (op === 'set') ex[f] = copy(o[2]);
    else if (op === 'merge') { ex[f] = ex[f] || []; if (!ex[f][o[2]]) throw new Error(c.id + ': no ' + f + '[' + o[2] + ']'); Object.assign(ex[f][o[2]], copy(o[3])); }
    else if (op === 'keep') ex[f] = (ex[f] || []).filter(x => Object.entries(o[2]).every(([k, v]) => x[k] === v));
    else if (op === 'either') { const got = out && out[f] && out[f][o[2]] ? String(out[f][o[2]][o[3]]) : null; if (got != null && o[4].indexOf(got) >= 0) ex[f][o[2]][o[3]] = got; }
  }
  return c;
}
function ruled(cases, recs, kind, OV) {
  let n = 0; const res = cases.map(c => {
    if (kind === 'eval') { const ops = OV.eval[c.id]; if (!ops) return c; n++; return applyOps(copy(c), ops, recs[c.id] && recs[c.id].out); }
    const m = /^r34_tour_([A-D]_[A-Za-z0-9]+)-.*-t(\d+)$/.exec(c.id); if (!m) return c;
    const e = OV.r34[m[1] + ':' + Number(m[2])]; if (!e) return c;
    if (e.msg_has && String(c.context.msg.text).indexOf(e.msg_has) < 0) return c;
    n++; return applyOps(copy(c), e.ops, recs[c.id] && recs[c.id].out);
  });
  return { cases: res, n };
}
module.exports = { applyOps, ruled };
