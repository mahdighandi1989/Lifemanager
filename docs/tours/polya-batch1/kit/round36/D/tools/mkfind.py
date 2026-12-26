#!/usr/bin/env python3
# mkfind.py sid — findings.md + mail.html + mail.subject.txt from <sid>/judge.json (runner's judgement) + auto.md (machine part)
import sys, json, os, html, subprocess
R = '/tmp/claude-0/s/967059300564/scratchpad/tour1_polya/round36D'
SB = 'https://claude.ai/artifact/89Rq3mP3Vs2CYfJqZPZ75L'
s = sys.argv[1]; D = f'{R}/{s}'
J = json.load(open(f'{D}/judge.json', encoding='utf-8'))
subprocess.run(['python3', f'{R}/tools/auto.py', s], capture_output=True)
auto = open(f'{D}/auto.md', encoding='utf-8').read() if os.path.exists(f'{D}/auto.md') else ''
L = []
L.append(f"# {s} — {J['title']} — دورِ ۳۱ (گروهِ D)\n")
L.append('## خلاصه برای مالک\n' + J['summary'].strip() + '\n')
L.append('## اجرا\n' + J.get('run', '').strip() + '\n')
L.append('## معیارها (با نوبت)')
for v, t, e in J['criteria']:
    L.append(f'- [{v}] {t} — {e}')
L.append('\n## ایرادهای پیشین (C201: همه در همین دور دیده شد)')
L.append('| id | وضع | p<N> | توضیح |\n|---|---|---|---|')
for row in J.get('old', []):
    L.append('| ' + ' | '.join(str(x) for x in row) + ' |')
if not J.get('old'): L.append('| — | — | — | این سناریو ایرادِ بازِ پیشین نداشت |')
L.append('\n## ایرادهای این دور')
if J.get('new'):
    L.append('| id | سطح | خانواده | رده | p<N> | چه شد (بازتولید) |\n|---|---|---|---|---|---|')
    for row in J['new']: L.append('| ' + ' | '.join(str(x) for x in row) + ' |')
else: L.append('هیچ.')
for k, h in (('arms', 'بازوها (T/N/TAIL/unit-only/پیکره)'), ('arith', 'حساب (دقیق سنجیده)'), ('lines', '📜 تطبیقِ سطر به سطر'), ('dates', 'پرسشِ تاریخ / 🎯'), ('bank', 'بانکِ مالک')):
    if J.get(k):
        L.append(f'\n## {h}')
        for row in J[k]: L.append('- ' + (' · '.join(str(x) for x in row) if isinstance(row, list) else str(row)))
L.append('\n## نقشهٔ نیاز')
L.append('**(۱) بخش‌ها — برای چیست، کِی خودش باید بیاید، چه باید بدهد:**')
for x in J['needs_parts']: L.append('- ' + x)
L.append('**(۲) آدمِ سناریو — در هر لحظهٔ کلیدی چه لازم داشت:**')
for x in J['needs_person']: L.append('- ' + x)
L.append('\n## پیش‌نیاز\n' + J.get('prereq', 'هیچ گیری به کم‌هوشی یا گره نسبت داده نشد؛ کمبودِ پیش‌نیازی در این سناریو نبود.'))
L.append('\n## ارتقای لازم')
for x in J.get('upgrades', []) or ['—']: L.append('- ' + x)
L.append('\n## ایده‌ها')
for x in J.get('ideas', []) or ['—']: L.append('- ' + x)
L.append('\n## پیوستِ خودکار\n' + auto)
L.append(f"\nRESULT: {J['result']}\n")
txt = '\n'.join(L)
open(f'{D}/findings.md', 'w', encoding='utf-8').write(txt)
open(f'{D}/findings.md', encoding='utf-8').read()  # decode check
# mail
ok = J['result'].startswith('PASS')
subj = f"🧭 پولیا · دورِ ۳۱ · {s} · {J['plain_title']} · {'✅' if ok else '⚠️'}"
e = html.escape
M = [f'<div dir="rtl" style="font-family:Tahoma,Arial,sans-serif;line-height:1.9;font-size:15px">']
M.append(f"<p><b>{e(J['mail_first'])}</b></p>")
M.append(f"<p>{e(J['story'])}</p>")
M.append('<h3>لحظه‌های کلیدی</h3><ol>')
for m in J['moments']:
    M.append('<li>' + '<br>'.join(e(x) for x in m) + '</li>')
M.append('</ol><h3>چه خوب کار کرد</h3><ul>' + ''.join(f'<li>{e(x)}</li>' for x in J['good']) + '</ul>')
M.append('<h3>چه درست نبود (از چشمِ خودِ او)</h3><ul>' + (''.join(f'<li>{e(x)}</li>' for x in J['bad']) or '<li>چیزی ندیدم.</li>') + '</ul>')
M.append(f'<p>تصویرنامهٔ گام‌به‌گام: <a href="{SB}">{SB}</a></p>')
M.append(f"<hr><p style='font-size:12px;color:#666'>برای ناظر: {e(J.get('footer', ''))}</p></div>")
open(f'{D}/mail.html', 'w', encoding='utf-8').write(''.join(M))
open(f'{D}/mail.subject.txt', 'w', encoding='utf-8').write(subj)
print('ok', s, J['result'][:40], len(txt))
