// ml2 step S5 (docs/decisions/2026-12-23-ml2-design.md §6.1, §9 row S5): the RECORDED SET of extractor outputs for the round-33 replays.
//  The per-turn record «ml2rec» (design §6.1) = {v, sid, turn, msg_id, at, model, by, xv, ctx (the X48 context exactly as sent), tries[{raw,
//  error}], ok, out, events, dropped, asks, skipped, ask, bound, unbound, ms, usage}. The page writes it (a52 SH.afterTurn ⇒
//  window.__llaML2Record) whenever the shadow runs, whatever the transport; tour1_r31_fullreplay.js stores it with LLA_ML2_RECORD=<dir> as
//  <dir>/<run>/<sid>/ml2rec/t<NNN>.json, and reads a run directory of such files back with LLA_ML2_REC=<dir> (its ml2recLoad).
//  This tool makes the set under tests/fixtures/ml2rec/<run>/:
//    author.json        — the outputs as written, code-blind, from the X48 prompt of each turn (her message, the context, the schema):
//                         {run, by: "runner-opus", model, turns: [{t (her text), fields: {only the non-empty fields}}]}. «by: runner-opus»
//                         marks them as runner-written: model-side evidence for the replay, never real-model data.
//    <sid>/ml2rec/t<NNN>.json — the records of the replay that used them (every field of the schema, its explicit empties filled from the
//                         schema itself — the same «looked and found none» the production model must write).
//  Commands:
//    node tests/ml2_rec.js capture --runs A_s08,B_s19 [--out DIR] [--jobs N]   replay with author.json (a turn with none ⇒ the empty output),
//                         write the records + DIR/<run>/prompts.txt (the X48 user part of every turn) + DIR/system.txt + the diff log
//    node tests/ml2_rec.js fix --runs … --from DIR                              copy the records of a capture into tests/fixtures/ml2rec/<run>/
//    node tests/ml2_rec.js check [--runs …]                                     every record is x4-shaped, by runner-opus, and its out validates
//  The fixtures of the runs are tests/fixtures/r33_tour/<run>.json (r33_pack.js).
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const HERE = __dirname, FXR = path.join(HERE, 'fixtures', 'ml2rec');
process.env.LLA_FX_DIR = process.env.LLA_FX_DIR || path.join(HERE, 'fixtures', 'r33_tour');
const SCHEMA = JSON.parse(fs.readFileSync(path.join(HERE, 'ml2_eval', 'schema.json'), 'utf8'));
const J = x => JSON.stringify(x);
const BY = 'runner-opus';

/* ---------- a complete extractor output: the schema's explicit empties + the fields written ---------- */
const deref = s => { while (s && s.$ref) { const d = SCHEMA.$defs[s.$ref.replace('#/$defs/', '')]; s = Object.assign({}, d, s); delete s.$ref; } return s; };
function emptyOf(s0, name) {
  const s = deref(s0), t = [].concat(s.type || []);
  if (name === 'problem_ref') return 'none';
  if (t.includes('array')) return []; if (t.includes('null')) return null; if (t.includes('boolean')) return false;
  if (t.includes('integer')) return s.minimum > 0 ? null : 0;
  if (t.includes('object')) { const o = {}; for (const k of s.required || []) o[k] = emptyOf(s.properties[k], k); return o; }
  if (t.includes('string')) { if ('const' in s) return s.const; if (s.enum) return s.enum.includes('') ? '' : s.enum.includes('none') ? 'none' : s.enum[0]; return ''; }
  return null;
}
function fill(s0, v, name) {
  const s = deref(s0), t = [].concat(s.type || []);
  if (v === undefined) return emptyOf(s0, name);
  if (t.includes('object') && v && typeof v === 'object' && !Array.isArray(v) && s.properties) { const o = {}; for (const k of s.required || []) o[k] = fill(s.properties[k], v[k], k); return o; }
  if (t.includes('array') && Array.isArray(v) && s.items) return v.map(x => fill(s.items, x, name));
  return v;
}
const fullOut = (ctx, fields) => fill(SCHEMA, Object.assign({ v: SCHEMA.properties.v.const, msg_id: ctx.msg.id }, fields || {}), '');

