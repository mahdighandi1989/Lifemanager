// ml2 step S6: the real-model arm script tests/ml2_real_arm.js, driven with an INJECTED fetch and a virtual clock — NO NETWORK.
// Sections:
//   1. nokey      no key in the environment: the request carries the dummy x-goog-api-key header (a proxy may inject the real one); on
//                 400 API_KEY_INVALID / 401 / 403 / an unreachable host ⇒ «NO KEY — real-model arm not run», exit 0, nothing written
//   2. schema     the probe sends the full flattened responseSchema with responseMimeType application/json; an API schema error is printed
//                 VERBATIM, exit 1; an accepted schema is reported with whether the answer validates
//   3. run        a «perfect model» (it answers each case with its expanded label): records per case, the score is perfect; the key from
//                 the environment goes ONLY in the header — never in the URL, a log line or a file; a second run skips every recorded id
//                 (resumable, only the probe is sent); malformed twice ⇒ recorded ok:false after the page's one retry; 429 with retryDelay
//                 ⇒ backoff then recorded; 5xx five times ⇒ not recorded (retried by a later run); requests are spaced by 60 000 / rpm ms
//   4. sample     --n is stratified by field (every field with cases is covered), deterministic, unique; prompt examples are excluded
// Exit code 1 on any failure; prints «NO ERRORS» otherwise.
'use strict';
const fs = require('fs');
const os = require('os');
const path = require('path');
const ARM = require('./ml2_real_arm.js');
const E = require('./test_ml2_eval_schema.js');
const Sc = require('./ml2_score.js');

let pass = 0; const fails = []; const sect = {}; let cur = '';
function section(n) { cur = n; sect[n] = sect[n] || { pass: 0, fail: 0 }; }
function ok(cond, what) { if (cond) { pass++; sect[cur].pass++; } else { fails.push('[' + cur + '] ' + what); sect[cur].fail++; } }
const J = x => JSON.stringify(x);
const CASES = E.loadAll(), byId = Object.fromEntries(CASES.map(c => [c.id, c]));
const KEY = 'SENTINEL-test-key-7b1f';   // a fake key: it must never reach a URL, a log line or a file

/* a fake Gemini: route(reqBody) ⇒ {status, json} ; every call is logged with its URL, headers and virtual time */
function harness(route, env) {
  let t = 1e12; const calls = [], logs = [];
  const io = {
    env: env || {}, log: s => logs.push(String(s)), now: () => t, sleep: ms => { t += Math.max(0, ms); return Promise.resolve(); },
    fetch: (url, init) => {
      const b = JSON.parse(init.body); calls.push({ url, headers: init.headers, body: b, at: t });
      const r = route(b, calls.length);
      if (r && r.throw) return Promise.reject(Object.assign(new Error('fetch failed'), { cause: { message: r.throw } }));
      return Promise.resolve({ status: r.status, text: () => Promise.resolve(typeof r.text === 'string' ? r.text : J(r.json)) });
    }
  };
  return { io, calls, logs };
}
const answer = text => ({ status: 200, json: { candidates: [{ content: { parts: [{ text }] }, finishReason: 'STOP' }], usageMetadata: { promptTokenCount: 1, candidatesTokenCount: 1 } } });
const ctxOfUser = b => JSON.parse(b.contents[0].parts[0].text.replace(/^CONTEXT:\n/, '').split('\n\nYOUR PREVIOUS ANSWER')[0]);
function emptyFor(ctx) { return E.expand({ context: { msg: { id: ctx.msg.id } }, expect: {} }); }
const tmpDirs = [];
const tmp = () => { const d = fs.mkdtempSync(path.join(os.tmpdir(), 'ml2arm-')); tmpDirs.push(d); return d; };
const allText = dir => fs.existsSync(dir) ? fs.readdirSync(dir).map(f => fs.readFileSync(path.join(dir, f), 'utf8')).join('\n') : '';

