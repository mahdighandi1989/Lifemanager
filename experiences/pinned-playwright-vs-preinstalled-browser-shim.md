---
title: "کتابخانهٔ Playwright ِ پین‌شده در برابرِ مرورگرِ ازپیش‌نصب‌شده — پیوندِ بیرون از ریپو به‌جای `playwright install`"
tags: ["playwright", "ci", "environment", "browser-testing", "routine"]
topic_canonical: "pinned-playwright-vs-preinstalled-browser-shim"
source:
  type: "claude-code-task"
  origin: "claude-code"
  imported_at: "2026-12-02T02:00:00Z"
created_at: "2026-12-02T02:00:00Z"
updated_at: "2026-12-02T02:00:00Z"
merged_from: []
---

# کتابخانهٔ Playwright ِ پین‌شده در برابرِ مرورگرِ ازپیش‌نصب‌شده

## 🎯 چالش / Challenge
ابزارهای مرورگریِ یک روتینِ خودکار (`page_map.py`، `screenshot.py`) با `playwright==1.56.0` ِ پین‌شده در `requirements.txt` نوشته شده‌اند. کانتینرِ روتین کرومیومِ نسخهٔ دیگری را ازپیش نصب کرده (`/opt/pw-browsers/chromium-1243`) و نصبِ مرورگر (`playwright install`) هم ممنوع است و هم بی‌شبکه شدنی نیست. کتابخانه دنبالِ `chromium-1194` و `chromium_headless_shell-1194/chrome-linux/headless_shell` می‌گردد و با «Executable doesn't exist» خارج می‌شود — که در گزارشِ یک ناظرِ عجول به شکلِ «همهٔ صفحه‌ها اندازه‌گیری نشد» درمی‌آید، نه «محیط ناقص است». چهار دورِ پیاپی همین پیوند را هر بار از نو و دستی ساختند.

## 💡 راه‌حل / Solution
یک پوشهٔ موقت **بیرون از ریپو** بساز که نام‌های موردِ انتظارِ نسخهٔ پین‌شده را به پوشه‌های واقعیِ نصب‌شده پیوند می‌دهد، و `PLAYWRIGHT_BROWSERS_PATH` را به آن بده. دو نکتهٔ ساختاری: (۱) از نسخه‌ای به نسخهٔ دیگر نامِ پوشهٔ داخلیِ headless shell عوض شده (`chrome-linux/headless_shell` در برابرِ `chrome-headless-shell-linux64/chrome-headless-shell`)، پس پیوندِ یک‌سطحی کافی نیست — پوشهٔ قدیمی را بساز و فایل‌ها را تک‌تک پیوند بده و نامِ باینری را هم پیوند کن؛ (۲) نشانهٔ `INSTALLATION_COMPLETE` را بگذار. پیش از هر اندازه‌گیری یک `chromium.launch()` ِ خالی بزن؛ اگر شکست خورد، آن اجرا «اندازه‌گیری‌نشده» است، نه «صفر».

## 🧪 نمونه کد (Anonymized)
```bash
PW=$(mktemp -d)
ln -s /opt/browsers/chromium-NEW $PW/chromium-OLD
mkdir -p $PW/chromium_headless_shell-OLD/chrome-linux
ln -s /opt/browsers/chromium_headless_shell-NEW/chrome-headless-shell-linux64/* $PW/chromium_headless_shell-OLD/chrome-linux/
ln -s chrome-headless-shell $PW/chromium_headless_shell-OLD/chrome-linux/headless_shell
touch $PW/chromium_headless_shell-OLD/INSTALLATION_COMPLETE
export PLAYWRIGHT_BROWSERS_PATH=$PW
python3 -c "from playwright.sync_api import sync_playwright as s; p=s().start(); p.chromium.launch().close(); p.stop(); print('ok')"
```

## ⚠️ نکات حیاتی / Pitfalls
- پیوند را **هرگز** در ریپو نگذار و `playwright install` نزن — نسخهٔ دیگری دانلود می‌شود یا شبکه بسته است.
- مرورگرِ جدیدتر با کتابخانهٔ قدیمی‌تر معمولاً کار می‌کند (پروتکلِ CDP سازگار است)؛ اگر نکرد، خطا روشن است — آن را گزارش کن، آن را «صفحه خراب است» جا نزن.
- **پوشهٔ پیوند جایگزینِ کلِ مسیر است، نه افزوده بر آن.** اگر فقط نامِ قدیمی را در آن بگذاری و متغیر را سراسری export کنی، ابزارِ دیگری با نسخهٔ جدیدترِ کتابخانه (این‌جا آزمون‌های Node با 1.63) مرورگرش را نمی‌یابد و آزمون‌هایش «بی مرورگر ⇒ skip» می‌شوند: گیت سبز ولی ۱۹۸ آزمون اجرا نشد (۱۲-۰۲). همهٔ نسخه‌های واقعی را هم در پوشه پیوند کن و شمارِ skip را با اجرای قبل بسنج. اجرای دومِ همان روز متغیر را `unset` کرد تا «مشکل را دور بزند» — ولی مقدارِ پیش‌فرضِ خودِ محیط (`/opt/pw-browsers`) همان بود که لازم بود، و باز ۱۹۸ skip. پیش از دست‌زدن به متغیرِ محیط، مقدارِ فعلی‌اش را بخوان.
- آزمون‌های Node هم کتابخانه را از `node_modules` ِ پوشهٔ خودشان می‌خواهند؛ پیوند به نصبِ سراسری (gitignored) همان درس است.

## 🔁 چطور در جای دیگر اعمال کنیم / How to Apply Elsewhere
هر جا ابزار نسخهٔ کتابخانه را پین کرده و محیط مرورگرِ نسخهٔ دیگری دارد (CI با image ِ آماده، کانتینرِ بی‌شبکه): به‌جای عوض‌کردنِ پین یا دانلود، با یک پوشهٔ پیوندِ موقت و متغیرِ مسیرِ مرورگرها نام‌ها را جفت کن، یک راه‌اندازیِ خالی را دروازهٔ اندازه‌گیری کن، و دستورِ ساختِ پیوند را **در خودِ دستورِ روتین** بنویس تا هر اجرا آن را از نو کشف نکند.

## 🔗 References
- `docs/supervisor/PROMPT.md` بندِ ۰ (نسخهٔ ۱۲)، `docs/supervisor/RUNLOG.md` ۱۱-۱۸ تا ۱۲-۰۲، `scripts/supervisor/page_map.py`.

## Update 2026-12-09
- **«ساخته‌شده» را با خودِ فایل‌های ارجاع‌شده بسنج، نه با یک نشانه.** `frontend/dist/index.html` در گیت است ولی بسته‌های هش‌دارش (`dist/assets/`) gitignored‌اند؛ روی کانتینرِ تازه نشانه («index.html هست») برقرار بود و `page_map.py` ساخت را رد کرد ⇒ هر ۵۵ صفحه خالی رندر شد، «به جای دیگری رفت» ثبت شد و اسکریپت با کدِ ۰ تمام شد. حالا `_dist_ready()` همهٔ `/assets/…` ِ ارجاع‌شده را می‌سنجد. درسِ عام: پیش‌شرطِ اندازه‌گیری را با همان چیزی بسنج که اندازه‌گیری مصرف می‌کند؛ و «۰ اندازه‌گیری» را هرگز در فایلِ مبنا ننویس (فایل کامیت نشد).