/* ---------- the authored outputs ---------- */
const keyT = (t) => String(t == null ? '' : t).normalize('NFC').replace(/[\u200c\u200d]/g, '').replace(/\s+/g, ' ').trim();
function loadAuthor(run) { const f = path.join(FXR, run, 'author.json'); return fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, 'utf8')) : null; }
/* an author file answers turns by her text, in order (the k-th «آره» gets the k-th entry with that text) */
/* the page's problem ids are time-based (another id in every replay): an author file names them «@P1», «@P2» … = the k-th page problem
   (an id without «#») in the order the contexts of this run first list them; the transport writes the id of THIS replay */
function authorTransport(A) {
  const used = {}, L = (A && A.turns) || [], seenP = [];
  return (ctx) => { ((ctx.open || {}).problems || []).forEach(p => { if (String(p.id).indexOf('#') < 0 && seenP.indexOf(p.id) < 0) seenP.push(p.id); });
    const t = keyT(ctx.msg.text); let hit = -1; for (let i = 0; i < L.length && hit < 0; i++) if (!used[i] && keyT(L[i].t) === t) hit = i;
    if (hit < 0) return fullOut(ctx, {}); used[hit] = 1; const e = L[hit]; if (e.fail) return null; if (e.raw != null) return String(e.raw);
    const f = JSON.parse(JSON.stringify(e.fields || {}).replace(/"@P(\d+)"/g, (m, k) => JSON.stringify(seenP[+k - 1] || ('@P' + k))));
    return fullOut(ctx, f); };
}

/* ---------- the X48 prompt of a context (the page's own a48, with the bundle's schema chunk) ---------- */
let X48 = null;
function x48() {
  if (X48) return X48;
  const html = fs.readFileSync(path.join(HERE, '..', 'dist', 'learning-architecture.html'), 'utf8');
  const B0 = html.indexOf('/* ===== ML2_SCHEMA — GENERATED'), B1 = html.indexOf('/* ===== ML2_SCHEMA:END ===== */');
  if (B0 < 0 || B1 < B0) throw new Error('ml2_rec: the built page has no ML2_SCHEMA chunk (run build.py)');
  const c = { console }; vm.createContext(c); c.APP = {};
  vm.runInContext(html.slice(B0, B1), c); vm.runInContext(fs.readFileSync(path.join(HERE, '..', 'src', 'app', 'a48_extract.js'), 'utf8'), c);
  X48 = c.APP.X48; return X48;
}

function recFiles(dir) { const out = []; const walk = (d) => { let L = []; try { L = fs.readdirSync(d, { withFileTypes: true }); } catch (e) { return; }
  L.forEach(x => { const f = path.join(d, x.name); if (x.isDirectory()) walk(f); else if (/^t\d{3,}\.json$/.test(x.name) && path.basename(d) === 'ml2rec') out.push(f); }); }; walk(dir); return out.sort(); }
function loadRecs(dir) { return recFiles(dir).map(f => JSON.parse(fs.readFileSync(f, 'utf8'))).sort((a, b) => a.turn - b.turn); }

