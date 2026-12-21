#!/usr/bin/env python3
# pdiff.py r31.json r32.json [-v] — normalized line diff of the page prompt (user part) between round 31 and round 32
# for the same call; context-trim / catalogue / view-snapshot lines are ignored (they do not change what the model answers).
import sys, json, re, difflib
def norm(u):
    u = re.sub(r'pb_l_[a-z0-9]+', 'PID', u)
    u = re.sub(r'\b(it\d+_[a-z0-9]{4}|prc_[a-z0-9]+|sh\d+|c:\d+)\b', 'ID', u)
    u = re.sub(r'achat_[a-z0-9]+', 'SID', u)
    u = re.sub(r'\b[a-z]{2,8}_[a-z0-9]{10,}\b', 'XID', u)
    u = re.sub(r'(جشن نگیر؛)[^\n]*', r'\1', u)
    u = u.replace(' [در گفت‌وگو پاسخ گرفته — دوباره نپرس]', '')
    u = re.sub(r'\([۰-۹0-9]+ پیامِ قدیمی‌تر در «حافظهٔ سشن» خلاصه شده است\)', '(N old)', u)
    u = u.replace('خودِ روز را بنویس تا ثبت شود', 'با «تاریخ درسته» ثبت می‌شود')
    u = re.sub(r'(بی‌جواب ماند و چیزی ثبت نشد:[^\n]*?)\. (با «تاریخ درسته»|روزِ پیشنهادی|خودِ روز)[^\n]*', r'\1', u)
    u = re.sub(r'تا حالا [۰-۹0-9]+ پیام', 'تا حالا N پیام', u)
    return [l.strip() for l in u.split('\n') if l.strip()]
IGNP = ['نما:', 'سرتیترها:', 'دکمه‌ها:', 'فیلدها:', '## واژه‌نامه', '## مسیرهای کاریِ', '- s_', '- affect', '- جایی گیر', '- می‌خواهم',
        '- تکنیک‌های یادگیری', '- خانواده‌های گره', '- حرکت‌های حلِ مسئله', '- روال‌ها (view', '- تصدیق', '- پروندهٔ سنجش', '- ایستگاه',
        '- سقفِ', '### قاعده‌هایی که صفحه', '- قاعدهٔ صفحه [', '(قاعده‌های صفحه', '- داوریِ قطعی', '- رمزگذاری', '- گرهِ', '- مزرعه', '- سفرِ', '- دوره', '- نقشه', '- بک‌تست']
import os
SEEN = set()
if len(sys.argv) > 2:
    sf = os.path.join(os.path.dirname(sys.argv[2]), 'seen.txt')
    if os.path.exists(sf): SEEN = set(x.rstrip('\n') for x in open(sf, encoding='utf-8'))
def ign(l): return ' — کاربرد: ' in l or l.startswith(('(این صفحه فیلدی ندارد)', '(N old)', '## پیشنهادهای منتظرِ', 'سامانه: 🎯 ثبت شد در «🎯 دفترِ پیش‌بینی»', '- زمینه (نه پرسشِ دوم): چهار مرحلهٔ حل در دادهٔ')) or re.match(r'^- k[0-9]+ \| ', l) is not None or l.startswith('[سامانه: بقیهٔ فهرست') or l in SEEN or l.startswith(('کاربر:', 'دستیار:')) or any(l.startswith(p) for p in IGNP) or re.match(r'^- [a-z_]+ — ', l) is not None
def diff(a, b):
    d = [l for l in difflib.unified_diff(norm(a), norm(b), lineterm='', n=0) if l[:1] in '+-' and not l.startswith(('+++', '---'))]
    return [l for l in d if not ign(l[1:])]
if __name__ == '__main__':
    A = json.load(open(sys.argv[1])); B = json.load(open(sys.argv[2]))
    d = diff(A['user'], B['user']); print(len(d))
    if '-v' in sys.argv:
        for l in d: print(l)
