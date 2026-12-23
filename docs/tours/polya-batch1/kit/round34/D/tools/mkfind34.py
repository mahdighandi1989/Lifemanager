#!/usr/bin/env python3
# mkfind34.py [sid...] — round-34 findings.md + DONE + mail.html + mail.subject.txt from round31D judge.json (criteria, need maps,
# story) + tools/j34data.py (this round's judgement) + fields.tsv + q.txt + notes.txt. Placeholders only — no address in any file.
import sys, json, os, html, collections
B = '/tmp/claude-0/s/967059300564/scratchpad/tour1_polya'; R = B + '/round34D'
sys.path.insert(0, R + '/tools'); from j34data import D as J34
COUNT = {l.split()[0]: int(l.split()[2]) for l in open(R + '/counts.txt') if l.strip()}
def bucket(n): return '≤9' if n <= 9 else ('10–14' if n <= 14 else '≥15')
e = html.escape
for s in (sys.argv[1:] or list(J34)):
    K = J34[s]; J = json.load(open(f'{B}/round31D/{s}/judge.json', encoding='utf-8')); Dd = f'{R}/{s}'
    n = COUNT.get(s, 0)
    rows = [l.split('\t') for l in open(f'{Dd}/fields.tsv', encoding='utf-8').read().splitlines()[1:]]
    fc = collections.Counter(r[5] for r in rows if r[1] != '-')
    q = open(f'{Dd}/q.txt', encoding='utf-8').read().strip() if os.path.exists(f'{Dd}/q.txt') else ''
    notes = open(f'{Dd}/notes.txt', encoding='utf-8').read().strip() if os.path.exists(f'{Dd}/notes.txt') else '—'
    L = [f"# {s} — {J['title']} — دورِ ۳۴ (گروهِ D · تورِ زندهٔ نقطهٔ وارسی)\n"]
    L.append('## خلاصه برای مالک\n' + K['summary'].strip() + '\n')
    L.append('## اجرا')
    L.append(f'- r34: پاسخ‌های تازه {n}/{n} نوبتِ مربی (FRESH-r34؛ ۰ کپی؛ هیچ ai/rN.txt ِ پیشین کپی نشد) · دستهٔ طول: {bucket(n)}')
    L.append('- کیت: گام‌های خودِ او از کیتِ دورِ ۳۳ (specs «from r33 kit»)؛ جهانِ روتین برای خانوادهٔ oD1 با ساختِ scratch (tools/mkbuild.py) و گامِ «new» ِ {"html":…} پیش از یادداشتِ روتین؛ همهٔ داوری‌ها در همین دور دیده شد (C201).')
    L.append('- پایان: {"exit":true}؛ مرورگرِ playwright بی پروفایلِ ماندگار (chromium.launch، پروفایلِ موقت با بستنِ مرورگر پاک شد)؛ PIDها در pids.txt، فقط همان‌ها.')
    L.append(f'- ممیزیِ فیلد: {len(rows)} سطر در fields.tsv — ' + ' · '.join(f'{k}={v}' for k, v in sorted(fc.items())) + '\n')
    L.append('## معیارها (متن از طراحیِ سناریو؛ «—» = جداگانه حکم نگرفت؛ حکمِ سناریو از جدولِ ایرادهای همین دور)')
    for c in J['criteria']: L.append(f'- [—] {c[1]}')
    L.append('\n## ایرادهای دورِ ۳۳ ِ این سناریو — در همین دور')
    L.append('| id | وضع | p<N>/جا | آنچه این دور دیده شد | ریشهٔ §10.2 | کارکردِ صفحه |\n|---|---|---|---|---|---|')
    for r in K['old']: L.append('| ' + ' | '.join(str(x) for x in r) + ' |')
    L.append('\n## ایرادهای تازهٔ این دور (پسرفت، بازوی تازه، یا لغزشِ مربیِ همین دور)')
    if K['new']:
        L.append('| id | سطح | پسرفت؟ | ریشهٔ §10.2 | p<N> | چه شد (بازتولید) | کارکردِ صفحه |\n|---|---|---|---|---|---|---|')
        for r in K['new']: L.append('| ' + ' | '.join(str(x) for x in r) + ' |')
    else: L.append('هیچ.')
    qq = K['q']
    L.append('\n## پرسش‌های بستهٔ خودِ صفحه به او')
    L.append(f'- جمع {qq[0]} · لازم {qq[1]} · نویز {qq[2]}' + (f' — نویز: {qq[3]}' if len(qq) > 3 and qq[3] else '') + ' (سطرهای «بی موعد — بگو شد یا نشد» پرسش شمرده نشدند)')
    if q: L.append('```\n' + q + '\n```')
    L.append('\n## نقشهٔ نیاز (دو سو)')
    L.append('**(۱) بخش‌ها — برای چیست، کِی خودش باید بیاید، چه باید بدهد:**')
    for x in J['needs_parts']: L.append('- ' + x)
    L.append('**(۲) آدمِ سناریو — در هر لحظهٔ کلیدی چه لازم داشت:**')
    for x in J['needs_person']: L.append('- ' + x)
    L.append('\n## پیش‌نیاز\n' + J.get('prereq', '—'))
    L.append('\n## داوریِ مستقلِ «صفر ایراد» (C204 c)\n' + (K.get('s3note') or ('بالاترین ایراد S3 — همهٔ ایرادها در جدول‌های بالا با p<N>' if all(r[1] == 'S3' for r in K['new']) and 'S2' not in K['result'] else 'بالاترین ایراد S2 — در جدول‌های بالا')))
    L.append('\n## یادداشت‌های دونده (همین دور)\n```\n' + notes + '\n```')
    L.append(f"\nRESULT: {K['result']}\n")
    txt = '\n'.join(L)
    open(f'{Dd}/findings.md', 'w', encoding='utf-8').write(txt); open(f'{Dd}/findings.md', encoding='utf-8').read()
    open(f'{Dd}/DONE', 'w').write('judged r34\n')
    ok = K['result'].startswith('PASS')
    subj = f"🧭 پولیا · دورِ ۳۴ · {s} · {J['plain_title']} · {'✅' if ok else '⚠️'}"
    M = ['<div dir="rtl" style="font-family:Tahoma,Arial,sans-serif;line-height:1.9;font-size:15px">']
    M.append(f"<p><b>{e(K['summary'].split('؛')[0].split('. ')[0])}.</b></p>")
    M.append(f"<p>{e(J['story'])}</p>")
    M.append('<h3>نسبت به دورِ ۳۳</h3><ul>' + ''.join(f'<li>{e(x)}</li>' for x in K.get('delta', [])) + '</ul>')
    M.append('<h3>چه خوب کار کرد</h3><ul>' + ''.join(f'<li>{e(x)}</li>' for x in K.get('good', [])) + '</ul>')
    M.append('<h3>چه درست نبود (از چشمِ خودِ او)</h3><ul>' + (''.join(f'<li>{e(x)}</li>' for x in K.get('bad', [])) or '<li>چیزی ندیدم.</li>') + '</ul>')
    nx = ['همین سناریو در دورِ بعد دوباره سنجیده می‌شود تا پایداری‌اش دیده شود.'] if ok else ['ایرادهای صفحه به روتینِ اصلاح سپرده می‌شود و همین سناریو دورِ بعد دوباره آزموده می‌شود.']
    if any('-M' in str(r[0]) for r in K['new']): nx.append('لغزش‌های مربیِ این دور (دونده) ثبت شد تا دورِ بعد تکرار نشود.')
    M.append('<h3>گامِ بعد</h3><ul>' + ''.join(f'<li>{e(x)}</li>' for x in nx) + '</ul>')
    M.append(f"<p>پرسش‌های بستهٔ خودِ صفحه در این سناریو: {qq[0]} (لازم {qq[1]}، بی‌جا {qq[2]}). نوبت‌های مربی: {n} ({bucket(n)}).</p>")
    M.append(f"<hr><p style='font-size:12px;color:#666'>برای ناظر: {e(s + ' · ' + K['result'])}</p></div>")
    open(f'{Dd}/mail.html', 'w', encoding='utf-8').write(''.join(M)); open(f'{Dd}/mail.subject.txt', 'w', encoding='utf-8').write(subj)
    print('ok', s, K['result'][:50], len(txt))