(async () => {
  try {
    /* ================= 1. nokey ================= */
    section('nokey');
    for (const [name, r] of [['400 API_KEY_INVALID', { status: 400, json: { error: { code: 400, message: 'API key not valid. Please pass a valid API key.', status: 'INVALID_ARGUMENT', details: [{ reason: 'API_KEY_INVALID' }] } } }],
      ['401', { status: 401, json: { error: { code: 401, message: 'unauthenticated' } } }], ['403', { status: 403, text: '<html>forbidden</html>' }], ['unreachable', { throw: 'getaddrinfo ENOTFOUND' }]]) {
      const out = path.join(tmp(), 'rec'), h = harness(() => r, {});
      const code = await ARM.main(['--n', '5', '--out', out], h.io);
      ok(code === 0 && h.logs.some(l => l.indexOf(ARM.NO_KEY) === 0), name + ': «' + ARM.NO_KEY + '», exit 0');
      ok(h.calls.length === 1 && h.calls[0].headers['x-goog-api-key'] === ARM.DUMMY && !/[?&]key=/.test(h.calls[0].url), name + ': ONE request, the dummy header for a proxy to replace, no key in the URL');
      ok(!fs.existsSync(out), name + ': nothing written');
    }
    { const h = harness(() => ({ status: 403, json: { error: { message: 'x' } } }), { GEMINI_API_KEY: KEY });
      const code = await ARM.main(['--probe-only'], h.io);
      ok(code === 0 && h.calls[0].headers['x-goog-api-key'] === KEY && h.logs.every(l => l.indexOf(KEY) < 0) && h.logs.some(l => /\$GEMINI_API_KEY/.test(l)), 'a key from the environment: 403 ⇒ NO KEY; the key is in the header only, the log names the variable, never the value'); }

    /* ================= 2. schema ================= */
    section('schema');
    { const verb = { error: { code: 400, message: 'Invalid JSON payload received. Unknown name "propertyOrdering" at \'generation_config.response_schema\': Cannot find field.', status: 'INVALID_ARGUMENT' } };
      const h = harness(() => ({ status: 400, json: verb }), { LLA_GEMINI_KEY: KEY });
      const code = await ARM.main(['--n', '3', '--out', path.join(tmp(), 'r')], h.io), b = h.calls[0].body;
      ok(code === 1 && h.logs.some(l => /^SCHEMA REJECTED/.test(l) && l.indexOf(verb.error.message) >= 0), 'a schema error ⇒ «SCHEMA REJECTED», the API message verbatim, exit 1');
      ok(b.generationConfig.responseMimeType === 'application/json' && b.generationConfig.responseSchema && b.generationConfig.responseSchema.type === 'OBJECT' && b.generationConfig.responseSchema.properties.results.items.properties.calc_id
        && b.generationConfig.responseSchema.properties.deadline_done.items.properties.outcome.type === 'OBJECT' && !/\$ref|additionalProperties/.test(J(b.generationConfig.responseSchema)), 'the probe sends the flattened Gemini schema (x4 fields included; no $ref, no additionalProperties)');
      ok(/probe/.test(b.contents[0].parts[0].text) && !CASES.some(c => b.contents[0].parts[0].text.indexOf(c.context.msg.text) >= 0), 'the probe message is synthetic (no eval text)'); }
    { const h = harness(b => answer(J(emptyFor(ctxOfUser(b)))), { LLA_GEMINI_KEY: KEY });
      const code = await ARM.main(['--probe-only'], h.io);
      ok(code === 0 && h.calls.length === 1 && h.logs.some(l => /^SCHEMA ACCEPTED/.test(l) && /validates against ml2\.x5/.test(l)), 'accepted: reported with the answer validating'); }
    { const h = harness(() => answer('{"v":"ml2.x1"}'), { LLA_GEMINI_KEY: KEY });
      await ARM.main(['--probe-only'], h.io);
      ok(h.logs.some(l => /^SCHEMA ACCEPTED/.test(l) && /MALFORMED/.test(l)), 'accepted but a malformed answer: said so'); }

    /* ================= 3. run ================= */
    section('run');
    const out = path.join(tmp(), 'rec'); let n = 0;
    const X = ARM.loadX48(), byCtx = {};
    CASES.forEach(c => { const k = J(X.context({ today: c.context.today, msg: c.context.msg, prev: c.context.prev, reply: c.context.reply, open: c.context.open || {} })); (byCtx[k] = byCtx[k] || []).push(c); });
    const perfectModel = (b) => {
      const ctx = ctxOfUser(b); if (ctx.msg.id === 'probe') return answer(J(emptyFor(ctx)));
      const c = (byCtx[J(ctx)] || [])[0]; n++;
      return c ? answer('```json\n' + J(E.expand(c)) + '\n```') : answer('no such case');
    };
    const dupCtx = Object.values(byCtx).filter(L => L.length > 1 && L.some(c => J(E.expand(c)) !== J(E.expand(L[0]))));
    let h = harness(perfectModel, { GOOGLE_API_KEY: KEY });
    let code = await ARM.main(['--n', '24', '--out', out, '--rpm', '6'], h.io);
    const recs = fs.readdirSync(out).filter(f => f.charAt(0) !== '_');
    ok(code === 0 && recs.length === 24 && fs.existsSync(path.join(out, '_run.json')) && fs.existsSync(path.join(out, '_score.json')), '24 cases recorded, the manifest and the score written');
    const rep = JSON.parse(fs.readFileSync(path.join(out, '_score.json'), 'utf8'));
    ok(dupCtx.length === 0, 'no two eval cases share a context with different labels (' + dupCtx.length + ')');
    ok(rep.scored === 24 && rep.malformed === 0 && rep.totals.p === 1 && rep.totals.r === 1 && rep.totals.harmful === 0, 'a perfect model scores P = R = 1, nothing harmful');
    ok(h.logs.some(l => /ml2 scorer — contract ml2\.x5/.test(l)), 'the table is printed');
    ok(h.calls.every(c => c.headers['x-goog-api-key'] === KEY && !/key=/.test(c.url) && c.url === ARM.HOST + 'gemini-2.5-flash:generateContent'), 'every request: the key in the header only, the production model');
    ok(allText(out).indexOf(KEY) < 0 && h.logs.every(l => l.indexOf(KEY) < 0), 'the key is in no file and no log line');
    const gaps = h.calls.slice(1).map((c, i) => c.at - h.calls[i].at);
    ok(gaps.every(g => g >= 60000 / 6), 'rate limit: every request at least ' + (60000 / 6) + ' ms after the previous one (min ' + Math.min(...gaps) + ')');
    const r1 = JSON.parse(fs.readFileSync(path.join(out, recs[0]), 'utf8'));
    ok(r1.ok === true && r1.out && r1.v === 'ml2.x5' && r1.model === 'gemini-2.5-flash' && /^```json/.test(r1.raw) && r1.tries.length === 1 && r1.usage, 'a record: ok, out, raw as sent, one try, usage');
    h = harness(perfectModel, { GOOGLE_API_KEY: KEY });
    code = await ARM.main(['--n', '24', '--out', out], h.io);
    ok(code === 0 && h.calls.length === 1 && h.logs.some(l => /already there 24/.test(l)), 'resumable: a second run sends only the probe and skips the 24 recorded ids');
    // malformed twice ⇒ recorded ok:false after the page's one retry; --redo-errors re-runs only that one
    const out2 = path.join(tmp(), 'rec2'); let bad = null;
    h = harness((b, k) => { const ctx = ctxOfUser(b); if (ctx.msg.id === 'probe') return answer(J(emptyFor(ctx))); if (!bad) bad = ctx.msg.text; return ctx.msg.text === bad ? answer('I cannot do that.') : perfectModel(b); }, { GOOGLE_API_KEY: KEY });
    code = await ARM.main(['--n', '6', '--out', out2], h.io);
    const recs2 = fs.readdirSync(out2).filter(f => f.charAt(0) !== '_').map(f => JSON.parse(fs.readFileSync(path.join(out2, f), 'utf8')));
    const badRec = recs2.find(r => !r.ok);
    ok(code === 0 && recs2.length === 6 && badRec && badRec.tries.length === 2 && /not JSON/.test(badRec.error) && h.calls.length === 1 + 5 + 2, 'malformed twice ⇒ recorded ok:false after ONE retry (' + (h.calls.length) + ' requests)');
    const rep2 = JSON.parse(fs.readFileSync(path.join(out2, '_score.json'), 'utf8'));
    ok(rep2.malformed === 1 && rep2.scored === 6, 'the scorer counts it malformed (nothing booked)');
    h = harness(perfectModel, { GOOGLE_API_KEY: KEY });
    code = await ARM.main(['--n', '6', '--out', out2, '--redo-errors'], h.io);
    ok(h.calls.length === 2 && JSON.parse(fs.readFileSync(path.join(out2, '_score.json'), 'utf8')).malformed === 0, '--redo-errors re-runs only the malformed record');
    // 429 with retryDelay ⇒ backoff, then recorded; 5xx five times ⇒ not recorded
    const out3 = path.join(tmp(), 'rec3'); let k429 = 0;
    h = harness(b => { const ctx = ctxOfUser(b); if (ctx.msg.id !== 'probe' && k429 < 2) { k429++; return { status: 429, json: { error: { code: 429, message: 'quota', details: [{ '@type': 'type.googleapis.com/google.rpc.RetryInfo', retryDelay: '37s' }] } } }; } return perfectModel(b); }, { GOOGLE_API_KEY: KEY });
    code = await ARM.main(['--n', '2', '--out', out3, '--rpm', '60'], h.io);
    const g429 = h.calls[2].at - h.calls[1].at;
    ok(code === 0 && fs.readdirSync(out3).filter(f => f.charAt(0) !== '_').length === 2 && g429 >= 37000, '429 ⇒ waits the API\'s retryDelay (' + g429 + ' ms), then recorded');
    const out4 = path.join(tmp(), 'rec4');
    h = harness(b => ctxOfUser(b).msg.id === 'probe' ? perfectModel(b) : { status: 503, json: { error: { code: 503, message: 'overloaded' } } }, { GOOGLE_API_KEY: KEY });
    code = await ARM.main(['--n', '2', '--out', out4], h.io);
    ok(code === 0 && fs.readdirSync(out4).filter(f => f.charAt(0) !== '_').length === 0 && h.logs.some(l => /transport failures \(not recorded\) 2/.test(l)), '503 every time ⇒ nothing recorded (a later run retries), exit 0');
    // the key turns invalid in the middle of a run ⇒ NO KEY, stops, keeps what was recorded
    const out5 = path.join(tmp(), 'rec5'); let k5 = 0;
    h = harness(b => { if (ctxOfUser(b).msg.id === 'probe') return perfectModel(b); k5++; return k5 <= 2 ? perfectModel(b) : { status: 403, json: { error: { message: 'denied' } } }; }, { GOOGLE_API_KEY: KEY });
    code = await ARM.main(['--n', '5', '--out', out5], h.io);
    ok(code === 0 && h.logs.some(l => l.indexOf(ARM.NO_KEY) === 0 && /stopped after 2 recorded/.test(l)) && fs.readdirSync(out5).filter(f => f.charAt(0) !== '_').length === 2, 'a 403 in the middle ⇒ NO KEY, stop, the 2 records kept');

    /* ================= 4. sample ================= */
    section('sample');
    const S40 = ARM.sample(CASES, 40), S40b = ARM.sample(CASES, 40), B = ARM.bucketsOf(CASES), Bs = ARM.bucketsOf(S40.map(id => byId[id]));
    ok(S40.length === 40 && new Set(S40).size === 40 && J(S40) === J(S40b), '--n 40: 40 unique ids, deterministic');
    ok(Object.keys(B).filter(k => B[k].length).every(k => Bs[k].length >= 1), 'every field with eval cases is in the sample');
    ok(ARM.sample(CASES, 0).length === CASES.length && ARM.sample(CASES, 99999).length === CASES.length, 'no --n (or n ≥ the set) ⇒ every case');
    const ex = ARM.examplesOf(CASES, 2), fams = new Set(Object.values(E.SCHEMA.properties).map(p => p['x-family']).filter(Boolean));
    ok(ex.length >= fams.size && ex.length <= 2 * (fams.size + 2), '--examples 2: two per schema family (' + ex.length + ')');
    { const out6 = path.join(tmp(), 'rec6'); h = harness(perfectModel, { GOOGLE_API_KEY: KEY });
      await ARM.main(['--n', '8', '--out', out6, '--examples', '1'], h.io);
      const man = JSON.parse(fs.readFileSync(path.join(out6, '_run.json'), 'utf8'));
      ok(man.examples.length > 0 && man.sample.every(id => man.examples.indexOf(id) < 0) && /Example 1: message/.test(h.calls[1].body.systemInstruction.parts[0].text), 'examples go in the prompt and are excluded from the sample (and the score)'); }
    /* ml2-b1: --par (concurrent cases, starts still paced by --rpm) and --rec (the recorded tour turns as cases; reference = the authored output) */
    { const fx = path.join(__dirname, 'fixtures', 'ml2rec'), recDir = tmp();
      const runs = fs.readdirSync(fx).filter(r => /^r34_tour_/.test(r)).slice(0, 2);
      for (const r of runs) { const sid = fs.readdirSync(path.join(fx, r)).find(x => fs.statSync(path.join(fx, r, x)).isDirectory()); const src = path.join(fx, r, sid, 'ml2rec'), dst = path.join(recDir, r, sid, 'ml2rec');
        fs.mkdirSync(dst, { recursive: true }); fs.readdirSync(src).filter(f => /^t00[1-3]\.json$/.test(f)).forEach(f => fs.copyFileSync(path.join(src, f), path.join(dst, f))); }
      const RC = ARM.recCases(recDir), byRecCtx = {}; RC.forEach(c => { byRecCtx[J(c.context)] = c; });
      ok(RC.length === 6 && new Set(RC.map(c => c.id)).size === RC.length && RC.every(c => /^r34_tour_[^-]+-[^-]+-t00[1-3]$/.test(c.id) && c.expect && c.expect.v), '--rec: one case per recorded turn, unique id <run>-<session>-tNNN, the reference is the authored output (' + RC.length + ')');
      ok(ARM.recCases(recDir, '^' + runs[0] + '$').length === 3, '--rec-runs narrows to the named runs');
      const recModel = b => { const ctx = ctxOfUser(b); if (ctx.msg.id === 'probe') return answer(J(emptyFor(ctx))); const c = byRecCtx[J(ctx)]; return c ? answer(J(c.expect)) : answer('no such turn'); };
      const outR = path.join(tmp(), 'recR'); h = harness(recModel, { GOOGLE_API_KEY: KEY });
      { /* a virtual clock for concurrent sleepers: each sleep wakes at ITS time, the earliest first (the plain harness adds every sleep to one clock) */
        let tv = h.io.now(), sched = false; const q = []; h.io.now = () => tv;
        const pump = () => { if (sched) return; sched = true; setImmediate(() => { sched = false; q.sort((x, y) => x.at - y.at); const x = q.shift(); if (x) { tv = Math.max(tv, x.at); x.r(); } if (q.length) pump(); }); };
        h.io.sleep = ms => new Promise(r => { q.push({ at: tv + Math.max(0, ms), r }); pump(); });
        const f0 = h.io.fetch; h.io.fetch = (u, init) => { const p = f0(u, init); h.calls[h.calls.length - 1].at = tv; return p; }; }
      const codeR = await ARM.main(['--rec', recDir, '--out', outR, '--par', '3', '--rpm', '60'], h.io);
      const repR = JSON.parse(fs.readFileSync(path.join(outR, '_score.json'), 'utf8'));
      ok(codeR === 0 && repR.scored === 6 && repR.malformed === 0 && repR.totals.p === 1 && repR.totals.r === 1 && /authored/.test(repR.reference || ''), '--rec: a model that answers the authored outputs agrees fully (P = R = 1, the exact context as recorded is sent)');
      const at = h.calls.map(c => c.at); ok(at.every((t, i) => i === 0 || t - at[i - 1] >= 1000 - 1e-6), '--par 3: every start is still spaced by 60 000 / rpm ms (' + at.length + ' calls)');
      ok(JSON.parse(fs.readFileSync(path.join(outR, '_run.json'), 'utf8')).par === 3 && ARM.parseArgs(['--par', '4']).par === 4 && ARM.parseArgs([]).par === 1, '--par is recorded in the manifest; default 1'); }
    ok(ARM.keyOf({}).key === ARM.DUMMY && ARM.keyOf({ GEMINI_API_KEY: ' k ' }).key === 'k' && ARM.scrubber('abcdef')('x abcdef y') === 'x [key] y', 'keyOf / scrubber');
    ok(!/\bhttps?:\/\/(?!generativelanguage\.googleapis\.com)/.test(fs.readFileSync(path.join(__dirname, 'ml2_real_arm.js'), 'utf8').replace(/\/\/.*$/gm, '')), 'the script talks to the Gemini host only');
  } catch (e) { fails.push('[' + cur + '] threw: ' + (e && e.stack || e)); }
  finally { tmpDirs.forEach(d => fs.rmSync(d, { recursive: true, force: true })); }

  for (const [nm, s] of Object.entries(sect)) console.log(nm.padEnd(10) + String(s.pass).padStart(6) + ' passed' + (s.fail ? '  ' + s.fail + ' FAILED' : ''));
  console.log('total: ' + pass + ' passed, ' + fails.length + ' failed');
  if (fails.length) { console.log('FAILURES:\n' + fails.slice(0, 80).join('\n')); process.exitCode = 1; }
  else console.log('NO ERRORS');
})();
