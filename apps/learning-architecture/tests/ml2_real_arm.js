// ml2 step S6 (docs/decisions/2026-12-23-ml2-design.md §6 «Real-model arm», §7.4 (1), §9 row S6): the REAL-MODEL ARM — the production
// extractor prompt (APP.X48 from src/app/a48_extract.js, with the bundle's flattened schema APP.ML2_SCHEMA) sent to the configured
// production model (gemini-2.5-flash, the page's default in a1_base S.settings) with generationConfig.responseMimeType "application/json"
// + responseSchema = the flattened Gemini schema, through X48.call (the page's own one retry on malformed output). Raw outputs are
// recorded per case, then tests/ml2_score.js scores them per field.
//
// Not a gate (no «test» prefix) and never run by a test: tests/test_ml2_real_arm.js drives it with an injected fetch, no network.
//
// The key: ONLY from an environment variable (LLA_GEMINI_KEY, GEMINI_API_KEY or GOOGLE_API_KEY), sent in the x-goog-api-key header —
// never in the URL, never printed, never written (every text this script prints or stores is scrubbed of it). Without one, the request
// carries a dummy header value, so a network proxy that injects the real key for the host can supply it. With no key at all (no variable
// and no injection: 401 / 403 / API_KEY_INVALID) or the host unreachable, it prints «NO KEY — real-model arm not run» and exits 0: it
// never fails a gate.
//
// Steps:
//   1. schema probe — ONE small request (a synthetic English message, no eval text) with the full flattened responseSchema: «SCHEMA
//      ACCEPTED» (and whether the answer validates), or the API's error printed VERBATIM («SCHEMA REJECTED», exit 1).
//   2. the sample — every eval case, or --n N stratified by field (round-robin over the fields, rarest first; within a field a stable
//      hash order), minus the prompt examples (--examples K per schema family; excluded from scoring, as design §3.1 says).
//   3. the run — rate-limited (--rpm, default 8), resumable (an id already recorded is skipped; --redo-errors re-runs malformed ones);
//      a transport failure (429 / 5xx after backoff, network) is NOT recorded, so a later run retries it.
//   4. the score — tests/ml2_score.js over the recorded ids ⇒ table on stdout, _score.json beside the records.
//
// Usage: node tests/ml2_real_arm.js [--n 120] [--out <dir>] [--model gemini-2.5-flash] [--rpm 8] [--examples 0] [--ids <file>]
//                                   [--probe-only] [--redo-errors] [--dry-run] [--temperature 0.2] [--par 1] [--rec <dir> [--rec-runs <regex>]]
//   --par N runs up to N cases at once (starts still paced by --rpm). --rec <dir> (ml2-b1): the cases are the RECORDED tour turns under
//   <dir> (tests/fixtures/ml2rec layout: <run>/<sid>/ml2rec/tNNN.json; the X48 context exactly as recorded; the reference is that turn's
//   code-blind authored output, by runner-opus — so the score is AGREEMENT with the authored set, not accuracy against ruled labels).
//   Case id: <run>-<session>-tNNN (a run may hold several sessions with the same turn numbers). Default <out> for --rec: tests/ml2_eval/recorded/<model>.rec/.
//   --dry-run builds the sample and every prompt and prints their sizes; no network.
// Records: <out>/<case id>.json = {id, model, v, at, ok, out?, raw, tries[{raw, error}], error, ms, usage}; <out>/_run.json = the run
// manifest (model, contract, sample, example ids). Default <out>: tests/ml2_eval/recorded/<model>/ (design §6).
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const crypto = require('crypto');

const SRC = path.join(fs.realpathSync(path.join(__dirname, '..', 'src')), 'app');
const LLA = path.dirname(path.dirname(SRC)), REPO = path.dirname(path.dirname(LLA));
const E = require('./test_ml2_eval_schema.js');
const Sc = require('./ml2_score.js');
const KEY_VARS = ['LLA_GEMINI_KEY', 'GEMINI_API_KEY', 'GOOGLE_API_KEY'];
const DUMMY = 'proxy-injects-the-key';
const HOST = 'https://generativelanguage.googleapis.com/v1beta/models/';
const NO_KEY = 'NO KEY — real-model arm not run';

