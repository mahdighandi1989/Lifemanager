// round36D runner harness: replays her steps (round-32 kit) on the work-branch dist; EVERY model call waits for a FRESH reply ai/rN.txt (no recorded replies).
// round36 copy (merge36): bind36 R35-D-2 harness fix applied — a fresh reply is never id-mapped (reports/fix36/bind36_run35_pid.patch).
// the round-30 recorded model replies matched by «# نوبتِ تازه» key (same rule as tests/tour1_r26_replay.js); any AI call
// without a matching recorded reply is written to ai/pN.json + ai/pN.need and WAITS for ai/rN.txt (written fresh by the runner
// playing the literal page model). Every step: out/sN.json (+ sN.png). End: out/final.json + view shots. No ports are opened.
// usage: node run31.js <outDir> <spec.json>
// spec: {fx: "<fixture.json>" | null, t0?, inject?, base?, plan?: [ {fx:i} | {step:{...}} ], extraReplies?: {key: reply}}
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const G = require('/home/user/Lifemanager/apps/learning-architecture/tests/tour1_replay_guard.js');
const D = process.argv[2], spec = JSON.parse(fs.readFileSync(process.argv[3], 'utf8'));
let FILE = 'file://' + (spec.html || '/home/user/Lifemanager/apps/learning-architecture/dist/learning-architecture.html');
['ai', 'out'].forEach(d => fs.mkdirSync(path.join(D, d), { recursive: true }));
const wait = ms => new Promise(r => setTimeout(r, ms));
const PID = /pb_l_[a-z0-9]{6,}/g;
const LOG = (t) => fs.appendFileSync(path.join(D, 'run.log'), new Date().toISOString().slice(11, 19) + ' ' + t + '\n');
const fx = spec.fx ? JSON.parse(fs.readFileSync(spec.fx, 'utf8')) : { steps: [], replies: [], keys: [] };
const t0 = spec.t0 || fx.t0, inject = spec.inject !== undefined ? spec.inject : fx.inject, base = spec.base != null ? spec.base : (fx.base || 0);
let plan = spec.plan || fx.steps.map((s, i) => ({ fx: i }));
const steps = plan.map(it => it.fx != null ? fx.steps[it.fx] : it.step);
// round 32: replies = the round-31 kit's model replies (round31D/<sid>/ai pN.json key + rN.txt), matched by the same «# نوبتِ تازه» key; fixture replies NOT used
const replies = [], keys = [], pnum = [], srcIdx = {};
{ const K31 = spec.r31 || path.join('/tmp/claude-0/s/967059300564/scratchpad/tour1_polya/round31D', path.basename(D), 'ai');
  if (false && fs.existsSync(K31)) { const ns = fs.readdirSync(K31).map(f => (f.match(/^p(\d+)\.json$/) || [])[1]).filter(Boolean).map(Number).sort((a, b) => a - b);
    for (const i of ns) { const rf = path.join(K31, 'r' + i + '.txt'); if (!fs.existsSync(rf)) continue; pnum.push(i); keys.push(JSON.parse(fs.readFileSync(path.join(K31, 'p' + i + '.json'), 'utf8')).key); replies.push(fs.readFileSync(rf, 'utf8')); } } }
