// probe.js OUTDIR SID:TURN … — the real model (gemini-3.5-flash, through the agent proxy; the request carries only the dummy header
// «proxy-injects-the-key», the key is never read, printed or stored) on the defect turns of the ML2FC run, with the ml2-b5 context (the
// replay's own store up to that turn: due rows, held items, the page's questions) and the ml2-b5 prompt (the flags' boundary lines).
// Writes OUTDIR/<sid>_t<turn>.json {sid, turn, ctx, tries:[{status, cls, usage, err}], ok, out}. One retry on a malformed answer, as X48.call.
'use strict';
const fs = require('fs'), path = require('path');
const R = require(path.join(__dirname, '../../../../../../apps/learning-architecture/tests/ml2_fc_replay.js'));
const FL = ['ML2_A11', 'ML2_A13', 'ML2_FCKEEP', 'ML2_FCDUE', 'ML2_FCSURE', 'ML2_FCCAL', 'ML2_FCASK', 'ML2_FCTOL', 'ML2_FCOMIT', 'ML2_FCEV'];
const HOST = 'https://generativelanguage.googleapis.com/v1beta/models/', DUMMY = 'proxy-injects-the-key', MODEL = 'gemini-3.5-flash';
const [out, ...items] = process.argv.slice(2); fs.mkdirSync(out, { recursive: true });
(async () => {
  for (const it of items) {
    const [sid, t] = it.split(':'), turn = Number(t), f = path.join(out, sid + '_t' + turn + '.json');
    if (fs.existsSync(f)) { console.log('skip', it); continue; }
    /* earlier probed turns of the same scenario replace their recorded outputs (so a later probe sees the store they made) */
    const subst = {}; fs.readdirSync(out).forEach(g => { const m = new RegExp('^' + sid + '_t(\\d+)\\.json$').exec(g); if (m && Number(m[1]) < turn) { const y = JSON.parse(fs.readFileSync(path.join(out, g), 'utf8')); if (y.ok) subst[Number(m[1])] = y.out; } });
    const C = R.replay(sid, FL, null, { ctxAt: turn, subst }), X = C.M.X, ctx = C.ctx, req = X.request({});
    const rec = { sid, turn, model: MODEL, flags: FL, ctx, tries: [], ok: false, out: null }; let err = '';
    for (let k = 0; k < 2 && !rec.ok; k++) {
      const p = X.prompt(ctx, { error: err }), body = { systemInstruction: { parts: [{ text: p.system }] }, contents: [{ role: 'user', parts: [{ text: p.user }] }],
        generationConfig: { temperature: req.temperature, maxOutputTokens: 8192, responseMimeType: req.responseMimeType, responseSchema: req.responseSchema } };
      let st = 0, js = null, txt = '';
      for (let w = 0; w < 4; w++) { try { const r = await fetch(HOST + MODEL + ':generateContent', { method: 'POST', headers: { 'content-type': 'application/json', 'x-goog-api-key': DUMMY }, body: JSON.stringify(body) }); st = r.status; txt = await r.text(); try { js = JSON.parse(txt); } catch (e) { js = null; } } catch (e) { st = 0; txt = String(e.message || e); }
        if (st === 200 || (st !== 429 && st < 500 && st !== 0)) break; await new Promise(r => setTimeout(r, 4000 * (w + 1))); }
      const c = js && js.candidates && js.candidates[0], text = c && c.content && c.content.parts ? c.content.parts.map(x => x.text || '').join('') : '';
      const P = st === 200 ? X.parse(text, ctx) : { ok: false, error: 'HTTP ' + st };
      rec.tries.push({ status: st, usage: (js && js.usageMetadata) || null, ok: !!P.ok, err: P.ok ? '' : String(P.error).slice(0, 300) });
      if (P.ok) { rec.ok = true; rec.out = P.out; } else err = String(P.error);
    }
    fs.writeFileSync(f, JSON.stringify(rec, null, 1)); console.log(it, rec.ok ? 'ok' : 'FAILED', rec.tries.map(x => x.status + (x.usage ? ' tok ' + x.usage.totalTokenCount : '')).join(' | '));
  }
})();
