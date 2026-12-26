// ml2-b10 probe.js (the b9 probe with the b10 flags ML2_A13D, ML2_FCHELDV, ML2_FCSUBJ and run 5; OUTDIR = kit/ml2fc/probe_b10) — was: ml2-b9 probe.js (the b8 probe with the b9 flag ML2_FCEV3; OUTDIR = kit/ml2fc/probe_b9) — was: ml2-b8 probe.js (the b7 probe with the b8 flags and run 4; SAMPLES: OUTDIR/<kit>_<sid>_t<turn>[_s<k>].json) — was: ml2-b7 probe.js OUTDIR KIT:SID:TURN … (the b6 probe with the b7 flags and run 3) — the real model (gemini-3.5-flash, through the agent proxy; the request carries only the dummy header
// «proxy-injects-the-key», the key is never read, printed or stored) on the turns whose b6 behaviour depends on the model (a context the
// recording never had: a merged row, a page card shown, a hold kept with her sentence, the b6 boundary lines). KIT = run | run2.
// The context is the replay's own store up to that turn with the b5 + b6 flags (earlier probed turns of the same kit / scenario replace
// their recorded outputs; recorded ids of merged rows remapped). Writes OUTDIR/<kit>_<sid>_t<turn>.json {kit, sid, turn, ctx, tries, ok, out}.
// One retry on a malformed answer, as X48.call.
'use strict';
const fs = require('fs'), path = require('path');
const R = require(path.join(__dirname, '../../../../../../apps/learning-architecture/tests/ml2_fc_replay.js'));
const FL = ['ML2_A11', 'ML2_A13', 'ML2_FCKEEP', 'ML2_FCDUE', 'ML2_FCSURE', 'ML2_FCCAL', 'ML2_FCASK', 'ML2_FCTOL', 'ML2_FCOMIT', 'ML2_FCEV', 'ML2_FC',
  'ML2_FCASK2', 'ML2_FCREAD2', 'ML2_FCHELD', 'ML2_FCTOL2', 'ML2_FCONE', 'ML2_FCMISS', 'ML2_FCDUE2',
  'ML2_FCTOL3', 'ML2_A13B', 'ML2_FCASK3', 'ML2_FCMISS2', 'ML2_FCBIND', 'ML2_FCHOLD', 'ML2_FCHELD2',
  'ML2_FCEV2', 'ML2_FCUPD', 'ML2_FCREAD3', 'ML2_A13C', 'ML2_FCEV3',
  'ML2_A13D', 'ML2_FCHELDV', 'ML2_FCSUBJ'];
const FL6 = FL.slice(0, FL.indexOf('ML2_FCTOL3')), FL7 = FL.slice(0, FL.indexOf('ML2_FCEV2')), FL8 = FL.slice(0, FL.indexOf('ML2_FCEV3')), FL9 = FL.slice(0, FL.indexOf('ML2_A13D'));
const KITS = { run: R.KIT0, run2: path.join(R.KIT0, '..', 'run2'), run3: path.join(R.KIT0, '..', 'run3'), run4: path.join(R.KIT0, '..', 'run4'), run5: path.join(R.KIT0, '..', 'run5') };
const HOST = 'https://generativelanguage.googleapis.com/v1beta/models/', DUMMY = 'proxy-injects-the-key', MODEL = 'gemini-3.5-flash';
const subOf = (out, kit, sid, turn) => { const o = {}; if (!fs.existsSync(out)) return o; fs.readdirSync(out).forEach(g => { const m = new RegExp('^' + kit + '_' + sid + '_t(\\d+)\\.json$').exec(g); if (m && Number(m[1]) < turn) { const y = JSON.parse(fs.readFileSync(path.join(out, g), 'utf8')); if (y.ok) o[Number(m[1])] = y.out; } }); return o; };
module.exports = { FL, FL6, FL7, FL8, FL9, KITS, subOf };
if (require.main === module) {
  const [out, ...items] = process.argv.slice(2); fs.mkdirSync(out, { recursive: true });
  (async () => {
    for (const it of items) {
      const [kit, sid, t, kk] = it.split(':'), turn = Number(t), f = path.join(out, kit + '_' + sid + '_t' + turn + (kk && kk !== '1' ? '_s' + kk : '') + '.json');
      if (fs.existsSync(f)) { console.log('skip', it); continue; }
      const C = R.replay(sid, FL, KITS[kit], { ctxAt: turn, subst: subOf(out, kit, sid, turn), remap: true }), X = C.M.X, ctx = C.ctx, req = X.request({});
      const rec = { kit, sid, turn, sample: Number(kk || 1), model: MODEL, flags: FL, ctx, tries: [], ok: false, out: null }; let err = '';
      for (let k = 0; k < 2 && !rec.ok; k++) {
        const p = X.prompt(ctx, { error: err }), body = { systemInstruction: { parts: [{ text: p.system }] }, contents: [{ role: 'user', parts: [{ text: p.user }] }],
          generationConfig: { temperature: req.temperature, maxOutputTokens: 8192, responseMimeType: req.responseMimeType, responseSchema: req.responseSchema } };
        let st = 0, js = null, txt = '';
        for (let w = 0; w < 4; w++) { try { const r = await fetch(HOST + MODEL + ':generateContent', { method: 'POST', headers: { 'content-type': 'application/json', 'x-goog-api-key': DUMMY }, body: JSON.stringify(body) }); st = r.status; txt = await r.text(); try { js = JSON.parse(txt); } catch (e) { js = null; } } catch (e) { st = 0; txt = String(e.message || e); }
          if (st === 200 || (st !== 429 && st < 500 && st !== 0)) break; await new Promise(r => setTimeout(r, 4000 * (w + 1))); }
        const c = js && js.candidates && js.candidates[0], text = c && c.content && c.content.parts ? c.content.parts.map(x => x.text || '').join('') : '';
        const P = st === 200 ? X.parse(text, ctx) : { ok: false, error: 'HTTP ' + st + ' ' + String(txt).slice(0, 200) };
        rec.tries.push({ status: st, usage: (js && js.usageMetadata) || null, ok: !!P.ok, err: P.ok ? '' : String(P.error).slice(0, 300) });
        if (P.ok) { rec.ok = true; rec.out = P.out; } else err = String(P.error);
      }
      fs.writeFileSync(f, JSON.stringify(rec, null, 1)); console.log(it, rec.ok ? 'ok' : 'FAILED', rec.tries.map(x => x.status + (x.usage ? ' tok ' + x.usage.totalTokenCount : '') + (x.err ? ' ' + x.err.slice(0, 120) : '')).join(' | '));
    }
  })();
}