async function capture(args) {
  const { replayRun } = require('./tour1_r31_fullreplay.js'), { chromium } = require('./lla_boot.js');
  const runs = String(args.runs).split(','), out = path.resolve(args.out || path.join(require('os').tmpdir(), 'ml2rec_capture')); fs.mkdirSync(out, { recursive: true });
  const b = await chromium.launch(); const q = runs.slice(), jobs = +(args.jobs || 1);
  const one = async (run) => {
    const A = loadAuthor(run), tr = authorTransport(A), rd = path.join(out, run); fs.rmSync(rd, { recursive: true, force: true });
    const t0 = Date.now(); let R;
    try { R = await replayRun(b, run, { rich: false, ml2: { transport: tr, label: { by: BY, model: BY } }, ml2record: out, ml2diff: path.join(out, '_diff') }); }
    catch (e) { console.log('FAILED', run, e.message); return; }
    const recs = loadRecs(rd), X = x48(); const P = [];
    recs.forEach(r => { P.push('=== ' + run + ' t' + String(r.turn).padStart(3, '0') + ' msg ' + r.msg_id + (r.ok ? '' : ' (FAILED: ' + (r.failed || {}).reason + ')'));
      P.push(X.prompt(r.ctx).user); if (r.dropped && r.dropped.length) P.push('# dropped: ' + J(r.dropped)); if (r.ask) P.push('# asked: ' + J({ id: r.ask.id, kind: r.ask.kind })); P.push(''); });
    fs.writeFileSync(path.join(rd, 'prompts.txt'), P.join('\n'));
    if (recs[0]) fs.writeFileSync(path.join(out, 'system.txt'), X.prompt(recs[0].ctx).system);
    console.log('captured', run, recs.length, 'turns', Math.round((Date.now() - t0) / 1000) + 's', 'author', A ? A.turns.length : 0, 'drops', recs.reduce((a, r) => a + (r.dropped || []).length, 0), 'unmatched', R.unmatched.length);
    await R.close().catch(() => { });
  };
  await Promise.all(Array.from({ length: Math.max(1, jobs) }, async () => { while (q.length) await one(q.shift()); }));
  await b.close();
}
function fix(args) {
  const runs = String(args.runs).split(','), from = path.resolve(args.from);
  runs.forEach(run => { const src = path.join(from, run), dst = path.join(FXR, run);
    fs.readdirSync(dst).forEach(x => { if (x !== 'author.json' && x !== 'CLASS.json') fs.rmSync(path.join(dst, x), { recursive: true, force: true }); });
    recFiles(src).forEach(f => { const rel = path.relative(src, f), d = path.join(dst, rel); fs.mkdirSync(path.dirname(d), { recursive: true });
      const r = JSON.parse(fs.readFileSync(f, 'utf8')); r.ms = 0; fs.writeFileSync(d, JSON.stringify(r, null, 1)); });
    console.log('fixed', run, recFiles(dst).length, 'records'); });
}
function check(args) {
  const runs = args.runs ? String(args.runs).split(',') : fs.readdirSync(FXR).filter(x => fs.statSync(path.join(FXR, x)).isDirectory());
  const X = x48(), bad = []; let n = 0;
  runs.forEach(run => { loadRecs(path.join(FXR, run)).forEach(r => { n++;
    if (r.v !== 'ml2rec.v1') bad.push(run + ' t' + r.turn + ': v ' + r.v);
    if (r.by !== BY) bad.push(run + ' t' + r.turn + ': by ' + r.by);
    if (r.ok) { const e = X.validate(r.out, r.ctx); if (e.length) bad.push(run + ' t' + r.turn + ': ' + e.slice(0, 3).join('; ')); if (r.out.v !== SCHEMA.properties.v.const) bad.push(run + ' t' + r.turn + ': out.v ' + r.out.v); }
    ['sid', 'turn', 'msg_id', 'at', 'model', 'v', 'ctx', 'tries', 'ok', 'out', 'events', 'dropped', 'asks', 'skipped', 'ms', 'usage'].forEach(k => { if (!(k in r)) bad.push(run + ' t' + r.turn + ': no ' + k); }); }); });
  console.log(J({ runs: runs.length, records: n, bad: bad.length })); bad.slice(0, 30).forEach(x => console.log(' - ' + x)); return bad;
}
function parseArgs(a) { const o = {}; for (let i = 0; i < a.length; i++) if (a[i].startsWith('--')) { const k = a[i].slice(2); if (i + 1 < a.length && !a[i + 1].startsWith('--')) o[k] = a[++i]; else o[k] = true; } return o; }
if (require.main === module) {
  const [cmd, ...rest] = process.argv.slice(2), args = parseArgs(rest);
  (cmd === 'capture' ? capture(args) : cmd === 'fix' ? Promise.resolve(fix(args)) : cmd === 'check' ? Promise.resolve(check(args)).then(b => { if (b.length) process.exitCode = 1; }) : Promise.reject(new Error('usage: capture|fix|check')))
    .catch(e => { console.error(e.stack || e); process.exit(2); });
}
module.exports = { fullOut, fill, emptyOf, loadAuthor, authorTransport, loadRecs, recFiles, x48, keyT, BY, FXR, SCHEMA };
