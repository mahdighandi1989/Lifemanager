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
//    node tests/ml2_rec.js refresh [--runs …] [--src DIR] [--dry] [--cap DIR] [--fxr DIR]   recompute ONLY the stored `events` (and, ml2-gaps2, `skipped`) of every record with the a49 / a50
//                         of src/app (or DIR): EV49.fromExtract over the record's own out and ctx, the session's earlier events as the log — the
//                         outputs, contexts and labels stay untouched; prints every changed path; stamps `evv` (the a49 the events were made with).
//                         ml2-b2 (ruling Q6): with --cap DIR (a scratch `capture` of the same runs) a turn whose `dropped` / `asks` changed is written too,
//                         but ONLY when the capture's record of that turn has a byte-identical `out` and exactly these dropped / asks; each such write
//                         is printed and appended to <fixtures>/_refresh_writes.jsonl; otherwise «NOT WRITTEN (re-capture: …)». --fxr: another root
//  Every record a capture / fix / refresh writes carries `evv` = «a49:<sha1 of a49_events.js, 10 hex>»: test_ml2_replay reports a stale
//  recording (made under another a49 or contract) by name instead of as a bare event diff.
//  The fixtures of the runs are tests/fixtures/r33_tour/<run>.json (r33_pack.js).
//  ml2rec35 (round 34): a run named «r34_tour/<G_sid>» is the round-34 fixture tests/fixtures/r34_tour/<G_sid>.json (r34_pack.js) — the replay's own
//  fxPath resolves «<dir>/<name>» beside the r33 directory; its recorded set lives in tests/fixtures/ml2rec/r34_tour_<G_sid>/ (the same
//  «/» ⇒ «_» directory name the replay's LLA_ML2_RECORD / LLA_ML2_DIFF and ml2_classify's CLASS.json already use). A bare name stays the
//  r33 run, exactly as before. `--fx DIR` (or LLA_FX_DIR) points bare names at another fixture directory.
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const HERE = __dirname, FXR = path.join(HERE, 'fixtures', 'ml2rec');
{ const i = process.argv.indexOf('--fx'); if (i > 0 && process.argv[i + 1]) process.env.LLA_FX_DIR = path.resolve(process.argv[i + 1]); }
process.env.LLA_FX_DIR = process.env.LLA_FX_DIR || path.join(HERE, 'fixtures', 'r33_tour');
/* run name ⇔ its directory under FXR: «r34_tour/A_s02» ⇔ «r34_tour_A_s02»; a bare r33 name is its own directory */
const dirOf = (run) => String(run).replace(/[\\/]/g, '_');
const runOf = (dir) => String(dir).replace(/^(r\d+_tour)_/, '$1/');
const SCHEMA = JSON.parse(fs.readFileSync(path.join(HERE, 'ml2_eval', 'schema.json'), 'utf8'));
const J = x => JSON.stringify(x);
const BY = 'runner-opus';

/* ---------- a complete extractor output: the schema's explicit empties + the fields written ---------- */
const deref = s => { while (s && s.$ref) { const d = SCHEMA.$defs[s.$ref.replace('#/$defs/', '')]; s = Object.assign({}, d, s); delete s.$ref; } return s; };
function emptyOf(s0, name, ctx) {
  const s = deref(s0), t = [].concat(s.type || []);
  if (name === 'problem_ref') return (ctx && ctx.problem_ref) || 'none';   // ml2-b2 (x6): an item's problem is the message's unless written
  if (t.includes('array')) return []; if (t.includes('null')) return null; if (t.includes('boolean')) return false;
  if (t.includes('integer')) return s.minimum > 0 ? null : 0;
  if (t.includes('object')) { const o = {}; for (const k of s.required || []) o[k] = emptyOf(s.properties[k], k, ctx); return o; }
  if (t.includes('string')) { if ('const' in s) return s.const; if (s.enum) return s.enum.includes('') ? '' : s.enum.includes('none') ? 'none' : s.enum[0]; return ''; }
  return null;
}
function fill(s0, v, name, ctx) {
  const s = deref(s0), t = [].concat(s.type || []);
  if (v === undefined) return emptyOf(s0, name, ctx);
  if (typeof v === 'string' && t.includes('object') && s.properties && s.properties.span) v = { span: v };   // ml2.x6: a part authored as a bare span
  if (t.includes('object') && v && typeof v === 'object' && !Array.isArray(v) && s.properties) { const o = {}; for (const k of s.required || []) o[k] = fill(s.properties[k], v[k], k, ctx); return o; }
  if (t.includes('array') && Array.isArray(v) && s.items) return v.map(x => fill(s.items, x, name, ctx));
  return v;
}
/* ml2-b2 (x6): an item without its own problem_ref takes the message's (as the eval expansion does); the message's own default stays «none» */
const fullOut = (ctx, fields) => { const f = fields || {}; return fill(SCHEMA, Object.assign({ v: SCHEMA.properties.v.const, msg_id: ctx.msg.id }, f), '', { problem_ref: f.problem_ref }); };

