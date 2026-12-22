#!/usr/bin/env python3
# mkfind33.py sid — round-33 findings.md + mail.html + mail.subject.txt from the round-31 judge (round31D/<sid>/judge.json, the
# scenario's need maps and criteria) + the round-32 judgement round33D/<sid>/j33.json (observed this round). Prints a one-line summary.
import sys, json, os, html, subprocess
B = '/tmp/claude-0/s/967059300564/scratchpad/tour1_polya'; R = B + '/round33D'
SB = 'https://claude.ai/artifact/89Rq3mP3Vs2CYfJqZPZ75L'
s = sys.argv[1]; D = f'{R}/{s}'
J = json.load(open(f'{B}/round31D/{s}/judge.json', encoding='utf-8'))
K = json.load(open(f'{D}/j33.json', encoding='utf-8'))
subprocess.run(['python3', f'{R}/tools/auto.py', s], capture_output=True)
auto = open(f'{D}/auto.md', encoding='utf-8').read() if os.path.exists(f'{D}/auto.md') else ''
q = subprocess.run(['python3', f'{R}/tools/qcount.py', s], capture_output=True, text=True).stdout
crit = [['—', c[1], 'جداگانه در این دور حکم نگرفت (C201: حکمِ دورِ پیش برده نشد) — حکمِ سناریو از جدولِ ایرادها، مقایسهٔ سطربه‌سطرِ پیام‌های صفحه با دورِ ۳۲ (judge/'+s+'.sys.txt) و وارسیِ final.json'] for c in J['criteria']]
for i, v, e in K.get('crit', []):
    if i is None: crit.append([v, e[0], e[1]])
    else: crit[i][0] = v; crit[i][2] = e
if K.get('crit_all'): crit = K['crit_all']
L = [f"# {s} — {J['title']} — دورِ ۳۳ (گروهِ D · تورِ زندهٔ نقطهٔ وارسی)\n"]
L.append('## خلاصه برای مالک\n' + K['summary'].strip() + '\n')
L.append('## اجرا\n' + K.get('run', '').strip() + '\n- کیت: گام‌های خودِ او همان اجرای دورِ ۳۲ (round32D/specs «from r32 kit») + بازوهای تازهٔ این دور («new NF-…»)؛ **همهٔ پاسخ‌های مربی/دستیار/وارسی‌گر در همین دور تازه برای پرامپتِ همین نوبت نوشته شد (FRESH-r33، هیچ ai/rN.txt ِ پیشین کپی نشد)**. همهٔ داوری‌ها در همین دور دیده شد (C201).\n')
L.append('## معیارها (متن از طراحیِ سناریو؛ «—» = جداگانه حکم نگرفت، نه «گذشت»)')
for v, t, e in crit: L.append(f'- [{v}] {t} — {e}')
L.append('\n## ایرادهای دورِ ۳۲ ِ این سناریو — در همین دور دیده شد')
L.append('| id | وضع | p<N>/جا | توضیح | ریشهٔ §10.2 |\n|---|---|---|---|---|')
for r in K.get('old', []): L.append('| ' + ' | '.join(str(x) for x in r) + ' |')
if not K.get('old'): L.append('| — | — | — | ایرادِ بازی از دورِ ۳۲ نداشت | — |')
L.append('\n## ایرادهای تازهٔ این دور (پسرفت، بازوی تازه، یا لغزشِ مدلِ همین دور)')
if K.get('new'):
    L.append('| id | سطح | پسرفت؟ | ریشهٔ §10.2 | p<N> | چه شد (بازتولید) |\n|---|---|---|---|---|---|')
    for r in K['new']: L.append('| ' + ' | '.join(str(x) for x in r) + ' |')
else: L.append('هیچ.')
if K.get('f8'):
    L.append('\n## بازوهای F8 (اصلاح)')
    for r in K['f8']: L.append('- ' + ' · '.join(str(x) for x in r))
L.append('\n## پرسش‌های بستهٔ خودِ صفحه به او (شمارش)')
L.append(f"- جمع {K['q'][0]} · لازم {K['q'][1]} · نویز {K['q'][2]}" + (f" — نویزها: {K['q'][3]}" if len(K['q']) > 3 and K['q'][3] else ''))
L.append('```\n' + q.strip() + '\n```')
for k, h in (('arms', 'بازوهای دیگر / بانکِ مالک (دیده‌شده در همین دور)'), ('arith', 'حساب (دقیق سنجیده)')):
    rows = K.get(k) if K.get(k) is not None else J.get(k)
    if rows:
        L.append(f'\n## {h}')
        for row in rows: L.append('- ' + (' · '.join(str(x) for x in row) if isinstance(row, list) else str(row)))
