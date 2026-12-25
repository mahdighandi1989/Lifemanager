#!/usr/bin/env python3
# mkfind32.py sid — round-32 findings.md + mail.html + mail.subject.txt from the round-31 judge (round31D/<sid>/judge.json, the
# scenario's need maps and criteria) + the round-32 judgement round35D/<sid>/j32.json (observed this round). Prints a one-line summary.
import sys, json, os, html, subprocess
B = '/tmp/claude-0/s/967059300564/scratchpad/tour1_polya'; R = B + '/round35D'
SB = 'https://claude.ai/artifact/89Rq3mP3Vs2CYfJqZPZ75L'
s = sys.argv[1]; D = f'{R}/{s}'
J = json.load(open(f'{B}/round31D/{s}/judge.json', encoding='utf-8'))
K = json.load(open(f'{D}/j32.json', encoding='utf-8'))
subprocess.run(['python3', f'{R}/tools/auto.py', s], capture_output=True)
auto = open(f'{D}/auto.md', encoding='utf-8').read() if os.path.exists(f'{D}/auto.md') else ''
q = subprocess.run(['python3', f'{R}/tools/qcount.py', s], capture_output=True, text=True).stdout
crit = [list(c) for c in J['criteria']]
for i, v, e in K.get('crit', []):
    if i is None: crit.append([v, e[0], e[1]])
    else: crit[i][0] = v; crit[i][2] = e
L = [f"# {s} — {J['title']} — دورِ ۳۲ (گروهِ D · تورِ زندهٔ نقطهٔ وارسی)\n"]
L.append('## خلاصه برای مالک\n' + K['summary'].strip() + '\n')
L.append('## اجرا\n' + K.get('run', '').strip() + '\n- کیت: گام‌های همان اجرای دورِ ۳۱ (round31D/specs) «from r31 kit»؛ گام‌های تازهٔ این دور «new» (F8 / پاسخ به پرسشِ بستهٔ صفحه). پاسخِ مدل: پاسخِ دورِ ۳۱ فقط وقتی پرامپتِ همان نوبت عوض نشده بود یا پس از بازبینیِ تفاوت پذیرفته شد (R31#j / R31#j+rev در ai/src.tsv)؛ هر جا پرامپت معنادار عوض شده بود پاسخِ تازه (NEW / NEW(rev)). همهٔ داوری‌ها در همین دور دیده شد (C201).\n')
L.append('## معیارها (با نوبت؛ متنِ معیار از طراحیِ سناریو، حکم و شاهد از همین دور)')
for v, t, e in crit: L.append(f'- [{v}] {t} — {e}')
L.append('\n## ایرادهای دورِ ۳۱ ِ این سناریو — در همین دور دیده شد')
L.append('| id | وضع | p<N>/جا | توضیح | ریشهٔ §10.2 |\n|---|---|---|---|---|')
for r in K.get('old', []): L.append('| ' + ' | '.join(str(x) for x in r) + ' |')
if not K.get('old'): L.append('| — | — | — | ایرادِ بازی از دورِ ۳۱ نداشت | — |')
L.append('\n## ایرادهای تازهٔ این دور (پسرفت یا بازوی تازه)')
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
open(f'{D}/findings.md', encoding='utf-8').read()
ok = K['result'].startswith('PASS')
subj = f"🧭 پولیا · دورِ ۳۲ · {s} · {J['plain_title']} · {'✅' if ok else '⚠️'}"
e = html.escape
M = ['<div dir="rtl" style="font-family:Tahoma,Arial,sans-serif;line-height:1.9;font-size:15px">']
M.append(f"<p><b>{e(K['mail_first'])}</b></p>")
M.append(f"<p>{e(J['story'])}</p>")
M.append('<h3>نسبت به دورِ پیش</h3><ul>' + ''.join(f'<li>{e(x)}</li>' for x in K.get('delta', [])) + '</ul>')
M.append('<h3>چه خوب کار کرد</h3><ul>' + ''.join(f'<li>{e(x)}</li>' for x in K.get('good', J['good'])) + '</ul>')
M.append('<h3>چه درست نبود (از چشمِ خودِ او)</h3><ul>' + (''.join(f'<li>{e(x)}</li>' for x in K.get('bad', [])) or '<li>چیزی ندیدم.</li>') + '</ul>')
M.append(f"<p>پرسش‌های بستهٔ خودِ صفحه در این سناریو: {K['q'][0]} (لازم {K['q'][1]}، بی‌جا {K['q'][2]}).</p>")
M.append(f'<p>تصویرنامهٔ گام‌به‌گام: <a href="{SB}">{SB}</a></p>')
M.append(f"<hr><p style='font-size:12px;color:#666'>برای ناظر: {e(K.get('footer', s + ' · ' + K['result']))}</p></div>")
open(f'{D}/mail.html', 'w', encoding='utf-8').write(''.join(M))
open(f'{D}/mail.subject.txt', 'w', encoding='utf-8').write(subj)
print('ok', s, K['result'][:60], len(txt))