/* ---------- the authored outputs ---------- */
const keyT = (t) => String(t == null ? '' : t).normalize('NFC').replace(/[\u200c\u200d]/g, '').replace(/\s+/g, ' ').trim();
function loadAuthor(run) { const f = path.join(FXR, dirOf(run), 'author.json'); return fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, 'utf8')) : null; }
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
    const A = loadAuthor(run), tr = authorTransport(A), rd = path.join(out, dirOf(run)); fs.rmSync(rd, { recursive: true, force: true });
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
  runs.forEach(run => { const src = path.join(from, dirOf(run)), dst = path.join(FXR, dirOf(run)); fs.mkdirSync(dst, { recursive: true });
    fs.readdirSync(dst).forEach(x => { if (x !== 'author.json' && x !== 'CLASS.json' && x !== 'DIFF.json') fs.rmSync(path.join(dst, x), { recursive: true, force: true }); });   // DIFF.json: test_ml2_replay's expected log (BLESS rewrites it)
    recFiles(src).forEach(f => { const rel = path.relative(src, f), d = path.join(dst, rel); fs.mkdirSync(path.dirname(d), { recursive: true });
      const r = JSON.parse(fs.readFileSync(f, 'utf8')); r.ms = 0; r.evv = evStamp(); fs.writeFileSync(d, JSON.stringify(r, null, 1)); });
    console.log('fixed', run, recFiles(dst).length, 'records'); });
}
function check(args) {
  const runs = args.runs ? String(args.runs).split(',') : fs.readdirSync(FXR).filter(x => fs.statSync(path.join(FXR, x)).isDirectory()).map(runOf);
  const X = x48(), bad = []; let n = 0;
  runs.forEach(run => { loadRecs(path.join(FXR, dirOf(run))).forEach(r => { n++;
    if (r.v !== 'ml2rec.v1') bad.push(run + ' t' + r.turn + ': v ' + r.v);
    if (r.by !== BY) bad.push(run + ' t' + r.turn + ': by ' + r.by);
    if (r.ok) { const e = X.validate(r.out, r.ctx); if (e.length) bad.push(run + ' t' + r.turn + ': ' + e.slice(0, 3).join('; ')); if (r.out.v !== SCHEMA.properties.v.const) bad.push(run + ' t' + r.turn + ': out.v ' + r.out.v); }
    ['sid', 'turn', 'msg_id', 'at', 'model', 'v', 'ctx', 'tries', 'ok', 'out', 'events', 'dropped', 'asks', 'skipped', 'ms', 'usage'].forEach(k => { if (!(k in r)) bad.push(run + ' t' + r.turn + ': no ' + k); }); }); });
  console.log(J({ runs: runs.length, records: n, bad: bad.length })); bad.slice(0, 30).forEach(x => console.log(' - ' + x)); return bad;
}
/* the a49 a set of events was made with (a content stamp: a change of the store code is visible on every record) */
function evStamp(srcDir) { return 'a49:' + require('crypto').createHash('sha1').update(fs.readFileSync(path.join(srcDir || path.join(HERE, '..', 'src', 'app'), 'a49_events.js'))).digest('hex').slice(0, 10); }
function loadStore(srcDir) {
  const S = srcDir || path.join(HERE, '..', 'src', 'app'), c = { console }; vm.createContext(c); c.APP = {};
  for (const f of ['a50_verify.js', 'a49_events.js']) vm.runInContext(fs.readFileSync(path.join(S, f), 'utf8'), c, { filename: f });
  return c.APP.EV49;
}
function calendar(today) { const A = { S: {}, h: () => '', fa: x => String(x), today: () => today }, c = { APP: A, window: {}, console }; vm.createContext(c);
  vm.runInContext(fs.readFileSync(path.join(HERE, '..', 'src', 'app', 'a43_age.js'), 'utf8'), c, { filename: 'a43_age.js' }); return A.AGE; }