/* ---------- the page's extractor in a sandbox: the bundle's generated schema chunk + a48 (as tests/test_ml2_extract.js loads them) ---------- */
function loadX48() {
  const MT = fs.readFileSync(path.join(REPO, 'frontend', 'src', 'lib', 'llaBundle.js'), 'utf8'), manifest = JSON.parse(MT.slice(MT.indexOf('= ') + 2).trim().replace(/;$/, ''));
  const bundle = fs.readFileSync(path.join(REPO, 'frontend', 'public', 'assets', 'lla', manifest.js), 'utf8');
  const B0 = bundle.indexOf('/* ===== ML2_SCHEMA — GENERATED'), B1 = bundle.indexOf('/* ===== ML2_SCHEMA:END ===== */');
  if (B0 < 0 || B1 < B0) throw new Error('the bundle carries no ML2_SCHEMA chunk (run build.py)');
  const APP = { Q31: {} }, ctx = { APP, console }; vm.createContext(ctx);
  vm.runInContext(bundle.slice(B0, B1), ctx, { filename: 'ML2_SCHEMA' });
  vm.runInContext(fs.readFileSync(path.join(SRC, 'a48_extract.js'), 'utf8'), ctx, { filename: 'a48_extract.js' });
  if (APP.ML2_SCHEMA.v !== E.SCHEMA.properties.v.const) throw new Error('the bundle schema ' + APP.ML2_SCHEMA.v + ' ≠ tests/ml2_eval/schema.json ' + E.SCHEMA.properties.v.const + ' (run build.py)');
  return APP.X48;
}

/* ---------- options ---------- */
function parseArgs(a) {
  const o = { n: 0, out: '', model: 'gemini-2.5-flash', rpm: 8, examples: 0, ids: '', probeOnly: false, redo: false, dry: false, temperature: 0.2, par: 1, rec: '', recRuns: '' };
  for (let i = 0; i < a.length; i++) {
    const k = a[i], v = a[i + 1];
    if (k === '--n') { o.n = parseInt(v, 10) || 0; i++; } else if (k === '--out') { o.out = v; i++; } else if (k === '--model') { o.model = v; i++; }
    else if (k === '--rpm') { o.rpm = Math.max(0.1, Number(v) || 8); i++; } else if (k === '--examples') { o.examples = parseInt(v, 10) || 0; i++; }
    else if (k === '--ids') { o.ids = v; i++; } else if (k === '--temperature') { o.temperature = Number(v); i++; }
    else if (k === '--par') { o.par = Math.max(1, parseInt(v, 10) || 1); i++; } else if (k === '--rec') { o.rec = v; i++; } else if (k === '--rec-runs') { o.recRuns = v; i++; }
    else if (k === '--probe-only') o.probeOnly = true; else if (k === '--redo-errors') o.redo = true; else if (k === '--dry-run') o.dry = true;
    else throw new Error('unknown option ' + k);
  }
  if (!o.out) o.out = path.join(LLA, 'tests', 'ml2_eval', 'recorded', o.model.replace(/[^A-Za-z0-9._-]/g, '_') + (o.rec ? '.rec' : ''));
  return o;
}

/* ---------- the sample: stratified by field ---------- */
const hash = s => crypto.createHash('sha256').update(String(s)).digest('hex');
function bucketsOf(cases) {
  const B = {}; Sc.SLOTS.forEach(s => { B[s] = []; });
  for (const c of cases) {
    const lab = E.expand(c), foc = new Set((c.focus || []).flatMap(f => f === 'parts' ? ['parts.data', 'parts.unknown', 'parts.conditions', 'parts.whole'] : [f]));
    for (const s of Sc.SLOTS) if (foc.has(s) || Sc.itemsOf(s, lab).length) B[s].push(c.id);
  }
  Object.keys(B).forEach(s => B[s].sort((x, y) => hash(x) < hash(y) ? -1 : 1));
  return B;
}
function examplesOf(cases, k) {
  if (!k) return [];
  const fam = f => ((E.SCHEMA.properties[f] || {})['x-family'] || f);
  const by = {}; [...cases].sort((x, y) => hash('ex' + x.id) < hash('ex' + y.id) ? -1 : 1).forEach(c => { const f = fam((c.focus || [])[0]); (by[f] = by[f] || []); if (by[f].length < k) by[f].push(c); });
  return Object.keys(by).sort().flatMap(f => by[f]);
}
function sample(cases, n) {
  if (!n || n >= cases.length) return cases.map(c => c.id);
  const B = bucketsOf(cases), order = Object.keys(B).filter(s => B[s].length).sort((x, y) => B[x].length - B[y].length || (x < y ? -1 : 1));
  const got = [], seen = new Set(), pos = {}; order.forEach(s => { pos[s] = 0; });
  while (got.length < n) {
    let moved = false;
    for (const s of order) {
      if (got.length >= n) break;
      while (pos[s] < B[s].length && seen.has(B[s][pos[s]])) pos[s]++;
      if (pos[s] < B[s].length) { const id = B[s][pos[s]++]; seen.add(id); got.push(id); moved = true; }
    }
    if (!moved) break;
  }
  for (const c of cases) { if (got.length >= n) break; if (!seen.has(c.id)) { seen.add(c.id); got.push(c.id); } }
  return got;
}