L.append('\n## نقشهٔ نیاز (دو سو)')
L.append('**(۱) بخش‌ها — برای چیست، کِی خودش باید بیاید، چه باید بدهد:**')
for x in K.get('needs_parts', J['needs_parts']): L.append('- ' + x)
L.append('**(۲) آدمِ سناریو — در هر لحظهٔ کلیدی چه لازم داشت:**')
for x in K.get('needs_person', J['needs_person']): L.append('- ' + x)
L.append('\n## پیش‌نیاز\n' + J.get('prereq', '—'))
L.append('\n## داوریِ مستقلِ «صفر ایراد» (C204 c)\n' + K.get('s3note', '—'))
L.append('\n## ارتقای لازم')
for x in K.get('upgrades', J.get('upgrades', [])) or ['—']: L.append('- ' + x)
L.append('\n## پیوستِ خودکار (همین دور)\n' + auto)
L.append(f"\nRESULT: {K['result']}\n")
txt = '\n'.join(L)
open(f'{D}/findings.md', 'w', encoding='utf-8').write(txt)
open(f'{D}/findings.md', encoding='utf-8').read()  # UTF-8 check
open(f'{D}/DONE','w').write('judged r33\n')
ok = K['result'].startswith('PASS')
subj = f"🧭 پولیا · دورِ ۳۳ · {s} · {J['plain_title']} · {'✅' if ok else '⚠️'}"
e = html.escape
M = ['<div dir="rtl" style="font-family:Tahoma,Arial,sans-serif;line-height:1.9;font-size:15px">']
M.append(f"<p><b>{e(K['mail_first'])}</b></p>")
M.append(f"<p>{e(J['story'])}</p>")
M.append('<h3>نسبت به دورِ پیش</h3><ul>' + ''.join(f'<li>{e(x)}</li>' for x in K.get('delta', [])) + '</ul>')
M.append('<h3>چه خوب کار کرد</h3><ul>' + ''.join(f'<li>{e(x)}</li>' for x in (K.get('good') or [K['summary'].split('. ')[0].strip().rstrip('.') + '.'])) + '</ul>')
M.append('<h3>چه درست نبود (از چشمِ خودِ او)</h3><ul>' + (''.join(f'<li>{e(x)}</li>' for x in K.get('bad', [])) or '<li>چیزی ندیدم.</li>') + '</ul>')
res=K['result']
if res.startswith('PASS'): NX=['همین سناریو در دورِ بعد دوباره سنجیده می‌شود تا پایداری‌اش دیده شود.']
elif res.startswith('INCOMPLETE'): NX=['بخشِ اجرانشده در دورِ بعد با مسیرِ درست (همان صفحه/برگه‌ای که سناریو لازم دارد) دوباره اجرا می‌شود؛ تا آن وقت این سناریو «گذشت» حساب نمی‌شود.']
else: NX=['ایرادهای صفحه به روتینِ اصلاح سپرده می‌شود و همین سناریو دورِ بعد دوباره آزموده می‌شود.']
if any('M' in str(r[0]) for r in K.get('new',[])): NX.append('لغزش‌های مربیِ این دور (دونده) هم ثبت شد تا دورِ بعد تکرار نشود.')
M.append('<h3>گامِ بعد</h3><ul>' + ''.join(f'<li>{e(x)}</li>' for x in K.get('next', NX)) + '</ul>')
M.append(f"<p>پرسش‌های بستهٔ خودِ صفحه در این سناریو: {K['q'][0]} (لازم {K['q'][1]}، بی‌جا {K['q'][2]}).</p>")
M.append(f"<hr><p style='font-size:12px;color:#666'>برای ناظر: {e(K.get('footer', s + ' · ' + K['result']))}</p></div>")
open(f'{D}/mail.html', 'w', encoding='utf-8').write(''.join(M))
open(f'{D}/mail.subject.txt', 'w', encoding='utf-8').write(subj)
print('ok', s, K['result'][:60], len(txt))