function diffPaths(a, b, p, out) { if (J(a) === J(b)) return; if (a && b && typeof a === 'object' && typeof b === 'object') { new Set([...Object.keys(a), ...Object.keys(b)]).forEach(k => diffPaths(a[k], b[k], p + '.' + k, out)); return; } out.push(p + ': ' + J(a) + ' ⇒ ' + J(b)); }
function refresh(args) {
  const ROOT = args.fxr ? path.resolve(args.fxr) : FXR;   // --fxr: another fixture root (a test's scratch copy)
  const runs = args.runs ? String(args.runs).split(',') : fs.readdirSync(ROOT).filter(x => fs.statSync(path.join(ROOT, x)).isDirectory()).map(runOf);
  const EV = loadStore(args.src), stamp = evStamp(args.src); let nRec = 0, nCh = 0; const changes = [], writes = [];
  runs.forEach(run => { const files = recFiles(path.join(ROOT, dirOf(run))), R = files.map(f => ({ f, r: JSON.parse(fs.readFileSync(f, 'utf8')) })), bySid = {};
    R.forEach(x => (bySid[x.r.sid] = bySid[x.r.sid] || []).push(x));
    Object.values(bySid).forEach(L => { L.sort((a, b) => a.r.turn - b.r.turn); const log = [];
      L.forEach(({ f, r }) => { nRec++;
        if (r.ok && r.out) { const by = (r.events[0] || {}).by || 'extractor@shadow', at = (r.events[0] || {}).at || r.at;
          const x = EV.fromExtract(r.out, r.ctx, { at, by, run: 't' + r.turn, G: calendar(r.ctx.today.iso), log: log.slice() });
          const out = []; diffPaths(r.events, x.events, 'events', out);
          /* ml2-gaps2: `skipped` (the verifier's quiet notes: a wrong line kept, a quiet hold) is made by the same fromExtract — refreshed with the
             events; `dropped` / `asks` are what the page did with her turn: a difference there is printed and NOT written (re-capture instead) */
          const sk = (x.skipped || []).map(o => JSON.parse(J(o))); diffPaths(r.skipped || [], sk, 'skipped', out);
          const warn = [], nd = JSON.parse(J(x.dropped || [])), na = JSON.parse(J(x.asks || [])); diffPaths(r.dropped || [], nd, 'dropped', warn); diffPaths(r.asks || [], na, 'asks', warn);
          /* ml2-b2 (ruling Q6): `dropped` / `asks` are written ONLY when a scratch re-capture (--cap DIR, the capture's own records of this run)
             holds the same turn with a BYTE-IDENTICAL output (out) and the page made exactly these dropped / asks there; every such write is
             printed and logged (tests/fixtures/ml2rec/_refresh_writes.jsonl). Otherwise it is printed and not written (re-capture instead) */
          let capOk = '';
          if (warn.length && args.cap) { const cr = capRec(args.cap, run, r);
            if (!cr) capOk = 'no capture record of this turn'; else if (J(cr.out) !== J(r.out)) capOk = 'the capture\'s output differs';
            else if (J(cr.dropped || []) !== J(nd) || J(cr.asks || []) !== J(na)) capOk = 'the capture\'s dropped / asks differ from this refresh';
            else { r.dropped = nd; r.asks = na; capOk = 'WRITTEN'; writes.push({ run, turn: r.turn, sid: r.sid, msg_id: r.msg_id, cap: path.relative(path.resolve(args.cap), cr.__f), stamp, dropped: nd.length, asks: na.length }); } }
          warn.forEach(o => changes.push(run + ' t' + r.turn + (capOk === 'WRITTEN' ? ' WRITTEN (capture: byte-identical output): ' : ' NOT WRITTEN (re-capture' + (capOk ? ': ' + capOk : '') + '): ') + o));
          if (out.length) { nCh++; out.forEach(o => changes.push(run + ' t' + r.turn + ' ' + o)); r.events = x.events; r.skipped = sk; }
          x.events.forEach(e => log.push(e)); }
        r.evv = stamp; if (!args.dry) fs.writeFileSync(f, JSON.stringify(r, null, 1)); }); }); });
  if (writes.length && !args.dry) fs.appendFileSync(path.join(ROOT, '_refresh_writes.jsonl'), writes.map(w => J(Object.assign({ at: new Date().toISOString() }, w))).join('\n') + '\n');
  console.log(J({ runs: runs.length, records: nRec, changed: nCh, stamp, dry: !!args.dry, written_from_capture: writes.length })); changes.forEach(c => console.log(' - ' + c)); return changes;
}
/* the capture's record of the same turn (same run, same turn number, same message text) — a capture's session ids are its own */
function capRec(dir, run, r) {
  const L = recFiles(path.join(path.resolve(dir), dirOf(run))).map(f => Object.assign(JSON.parse(fs.readFileSync(f, 'utf8')), { __f: f }));
  return L.find(x => x.turn === r.turn && keyT(((x.ctx || {}).msg || {}).text) === keyT(((r.ctx || {}).msg || {}).text)) || null;
}
function parseArgs(a) { const o = {}; for (let i = 0; i < a.length; i++) if (a[i].startsWith('--')) { const k = a[i].slice(2); if (i + 1 < a.length && !a[i + 1].startsWith('--')) o[k] = a[++i]; else o[k] = true; } return o; }
if (require.main === module) {
  const [cmd, ...rest] = process.argv.slice(2), args = parseArgs(rest);
  (cmd === 'capture' ? capture(args) : cmd === 'fix' ? Promise.resolve(fix(args)) : cmd === 'check' ? Promise.resolve(check(args)).then(b => { if (b.length) process.exitCode = 1; }) : cmd === 'refresh' ? Promise.resolve(refresh(args)) : Promise.reject(new Error('usage: capture|fix|check|refresh')))
    .catch(e => { console.error(e.stack || e); process.exit(2); });
}
module.exports = { dirOf, runOf, evStamp, refresh, fullOut, fill, emptyOf, loadAuthor, authorTransport, loadRecs, recFiles, x48, keyT, BY, FXR, SCHEMA };