/* ---------- --rec: the recorded tour turns as cases (ml2-b1 item 8) ---------- */
function recCases(dir, runsRe) {
  const files = []; const walk = d => { let L = []; try { L = fs.readdirSync(d, { withFileTypes: true }); } catch (e) { return; }
    L.forEach(x => { const p = path.join(d, x.name); if (x.isDirectory()) walk(p); else if (/^t\d+\.json$/.test(x.name) && path.basename(d) === 'ml2rec') files.push(p); }); };
  walk(dir); files.sort();
  const out = [];
  for (const f of files) {
    const r = JSON.parse(fs.readFileSync(f, 'utf8')); if (!r || r.ok !== true || !r.out || !r.ctx) continue;
    const rel = path.relative(dir, f).split(path.sep), run = rel[0], id = run + '-' + rel[1] + '-t' + String(r.turn).padStart(3, '0');   // a run may hold several sessions
    if (runsRe && !new RegExp(runsRe).test(run)) continue;
    out.push({ id, src: path.relative(dir, f), by: r.by || '', focus: ['problem_ref'], context: r.ctx, expect: r.out });
  }
  return out;
}

/* ---------- the key and the scrubber ---------- */
function keyOf(env) { for (const k of KEY_VARS) if (env[k] && String(env[k]).trim()) return { key: String(env[k]).trim(), from: k }; return { key: DUMMY, from: 'proxy' }; }
const scrubber = key => s => { s = String(s == null ? '' : s); return key && key !== DUMMY && key.length >= 4 ? s.split(key).join('[key]') : s; };

/* ---------- one Gemini request ---------- */
function body(system, user, req, temperature) {
  return { systemInstruction: { parts: [{ text: system }] }, contents: [{ role: 'user', parts: [{ text: user }] }],
    generationConfig: { temperature: temperature, maxOutputTokens: 8192, responseMimeType: req.responseMimeType, responseSchema: req.responseSchema } };
}
/* ⇒ {status, json, text, netError}; never throws */
async function post(fetchFn, model, key, b) {
  try {
    const r = await fetchFn(HOST + encodeURIComponent(model) + ':generateContent', { method: 'POST', headers: { 'content-type': 'application/json', 'x-goog-api-key': key }, body: JSON.stringify(b) });
    const text = await r.text(); let json = null; try { json = JSON.parse(text); } catch (e) { /* not JSON (a proxy page) */ }
    return { status: r.status, json, text };
  } catch (e) { return { status: 0, json: null, text: '', netError: String(e && (e.cause && e.cause.message || e.message) || e) }; }
}
/* the classes the arm acts on */
function classify(res) {
  const err = (res.json && res.json.error) || null, msg = err ? String(err.message || '') : '', reasons = J(err && err.details || []);
  if (res.status === 0) return { cls: 'unreachable', why: 'the model host is not reachable: ' + res.netError };
  if (res.status === 401 || res.status === 403) return { cls: 'nokey', why: 'HTTP ' + res.status + (msg ? ': ' + msg : '') };
  if (res.status === 400 && (/API_KEY_INVALID|API key not valid|API key expired|missing.*API key/i.test(msg + reasons))) return { cls: 'nokey', why: 'HTTP 400: ' + msg };
  if (res.status === 429 || res.status >= 500) return { cls: 'retry', why: 'HTTP ' + res.status + (msg ? ': ' + msg : '') };
  if (res.status !== 200) return { cls: 'rejected', why: 'HTTP ' + res.status, verbatim: err ? String(err.message || '') + '\n(full error object: ' + J(err) + ')' : res.text };
  const c = res.json && res.json.candidates && res.json.candidates[0];
  const text = c && c.content && c.content.parts ? c.content.parts.map(p => p.text || '').join('') : '';
  return { cls: 'ok', text, finish: c ? c.finishReason : 'none', usage: (res.json && res.json.usageMetadata) || null };
}
const J = x => JSON.stringify(x);
const retryDelay = res => { const d = ((res.json && res.json.error && res.json.error.details) || []).find(x => x && x.retryDelay); const s = d ? parseFloat(d.retryDelay) : NaN; return isFinite(s) ? s * 1000 : 0; };