(async () => {
  const b = await chromium.launch(); fs.writeFileSync(path.join(D, 'browser.pid'), String(b.process ? b.process().pid : ''));
  fs.appendFileSync(path.join(path.dirname(D), 'pids.txt'), process.pid + ' node run31 ' + path.basename(D) + ' ' + new Date().toISOString() + '\n' + (b.process ? b.process().pid : '?') + ' chromium-of-run31 ' + path.basename(D) + '\n');
  const ctx = await b.newContext({ viewport: { width: 1360, height: 900 } }); await ctx.addInitScript(G.INIT); const lost = []; let at = 0;
  const p = await ctx.newPage(); const errors = []; let n = 0;
  p.on('pageerror', e => { errors.push('pageerror: ' + e.message); LOG('PAGEERROR ' + e.message); });
  p.on('dialog', d => { d.dismiss().catch(() => { }); });
  await p.route('**/fonts.googleapis.com/**', r => r.abort());
  const orig = [], map = {};
  const note = (t) => { (String(t || '').match(PID) || []).forEach(id => { if (orig.indexOf(id) < 0) orig.push(id); }); };
  const sync = async () => { let cur = []; try { cur = await p.evaluate(() => (APP.liveAll ? APP.liveAll() : []).map(r => ({ id: r.p.id, at: r.created || r.at || '' })).sort((a, b) => String(a.at).localeCompare(String(b.at))).map(x => x.id)); } catch (e) { }
    const known = Object.values(map); cur.filter(id => known.indexOf(id) < 0).forEach(id => { const o = orig.filter(x => !map[x])[0]; if (o) map[o] = id; }); };
  const sub = (t) => String(t).replace(PID, id => map[id] || id);
  const used = {}, nb = (t) => String(t).trim().replace(PID, 'PID').replace(/[\u{10000}-\u{10FFFF}]/gu, ''), keyOf = (u) => { u = String(u || ''); return (u.indexOf('# نوبتِ تازه') >= 0 ? nb(u.split('# نوبتِ تازه').pop()).slice(0, 240) : 'RAW:' + nb(u).slice(0, 120)); };
  const sysSeen = {};
  await p.exposeFunction('__ask31', async (payload) => {
    const i = ++n; const k = keyOf(payload.user);
    let h = 0; const s = String(payload.sys || ''); for (let j = 0; j < s.length; j++) h = (h * 31 + s.charCodeAt(j)) | 0; const hs = (h >>> 0).toString(16);
    if (!sysSeen[hs]) { sysSeen[hs] = 1; fs.writeFileSync(path.join(D, 'ai', 'sys_' + hs + '.txt'), s); }
    fs.writeFileSync(path.join(D, 'ai', 'p' + i + '.json'), JSON.stringify({ task: payload.task, sys: 'sys_' + hs + '.txt', user: payload.user, key: k, step: at }, null, 1));
    let t = null, src = '';
    for (let j = 0; j < replies.length; j++) if (!used[j] && keys[j] === k) { used[j] = 1; t = replies[j]; src = 'R31#' + j; srcIdx[src] = pnum[j]; break; }
    const rf = path.join(D, 'ai', 'r' + i + '.txt');
    if (t != null && !spec.noReview) { /* review: the page prompt changed materially since round 31 ⇒ the runner decides: ACCEPT the r31 reply or write a fresh one */
      let nd = 0, dtxt = '';
      try { const K31 = spec.r31 || path.join('/tmp/claude-0/s/967059300564/scratchpad/tour1_polya/round31D', path.basename(D), 'ai'); const j31 = srcIdx[src];
        dtxt = require('child_process').execFileSync('python3', [path.join(__dirname, 'pdiff.py'), path.join(K31, 'p' + j31 + '.json'), path.join(D, 'ai', 'p' + i + '.json'), '-v'], { encoding: 'utf8' }); nd = parseInt(dtxt, 10) || 0; } catch (e) { dtxt = 'pdiff error ' + e; nd = 1; }
      if (nd > 0) { fs.writeFileSync(path.join(D, 'ai', 'p' + i + '.diff'), dtxt); fs.writeFileSync(path.join(D, 'ai', 'p' + i + '.cand'), t); fs.writeFileSync(path.join(D, 'ai', 'p' + i + '.need'), String(at)); LOG('REVIEW p' + i + ' (' + nd + ' changed lines) at step ' + at);
        for (;;) { if (fs.existsSync(rf)) break; await wait(1000); } await wait(300); const rr = fs.readFileSync(rf, 'utf8'); try { fs.unlinkSync(path.join(D, 'ai', 'p' + i + '.need')); } catch (e) { }
        if (rr.trim() === 'ACCEPT') src = src + '+rev'; else { t = rr; src = 'NEW(rev)'; } } }
    if (t == null) {
      if (fs.existsSync(rf)) { t = fs.readFileSync(rf, 'utf8'); src = 'PRE'; }
      else { fs.writeFileSync(path.join(D, 'ai', 'p' + i + '.need'), String(at)); LOG('NEED p' + i + ' at step ' + at + ' [' + payload.task + ']');
        for (;;) { if (fs.existsSync(rf)) break; await wait(1000); } await wait(300); t = fs.readFileSync(rf, 'utf8'); src = 'NEW'; try { fs.unlinkSync(path.join(D, 'ai', 'p' + i + '.need')); } catch (e) { } }
    } else if (!fs.existsSync(rf) || fs.readFileSync(rf, 'utf8').trim() === 'ACCEPT') fs.writeFileSync(rf, t);
    fs.appendFileSync(path.join(D, 'ai', 'src.tsv'), i + '\t' + src + '\t' + at + '\t' + payload.task + '\n'); LOG('answered p' + i + ' ' + src);
    if (src.startsWith('R31')) { /* rebuilt: per-run record ids of lists (itN_xxxx) and practice cases (prc_…) in a recorded reply ⇒ the ids this run's prompt shows */
      const U = String(payload.user || '');
      t = t.replace(/\b(it\d+_[a-z0-9]{4}|prc_[a-z0-9]+)\b/g, (id) => { if (U.indexOf(id) >= 0) return id; const pre = id.replace(/_.*$/, '_');
        let lst = null; try { const m = t.match(new RegExp('"list"\\s*:\\s*"(\\w+)"[^}]*' + id)) || t.match(new RegExp(id + '[^}]*"list"\\s*:\\s*"(\\w+)"')); lst = m && m[1]; } catch (e) { }
        const cands = [...new Set((U.match(new RegExp('\\b' + pre + '[a-z0-9]+\\b', 'g')) || []))];
        let pick = cands.length === 1 ? cands[0] : null;
        if (!pick && lst) { const c2 = cands.filter(c => new RegExp(c + '\\s*\\(' + lst + '\\)').test(U)); if (c2.length === 1) pick = c2[0]; }
        if (pick) { LOG('IDMAP p' + i + ' ' + id + ' -> ' + pick); return pick; } return id; });
      fs.writeFileSync(rf, t); }
    /* bind36 (R35-D-2): a fresh reply (NEW/PRE/NEW(rev)) was written by the runner from THIS run's prompt — its pb_l_ ids are this run's own ids.
       Only a recorded reply (R31…) carries ids of the recorded run that need mapping; noting a fresh reply's id as «recorded» mapped the wheat
       problem (s37) and the warehouse problem (s30) onto the first-created problem. */
    if (!src.startsWith('R31')) return t;
    note(t); await sync(); return sub(t);
  });
  await p.clock.install({ time: new Date(t0) });
  if (inject) await ctx.addInitScript(inject + ';window.__off=window.__off||(' + base + '*864e5);');
  const boot = async () => { await p.evaluate(() => { try { window.__save28 && window.__save28(); } catch (e) { } }).catch(() => { }); const pre = await G.before(p); await p.goto(FILE); await p.waitForSelector('.nav'); if (inject) await p.evaluate(inject);
    await p.evaluate(() => { APP.S.loaded = true; try { window.__sheets = JSON.parse(localStorage.getItem('__sheets28') || 'null') || window.__sheets || {}; } catch (e) { window.__sheets = window.__sheets || {}; }
      let num = Math.max(100, ...Object.values(window.__sheets).map(x => +x.number || 0));
      window.__save28 = () => { try { localStorage.setItem('__sheets28', JSON.stringify(window.__sheets || {})); } catch (e) { } };
      if (!window.__sv28) window.__sv28 = setInterval(() => { try { localStorage.setItem('__sheets28', JSON.stringify(window.__sheets || {})); } catch (e) { } }, 200);
      const ask = async (sys, user, opts) => { const t = await window.__ask31({ sys, user, task: (opts || {}).task || '' }); return opts && opts.withMeta ? { text: t, files: [] } : t; };
      APP.HOST = { ai: ask, files: async () => [], mirror: async () => ({ ok: true }), mirrorList: async () => [], mirrorSync: async () => ({ ok: true }),
        report: async (o) => { const id = 'sh' + (++num); __sheets[id] = { id, number: num, status: 'open', urgent: o.urgent, title: o.text.split('\n')[0], text: o.text, notes: [{ id: 'n0', by: 'owner', at: new Date().toISOString(), text: o.text }] }; window.__save28(); return { id, number: num }; },
        sheets: async () => Object.values(__sheets).map(s => ({ id: s.id, number: s.number, title: s.title, status: s.status, urgent: s.urgent })), sheet: async (id) => __sheets[id] || null,
        note: async (id, text) => { const s = __sheets[id]; if (s) { s.notes.push({ id: 'o' + Date.now(), by: 'owner', at: new Date().toISOString(), text }); if (s.status === 'answered' || s.status === 'approved') s.status = 'open'; } window.__save28(); return { ok: true }; },
        status: async (id, st) => { if (st !== 'open' && st !== 'approved') throw new Error('422'); if (__sheets[id]) __sheets[id].status = st; window.__save28(); return { ok: true }; },
        remind: async () => ({ ok: true }), unremind: async () => ({ ok: true }), mail: async () => ({ status: 'sent' }) };
      APP.callAI = ask; APP.render(); }); await G.after(p, pre, lost, at); };
  const settle = async () => { try { await p.waitForFunction(() => !(window.APP && APP.ASSIST && APP.ASSIST.busy && APP.ASSIST.busy()), null, { timeout: 600000 }); } catch (e) { } await wait(150); };
  const VIEWS = ['mind', 'maps', 'today'];
  const snapViews = async (tag) => { let __sv=null; try { __sv = await p.evaluate(() => [APP.state.view, APP.state.arg]); } catch (e) { } for (const v of VIEWS) { try { await p.evaluate((v) => { try { APP.ASSIST.toggle(false); } catch (e) { } APP.go(v); }, v); await wait(900); await p.screenshot({ path: path.join(D, 'out', 'view_' + tag + '_' + v + '.png'), fullPage: true }); } catch (e) { } } if (__sv && __sv[0]) { try { await p.evaluate((sv) => { APP.go(sv[0], sv[1]); }, __sv); await wait(700); LOG('snap restored view ' + __sv[0]); } catch (e) { } } };
  const msgs = () => p.evaluate(() => { const s = APP.ASSIST.cur(); return s ? s.msgs.map(m => m.role + ': ' + m.text) : []; }).catch(() => []);
  await boot(); await snapViews('pre');
  let prevN = 0;
  for (let c = 0; c < steps.length; c++) {
    let cmd = steps[c] || {}; let r = '', err = ''; at = c + 1;
    if (cmd.pause) { const pf = path.join(D, 'out', 'pause_' + cmd.pause + '.json'); fs.writeFileSync(path.join(D, 'ai', 'PAUSE_' + cmd.pause + '.need'), String(at)); LOG('PAUSE ' + cmd.pause + ' at step ' + at);
      for (;;) { if (fs.existsSync(pf)) break; await wait(1000); } await wait(300); let ins = []; try { ins = JSON.parse(fs.readFileSync(pf, 'utf8')); } catch (e) { LOG('PAUSE bad json'); }
      try { fs.unlinkSync(path.join(D, 'ai', 'PAUSE_' + cmd.pause + '.need')); } catch (e) { }
      steps.splice(c + 1, 0, ...ins); plan.splice(c + 1, 0, ...ins.map(x => ({ step: x, new32: 'pause-' + cmd.pause }))); LOG('PAUSE ' + cmd.pause + ' inserted ' + ins.length); }
    if (fs.existsSync(path.join(D, 'out', 's' + at + '.json')) && spec.resumeSkip) continue;
    try {
      Object.keys(cmd).forEach(k => note(typeof cmd[k] === 'string' ? cmd[k] : JSON.stringify(cmd[k]))); await sync();
      if (cmd.clock) { const cur = await p.evaluate(() => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); });
        LOG('clock step ' + cmd.clock + ' page=' + cur);
        if (cmd.clock > cur) { const off = await p.evaluate(() => Date.now() - (window.__R0 ? window.__R0.now() : Date.now())).catch(() => 0); await p.clock.setSystemTime(new Date(new Date(cmd.clock + 'T09:00:00Z').getTime() - off)); LOG('CLOCK -> ' + cmd.clock + ' (inject offset ' + off + ' ms)'); if (cmd.reloadAfterClock === true) { const st = await p.evaluate(() => ({ v: APP.state.view, a: APP.state.arg, s: APP.state.sub })).catch(() => null); await boot(); await settle(); if (st) await p.evaluate((st) => { APP.go(st.v, st.a, st.s); }, st).catch(() => { }); } } }
      if (cmd.html) { LOG('HTML switch -> ' + cmd.html); FILE = 'file://' + cmd.html; await boot(); await settle(); r = 'html ' + cmd.html; }
      if (cmd.eval0) await p.evaluate(sub(cmd.eval0));
      if (cmd.say != null) { LOG('SAY s' + at + ' ' + String(cmd.say).slice(0, 80).replace(/\n/g, ' ')); await p.evaluate(async (t) => { const pn = document.querySelector('.as-panel'); if (!pn || pn.hidden) APP.ASSIST.toggle(true); await APP.ASSIST.send(t || ''); }, cmd.say); await settle(); }
      if (cmd.eval) { r = await p.evaluate(sub(cmd.eval)); await settle(); }
      if (cmd.click) { await p.click(cmd.click, { timeout: 8000 }); await wait(300); await settle(); }
      if (cmd.fill) { await p.fill(cmd.fill[0], cmd.fill[1], { timeout: 8000 }); await wait(300); await settle(); }
      if (cmd.reload && c < steps.length - 1) { await boot(); await settle(); } else if (cmd.reload) LOG('final reload skipped (packer step; final dumps are taken on the live document)');
      if (cmd.snap) await snapViews(String(cmd.snap));
    } catch (e) { err = String(e.message || e).slice(0, 400); LOG('ERR s' + at + ' ' + err); }
    await sync();
    const M = await msgs(); const neu = M.slice(prevN); prevN = M.length;
    const st = await p.evaluate(() => ({ view: APP.state.view, arg: APP.state.arg, main: (document.getElementById('main') || {}).innerText ? document.getElementById('main').innerText.slice(0, 2500) : '' })).catch(() => ({}));
    fs.writeFileSync(path.join(D, 'out', 's' + at + '.json'), JSON.stringify({ step: at, plan: plan[c], cmd: Object.fromEntries(Object.entries(cmd).filter(([k]) => k !== 'eval0').map(([k, v]) => [k, typeof v === 'string' ? v.slice(0, k === 'say' ? 4000 : 300) : v])), r: typeof r === 'string' ? r.slice(0, 6000) : JSON.stringify(r).slice(0, 6000), err, newMsgs: neu, state: st, errors: errors.splice(0) }, null, 1));
    try { await p.screenshot({ path: path.join(D, 'out', 's' + at + '.png') }); } catch (e) { }
    if (cmd.exit) break;
  }
  // final dumps
  try { await p.waitForFunction(() => !(window.APP && APP.ASSIST && APP.ASSIST.busy && APP.ASSIST.busy()), null, { timeout: 60000 }); } catch (e) { }
  const fin = await p.evaluate(() => { const o = {};
    try { o.today = APP.today ? APP.today() : ''; } catch (e) { }
    o.probs = []; try { APP.liveAll().forEach(r => { const D = APP.dossier(r.p.id); let dest = ''; try { const M = APP.ROUTE.model(r.p.id); dest = M ? M.dest : ''; } catch (e) { }
      o.probs.push({ id: r.p.id, title: r.p.title, stage: r.p.stage || r.state || '', dest, ev: (D.events || []).map(e => [e.k, e.title || '', (e.lines || []).join(' ¦ '), e.at || '']) }); }); } catch (e) { o.perr = String(e); }
    o.sess = []; try { APP.S.all('achat', x => x && x.msgs && x.msgs.length).forEach(se => { let ev = []; try { ev = (APP.dossier(se.id).events || []).map(e => [e.k, e.title || '', (e.lines || []).join(' ¦ '), e.at || '']); } catch (e) { }
      o.sess.push({ id: se.id, title: se.title || '', msgs: se.msgs.map(m => m.role + ': ' + m.text), ev }); }); } catch (e) { o.serr = String(e); }
    return o; }).catch(e => ({ error: String(e) }));
  fs.writeFileSync(path.join(D, 'out', 'final.json'), JSON.stringify(fin, null, 1));
  const txt = async (v, a) => { try { await p.evaluate(([v, a]) => { try { APP.ASSIST.toggle(false); } catch (e) { } APP.go(v, a); }, [v, a]); await wait(1200); const t = await p.evaluate(() => document.getElementById('main').innerText); await p.screenshot({ path: path.join(D, 'out', 'final_' + v + (a ? '_' + String(a).slice(-6) : '') + '.png'), fullPage: true }); return t; } catch (e) { return 'ERR ' + e; } };
  const V = {}; V.today = await txt('today'); V.mind = await txt('mind'); V.fcast = await txt('fcast');
  for (const pr of (fin.probs || [])) { V['route_' + pr.id] = await txt('route', pr.id); V['dossier_' + pr.id] = await txt('dossier', pr.id); }
  fs.writeFileSync(path.join(D, 'out', 'final_views.json'), JSON.stringify(V, null, 1));
  await snapViews('post');
  fs.writeFileSync(path.join(D, 'out', 'harness.json'), JSON.stringify({ lost, restored: lost.restored || [], calls: n, map }, null, 1));
  LOG('FINISHED calls=' + n + ' lost=' + JSON.stringify(lost));
  await ctx.close(); await b.close();
})().catch(e => { LOG('FATAL ' + (e.stack || e)); process.exit(2); });