/* ---------- main ---------- */
async function main(argv, io) {
  io = io || {}; const env = io.env || process.env, log = io.log || (s => console.log(s)), sleep = io.sleep || (ms => new Promise(r => setTimeout(r, ms))), now = io.now || (() => Date.now());
  const fetchFn = io.fetch || (typeof fetch === 'function' ? fetch : null);
  const o = parseArgs(argv), X = loadX48(), K = keyOf(env), scrub = scrubber(K.key), say = s => log(scrub(s));
  const all = o.rec ? recCases(o.rec, o.recRuns) : E.loadAll(), byId = Object.fromEntries(all.map(c => [c.id, c]));
  if (o.rec && !all.length) { say('no recorded turns under ' + o.rec); return 1; }
  const exCases = examplesOf(all, o.examples), exIds = new Set(exCases.map(c => c.id));
  const examples = exCases.map(c => ({ msg: c.context.msg.text, expect: c.expect }));
  const pool = (o.ids ? fs.readFileSync(o.ids, 'utf8').split(/\s+/).filter(Boolean).map(id => byId[id]).filter(Boolean) : all).filter(c => !exIds.has(c.id));
  const ids = sample(pool, o.n);
  const ctxOf = c => o.rec ? JSON.parse(JSON.stringify(c.context)) : X.context({ today: c.context.today, msg: c.context.msg, prev: c.context.prev, reply: c.context.reply, open: c.context.open || {} });
  say('ml2 real-model arm — model ' + o.model + ', contract ' + X.schema().v + ', sample ' + ids.length + ' of ' + all.length + (o.rec ? ' recorded turns (reference: the authored outputs)' : ' cases') + (o.n ? ' (stratified by field)' : '') + ', examples ' + exIds.size + ', rpm ' + o.rpm + ', par ' + o.par + ', key: ' + (K.from === 'proxy' ? 'none in the environment (a dummy header; a proxy may inject it)' : 'from $' + K.from));
  if (o.dry) {
    const sz = ids.map(id => { const p = X.prompt(ctxOf(byId[id]), { examples }); return p.system.length + p.user.length; });
    say('DRY RUN — no network. prompt chars: min ' + Math.min(...sz) + ', max ' + Math.max(...sz) + ', mean ' + Math.round(sz.reduce((a, b) => a + b, 0) / (sz.length || 1)) + '; responseSchema ' + J(X.request().responseSchema).length + ' chars');
    const B = bucketsOf(ids.map(id => byId[id])); say('per field in the sample: ' + Object.entries(B).map(([k, v]) => k + ' ' + v.length).join(', '));
    return 0;
  }
  if (!fetchFn) { say(NO_KEY + ' (no fetch in this node)'); return 0; }

  let last = -Infinity; const gap = 60000 / o.rpm;
  async function paced(b) {
    for (let attempt = 0; ; attempt++) {
      const slot = Math.max(now(), last + gap); last = slot; const wait = slot - now(); if (wait > 0) await sleep(wait);   // a reserved start: concurrent workers (--par) never start together
      const res = await post(fetchFn, o.model, K.key, b), cl = classify(res);
      if (cl.cls !== 'retry' || attempt >= 4) return cl;
      await sleep(Math.max(retryDelay(res), gap * Math.pow(2, attempt + 1)));
    }
  }

  /* 1. the schema probe: one small request, a synthetic English message (no eval text, no owner data) */
  const probeCtx = X.context({ today: { iso: new Date(now()).toISOString().slice(0, 10) }, msg: { id: 'probe', text: 'probe: this message states nothing.' }, open: {} });
  const pp = X.prompt(probeCtx), pr = await paced(body(pp.system, pp.user, X.request({ temperature: 0 }), 0));
  if (pr.cls === 'nokey' || pr.cls === 'unreachable') { say(NO_KEY + ' (' + pr.why + ')'); return 0; }
  if (pr.cls === 'rejected') { say('SCHEMA REJECTED by ' + o.model + ' (' + pr.why + '). The API says, verbatim:\n' + pr.verbatim); return 1; }
  if (pr.cls === 'retry') { say('the probe could not complete (' + pr.why + ') — nothing recorded; run again later'); return 0; }
  const pv = X.parse(pr.text, probeCtx);
  say('SCHEMA ACCEPTED by ' + o.model + ' (responseSchema ' + J(X.request().responseSchema).length + ' chars); the probe answer ' + (pv.ok ? 'validates against ' + X.schema().v : 'is MALFORMED: ' + pv.error) + ' (finish ' + pr.finish + ')');
  if (o.probeOnly) return 0;

  /* 2–3. the run */
  fs.mkdirSync(o.out, { recursive: true });
  const man = { model: o.model, contract: X.schema().v, started: new Date(now()).toISOString(), n: o.n, sample: ids, examples: [...exIds], rpm: o.rpm, temperature: o.temperature, par: o.par, rec: o.rec ? path.relative(LLA, path.resolve(o.rec)) : '' };
  fs.writeFileSync(path.join(o.out, '_run.json'), scrub(J(man, null, 1)));
  let done = 0, skipped = 0, malformed = 0, transport = 0, stop = null, next = 0;
  async function one(id) {
    const f = path.join(o.out, id + '.json');
    if (fs.existsSync(f)) { let keep = true; if (o.redo) { try { keep = JSON.parse(fs.readFileSync(f, 'utf8')).ok === true; } catch (e) { keep = false; } } if (keep) { skipped++; return; } }
    const c = byId[id], ctx = ctxOf(c); let usage = null, abort = null; const t0 = now();
    const transportFn = async (system, user, req) => {
      const cl = await paced(body(system, user, req, o.temperature));
      if (cl.cls === 'ok') { usage = cl.usage; return cl.text; }
      if (cl.cls === 'nokey' || cl.cls === 'unreachable') abort = cl;
      throw new Error(cl.why);
    };
    const r = await X.call(ctx, { transport: transportFn, examples, temperature: o.temperature });
    if (abort) { stop = abort; return; }
    if (!r.ok && r.tries.every(t => /^transport:/.test(t.error))) { transport++; say('  ' + id + ': transport failure, not recorded (' + r.error + ')'); return; }
    const rec = { id, model: o.model, v: X.schema().v, at: new Date(now()).toISOString(), ok: r.ok, raw: (r.tries[r.tries.length - 1] || {}).raw || '', tries: r.tries.map(t => ({ raw: t.raw, error: t.error })), error: r.ok ? '' : r.error, ms: now() - t0, usage };
    if (r.ok) rec.out = r.out; else malformed++;
    fs.writeFileSync(f, scrub(J(rec, null, 1))); done++;
    if (done % 10 === 0) say('  … ' + done + ' recorded (' + malformed + ' malformed after the retry)');
  }
  async function worker() { while (!stop && next < ids.length) await one(ids[next++]); }
  await Promise.all(Array.from({ length: Math.min(o.par, Math.max(1, ids.length)) }, worker));
  if (stop) { say(NO_KEY + ' (' + stop.why + ') — stopped after ' + done + ' recorded'); return 0; }
  say('recorded ' + done + ', already there ' + skipped + ', malformed after the retry ' + malformed + ', transport failures (not recorded) ' + transport);

  /* 4. the score */
  const rep = Sc.score(Sc.readRecords(o.out), { ids, exclude: [...exIds], cases: o.rec ? all : undefined });
  if (o.rec) rep.reference = 'authored outputs (' + (all[0] && all[0].by || 'runner') + ') of ' + man.rec;
  rep.model = o.model; rep.run = man.started;
  fs.writeFileSync(path.join(o.out, '_score.json'), J(rep, null, 1));
  say(Sc.table(rep));
  return 0;
}

module.exports = { main, loadX48, sample, bucketsOf, examplesOf, classify, keyOf, scrubber, parseArgs, recCases, NO_KEY, KEY_VARS, DUMMY, HOST };

if (require.main === module) {
  // Node's built-in fetch reads HTTPS_PROXY only with NODE_USE_ENV_PROXY=1 (Node ≥ 22.21): re-run once with it when a proxy is configured
  if ((process.env.HTTPS_PROXY || process.env.https_proxy) && !process.env.NODE_USE_ENV_PROXY) {
    const r = require('child_process').spawnSync(process.execPath, [__filename].concat(process.argv.slice(2)), { stdio: 'inherit', env: Object.assign({}, process.env, { NODE_USE_ENV_PROXY: '1', NODE_NO_WARNINGS: '1' }) });
    process.exit(r.status == null ? 1 : r.status);
  }
  main(process.argv.slice(2)).then(code => { process.exitCode = code; }, e => { console.log('ml2 real-model arm: ' + String(e && e.message || e).split(keyOf(process.env).key).join('[key]')); process.exitCode = 1; });
}
