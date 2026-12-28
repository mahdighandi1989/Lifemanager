# Removal Candidates (Quarantine Ledger)

Per CLAUDE.md rule 2, capabilities are **never deleted** — they are quarantined (unmounted /
flagged / parked) and recorded here. Deletion requires the owner's explicit approval.

Format: `## <capability> — quarantined YYYY-MM-DD` then why it looks dead, why it's kept, and
how to revive it.

---

## app/routes/auth_google.py — pre-existing (kept)

- **Looks dead:** the router is conditionally mounted (only when `GOOGLE_CLIENT_ID` is set);
  static "file without import reference" audits flag it.
- **Kept because:** it is the forthcoming Google sign-in flow; `app/main.py` documents the
  explicit mount and the gating. This is the canonical "quarantine not delete" example.
- **Revive:** set `GOOGLE_CLIENT_ID` (and the related OAuth env vars) — `main.py` mounts it
  automatically.

## Legacy AI provider/model/context config (Settings) — quarantined 2026-06-28

- **Looks redundant:** the new AI catalog (`/ai-settings`, `ai_catalog_*` tables) supersedes the
  old per-user provider/model management that used to be the whole `/settings` page.
- **Kept because:** the legacy per-user `AIProvider` / `AIModelConfig` rows still feed the
  existing analysis pipeline (`app/services/ai/provider_service.resolve_provider_routing`), and
  the "جعبه پرامپت تحلیل" (global analysis prompt) is a real feature not covered by the catalog.
- **Where it lives now (Update 2026-06-28):** the «پیشرفته (قدیمی)» tab was **retired** (owner
  approval). The legacy provider/model/context **UI** was removed (the context knobs
  `context_type`/`dynamic_response`/`token_limit` had **no live consumers** — verified by grep).
  The one piece that IS used — the global **analysis prompt** (`/api/ai/global-prompt`, read by
  `model_service` + `task_feedback`) — was **relocated into the «هوش مصنوعی» tab** (AISettings).
  The legacy **endpoints** `/api/ai/providers` and `/api/ai/configs` (+ the `AIProvider` /
  `AIModelConfig` models + rows) are **unchanged** — only their UI was dropped; capability and
  data are preserved.
- **Revive/retire:** to fully retire the legacy `AIProvider`/`AIModelConfig` system, first migrate
  the analysis pipeline (`provider_service.resolve_provider_routing`) to resolve through the new
  catalog (`ai_manager`); then the endpoints can be removed with owner approval.

<!-- Add new quarantined capabilities below this line. -->

## 2026-07-20 — رفتارهای قرنطینه‌شدهٔ seed خودسازی (کد حفظ شد، شرط مخرب غیرفعال)

- **شرط count-mismatch در HARD RESET لیست «مرد الهی»** (`app/main.py` بلوک divine_man):
  قبلاً `len(rows) != len(seed)` به‌تنهایی کل لیست را حذف/بازسازی می‌کرد — یعنی افزودن یا
  حذف یک آیتم توسط مالک، در بوت بعدی همهٔ داده‌اش را می‌پراند. از این تاریخ reset فقط با
  حکم `divine_man_hard_reset_verdict` (تعداد برابر seed + محتوای صددرصد seed + صفر تیک)
  اجرا می‌شود. حالت‌های قبلی حذف نشده‌اند — فقط پشت گارد بدون‌خسارت رفته‌اند و در log با
  reason ثبت می‌شوند. بازگردانی: حذف گارد (یک if) — ولی فقط با تأیید صریح مالک.
- **حذف پیشوندی نامشروط «مراقبه:/نکته:» در لیست محاسبه**
  (`app/services/self_improvement_service.py`): قبلاً در هر بوت/GET هر ردیفی با این
  پیشوندها حذف سخت می‌شد (یادداشت‌های آیندهٔ مالک هم). حالا فقط وقتی ردیف‌های exact-match
  قدیمی (وضعیت پیش-مهاجرت) حاضر باشند اجرا می‌شود. بازگردانی: برداشتن شرط `if exact_stale`.

## 2026-07-20 — Celery/beat به‌عنوان مسیر زمان‌بندی (قرنطینه — جایگزین: jobs_engine)

- `app/celery_app.py` + `app/tasks.py` + مصرف صف `process_ai_ingestion_event`: در تولید
  هرگز اجرا نمی‌شدند (broker هاردکد localhost؛ render.yaml بدون worker/beat/redis —
  یافتهٔ #1 ممیزی). از این تاریخ مسیر canonical زمان‌بندی
  `app/services/jobs_engine.py` (حلقهٔ in-process با stamp در GlobalSetting) است و
  ingestion رویدادی از `event_publisher` به‌صورت in-process اجرا می‌شود. کد celery حذف
  نشده — دست‌نخورده مانده تا اگر روزی worker واقعی مستقر شد قابل احیا باشد.
  بازگردانی: استقرار redis+worker+beat و برداشتن حلقهٔ jobs_engine از main.py.

## 2026-07-21 — قرنطینهٔ ناوبری (ممیزیِ «کمتر ولی زنده»؛ کد و مسیر حفظ شد)

- **نوارِ ناوبریِ افقیِ Header** (`frontend/src/components/Header.jsx`): ردیفِ لینک‌های
  دسکتاپِ Header با برچسب‌های انگلیسیِ `Dashboard/Tasks/Projects` (نقضِ قانونِ all-Persian/RTL)
  که سایدبارِ فارسی را در دسکتاپ تکرار می‌کرد، حذف شد. Header اکنون فقط لوگو + جستجو + زنگِ
  اعلان + هویت/خروج است. مجموعهٔ کاملِ لینک‌ها هنوز در منوی موبایل (که همان `Sidebar LINKS` را
  می‌خواند) هست، پس هیچ مسیری روی موبایل غیرقابل‌دسترس نشد. بازگردانی: افزودن دوبارهٔ آرایهٔ
  `navLinks` و بلوکِ `<nav className="hidden md:flex">`.
- **«مدیریت کاربران» `/admin/users`** از ناو (Header + منوی موبایل) خارج شد: اپ تک‌کاربره است و
  مدیریتِ کاربر معنا ندارد. مسیرِ `/admin/users` و صفحهٔ `AdminUsers` و بک‌اندِ `users.py`
  دست‌نخورده‌اند و همچنان resolve می‌شوند. بازگردانی: افزودن دوبارهٔ آیتمِ admin به منوی موبایل.
- **تبِ «پروژه‌های خارجی»** در `ProjectsHub` (اتصال به Jira/Linear/Asana): برای مالکِ تک‌کاربره
  که از این ابزارها استفاده نمی‌کند یک سطحِ مرده بود؛ از نوارِ تب حذف شد. صفحهٔ `ExternalProjects`
  + بک‌اندِ `/api/external` + مسیرِ `/external-projects` دست‌نخورده‌اند (مسیر همچنان به `ProjectsHub`
  می‌رسد و روی تبِ پیش‌فرض می‌نشیند). بازگردانی: افزودن دوبارهٔ آیتمِ `external` به `TABS` و
  رندرِ `<ExternalProjects embedded />`.

## 2026-07-25 — جمع‌وجورکردن طبق نقشهٔ بررسیِ صفحه‌به‌صفحه (کد و مسیر حفظ شد)

همه از نوعِ «یک حقیقت، دو رندر» یا «سطحِ همیشه‌خالی»‌اند. هیچ endpoint، صفحه، مسیر یا
کامپوننتی حذف نشد؛ فقط درِ ورودیِ تکراری بسته شد.

- **چهار کارتِ مالیِ «پروندهٔ زندگی»** (`LifeFilePage`: RTA/سالیک، اشتراک‌ها، نتلر،
  شیت‌های بانکی): عیناً همان endpointهایی بودند که تبِ «حساب‌های دیگر»ِ `FinanceHub`
  رندر می‌کند. از این صفحه برداشته شدند و جایشان یک لینک به `/budget?tab=others`
  نشست؛ `OtherAccountsPanel` و همهٔ endpointها دست‌نخورده‌اند. در عوض این صفحه
  **فرمِ ثبتِ دستیِ مدارک** گرفت (مدارک عمداً OCR نمی‌شوند، پس بدون فرم همیشه خالی
  می‌ماند). بازگردانی: برگرداندنِ چهار `<LifeCard>` از تاریخچهٔ git.
- **تبِ «پروژه‌های توسعه»** در `ProjectsHub`: همان `DevProjectsOverview`ِ صفحهٔ
  «مرکز توسعه». از نوارِ تب برداشته شد و لینکِ «مرکز توسعه» جایش را گرفت؛ لینکِ قدیمیِ
  `/projects?tab=dev` هنوز همان پنل را باز می‌کند. بازگردانی: افزودن دوبارهٔ آیتمِ
  `dev` به `TABS`.
- **سه تبِ اضافهٔ «دستیار هوشمند»** (`تاریخچه پیشنهادات` که در واقع همان پیشنهادهای
  جاری را نشان می‌داد، `پروفایل شخصیت`، `ترسیم آینده`): از نوارِ تب قرنطینه شدند و در
  `QUARANTINED_TABS` نگه داشته می‌شوند؛ مسیرهای `/recommendations`، `/personality`،
  `/career-planning` و `?tab=…` همچنان پنلِ خودشان را باز می‌کنند (و همان لحظه تبشان
  در نوار دیده می‌شود). بازگردانی: انتقالِ آیتم‌ها از `QUARANTINED_TABS` به `TABS`.
- **تبِ «دارایی‌ها» (رسانه‌ای)** در `FinanceHub`: محتوایش فیلم/کتاب/فایل است نه پول، و
  اسکنرش فقط یک پوشهٔ سروری را می‌خواند که روی محیطِ استقرار وجود ندارد — همیشه خالی.
  از نوار قرنطینه شد؛ `AssetsPage` و مسیرِ `/assets` و `?tab=assets` سرِ جایشان‌اند.
  بازگردانی (یا بهتر: وصل‌کردنِ اسکن به درایو) با انتقال از `QUARANTINED_TABS`.
- **ورودیِ منوی «پاک‌سازی و ادغام»** (`/merge`): همان تبی که داخلِ «داده» هست. ورودیِ
  دومِ منو برداشته شد و برچسبِ «داده» به «داده (ایمپورت و ادغام)» تغییر کرد؛ مسیرِ
  `/merge` دست‌نخورده و حالا ورودیِ «داده» را هم روشن می‌کند. بازگردانی: افزودن دوبارهٔ
  آیتمِ merge به `LINKS`.
- **جای «مرکز توسعه» در منو**: از گروهِ «سیستم و فنی» به «صفحه‌های زندگی» منتقل شد با
  برچسبِ «کار و توسعه» — این ابزارِ دیباگ نیست، **کارِ** مالک است. مسیر و testid همان.
- **`/welcome`**: قبلاً هم از هیچ‌جا لینک نمی‌شد (عملاً قرنطینه). مسیر **مونت می‌ماند**
  چون تنها درِ عمومیِ برنامه است؛ فقط متنِ نادرستش («مدیریت تسک‌ها و یادآوری‌ها») با
  واقعیتِ امروزِ برنامه هماهنگ شد.

## 2026-07-25 — لاغرکردنِ میز فرمان (هیچ عدد و لینکی حذف نشد)

- **سه کارتِ بزرگِ شمارنده** (`StatCard`: کل وظایف / پروژه‌های فعال / وظایف تکمیل‌شده) و
  **چهار کارتِ لینکِ «دسترسی سریع»** با هم نزدیک به نصفِ ارتفاعِ صفحه را می‌گرفتند بدون
  اینکه چیزی به «امروزِ من» اضافه کنند (همان لینک‌ها در سایدبار هستند). در یک **نوارِ
  فشرده** جمع شدند: هر سه عدد + هر پنج لینک (وظایف، پروژه‌ها، نقشهٔ خداشهر، مراقبت و مرور،
  ادغام) با همان testidها. کامپوننتِ `StatCard` چون دیگر مصرف‌کننده نداشت برداشته شد
  (کامپوننتِ نمایشیِ داخلی، نه قابلیت). بازگردانی: از تاریخچهٔ git.
- **چهار کارتِ حوزه‌ای** (تقویم/مالی/افراد/رشد) وقتی **خالی‌اند** در یک خط جمع می‌شوند
  («آرام امروز: تقویم · افراد») و با یک کلیک برمی‌گردند. کارتی که محتوا دارد **هرگز**
  جمع نمی‌شود، و تا وقتی داده نیامده یا fetch شکست خورده هم هیچ‌چیز جمع نمی‌شود (تا
  «آرام»ِ دروغین ساخته نشود).

## 2026-08-02 — دو کارتِ معیوبِ «من که هستم» از سطحِ تازه بیرون گذاشته شد

`/api/facets` (دهانِ دومِ ستون‌فقراتِ `owner_insight`) این دو کارت را **سرو نمی‌کند**.
هیچ کد و هیچ تستی حذف نشد و `/api/identity-profile` هم مثلِ قبل هر دو را برمی‌گرداند —
این قرنطینه است، نه حذف. بازگردانی: `?include=<key>`، یا برداشتنِ کلید از
`QUARANTINED_KEYS` در `app/routes/facets.py`.

- **`self_model_diligence`** («پشتکارت این دوره …»)
  - *چرا:* همان «شاخص پشتکار ۱۰/۱۰۰» است که مالک درباره‌اش گفت «احمقانه»، فقط این بار
    در قالبِ جمله — همان `compute_diligence`، همان نمرهٔ ۰ تا ۱۰۰، همان موضعِ نمره‌دادن
    به ارادهٔ او.
  - *و جمله‌اش دروغ است:* «این دوره» هیچ پنجرهٔ زمانی ندارد.
    `self_model_service.compute_diligence` نسبت‌های **مادام‌العمر** را می‌گیرد — هیچ فیلترِ
    تاریخی روی فرمان‌ها، کارها و قلم‌های فهرست نیست — پس عبارتِ «این دوره» به چیزی
    اشاره نمی‌کند.
    - **تصحیح (۲۰۲۶-۰۸-۰۲، بعدِ بازبینیِ متخاصم):** نسخهٔ اولِ همین یادداشت نوشته بود
      «نمره هرگز نمی‌تواند بهتر شود». این **غلط بود** و اندازه‌گیری ردش کرد: با ۳ کارِ
      باز نمره ۰ است و با تمام‌کردنِ همان ۳ تا می‌شود ۱۰۰. ادعای درست این است که نمره
      **نسبتِ مادام‌العمر** است، پس با یک انباشتِ تاریخی هر تلاشِ تازه فقط کسری تکانش
      می‌دهد: با ۲۰۳ کار که ۲۰۰تایش قدیمی و باز است، تمام‌کردنِ ۲۰ کار نمره را از ۱ به
      ۱۱ می‌برد. اتهام قابلِ جبران است ولی به‌کندی — و همچنان بدونِ هیچ پنجرهٔ زمانی.
  - *و آستانه‌اش تقریباً وجود ندارد:* با ۸ ردیف (۳ کار + ۴ قلم) شلیک می‌کند و
    «از هر ۱۰ تا حدود ۰ تا را نگه داشته‌ای» می‌گوید — در حالی که معادلش در `habits`
    حداقل ۱۵ قلم می‌خواهد. **اجرا شد و تأیید شد.**
- **`self_model_interests`** («بیشترِ چیزی که می‌نویسی حولِ … می‌چرخد»)
  - *چرا:* دسته‌بندِ `profile_analysis.categorize` با **زیررشته** تطبیق می‌دهد. اجرا شد:
    «برنامه» و «برنامه‌ریزی» و «کدام» و «داده» همه → `technology`؛ «خدا»، «نماز»،
    «خانواده»، «سلامتی» → `general` که در `self_model_service` دور ریخته می‌شود.
    یعنی این کارت **ساختاراً** نمی‌تواند دربارهٔ ایمان، خانواده، سلامت یا کارِ مالک
    چیزی بگوید و عملاً همیشه «فناوری» می‌گوید.

همچنین دو **گروه** به‌طور پیش‌فرض ساکت‌اند (خراب نیستند، جای دیگری دارند) و با
`?groups=unlinked` یا `?groups=facts` کاملاً برمی‌گردند:

- **`unlinked`** — گزارشِ ستون‌های بی‌مصرفِ خودِ برنامه (`users.bio`، `users.interests`…).
  خطاب به «تو» ولی پر از نامِ جدول و ستون. یک‌بار خواندنی است، هر روز دیدنش نه.
  صاحبش `/system-map` است و همان‌جا می‌ماند.
- **`facts`** — رونوشتِ مدارکِ هویتی (نام روی گواهینامه، تاریخ تولد، ملیت). مالک
  این‌ها را می‌داند. ضمناً این استقرار `REQUIRE_AUTH=False` دارد، پس بیرون‌گذاشتن از
  یک روتِ تازه یک تصمیمِ حریمِ خصوصی هم هست.

## 2026-10-11 — دکمهٔ «♻️ بازتولید از نو (اصلاح موجودی‌های غلط)» در `/budget` (قرنطینه، نه حذف)
- **چرا:** مالک: «کارِ اضافه‌ست، فقط برای یکی دو بار به درد می‌خوره، صفحه رو شلوغ می‌کنه — و زدم، درست نکرد». اصلاحِ واقعی در مسیرِ
  پیامک رفت (تازه‌ترین موجودیِ پیامکِ بانک برنده است؛ کارتِ ماشینیِ اشتباه‌ارز ارزِ پیامِ بانک را می‌گیرد؛ «مانده»/«Avl Bal» خوانده می‌شود).
- **کجا:** `frontend/src/pages/BudgetPage.jsx` پشتِ `SHOW_REBUILD_BUTTON = false`. endpoint ِ `POST /api/finance/rebuild-auto-cards` دست نخورد.
- **برگرداندن:** `SHOW_REBUILD_BUTTON = true`. **حذفِ واقعی:** فقط با تأییدِ صریحِ مالک.

## 2026-10-11 — مینی‌اپِ قدیمیِ «معماری یادگیری عمیق» (`/apps/learning-architecture`) — قرنطینه، نه حذف
- **چرا:** نسخهٔ نو (`pages/LearningArchitecturePage.jsx`، بومی، دادهٔ DB، «نظارت و سرکشی» فعال) جایش نشست.
- **کجا:** همان مینی‌اپِ نصب‌شده؛ با `/apps/learning-architecture?legacy=1` باز می‌شود (`MiniAppPage slug="learning-architecture"`). داده‌اش دست‌نخورده.
- **برگرداندن:** خطِ `/apps/learning-architecture` را از `frontend/src/lib/routesMeta.js` بردار ⇒ `/apps/:slug` دوباره نسخهٔ قدیمی را نشان می‌دهد.
- **حذفِ واقعی:** فقط با تأییدِ صریحِ مالک.

## `catalog_tester._legacy_sync_provider_models` (قرنطینه 2026-10-12)
- **چه بود:** سینکِ قدیمیِ «دریافت مدل‌ها از ارائه‌دهنده» — هر شناسهٔ زنده را خاموش و فقط با قابلیتِ `text` اضافه می‌کرد و هیچ مدلِ مرده‌ای را خاموش نمی‌کرد.
- **جایگزین:** `app/services/ai/model_discovery.refresh_provider` (همان دکمه + کارِ روزانهٔ `ai_model_refresh`).
- **برگرداندن:** در `catalog_tester.sync_provider_models` به‌جای `refresh_provider` همان `_legacy_sync_provider_models` را صدا بزن.
- **حذفِ واقعی:** فقط با تأییدِ صریحِ مالک.

## «نمونه‌های آمادهٔ سازنده» ِ صفحهٔ «معماری یادگیری عمیق» (قرنطینه 2026-10-13)
- **چه بود:** ۶ شبیه‌سازِ نمایشیِ گره (`A.KSIM` در `apps/learning-architecture/src/app/a18_kmap.js`؛ مدخلِ منوی «🧪 شبیه‌سازهای گره»)، ۶ سازندهٔ برنامه‌وارِ نمونهٔ ورزش (`A.KGEN` در `a17_kpractice.js`) و ۱۳ مسئلهٔ بزرگِ آماده (`epi_problems.js`، `epi_problems_b.js`) در فهرست، شبیه‌ساز و «حرکت‌ها».
- **چرا:** مالک: «تو که نباید مسئله طرح کنی؛ قرار شد مسئله‌ها را من بدهم … از کجا می‌دانی مسئله‌های من این است؟» (WORKLOG ِ صفحه (21)).
- **وضع:** کد و داده دست‌نخورده؛ پیش‌فرض پنهان؛ «تنظیمات › نمونه‌های آمادهٔ سازنده» همه را برمی‌گرداند (`A.showSamples`). مدخلِ منوی شبیه‌سازها برنمی‌گردد ولی `?tab=ksims` با گزینهٔ روشن کار می‌کند. پرونده‌های بک‌تستِ کارخانه (۲۶ پرونده از ۸ مسئله) همیشه فعال‌اند. نمونه‌ها و پیشرفتی که قبلاً با سازنده‌های کد ساخته شده می‌ماند و به معیار می‌رود.
- **حذفِ واقعی:** فقط با تأییدِ صریحِ مالک.

## مثال‌های کارشدهٔ بازارِ مالی و بانک در تکنیک‌های «معماری یادگیری عمیق» (قرنطینه 2026-10-15)
- **چه بود:** بلوک‌های `example` با `d: "trading"` یا `d: "banking"` در `apps/learning-architecture/src/tech/t_*.js` (مثلاً تکنیکِ ۲۸: «حد ضرر متحرک در بازار پرنوسان»).
- **چرا:** مالک: «اون مثال‌ها اگر شلوغ می‌کنه و گمراه‌کننده‌ست برش دار و مراقب باش آسیب نبینه چیز دیگه‌ای». در کارزارِ آزمونِ دوم، کاربری که دربارهٔ یخ و آب پرسیده بود به «پلتفرمِ معاملاتی» و «حدِ ضرر در طلا» برخورد.
- **وضع:** متنِ مثال‌ها دست‌نخورده است و به‌طورِ پیش‌فرض پنهان (`A.genExampleHidden`). گزینهٔ «تنظیمات › مثال‌های بازارِ مالی و بانک را هم نشان بده» (`showMarketEx`) آن‌ها را برمی‌گرداند. متن‌های عمومیِ کاربرگ‌ها (راهنما، گزینه، گام) بازنویسی شد و مثالِ عام گرفت. مقدارِ ذخیره‌شدهٔ گزینه‌های بازنویسی‌شده با برچسبِ «(گزینهٔ پیشین)» دیده می‌شود و گم نمی‌شود.
- **حذفِ واقعی:** فقط با تأییدِ صریحِ مالک.


## «نمره» و «مرحله» ِ کارنامهٔ ذهن (قرنطینه 2026-10-15)
- **چه بود:** در `apps/learning-architecture/src/app/a29_mind.js` دو چیز در کارنامه نمایش داده می‌شد:
  - `X.score`: میانگینِ سادهٔ دقت، کالیبراسیون، ماندگاری و بازشدنِ گره‌ها.
  - `X.band`: «در آغاز/در حالِ رشد/ورزیده/استوار» با برش‌های ۴۰/۶۵/۸۵، و کفِ ۵ نمونه (`MIN_N`).
- **چرا:** مالک خواست: «بدونِ دادنِ اعدادِ قراردادی و نمایشی … بر اساسِ بدیهیاتِ عقلی و منطقی». میانگینِ هم‌وزن و این برش‌ها قراردادی بودند.
- **جایگزین:** احتمال‌های «📐 سنجشِ استاندارد» (`a34_psy.js`) که از A3+A4 درمی‌آیند؛ ر.ک. `docs/decisions/2026-10-15-mind-card-psychometric.md`. این احتمال‌ها عبارت‌اند از:
  - پاسخِ بعدی = (k+1)/(n+2)؛
  - احتمالِ پیشرفت؛
  - احتمالِ بیش‌اطمینانی؛
  - مقایسهٔ راش با هم‌سن‌ها.
- **وضع:** `score`، `band` و `ix` هنوز حساب می‌شوند تا هر خواننده‌ای که به آن‌ها تکیه دارد نشکند، ولی در کارنامه، ایمیل و اسکنِ دستیار دیگر نمایش داده نمی‌شوند.
- **حذفِ واقعی:** فقط با تأییدِ صریحِ مالک.

## نقطهٔ سیاهِ «بیش از ۳۰ روز باز» ِ کارنامهٔ ذهن (قرنطینه 2026-10-15)
- **چه بود:** در `apps/learning-architecture/src/app/a29_mind.js` هر گرهِ نا‌ورزیده‌ای که بیش از ۳۰ روز از ساختش گذشته بود نقطهٔ سیاهِ «بیش از ۳۰ روز باز» می‌گرفت.
- **چرا:** «۳۰ روز» برشِ قراردادی بود (بازبینیِ بدبینانهٔ ۲۰۲۶-۱۰-۱۵، M6)؛ مالک: «بدونِ دادنِ اعدادِ قراردادی».
- **جایگزین:** نقطهٔ سیاه وقتی است که موعدِ ورزشِ بعدیِ خودِ همان گره (`A.knotNext`، روی نردبانِ فاصله‌هایش) گذشته باشد.
- **وضع:** کدِ پیشین پشتِ `M.LEGACY_STALE_DAYS` (پیش‌فرض ۰ = خاموش) مانده؛ با گذاشتنِ ۳۰ برمی‌گردد.
- **حذفِ واقعی:** فقط با تأییدِ صریحِ مالک.

## مسیرهای ذخیره‌کنندهٔ الگویی ِ دورِ ۱۶ در «💬 دستیار» (قرنطینه 2026-10-17، تورِ پولیا دورِ ۱۷، RC1/RC4)
- **چه بود:** در `apps/learning-architecture/src/app/a27_tour.js` چهار داوریِ معنایی با الگوی متن ذخیره یا اعمال می‌شد:
  - `dupLinkR16`: حدسِ کاربر با `GUESS_CL` و `qToks ≥ 2` خوانده و روی مسئلهٔ تکراری ذخیره می‌شد (حدسِ فرمولی گم می‌شد، s25).
  - `promScanR16`: «رد نمی‌کنم/بعداً/ولی اول» در پاسخِ دستیار + فعلِ امری در پیامِ کاربر قول ثبت می‌کرد (پرسش هم قول می‌شد، s14؛ «یه متن می‌خوام» نه، s32).
  - `regOfR16`: یک «شما» در پیامِ کاربر گفت‌وگو را «شما» می‌کرد (s27).
  - `verdictR16`: «وارسی شد» فقط با هم‌پوشانیِ ۶۰٪ ِ واژه‌ها با یک پیام (s31: وارسی در سه پیام «وارسی نشد» شد).
- **چرا:** DECISIONS_R17 RC1/RC4 — مدل حالت را گزارش می‌دهد (`coach_state.plan/defer/taste/register/guess/check`) و صفحه با متنِ خودِ کاربر می‌سنجد؛ الگو فقط پشتیبانِ پرسنده است و ذخیره نمی‌کند.
- **وضع:** هر چهار تابع در همان پرونده مانده‌اند و از `APP.ASSIST.R16_QUARANTINE` در دسترس‌اند، ولی صدا زده نمی‌شوند.
- **حذفِ واقعی:** فقط با تأییدِ صریحِ مالک.

## مسیرهای حدسی ِ «🔭 مسئلهٔ حل‌نشدهٔ خودم» (قرنطینه 2026-10-17، تورِ پولیا دورِ ۱۸، RM1d/RM4/RM6d)
- **چه بود:** در `apps/learning-architecture/src/app/a38_live.js`:
  - `closeOpenR17`: «✅ حل شد» هر گامِ باز را خودکار `done:"no", auto:"solved"` می‌بست (s23: کیکی که پخت «انجام نشد» شد).
  - `guessForR17` + `guessQuote`: «(حدسِ تو: …)» از هر «…» ِ کنارِ «حدس» در پیامِ دستیار، یا m.guess روی هر گزینهٔ اشاره‌دار (برچسبِ سامانه، واقعیتِ گزارش‌شده و مَثَل حدسِ کاربر نامیده شدند؛ s03 s04 s05 s12 s18).
  - `semiSplit`: بریدنِ بندِ «… را حدس زدی؛» با `guessQuote` (برای همان یادداشت).
  - `transfInR17`: ارزیابیِ عددی («sqrt((1/2)^2+(1/2)^2) = sqrt(2)/2») را تبدیلِ معادله می‌شمرد و بستن را با «تبدیل‌ها هم‌ارز بودند؟» سد می‌کرد (s03).
- **چرا:** DECISIONS_R18 RM1d/RM4/RM6d — نتیجهٔ گام را کاربر می‌گوید یا مدل با پیامِ نشان‌داده گزارش می‌دهد (`A.liveStepReport`)؛ یادداشتِ حدس فقط با `m.guess.q` روی گزینهٔ همان q و فقط از حدسی که در پیامِ کاربر آمد؛ پرسشِ هم‌ارزی فقط برای تبدیلِ عبارتی با مجهول.
- **وضع:** همه در همان پرونده مانده‌اند و از `APP.LIVE_R18_QUARANTINE` در دسترس‌اند، ولی صدا زده نمی‌شوند. (بستن با «کنار گذاشتن» همان رفتارِ پیشین را دارد.)
## مسیرهای جایگزین‌شدهٔ دورِ ۱۷ در «💬 دستیار» (قرنطینه 2026-10-17، تورِ پولیا دورِ ۱۸، سهمِ «coach»: RM4b، RM5، RM6a)
- **چه بود:** در `apps/learning-architecture/src/app/a27_tour.js`:
  - `planSeenR17`: برنامهٔ گزارش‌شده را با پیامِ پیشینِ کاربر جفت می‌کرد هر چقدر هم گذشته بود؛ پیگیری با موعدِ گذشته پیشنهاد می‌شد (s34: «۲۰۲۶-۱۰-۱۸» در روزِ ۱۰-۲۱).
  - `planR17`: ذخیرهٔ برنامه بی چرخهٔ عمر (بی open/done/expired، بی «سشنِ بعد»، بی `same`/`on_guess`، تکراریِ همان روز = دو برنامه، s34 pl1/pl2).
  - `regSignsR17` (با `SIGN_TO` ِ بسته): نشانه‌های «تو» فهرستِ بسته بود؛ «ثبت کن»، «کمک کن»، «باورت»، «میگی»، «مطمئنی» را نمی‌شناخت و گزارشِ درستِ مدل رد می‌شد (s06، s16).
  - `chkWindowR17`: پنجرهٔ پیام‌های وارسی از **آخرین** پیامِ شبیهِ صورت شروع می‌شد (s31: پیامِ بعدی با گونه‌های مسئله وارسیِ سه‌پیامی را «وارسی نشد» کرد).
  - `guessMsgR17`: حدسِ سنجیده روی کلِ پیامِ دستیار می‌نشست (بی `q`) و a38 آن را به هر گزینهٔ اشاره‌دار می‌داد (s12، s18).
- **چرا:** DECISIONS_R18 RM4b/RM5/RM6a — هویت به‌جای نزدیکی؛ چرخهٔ عمرِ برنامه؛ ضمیر از شاهدِ ساختِ واژه.
- **وضع:** هر پنج تابع در همان پرونده مانده‌اند و از `APP.ASSIST.R17_QUARANTINE` در دسترس‌اند، ولی صدا زده نمی‌شوند. (`regSigns` ِ تازه `regSignsR17` را صدا می‌زند و با نشانه‌های ساختی گسترش می‌دهد.)
- **حذفِ واقعی:** فقط با تأییدِ صریحِ مالک.

## مسیرهای جایگزین‌شدهٔ دورِ ۱۸ در «💬 دستیار» و «🧠 کارنامهٔ ذهن» (قرنطینه 2026-10-17، تورِ پولیا دورِ ۱۹، سهمِ «coach»: RN1، RN2d، RN3a، RN6c)
- **کجا:** `apps/learning-architecture/src/app/a27_tour.js` (`deferCandR18`، `sentsOfR18`، `regInR18`، `planDoneR18`، `plansDueR18`، `weakPhaseR18`) و `a29_mind.js` (`APP.MIND.weakestR18`).
- **چه بود:**
  - `deferCandR18`: نامزدِ درخواستِ عقب‌افتاده را با **آخرین** پیامِ دستیار جفت می‌کرد (اغلب پاسخِ نوبتِ «[سامانه: …]» که گزارشِ وضع ندارد)، «می‌شه» ِ رابط را درخواست می‌خواند و «پوشش» را با هم‌پوشانیِ واژه می‌سنجید (A·D1، B·D4، C·X1، D·3).
  - `sentsOfR18`: جمله را در نقطهٔ اعشار هم می‌برید («باز ۳.۶۷ میشه.» ⇒ «۶۷ میشه.»).
  - `regInR18`: بی گزارشِ مدل، ضمیر را از صورت‌های خودِ دستیار می‌شمرد — یک «می‌پرسید» گفت‌وگو را «شما» می‌کرد (B·D7).
  - `planDoneR18` / `plansDueR18`: برنامه بی پیوند به گامِ زنده و حدس؛ «انجام شد؟» برای کارِ ثبت‌شده و برنامهٔ بر حدسِ ردشده (C·X7، D·9).
  - `weakPhaseR18` / `weakestR18`: «ضعیف‌ترین» را بی هیچ شکستی یا با برابری از ترتیبِ جدول نام می‌برد (C·X4).
- **چرا:** DECISIONS_R19 RN1/RN2d/RN3a/RN6c — جفتِ پیام با پاسخِ خودش؛ یک کار یک وضع؛ برچسب فقط با شاهد؛ ضمیر فقط از حرفِ کاربر.
- **وضع:** همه در همان پرونده‌ها مانده‌اند و از `APP.ASSIST.R18_QUARANTINE` و `APP.MIND.weakestR18` در دسترس‌اند، ولی صدا زده نمی‌شوند.
## مسیرهای جایگزین‌شدهٔ دورِ ۱۸ در «🔭 مسئلهٔ حل‌نشدهٔ خودم» (قرنطینه 2026-10-17، تورِ پولیا دورِ ۱۹، سهمِ «live»: RN2b، RN5)
- **پرونده:** `apps/learning-architecture/src/app/a38_live.js`
  - `qSplitR18`: q ِ حدس را از رشتهٔ چندپرسشی همیشه به‌صورتِ [بقیه، q] جدا می‌کرد — ترتیبِ گفت‌وگو وارونه می‌شد (A·D2 s02: «ردش» بی مرجع) و تکهٔ توضیحیِ q
    («… با کدام وارسی یا حالتِ خاص؟») گزینهٔ یتیمِ جدا می‌شد (D·5 s31).
  - `gateLineR18`: سطرِ «پیش از «حل شد» باز مانده» در پرامپتِ مربی — هر موردِ غیرِ کمکی را «گامِ شهودیِ ثابت‌نشده» می‌خواند و «مسئلهٔ کمکی حل شد ≠ مسئلهٔ اصلی حل شد» را
    در هر نوبت می‌آورد (B·D1 s19 گامِ رژیم، C·X2 s22/s23 قرار با سرایدار و کیک).
- **چرا:** DECISIONS_R19 RN5 (ترتیبِ گفت‌وگو، تکهٔ توضیحی با q، بریدن فقط میانِ دو پرسشِ کامل) و RN2b (هر نوع واژهٔ خودش؛ هشدار فقط وقتی آن نوع هست؛ گامِ واقعی فقط هنگامِ بستن یا گزارش).
- **وضع:** هر دو در همان پرونده مانده‌اند و از `APP.LIVE_R19_QUARANTINE` (`qSplit`، `gateLine`) در دسترس‌اند، ولی صدا زده نمی‌شوند. (`st.chatRep` هم می‌ماند؛ حالا
  همان دم به `st.out` با `from:"chat", pending:true` نشانده می‌شود و `applyStepReps` در «✅ حل شد» همان را می‌بندد.)
- **حذفِ واقعی:** فقط با تأییدِ صریحِ مالک.
## کپی‌های نردبانِ [۱، ۳، ۷، ۲۱، ۶۰] و پله‌های کهنهٔ T42 (قرنطینه 2026-10-17، تورِ پولیا دورِ ۱۹c، سهمِ «sched»: LT1)
- **پرونده‌ها:** `apps/learning-architecture/src/app/a11_course.js` (`GAPS`)، `a13_epi_course.js` (`GAPS`)، `a17_kpractice.js` (`LADDER`)، `a19_moves.js` (پشتیبانِ `L`)،
  `a27_tour.js` (`STALL_LADDER` و دو `LAD`)، `a36_solve.js` (`LADDER`)، `a4_views2.js` (`A.start137` با `[[1,…],[3,…],[7,…]]`)، `a1_base.js` (`A.srsGrade` «n===2 ? 3»).
- **چرا:** یک زمان‌بند (`A.SCHED`، `a42_sched.js`): نردبانِ عمومی یک نسخه (`A.SCHED.ladder()`)، فاصله‌های تکنیک از متنِ خودش (`A.SCHED.POLICY`؛ T42 «۱ روز، ۶ روز»).
- **وضع:** مقدارهای پیشین با جای‌شان در `APP.SCHED_QUARANTINE` نگه داشته شده‌اند؛ رفتارِ نردبان همان است (همان آرایه)، فقط T42 به متنِ خودش برگشت.
  پوششِ `A.dueList` ِ a31 برای 🎯/⛓ نگه داشته شده و فقط وقتی `A.SCHED` نیست به کار می‌رود.
- **حذفِ واقعی:** فقط با تأییدِ صریحِ مالک.

## 2026-10-17 — `A.masteryCountOnly` (learning-architecture, round-19c practice)
The count-only mastery rule (six same-day attempts counted as «fluent») is replaced by a distinct-days rule (DECISIONS_R19c LT3).
The old function is kept reachable as `A.masteryCountOnly` in `a1_base.js`; nothing calls it. Delete only with the owner's approval.

## 2026-10-18 — `retractCheckR19b` / `retractApplyR19b` (learning-architecture, Pólya round 20, coach: RO1/RO4)
- **File:** `apps/learning-architecture/src/app/a27_tour.js`.
- **What they did:** the round-19b correction engine — raw substring matching (a weekday «شنبه» found inside «پنجشنبه» and refused as "same value"; «۱۰» inside «۱۰۰»)
  and reversal by *message*: every coach record and mind-card event derived from the corrected message was withdrawn, whatever part was corrected.
- **Why replaced:** DECISIONS_R20 RO1 (reverse by fact: span overlap / reported key; re-book the corrected content; verdict only if its data changed) and RO4 (normalized token matching, minimal differing span).
- **Status:** kept in the same file, reachable as `APP.ASSIST.R19B_QUARANTINE` (`retractCheck`, `retractApply`, `subst`), not called. Delete only with the owner's approval.

## 2026-10-18 — پروندهٔ دورِ ۱۹b (learning-architecture، تورِ پولیا دورِ ۲۰، سهمِ «live + پرونده»: RO6)
- **پرونده:** `apps/learning-architecture/src/app/a40_dossier.js` — `dossierR19b`.
- **چه بود:** «📜 پروندهٔ کامل» از بخشی از رکوردها، به ترتیبِ زمانِ ذخیره، با دو منبعِ وضع («در جریان — اجرا» کنارِ «اجرا — هنوز نرسیده»)، بی برنامه‌ها و اصلاح‌های گفت‌وگو،
  با «[object Object]» برای بازگشتِ مکث و «رد شد» برای حدسی که هرگز رد نشد.
- **چرا:** DECISIONS_R20 RO6 — یک دفترِ رویداد (`A.EVLOG`) به ترتیبِ زمانِ کنش، یک منبعِ وضع، رندرِ نوع‌دار، همان نشانه‌های کارنامه، پرونده برای گفت‌وگوی بی مسئله.
- **وضع:** در همان پرونده مانده و از `APP.LIVE_R20_QUARANTINE.dossier` در دسترس است، ولی صدا زده نمی‌شود.
- **حذفِ واقعی:** فقط با تأییدِ صریحِ مالک.
## 2026-10-18 — practice keyword consent and keyword prompt gate (learning-architecture, round-20 practice)
`start_practice` consent is now the model's validated report (`consent {quote, kind}`, DECISIONS_R20 RO7) and the practice prompt block depends only on an open case.
The replaced paths are kept reachable in `a41_practice.js`: `APP.PR.consentKwR19c` (keyword detector) and `APP.PR.R19C_QUARANTINE.promptHook` (keyword-gated block). Nothing calls them.
Also unchanged but now unused for display: P3 records closed by a practice case keep `done` with `closedBy:"practice"` (never deleted). Delete only with the owner's approval.

## 2026-10-18 — R20 keyword router, R20 two-question rule, «whole lesson» rule (learning-architecture, Pólya round 21, route+coach: R1/R7/R3f)
- **Files:** `apps/learning-architecture/src/app/a26_assist.js`, `a27_tour.js`.
- **What they did:** `chatTask` (R20) routed a coaching turn by a keyword gate (`sig`) and tested «فقط-عمل» before the live head — opening turns of a chat problem went to
  the fast tier (12/51 in the model tour); `twoQ20` caught only a clipped second question after «و/یا»; the lesson rule replaced the whole lesson when the fragment held half its words.
- **Why replaced:** DECISIONS_R21 R1 (route from the page's own classification), R7 (two independent «؟»), R3f (minimal lesson clause).
- **Status:** reachable, not called: `APP.ASSIST.R21_QUARANTINE.chatTask20`, `.twoQ20`, `.lessonWhole`. Delete only with the owner's approval.

## 2026-10-18 — R21 correction rules: number without decimal boundary, lone-digit "same fact", first-clause source span, question-by-trailing-«؟», latest-fuzzy source (learning-architecture, Pólya round 22, correction: P3)
- **Files:** `apps/learning-architecture/src/app/a38_live.js`, `a27_tour.js`.
- **What they did:** `fzRe` matched «۱» inside «۱.۵»; `sameFact` called a lone number with no neighbour the same fact; `srcPart` returned only the first clause a message
  gave a composed record; `retractCheck` refused any correction whose message ended in «؟»; the coach took the latest token-wise match as the corrected message.
- **Why replaced:** DECISIONS_R22 P3 (same fact by meaning, never a lone digit; substitution once over the minimal span; the clause is judged; s25 regression).
- **Status:** reachable, not called: `APP.LIVE_R21_QUARANTINE_P3.fzReNoDecimal`, `.sameFactNoNeighbour`, `.srcPartFirst`; `APP.ASSIST.R21_QUARANTINE_P3.questionByEnd`, `.srcLatestFuzzy`.
  Delete only with the owner's approval.
## 2026-10-18 — R21 running-list view (learning-architecture, Pólya round 22, practice + lists: P7)
- **File:** `apps/learning-architecture/src/app/a41_practice.js`.
- **What it did:** the running-list page offered only «افزودن» and «مرور کردم»: items could not be resolved/refuted/closed, an ambiguity held one probability,
  «باربر» and Pareto shares could not be set, and items carried no problem/session link.
- **Why replaced:** DECISIONS_R22 P7 (lifecycle, hypotheses with probabilities, load-bearing, shares, verdict re-check, links). The new `listView` keeps both old controls.
- **Status:** reachable, not called: `APP.PR.listViewR21`. Delete only with the owner's approval.

## 2026-10-19 — Gregorian-only birth parser, broad «X نیست، …» correction sign, majority-only page-question match (learning-architecture, Pólya round 23, ageclass: Q1/Q5)
- **Files:** `apps/learning-architecture/src/app/a43_age.js`, `a27_tour.js`.
- **What they did:** `norm` accepted only a Gregorian `YYYY-MM-DD` date (Jalali dates from children and older adults were refused with a format string);
  the round-22 sign «X نیست، Y» treated any continuation as a correction («ممکن نیست، چرا…», «خطی نیست، کند میشه»); `inPage22` matched a reply question to the
  page question only by a word majority (a page question the model made concrete counted as a second question); the claim check treated a `guess_res` turn
  with a conditional sentence as a claim.
- **Why replaced:** DECISIONS_R23 Q1 (Jalali dates everywhere) and Q5 (no correction block on a non-correction; the page's own question is one question in every path).
- **Status:** reachable, not called: `APP.AGE.R23_QUARANTINE.norm22`, `APP.ASSIST.R23_QUARANTINE.corr19b22`, `.inPage22`, `.claimRet22`, `.pass22Ask` (old replacement text).
  Delete only with the owner's approval.
## 2026-10-18 — R22 route destination for chat problems (learning-architecture, Pólya round 23, story: Q3)
- **Where:** `apps/learning-architecture/src/app/a44_route.js` → `destOfR22(rid)` (the round-22 `destOf`).
- **What it did:** the destination of a chat problem's route map was «خواستهٔ مسئلهٔ گفت‌وگو» or `C.unkBy[pk]` — the last question
  sentence of whichever message carried `said:u` — so a side question («ولی خب، ۵ منهای ۳ چرا نمیشه») became the destination (B23·D2, D23-21).
- **Why replaced:** DECISIONS_R23 Q3 (destination = the unknown). New `destOf` → `A.STORY.dest` (validated `coach_state.unknown` whose words are in
  the statement ⇒ the statement's question sentence ⇒ her unknown phrase only when it fits the statement). Live problems keep the u-form first.
- **Status:** reachable, called only when `A.STORY` is missing. Delete only with the owner's approval.
## 2026-10-19 — R22 copy matcher and "all data" fallback (learning-architecture, Pólya round 23, correction: Q4)
- **File:** `apps/learning-architecture/src/app/a38_live.js`.
- **What they did:** `numCopy` (R22) took the old value's unit from the new value, stopped every neighbour window at a comma, let one shared word suffice in a short clause, matched a
  range bound as the single value and read «؟» of a masked number as a sentence end; `stampUses` tied a verdict that named no datum to every datum including the whole statement.
- **Why replaced:** DECISIONS_R23 Q4 (number role: list unit, range, counted noun, masked digits; never a borrowed unit; without `rests`, keep verdicts that do not consume the datum).
- **Status:** reachable, not called: `APP.LIVE_R22_QUARANTINE_Q4.numCopy`, `.pickAll`. Delete only with the owner's approval.
## 2026-10-25 — round-23 correction display/replacement forms (learning-architecture, Pólya round 24, correction: R3)
- **Files:** `apps/learning-architecture/src/app/a38_live.js`, `apps/learning-architecture/src/app/a27_tour.js`.
- **What they did:** the ask line read «پیشین» ⇐ «تازه» and the page note «label «پیشین» ⇐ «تازه»» while the coach's change line read «تازه» (اصلاح شد ⇐ «پیشین»)
  (two directions in one dossier, B24·D16); the coach's `subst19b` used `hasFrag`/`repFrag` without number boundaries (C24-12); the why came from
  `ownText` (quotes emptied); a verdict naming no datum fell back to every datum including narrative statement clauses (C23-5).
- **Why replaced:** DECISIONS_R24 R3 (number boundaries everywhere; one arrow direction; the why quotes her real words; the base of a verdict is the declared data).
- **Status:** reachable, not called: `APP.LIVE_R23_QUARANTINE_R3.askPart`, `.noteLine`, `.usesFallbackAll`; `APP.ASSIST.R23_QUARANTINE_R3.repFrag`, `.hasFrag`, `.why`,
  `.chLineMulti`. (`hasFrag`/`repFrag` themselves stay in use for unbounded look-ups such as a clipped 40-character prefix.) Delete only with the owner's approval.


## 2026-10-25 — R23 plan splitter and whole-message plan text (learning-architecture, Pólya round 24, story: R2)
- **File:** `apps/learning-architecture/src/app/a45_story.js`.
- **What they did:** `planPieces` (R23) cut every plan at commas, full stops and a bare «بعد» into plan steps (tB1 «گامِ ۱ ِ طرح: اگه مستقل باشن … گامِ ۸»; aD4 card/birth sentences as steps);
  `planText` (R23) fell back to the WHOLE message when no sentence carried a plan verb, so a check/birth message became «طرح».
- **Why replaced:** DECISIONS_R24 R2 (plan steps only from her own list or the model's validated `plan.steps`; never cut at commas or sentences; bank R24 #31/#43/#44/#45).
- **Status:** reachable, not called: `APP.STORY.planPiecesR23`, `APP.STORY.planTextR23`. Delete only with the owner's approval.
## 2026-10-25 — R23 territory-loop matching and the «now»-step fallback (learning-architecture, Pólya round 24, loop: R1)
- **File:** `apps/learning-architecture/src/app/a44_route.js`.
- **What they did:** `fits` (R23) accepted the FIRST candidate sharing two words with the step's need, counting words inside negated clauses and generic words; `namedItems` (R23)
  read area ids / views from ALL notes of a sheet — including the sheet's own filing text («کجا افزوده شود», the assistant's differential, `whole`) — so an unrelated reply
  was declared «🛎 ابزارِ لازم آمد» (D24-1 S1, A24-4, A24-5, C24-14, B24·D19); `sysOpen` fell back to the assistant's «now» step when a gap had no `gap.step`, so sheets about the
  system itself (kind=fix, self-knowledge, companion book) marked a step of her problem as waiting (D24-2, A24-6, C24-13).
- **Why replaced:** DECISIONS_R24 R1 (reply notes only; ruled-out areas excluded; negation-aware; generic words ignored; best candidate scored; ask her when not clear;
  only `gap.step` or a step named «#k»/«#n» waits). A gap without a step is not lost: it is kept in `pre22.sysPend` and binds when the assistant's steps name its number.
- **Status:** reachable, not called: `APP.PRE.R24_QUARANTINE.fits23`, `.namedItems23`, `.stepNow23`. Delete only with the owner's approval.


## 2026-10-25 — first-match page-question lookup, any-percent confidence, «stripped to nothing = greeting» (learning-architecture, Pólya round 24, classify: R4/R6)
- **Files:** `apps/learning-architecture/src/app/a27_tour.js`.
- **What they did:** the reply post-check matched each question segment to the FIRST page question in the session log that shared enough words
  (`inPage22`), so a re-worded two-sentence page question split across an older page question and the current one counted as two questions;
  `unfit23` read any percentage in her last messages as a stated confidence («قسطش ۴۲٪ درآمد میشه»); `notProblem` treated any message that the
  greeting stripper reduced to nothing as «greeting only», silence «...» included.
- **Why replaced:** DECISIONS_R24 R6 (the page's own two-sentence question counts as one) and R4 (a confidence is booked only when she gives one;
  a silent «...» keeps the coach block).
- **Status:** reachable, not called: `APP.ASSIST.R24_QUARANTINE.inPage22First`, `.conf23`, `.notProblemSilence23`. Delete only with the owner's approval.
## 2026-10-25 — two-form birth confirmation and verb-blind register signs (learning-architecture, Pólya round 24, age: R5)
- **Files:** `apps/learning-architecture/src/app/a43_age.js`, `a27_tour.js`.
- **What they did:** `A.AGE.faBoth` wrote «۱۷ اسفند ۱۳۸۸ (2010-03-08 میلادی)» into every birth confirmation (an ISO date to a child or an elder); `SIGN_SH`
  took any «…[دت]ین/ید» as a «شما» verb (the noun «روتین»); `SIGN_TO18` took a first-person subjunctive with «ـم/ـمون» («ببینم») as a «تو» imperative.
- **Why replaced:** DECISIONS_R24 R5 (never ISO to a person; one Jalali confirmation; register signs from verbs only).
- **Status:** reachable, not called for person-facing text: `APP.AGE.faBoth` (exported for compatibility), `APP.ASSIST.R24_QUARANTINE.signSh`, `.signTo18`.
  Delete only with the owner's approval.
## 2026-11-11 — one-operation coincidence scan for derived numbers (learning-architecture, Pólya round 25, correction: P4)
- **Files:** `apps/learning-architecture/src/app/a38_live.js`.
- **What it did:** `staleScan` (round 24) marked a number «کهنه پس از اصلاح» when one arithmetic operation on the old value (or an already stale number) and any earlier
  number of the same problem produced it, and proposed the same operation with the new value.
- **Why replaced:** DECISIONS_R25 P4 + C11 (only numbers actually derived; never goals, measured results, data percentages, deadline times, list indices, bounds;
  every proposed value is the page's own correct recomputation, otherwise the page asks).
- **Status:** reachable, not called: `APP.LIVE_R24_QUARANTINE_P4.staleScan`. Delete only with the owner's approval.

## 2026-11-11 — Tour 1 round 25, fixer «story»: `A.STORY.phaseOfItemsR24`
- **What it did:** any intermediate chat result (`res` with `fin:false`) put the problem at «اجرا», even with no plan and no validated step.
- **Why replaced:** DECISIONS_R25 P5 («the stage never jumps to «اجرا» before a plan»; C25-10 aC4 p4, A25-16 oA1).
- **Status:** reachable as `APP.STORY.phaseOfItemsR24`, not called. Delete only with the owner's approval.

## 2026-11-11 — verdict rejection only by a leading «نه», and the replace-on-report prior ledger (learning-architecture, Pólya round 25, prior: P1)
- **What:** `NO24` in `apps/learning-architecture/src/app/a45_story.js` (a rejection of a prior-work verdict was any message starting with «نه / نخیر / اشتباه نکردم …», applied
  to every step number in the message) and the round-24 storage rule «a new `coach_state.prior` report replaces the ledger» (`E2.prior = pr24`, `LP.prior = cp`).
- **Why replaced:** DECISIONS_R25 P1 + C5–C8: replies are read by meaning, per step (`readReply`); reports merge (`priorMerge`); «نه، بس نیست!» is not a dispute.
- **Status:** `NO24` is kept and reachable as `APP.STORY.R25_QUARANTINE.NO24` (not called). The replace rule has no separate function to keep; the first report of a
  problem still creates the ledger exactly as before. Delete only with the owner's approval.

## 2026-11-11 — one-number float arithmetic check of prior work (learning-architecture, Pólya round 25, arith: P2)
- **File:** `apps/learning-architecture/src/app/a45_story.js` (`evalChain`, `tolOf`, `UNIT`, `unitOf`, `arithChk`).
- **What they did:** one regular expression «expression = one number» evaluated with floats and a `1e-9` slack; units only length/mass/time with digit numbers.
  The right-hand side of an equality was never an expression («4/2 = 1/1 + 1/2 + 1/2» compared with «1/1»; chained «a = b = c» with the first term), a leading
  Unicode minus was dropped, «با ۱/۲۰ میشه ۴/۵» was read as «1/20 = 4/5».
- **Why replaced:** DECISIONS_R25 P2 (S1 D25-12; C25-1, A25-8, B25·D5/D14, B_s D1) and C9/C10 — `a46_arith.js` (`A.STORY.arithChk`).
- **Status:** reachable, not called: `APP.STORY.arithChkR24`. Delete only with the owner's approval.

## 2026-11-11 — flat (equal-weight) scoring of the territory loop (learning-architecture, Pólya round 25, loop: P3)
- **File:** `apps/learning-architecture/src/app/a44_route.js`.
- **What it did:** `rank` (R24) counted every non-generic shared word the same and called a fit «clear» on any two of them with one in the step OR the sheet title. An unfit
  area was declared «🛎 ابزارِ لازم آمد» on «ایده» (sheet title) + «جایگاه» (the existing view name «💡 جایگاهِ ایده» inside the sheet's own text) — B25·D1 — and on
  «نویز، عدد، آر، پنجره» — D25-21 (the round's S1).
- **Why replaced:** DECISIONS_R25 P3 + C2/C3 (words spread across the systems, words of an existing view/area name the sheet itself cites, and stem fragments cannot make an
  arrival; a clear fit needs a full-weight word of HER step; anything less ⇒ ask her).
- **Status:** reachable, not called: `APP.PRE.R24_QUARANTINE.rank24`. Delete only with the owner's approval.
## 2026-11-11 — blanket «press nothing» follow-up, paint-only register, two-question result prompt (learning-architecture, Pólya round 25, classify: P6)
- **Files:** `apps/learning-architecture/src/app/a26_assist.js`, `a27_tour.js`, `a38_live.js`.
- **What they did:** the follow-up after navigation to a field-less view said «چیزی پر نکن و دکمه‌ای نزن» even when her request needed a tab/button there;
  `AS.regSys` skipped every «…» (page labels included) and was the only place the register was applied (stored text stayed «تو»); `A.liveReqSignals`
  needed the words «ثبت/بساز»; the non-objective result turn question asked two questions; `natGuess0` called any text with a school-subject name objective.
- **Why replaced:** DECISIONS_R25 P6 (C25-2, A23-14, D25-13, B24·D12, D23-30).
- **Status:** reachable, not called: `APP.ASSIST.R25_QUARANTINE.noFieldTxt24` (still used for views with no button or no request), `.regSys24`,
  `APP.R25_QUARANTINE.liveReqSignals24`, `.resultQ24`, `.natGuess24`. Delete only with the owner's approval.
## 2026-11-12 — open-ended register signs, ladder jump after one late success (learning-architecture, Pólya round 26, classify: Q9 + Q10)
- **Files:** `apps/learning-architecture/src/app/a27_tour.js`, `a41_practice.js`.
- **What they did:** `SIGN_SH` read any
  «[بن] + letters + ید/ین» as second person plural («ندید», «نخستین», «بازدید»); `SIGN_TO18` read any word ending in «ت» before «را/می‌شود» as the clitic «ـت»
  («ثبت را», «سانت می‌شود») and any joined «می…ی» as a verb («میلیونی»); `extGap` in `PR.eval` took the next rung of the page ladder after a late success even
  while the technique's own sequence was incomplete («۲۱ روز · ۱ از ۳»).
- **Why replaced:** DECISIONS_R26 Q9 (D26-33, D26-53, U55, C26-17, bank #232–#235) and Q10 (C26-42, C39).
- **Status:** reachable, not called: `APP.ASSIST.R26_QUARANTINE.signSh25`, `.signTo18_25`, `APP.PR.R26_QUARANTINE.extGap25`. Delete only with the owner's approval.

## 2026-11-12 — round-25 readers of the prior-work reply (learning-architecture, Pólya round 26, prior: Q4)
- **File:** `apps/learning-architecture/src/app/a45_story.js`.
- **What:** `CALLS25` of round 25 (kept as `CALLS25_R25`: any «خودم … حساب کردم / نوشتم» counted as «my prior work», numbered steps only as «گام ۱: … گام ۲:»);
  the light calculation reader `calcs` of round 25 (kept as `calcsR25`: «A = B = N» read as «A = first number of B», no «≈», a number glued to the expression
  taken as its result); `ACC25` and `UNDO25` (acceptance / take-back words read per clause, regardless of the verdict they answer); and the rule in `priorReply`
  «a ✓ verdict cannot be disputed» (one line, no separate function to keep).
- **Why replaced:** DECISIONS_R26 Q4 (U3, U8, U9, U18, A26-7, A26-32, D26-9, D26-11, C26-8): `CALLS25` + `priorOpenAt`, `calcs` (chains, «≈»), `readReply`
  with `EXA26`/`SAYR26`/`SAYW26`/`SAYWN26`/`UNDO26` (judgement relative to the step's verdict, per step).
- **Status:** reachable, not called: `APP.STORY.R25_QUARANTINE.CALLS25`, `.calcs`, `.ACC25`, `.UNDO25` (and `.NO24` from round 25). `REJ25` is still used by
  `pageFix`. Delete only with the owner's approval.

## 2026-11-12 — «most shared words wins» ranking of the territory loop (learning-architecture, Pólya round 26, loop: Q7)
- **File:** `apps/learning-architecture/src/app/a44_route.js`.
- **What it did:** `rank` (R25) declared the candidate with the most full-weight shared words «clear» unless another had exactly the same counts. Two
  areas with the same description were split by a word of the sheet's own title («آشکارسازی») and one was declared «🛎 ابزارِ لازم آمد» without asking
  or naming the other (D26-20).
- **Why replaced:** DECISIONS_R26 Q7 + C20 (a real tie is asked naming both; a clear single best fit arrives). Now: one candidate that alone meets
  the arrival condition arrives; several ⇒ ask naming all, unless the step or the sheet title carries the whole name of exactly one.
- **Status:** reachable, not called: `APP.PRE.R24_QUARANTINE.rank25`. Delete only with the owner's approval.
## 2026-11-12 — Tour 1 round 26, fixer «story»: `A.STORY.R26_QUARANTINE`
- **What:** in `apps/learning-architecture/src/app/a45_story.js` — `NEWPROB25` of round 25 (a new problem only as «یه مسئلهٔ دیگه (هم) دارم» with
  nothing in between), `switchTo` (return by naming only to the last split, only to an open live problem), `qSentence` of round 25 (the last
  question sentence of the statement is the destination, whatever it asks), and the unwrapped `A.PR.fcMatch` / `fcNarrow` / `predFor`
  (a forecast candidate by a shared number or as «the only open one», even when the confidence she stated belongs to another forecast).
- **Why replaced:** DECISIONS_R26 Q3 + Q6, C21 (U12, U13, U15, C26-12, A26-51, U32, D25-25).
- **Status:** reachable, not called: `APP.STORY.R26_QUARANTINE.NEWPROB25`, `.switchTo`, `.qSentence`, `.fcMatch`, `.fcNarrow`, `.predFor`.
  Delete only with the owner's approval.
## 2026-11-15 — Tour 1 round 27, fixer «correction»: `fixVal` body kept as `fixVal0`
- **What:** in `apps/learning-architecture/src/app/a38_live.js` the old `fixVal` body is kept unchanged as `fixVal0`; the new `fixVal` wrapper refuses a
  replacement that would put a new operand into a written, true equation of the same text (the text keeps its stale mark and the exact recomputation is
  proposed instead).
- **Why replaced:** DECISIONS_R27 C47 «Proposals are never made by text replacement» (B27·D8 «۲۴ × ۰٫۷۵ = ۱۶.۸»).
- **Status:** called by `fixVal` and by the `D.parts` recursion.
  Delete only with the owner's approval.
## 2026-11-16 — Tour 1 round 27B, fixer «leftovers»: C58 «one path» quarantines
- **What:** (1) in `apps/learning-architecture/src/app/a41_practice.js` the round-27 (dates) body of `editBooked27` is kept unchanged as
  `PR.R27_QUARANTINE.editBooked27a` (it closed a booked record itself and, after the corrector had already moved the date, wrote a second history line);
  (2) in `apps/learning-architecture/src/app/a27_tour.js` the direct move of a booked plan's day inside `retractApply` (plan `when` + every same-day
  deadline moved with its own `corr` line, without her yes) is kept as `AS.R27B_QUARANTINE.planMove27`; (3) in `a38_live.js` `retractSess` keeps its
  old weekday/Jalali date move only for the case `A.PR.rebook27` is missing.
- **Why replaced:** DECISIONS_R27 C58 + FIX27B «C58 one path»: a correction of a booked record goes through ONE function (`PR.rebook27`): one history
  entry; a ✏️ asks once for the new day; a chat correction moves the record once.
- **Status:** (1) and (2) reachable, not called. Delete only with the owner's approval.

## 2026-11-16 — `ST.otherWork27R27` (a45_story.js) — quarantined by fixer «story» (round 28)
- **What:** the round-27 «کارِ دیگری» reader: any «X گفت/میگه/نوشت/حساب کرد» within four words of a relation word made the span from that sentence to the end of the message someone else's work.
- **Why replaced:** DECISIONS_R28 C96/C125 — «کارِ دیگری» only when another person is the doer of the calculation or claim; a quoted value is her datum with a source; her own sentence that mentions a helper stays hers; the span is the sentence (or the list it introduces). Replaced by the new `ST.otherWork27` + `ST.dataSrc28`.
- **Status:** reachable as `A.STORY.otherWork27R27`, not called. Delete only with the owner's approval.
## 2026-11-16 — Tour 1 round 28, fixer «dates»: `didIt27` kept as `PR.R28_QUARANTINE.didIt27`
- **What:** in `apps/learning-architecture/src/app/a41_practice.js` the round-27 «done report» reader `didIt27` (any first-person past verb — even the copula
  «بود» — plus one shared word closed a pending date ask) is no longer called; `lapse27` calls `didIt28` (built on `did28`). The old body stays in the file
  and is exported as `PR.R28_QUARANTINE.didIt27`.
- **Why replaced:** DECISIONS_R28 C94 (+ C117): the past tense of the ACT'S OWN verb closes that act; «میانگین ۱۲ بود» closed «پنجشنبه یه آزمونِ کوتاه
  می‌گیرم» (B28·D14 dB1 p2), and «زنگ زدم» did not close a booked plan (A27-19).
- **Status:** reachable, not called. Delete only with the owner's approval.

## 2026-11-17 — Tour 1 round 28, fixer «C134»: old weekday readers in `retractApply` kept as `AS.R28_QUARANTINE.dlDay19b` / `.planDay19b`
- **What:** in `apps/learning-architecture/src/app/a27_tour.js` the deadline and plan branches of `retractApply` read the corrected day with
  `planDate18(<weekday word>)` (the first such day after today). They now call `newDay134`; the old readers stay as `AS.R28_QUARANTINE.dlDay19b`
  and `AS.R28_QUARANTINE.planDay19b`.
- **Why replaced:** DECISIONS_R28 C134 — «مهلت سه‌شنبه نیست، چهارشنبه است» on a Tuesday moved next week's Tuesday deadline to tomorrow; the
  replacing weekday belongs to the week of the replaced date, and a what-only correction never moves the date.
- **Status:** reachable, not called. Delete only with the owner's approval.

## 2026-11-17 — Tour 1 round 29, fixer «arith»: C105 branch and the C108 inline remainder kept as quarantine in `a46_arith.js`
- **What:** `lockC105R28(s, n2)` (exported as `ST.arithC105R28`, switch `ST.arithC105R28On = false`): «تومن / تومان / ریال» after M fixed the units reading
  of «N میلیون و M». The inline C108 remainder (`remc` from «the last N تا before the calc larger than the result») inside `chains`, behind
  `ST.arithC108R28On` (never set).
- **Why replaced:** C135 revokes C105 (S1 D29-1, D29-2: «۲۲ × ۸۵۰ هزار = ۱۸ میلیون و ۷۰۰ تومن» was ✗ «۱۸٫۷»). C141 replaces the C108 inline rule by
  `remains29` (S1 C29-1: after a subtraction the inline rule picked «۱۵» as the total and told the coach «✗ ۱۵ − ۳ … ۱۲»).
- **Status:** reachable only by flipping the switches; not called. Delete only with the owner's approval.
## Pólya R29 «correction» — tiers (ج)/(د) of the guessed one-op relation in `staleCore25` (quarantined 2026-11-17)
- **What:** the two ratio shapes of `a38` `staleCore25` tiers (ج)/(د) (`implicit(c, 3)` / `implicit(c, 4)`): (a) the number is itself a
  factor of her written expression (`c.opnd` / `c.run`) and the guessed relation solves the product for it; (b) a remainder clause
  «N تا می‌مونه / کم میاد / اضافه میاد». Plus two guards: a lone result record built by dividing by the corrected datum, and an equal digit in
  another magnitude. Behind `A.LIVE_R29_QUARANTINE_C89.on` (default `false`, listed in `.shapes`); the tiers themselves stay for every
  other number (nine R24–R26 bank verdicts rely on relations she wrote in words).
- **Why quarantined:** DECISIONS_R29 C89 «Scaling a number by the ratio of a correction is never a proposal»; R2 «the ratio path is
  quarantined, not kept as a fallback». A guessed product solved for one factor is exactly that (D29-11 «۱۸ ⇒ ۱۵ = ۲۷۰۰ ÷ ۱۸۰», B29·D13
  «۶ ⇒ ۶٫۴»).
- **Status:** reachable (flag), not called on the page path. Delete only with the owner's approval.
## 2026-11-17 — Tour 1 round 29, fixer «dates»: `doneFromHer28` kept as `PR.R29_QUARANTINE.doneFromHer28`
- **What:** in `apps/learning-architecture/src/app/a41_practice.js` the round-28 body of `PR.doneFromHer28` (counted only booked 📌/⏰ as «زنگ زدم»
  candidates) is no longer called; `PR.doneFromHer28` now gathers booked records AND the page's open date-ask items in one judge (`cands29`, `close29`,
  `which29`, `stay29`), and `lapse27` no longer closes ask items itself through `didIt28`. The old body stays as `PR.R29_QUARANTINE.doneFromHer28`.
- **Why replaced:** DECISIONS_R29 C117 (B29·D19, D29-18; group C's «held» was only the line — the asks were silently closed by `lapse27`), C165–C167.
- **Status:** reachable, not called. Delete only with the owner's approval.

## 2026-11-18 — Tour 1 round 30, fixer «arith»: `remains29` and the round-29 statement reading kept as quarantine in `a46_arith.js`
- **What:** `remains29(t, all, out, U)` (the round-29 remainder reader) is no longer called — `run()` calls `remains30` unless `ST.arithRem29On` is set (never set).
  `focusStmt30` returns the session's raw `coach.stmt` (the round-29 reading) only when `ST.arithStmtR29On` is set (never set).
- **Why replaced:** DECISIONS_R30 C180 (S1 C30-7: a stale statement of another problem and a per-unit rate became a remainder's total), F2 (C30-13, D30-5,
  A30-2, A30-9, B30·D11, D26-24), C189, C191, C192.
- **Status:** reachable only by flipping the switches; not called. Delete only with the owner's approval.

### `APP.STORY.untold28` (apps/learning-architecture/src/app/a45_story.js) — quarantined 2026-12-19 (Pólya R31 «file»)
- **What:** the round-28 «دادهٔ بی‌گزارش» loop of `ST.ownCalc28`, kept verbatim as a function (single-record coverage: a sentence was covered only if ONE record of the message held all its numbers).
- **Replaced by:** `ST.untold31` (clause coverage over the union of the message's records; her label decides the class; booked 🎯 and replies to the page's own question are not data).
- **Why replaced:** DECISIONS_R31 C210 (D31-1 in 13 runs, B25·D24), B31·D40.
- **Status:** not called. Delete only with the owner's approval.

### `APP.STORY.OWN31` ownership rule in `ST.owns` (apps/learning-architecture/src/app/a45_story.js) — quarantined (switched off) 2026-12-19 (Pólya R31 «file»)
- **What:** after a live problem closed, an item of a chat problem begun later with its own statement is not that problem's (D31-4).
- **Why off:** the whole-tour diff (C206) showed it also drops next-day review/application of the same closed problem (B aB4 t15, B bp1 t18), because the page had split those messages into a new chat problem too.
- **Status:** `ST.OWN31 = false`; helpers `pkKey31`/`pkAt31`/`newPk31` kept. Delete only with the owner's approval.

## Round-31 §10.2 quarantines (integration `integrate31`, 2026-12-20)
Basis: `docs/tours/polya-batch1/decisions/RULINGS_S10_2.md` and the audit `docs/tours/polya-batch1/reports/fix31/audit_s10_2.md` (roadmap §10 item 2: the model judges meaning, the page verifies; a word pattern may only propose or ask, never store). Every item below keeps its code; one flag in `APP.Q31` switches its store path off. The reopened ids stay on the round-31 defect list and are redone through model reports, family by family. Delete only with the owner's approval.

### `APP.Q31.L3` — `pickOther31` calls in `sysLines` (apps/learning-architecture/src/app/a44_route.js) — loop L3
- **What:** her raw message names a candidate the page never asked about ⇒ the page binds that tool («رسید») or records a rejection.
- **Why off:** candidate and polarity are guessed from her free text by name overlap and `NEG_T`/`NOFIT`, with no model report and no question, and a binding is stored.
- **Status:** `Q31.L3 = false`; `pickOther31` kept, not called. Reopens: C31-12 (no-report half: C tC1t, tC1).

### `APP.Q31.L2` — `extCands` in `tiePick` (a44_route.js) — loop L2, page-only half
- **What:** un-asked candidates (`regDiff`) joined the name-matching of every reply.
- **Why off:** on the page-only paths (`shownNamed`, the `sysLines` `tieAnswer(oS, …)` reader) it widened a page guess on her raw message.
- **Status:** `Q31.L2 = false` ⇒ `extCands` joins only when the caller passes `opt.ext === true`, i.e. the model-report sites: `tieAnswer` `byQuote && yes && span`, the `sysLines` `d.fit === true` check, and the `qp31` model-quote routing (L5). Reopens: C31-12 «کارگاهی» (tC1t) on the no-report path.

### `APP.Q31.T3` — `ST.notAns209` veto in `ST.finOf` / `ST.wholeRes` (a45_story.js) — stage T3
- **What:** «ابهامم حل شد» / «فرضم اینه که …» vetoed the MODEL-reported whole result (`said:result`, `ph:"b"`).
- **Why off:** a word pattern overrules a model report (R1, quarantine side). Proper form: a model field such as `coach_state.result_kind` verified by quote, or the page asks «این جوابِ نهاییِ «مجهول» است؟».
- **Status:** `Q31.T3 = false`; `ST.notAns209` kept (still used by T2 `coachPhase0`/`turnSig` and T4 `assume`, both KEEP). Reopens: B31·D6, B31·D11 (model-overriding half).

### `APP.Q31.T5` — `x209` label on the `res` item and the 🧭 «ناتمام — اکتشافی» line (a45 `onState`, a44 `A.ROUTE.model`) — stage T5
- **What:** a pattern class `x209:"explore"` stored on her story item and shown in 🧭.
- **Why off:** a class decided by `EXPLORE209` on her text, no model report, no question, is stored.
- **Status:** `Q31.T5 = false` (no `x209` stored; old stored labels not displayed). Reopens: B31·D6 (label half).

### `APP.Q31.T6` — `ST.roleplay31` / `ROLE31` (a45 `onState`, a27 `unkBy` guard) — stage T6
- **What:** «تو شاگرد باش …» dropped the model's `said` u/d/c and skipped `wholeSaid`.
- **Why off:** overrides a model report by a pattern; the model field `coach_state.role: "self|teacher"` exists for this.
- **Status:** `Q31.T6 = false`; `ST.roleplay31` kept, not consulted. Reopens: B31·D4.

### `APP.Q31.T13` — `CHECK209`/`CHECK209B` phrase branch inside `ST.checked209` (a45_story.js) — stage T13 (split)
- **What:** her phrase («با ضرب چک کردم», «شرط به شرط نگاه کردم …») made the 🧭 say «حل به نتیجه رسید».
- **Why off:** R2 — a display claim derived from a pattern. Kept: `arithOk209`, verdict/back events, the model `ansLog` path; `ST.chkText209` still selects questions (T11/T12, KEEP).
- **Status:** `Q31.T13 = false`. Reopens: C209 label, A aA2/aA3/aA4 (phrase-only check reports).

### Forecast (🎯) quarantines — `APP.Q31.F*` (apps/learning-architecture/src/app/a41_practice.js)
Context (audit §4): on merge31 the 🎯 ledger is booked and settled almost entirely by the page from her words; every widening of that is a pattern→store change. The asks («اطمینانِ کدام پیامد؟», «شد یا نشد؟», «کدام؟») stay on.
| Flag | Function | What is off | Reopens |
|---|---|---|---|
| `Q31.F1` | `confNow31` before `PR.whenInfo` in `predDue` | «الان ۸۰٪ …» no longer changes the stored due date by pattern | A31-7 |
| `Q31.F2c` | `PR.predExplicit` `pz31`/`am31` | the outcome parsed from the COACH's «مطمئنی که X؟» is not booked; the page asks «اطمینانِ کدام پیامد؟» (F2 a) and books her next reply (F2 b, R3) | B31·D18 («مطمئنی که X؟» half) |
| `Q31.F3` | `FUT28` | the widened future/subjunctive reader is kept as `FUT28_R31` (`APP.PR.FUT28_R31`); the round-30 `FUT28_R30` is in use | C31-40, D31-36 |
| `Q31.F4` | `read28` `re29` | a second percent after «،» books no extra 🎯 (only after «و», as before) | A31-9 |
| `Q31.F6` | `PR.predVerdict` `bn31` | «X نه.» no longer settles a single open 🎯 by itself (several ⇒ «کدام؟» stays) | C31-41 (single case) |
| `Q31.F9` | `trim31` in `apply28` booking | the 🎯 text is the reader's claim, not a pattern-trimmed clause | A30-14 |
| `Q31.F10` | `PR.predVerdict` `tb31` / cross-session `F31` / take-back `re31` | no automatic `reverdict26`/`y.out` rewrite; the «شد یا نشد؟» / «کدام؟» asks stay; the model action `fcast_verdict {id,res,quote}` is the store path | D31-28 (auto part) |
| `Q31.F14` | `dayConf31` / `TW31` / `QW31` | her text is not rewritten into a synthesized «… مطمئنم» outcome | C31-39 |
| `Q31.F16` | `score28` `sv` | a value report counts as a report only when one 🎯 is open (as before) | D31-27 |
| `Q31.F17` | `verdict28` `cop31` | «X باز بود / آماده نبود» does not produce a stored verdict by pattern | tD4 p44 |
| `Q31.F18` | `apply28` `L0`/`Lx` «هر دو رو N٪» | her sentence is not split into several 🎯 | B31·D32 |
Status: code kept, flags false. Delete only with the owner's approval.

### Dates quarantines — `APP.Q31.D*` (apps/learning-architecture/src/app/a41_practice.js)
Context (audit §5): a date is booked only on her confirmation or a verified model `plan.when`; work that only shapes an ASK row is kept, work that removes/moves a booked date, closes a plan or files an event before she answers is off.
| Flag | Function | What is off (what stays) | Reopens |
|---|---|---|---|
| `Q31.D6` | `verbs28` `re31` | «باید/قراره … بفرستم» no longer yields a past form, so her «فرستادم» does not close that plan by pattern (`coach_state.plan_done` is the model path) | D31-22 («فرستادم» half) |
| `Q31.D7` | `putOff31` / `LATER31` (called from `PR.datePend`) | the booked day is NOT removed and the deadline NOT closed before she answers (the «کدام روز؟» ask row stays; `q.dateAsk` still set) | C212, F6-031 (removal half) |
| `Q31.D9` | `dayless31` (call in `PR.datePend`) | no «کدام روز؟» row / open call from a pattern reading of her dayless intention; the ruled form (ask only for a model-reported `plan {when:"next-session"}`) is open work | C213, F6-063, F6-042 |
| `Q31.D11b` | `pastLog30` items from `relPast31` | a relative-past act («ماهِ پیش رفتم بانک») is not filed as an EVLOG «کارِ گذشته» event (D11 a — it no longer closes a future plan — stays) | C182, A31-5, C31-27, D31-35 (label half) |
| `Q31.D12` | `PR.datePend` `fell31` move block | «X افتاد ⟨روزِ آینده⟩» does not move/close the booked plan or deadline before she confirms (the «(به‌جای …)» ask and `whenPend` stay) | A31-6, C203 (move half) |
Status: code kept, flags false. Delete only with the owner's approval.

### Corrections (F8 pilot) quarantines — `APP.Q31.F8_*` (apps/learning-architecture/src/app/a27_tour.js `retractCheck`, a38_live.js `A.liveRetractCheck`) — F8 pilot, 2026-12-20
Context (audit «F8 — corrections», rows F8-1…F8-8; roadmap §10.2): the model already reports `coach_state.retract {msg, fix, old, key, rests}` and the page verifies its quotes against her messages. These wording gates threw a verified report away whenever her wording was new (CORR19b was widened seven times). They no longer decide: with the flag false a gate that does not match only turns the accept into ONE closed question «اصلاحِ ⟨old⟩ به ⟨fix⟩؟» (`coach.corrAsk31`); her reply is routed by `A.ARB` (kind `corr`, ruling R3) and only yes/no (or which of the two values) is stored, echoed with her words. Flag true ⇒ the old refusal comes back unchanged (tests: `tests/test_tour1_r31_f8_pilot.js` runs both sides).
| Flag | Function | What is off (what stays) | Reopens |
|---|---|---|---|
| `Q31.F8_1` | `retractCheck` `!CORR20.test(own)` | no refusal «نشانهٔ اصلاح … ندارد»; no match ⇒ closed question (CORR20 itself stays: F8-11/12/13 still read it for prompts/asks) | — |
| `Q31.F8_2` | `retractCheck` `fixQ22(own, fix) && !CORR19b` | no refusal «پرسش است، نه اصلاح»; question shape ⇒ closed question | — |
| `Q31.F8_3` | `retractCheck` `OTHER_ERR19b` | no refusal «اشتباهِ دستیار یا دیگری»; ⇒ closed question | — |
| `Q31.F8_4` | `retractCheck` `REJ29` | no page store `coachEv[].rej29 = «ردشده به حرفِ خودت»`; a model `guess_res {res:"refuted"}` in the same report ⇒ not a correction (refutation stored by the model path); otherwise ⇒ closed question | C142 shape (page-stored half) |
| `Q31.F8_5` | `retractCheck` `rooKon20(own, fix)` olds | «X رو Y کن» no longer derives an old value; only the model `old` is verified — absent from her message ⇒ «کدام عدد را اصلاح می‌کنی؟» (nothing stored) | — |
| `Q31.F8_8` | `A.liveRetractCheck` `selfCorr` / `contrastOld` | no refusal; the session-level path follows a27's decision for the same message (accepted, or her «بله» via `_her31`), else it asks | — |
Added verifiers (records, not meaning): the model `key` must bind to an existing record (`guess:`/`plan:`/`deadline:`/`step:` ids; else «کدام؟»), and old/fix unit families must match (else the closed question). Status: code kept, flags false. Delete only with the owner's approval.

### Round-32 «dates32» — model-report paths beside the round-31 forecast/dates quarantines (2026-12-21; no flag retired)
The ids reopened by `Q31.F1 F3 F4 F9 F14 F18` (A31-7, C31-40/D31-36, A31-9, A30-14, C31-39/D31-20 tD4, B31·D32), by `Q31.F6 F10 F16 F17` (C31-41, D31-28, D31-27, tD4 p44) and by `Q31.D11b` (A31-5 label, A31-16, C31-27, D31-35) now have a §10.2 path: the model reports (`coach_state.fcast [{text,p}]`, `fcast_verdict {id,res,quote}` with the OPEN 🎯 ids listed in the prompt, `coach_state.past [{text,when}]`) and the page only verifies (quote ⊂ her message, the percent / time word is hers, the id exists). Every flag above stays `false` with its code kept: a flag may be retired only after the next full live tour shows its ids fixed through the new path. Synthetic proof: `apps/learning-architecture/tests/test_tour1_r32_fcast.js`, `test_tour1_r32_dates.js` (synth block).
### Answer routing (round 32, fixer «ask32») — `APP.Q31.ASK32_*` (a44_route.js `PRE.sysFit`, a27_tour.js `retractCheck`) — 2026-12-21
Two earlier behaviours that let a page pattern overrule a verified model report are switched off by flag (code kept; flag on = old behaviour; two-sided tests).
| Flag | Function | What is off (flag off = new) | Reopens if on |
|---|---|---|---|
| `ASK32_HYPO` | a44 `PRE.sysFit` | the hypothetical-clause veto (`ST.hypoCut`) on the model's `sys_fit {fit:false, quote}` — now only blocks `fit:true` («arrived»); a verified «not the same tool» is taken (step waits again, sheet reopened) | C32-3 (C tC1/tC1t: the stale «همان است؟» ask holds every later tool) — test `test_tour1_r31_answer.js` S1_C31_11 (two-sided) |
| `ASK32_REJ` | a27 `retractCheck` (F8-4 off path) | the closed question «نتیجهٔ ⟨…⟩ را خودت رد کردی؟» when the model's own `retract` targets her answer (`what`/`key` = `ans`) — now her refutation is stored at once (never a rewrite, C74/C142) | R32-D-11 (D s31) — test `test_tour1_r31_f8_pilot.js` (F8-4 block, two-sided) |
### Corrections, round 32 (fixer «corr32») — opt-back flags `APP.Q31.C32_*` (apps/learning-architecture/src/app/a27_tour.js) — 2026-12-21
Context (round-32 F8 checkpoint; roadmap §10.2): two closed-question behaviours of the F8 pilot asked when the meaning was already verified by records. The new behaviour is the default; each flag (runtime-read, presettable via `window.__llaQ31`) brings the pilot behaviour back unchanged. Nothing deleted.
| Flag | Function | What is off by default (what stays) | Reopens if set |
|---|---|---|---|
| `Q31.C32_SIGN` | `retractCheck` «sign» hint (`!CORR20.test(own)`) | a model `retract` whose `old` and `fix` are both found in her own current sentence (quote or number values) no longer becomes the closed «اصلاحِ ⟨old⟩ به ⟨fix⟩؟» (without `old`, or with only the new value, the question stays) | A32-3, R32-D-7 (noise asks) |
| `Q31.C32_THIRD` | `AS.corrAnswer31` third-value close; `wd31` word-number fix | a reply carrying a value that is neither of the question's two values is not stored as «نه» (closes `third`, nothing stored, her words echoed); a fix written in words is named in the question | C32-8, R32-D-6, C32-11 |
Status: code kept, flags false. Delete only with the owner's approval.
### 🎯 forecasts, round 33 (fixer «fcast33») — quarantine flags `APP.Q31.FC33_*` (apps/learning-architecture/src/app/a41_practice.js, a27_tour.js, a45_story.js) — 2026-12-22
Context (round-33 live tour; roadmap §10.2; FIX33 «fcast33»): the page booked, re-numbered and settled 🎯 from her free text by word/number patterns (R33-D-13 a share «۷۰ درصد کارتن‌ها» booked as a 70% forecast; B33·D19 / C33-11 open 🎯 closed by sentences about other forecasts). The family root is moved to model reports the page only verifies: `coach_state.fcast [{text,p}|{id,p}]` (PR.fcast33) and the action `fcast_verdict {id,res,quote}` (a bad quote ⇒ one closed «شد یا نشد؟»). The page's own deciding paths are off by flag (runtime-read, presettable via `window.__llaQ31`); code kept.
| Flag | Function | What is off by default (what stays) | Reopens if set |
|---|---|---|---|
| `Q31.FC33_READ` | a41 `PR.predExplicit` (whole page reader: read28/apply28/multi27/intro/PRED_EXPL/CONFX26 sentence, confAsk31/pAsk replies); a41 `PR.bookPred` `same28` merge («same outcome, new number» by word similarity); a45 `ST.vagueGoal27`; a27 guess ⇒ 🎯 via `predTurn23` | no 🎯 is booked or re-numbered from her words without a verified `coach_state.fcast` item; exact-text identity and the same-message dedup in `bookPred` stay | R33-D-13 (tD2 p11), B33·D12 shapes that rested on same28 — test `test_tour1_r33_fcast.js` «two-sided FC33_READ» |
| `Q31.FC33_VERDICT` | a41 `PR.predVerdict` after the answer to the page's own open ask: outcome27/28 side-settles, path (7) take-back, `tb31` «داوریِ … رو قبول ندارم», `bn31` «… نه/آره», `predVerdictIn`/`predRefIn` verdicts and asks | the page never settles, re-settles or asks «کدام پیش‌بینی؟» from her free text; `rjAnswer32` and her reply to the page's own closed «شد یا نشد؟» (R3, routed by `A.ARB`) stay | B33·D19 (dB1 p16, dB3 p17/p19), C33-11 (pwC2 p29) — test `test_tour1_r33_fcast.js` «two-sided FC33_VERDICT» |
### Take-back family, round 33 (fixer «take33») — opt-back flags `APP.Q31.TK33_*` (a26/a27/a38/a41/a44 of `apps/learning-architecture/src/app/`) — 2026-12-22
Context (round-33 fixer cycle, «fix the family at its root»; roadmap §10.2): the page decided what a take-back means. Each path below now follows a model report verified against the page's own records, or asks one closed question; the old path is kept behind its flag (runtime-read, presettable via `window.__llaQ31`; flag on = old behaviour; two-sided tests in `tests/test_tour1_r33_take.js`). Nothing deleted.
| Flag | Function | What is off by default (what replaces it) | Reopens if set |
|---|---|---|---|
| `Q31.TK33_UNDO` | a27 `retractRun20` → `undoFind33`/`undoDo33` (+ a38 `A.liveUndo33`, `A.liveStaleWithdraw33`) | a model `retract` whose `msg` is from an accepted correction message and whose `fix` returns to that correction's old value was applied as a NEW correction of the correction message («nothing recorded», stale marks kept, «حل شد»/«وارسی شد»/title not restored). Now: the correction's own journal (every history row stamped while it was applied) is restored exactly; its stale marks go to their history | C30-16 (aC3 p45, pwC1 p40), A33-12 |
| `Q31.TK33_CHAIN` | a27 `retractRun20` → a38 `A.liveChain33` | a second correction aimed at the first correction's message reached only records built from that message; now also the records the first correction wrote (same journal), with history | A32-2 |
| `Q31.TK33_SCOPE` | a27 `retractApply` verdict loop (`inRes`) | any «نتیجه» event of the chat's dossier counted for every problem closed from that chat; now only the event of that problem (its pid, its recorded solution, or the story of its source message) | A33-9 |
| `Q31.TK33_KINDFALL` | a38 `retractOne` fallback | with `what = ans` and no answer record, the page rewrote statement/title/understanding (C88) | A33-11 |
| `Q31.TK33_REBOOK` | a27 `retractApply` coachEv rebook | an answer take-back rebooked the new unchecked answer as «the same work with the correct value» (+) | C33-20 |
| `Q31.TK33_CHK` | a44 route `chk209`/`found30` + a45 `ST.checked209(since)` | checks/back made before the take-back of the answer counted for the new answer (🧭 «حل به نتیجه رسید») | B33·D1 |
| `Q31.TK33_PIN` | a38 `sessCands` («sess.pinned»), a26 `o.pinned`, a27 `goalUpd33` | the page asked «این‌جا هم عوض شود؟» for the pinned goal and any model `pinned` echo rewrote it; now the pin changes only by `coach_state.goal_update` (or a `pinned` echo) verified against her words, else one closed question | B32·D18 |
| `Q31.TK33_XPROB` | a38 `sessCands` story candidates | copy asks for «از گفت‌وگو» records of another problem's story | B32·D18 (dinner goal) |
| `Q31.TK33_DONE` | a41 `PR.doneFromHer28` | the page closed a plan/deadline/day-ask from its own verb/object match; now it closes only on the model's `plan_done`/`deadline_done`, else one closed question «… همان ⟨کار⟩ بود؟ انجام شد؟» (A.ARB kind `done`) | B31·D45, C33-17 |

### Staleness engine, round 33 (fixer «stale33») — opt-back flags `APP.Q31.S33_*` (apps/learning-architecture/src/app/a38_live.js, a45_story.js) — 2026-12-22
Context (round-33 live tour; roadmap §10.2, FIX33 «stale33»): the staleness engine decided «this number is the corrected datum / was computed from it» by equal digits across records and units. The new default binds a datum by provenance only (the model-quoted source message, writing order, the unit written in her source sentence, the correction log's own history) and marks a dependant only through a stored derivation (her written relation, or `der33`). Each flag (runtime-read, presettable via `window.__llaQ31`) brings the old path back unchanged. Nothing deleted.
| Flag | Function | What is off by default (what stays) | Reopens if set |
|---|---|---|---|
| `Q31.S33_RX` | a45 retract ⇒ prior-step rewrite (`inStep`) | a prior step is rewritten by the retract only when it is the datum's home (its text holds the model's verified quote, or is part of it); «all digits + one shared word» no longer picks a step to rewrite as «her» fix | C33-15 (S1) |
| `Q31.S33_UNIT` | a38 `pairs25` | when her source sentence writes the old value with a unit of another family than the cut core pair («۱۲ متر مکعب» vs «۱۲ متر»), the source unit is the datum's unit | C33-15 «۵۲ ⇒ ۴۹» |
| `Q31.S33_ORD` | a38 `liveSessStale` (chat path without a live problem), `ord27Of`, `livePriorStale` (`ord29`) | writing order always applies: chat records carry their times; with no datum key the first statement is the model-quoted source message; inside that message a number written before the datum's clause is not the datum | C33-15, R33-D-14, A33-6 |
| `Q31.S33_IMPL` | a38 `staleCore25` tier (د) (`implicit(c, 4)`) | a guessed one-operation relation between two numbers from *anywhere in the problem* (across records: «can be computed from») no longer marks a number stale or asks; tier (ج) — her chain inside the same message — stays (narrowing it broke seven bank entries) | no round-33 id depends on it alone (A33-16 «۲ ⇒ ۳» comes from tier ج — open); reopens (two-sided, named) banks R24 #62 / B24·D16, R25 #140, #142, #150 |
| `Q31.S33_CUR` | a38 `props29` (`hist33`) | every value a datum had in its correction log maps, inside its own time window, to the datum's current value (the old path knew one intermediate value only) | A33-16 «۲٫۷۵ ⇒ ۳ میلیارد» |
| `Q31.S33_BACK` | a38 `staleMark1` (C160 take-back) | a take-back withdraws only the prior-step stale marks made by that correction chain (`stale25.c29`, or the chain's own values), never every mark | R33-D-15 |
| `Q31.S33_DER` | a45 `applyFix` / retract path (`der33`) | when her rewrite resolves a stale step, the page stores which datum value the new text was computed with; a later correction of that datum marks the step stale through this stored link (no number proposed) | C32-17 |
Status: code kept, flags false. Delete only with the owner's approval.

### Display family, round 34 (fixer «disp34») — opt-back flags `APP.Q31.DS34_*` (a27_tour.js, a38_live.js, a40_dossier.js of `apps/learning-architecture/src/app/`) — 2026-12-23
Flag ON = the old behaviour returns; default false = new behaviour. Two-sided checks in `apps/learning-architecture/tests/test_tour1_r34_disp.js`.
| Flag | Old path kept | What it did | Ids |
|---|---|---|---|
| `Q31.DS34_NOOP` | a27 `AS.ds34` (parts 1, 2, 4) in `regStore25`, `chLine20` fallback, the ownLog `put` pair fallback; a40 `noop34` in `cleanEv` | showed no-op correction pairs (equal sides, both empty, «باز» (اصلاح شد ⇐ «») of a 🎯 verdict row, «تا ۹۰» ⇐ «تا ۹۰», «وارسی شد …» ⇐ same), repeated correction items, ««…»», and a real removal as a bare «—» (اصلاح شد ⇐ «day») (now a labelled row) | B33·D6, B32·D19, B28·D15, D30-9 |
| `Q31.DS34_TECH` | a27 `AS.ds34` part 3; a38 step card `st.when` | showed «ثبت نشد: «pid» …» (a model-facing field name) and a raw ISO date on the 🔭 step card | B33·D14, C32-2b, C28-22 |
| `Q31.DS34_REG` | a27 register acceptance (sign check of her message), `regIn` young-veto + her-word count fallback, `AS.replyCheck` pronoun guard; a38 `lab34` | the page guessed «تو/شما» from her words, vetoed the model's `register` without a sign, and asked the coach to rewrite replies by word patterns on its reply | A31-3, B32·D1, C31-15, C33-6 |
| `Q31.BD35_GOAL` | a27 `goalOk33` | refused every goal_update text with «؟» (her goal is often a question) and checked new numbers only against her last message | B34·D3, C34-8 |
| `Q31.BD35_FCB` | a41 `PR.fcast33` (`PR.built35`) | dropped a second forecast the model wrote out in full from her elliptical sentence («… و ۶۰ درصد که تا ۱۰ آذر برسه») | R34-D-10, B33·D12 |
| `Q31.BD35_R3` | a41 `PR.doneFromHer28` (R3 «روزش گذشت» answer), `ask33` repeat guard | closed a plan from a «روزش گذشت — انجام شد؟» row created in the same turn (never shown to her), and asked the same unanswered «انجام شد؟» again | C33-17 |
| `Q31.BD35_YES` | a41 `PR.dateAnswer` multi-day «آره» | a multi-day «آره» to the newest question also booked older unanswered questions on the same days | C31-25 |
| `Q31.BD35_PD` | a41 `sweepDone35` | the day item of a plan closed by the model's plan_done stayed open and got «… انجام شد؟» | A34-24 |
| `Q31.BD35_SHOWN` | a27 open-plan list (`.slice(-6)`), a41 done suggestions | showed the model only the last six open plans and suggested by word overlap a plan the model had seen by id and not closed | B34·D12, A34-24 |
| `Q31.BD35_SAME` | a41 `PR.sameWhen35` (from a27 `plan18`) | dropped a model plan.same with a date verified in her words (no booking, no question) | B34·D14 |
| `Q31.BD35_CA` | a38 `A.liveCopyChat` | read «عوض بشه» inside a conditional question about something else, any number of messages later, as «بله» to «این‌جا هم عوض شود؟» | A34-26 |
| `Q31.BD35_ARR` | a44 tool-loop page reader (`sysLines`) | applied her unnamed «نه» to every arrived tool, also tools she never saw | A34-31 |
| `Q31.BD35_ORD` | a45 `named26FromList` ordinal frame | bound «مسئلهٔ دوم (…)» to the page list's second problem even when her words named another one | R34-D-1 |
| `Q31.BD35_OTHER` | a45 `named26FromList` | read «یه X ِ دیگه» (another X) as naming the existing X | R34-D-17 |
Status: code kept, flags false. Delete only with the owner's approval.

### Staleness propagation and proposals, round 35 (fixer «stale35») — opt-back flags `APP.Q31.S35_*` (apps/learning-architecture/src/app/a38_live.js, a27_tour.js) — 2026-12-23
Each flag set to `true` (runtime `window.__llaQ31` or `APP.Q31`) restores the earlier path. Same rule as round 33: a number is stale only when a record says it was computed from the changed value, and a proposal uses only current, recorded inputs; the page withholds a number it cannot verify.
| Flag | Function | What is off by default (what stays) | Reopens if set |
|---|---|---|---|
| `Q31.S35_ANS` | a38 `retractMsg` / `liveRetract` (`staleMark`), a27 retract dispatch (`liveSessStale`) | when the model's verified report says her own answer was corrected (`retract.what = "ans"`), the numeric staleness engine no longer runs (her answer is a result, not a datum; numbers of another puzzle and the operands of her own answer were marked «computed from» it by digit relations). «حل شد»/verdict withdrawal by the model's `rests` stays; der33 links stay | A34-13 |
| `Q31.S35_ORDRES` | a27 result-stale block (`liveRestsOn` on chat results) | a chat result written before the corrected datum was first said (registry chain root time) is not marked «دیگر برقرار نیست — بر … بنا بود» | A34-16 |
| `Q31.S35_HELD` | a38 `storyFollow26` `held31` | the «⟳ کهنه — با … ⇒ …» proposal on her kept calc row is recomputed by `props29` with every corrected datum at its current value (registry), not with the corrected operand alone; a value that engine does not recompute gets no number | B34·D9 |
| `Q31.S35_PREV` | a38 `props29` (A1 pass), `staleMark1`, `liveSessStale` (`open35`) | open stale marks (and accepted proposals) of other corrections — including the chat ledger `se.stale26` bridged to the live problem's records that quote the same message — feed the all-current recompute for operands that are not data themselves (the «۱٫۱» of «پرت ۱۰٪»); the old path used accepted marks only and none in the chat path | R34-D-13, C32-5 |
| `Q31.S35_ORPH` | a38 `staleCore25` (own-expression path, written-expression candidates) | an operand that is a large bare integer (≥ 100, no unit, no magnitude word, not given) appearing in no other place of her writing has no recorded origin ⇒ the dependent stays stale with no number and no question (`blk35`) | A34-5 |
| `Q31.S35_LAB` | a38 `staleMark1` / `liveSessStale` labels (`lab35`) | the list label names the value this correction replaced (last link of the chain), not the chain's first value; the ledger identity (`from`) is unchanged | A34-5, A34-16 labels |
| `Q31.S35_AMT` | a38 `amt35` (entry of `staleMark`, `liveSessStale`) | an amount correction whose sides have a different count of digit groups («۱۸ میلیون» ⇒ «۱۸ میلیون و ۵۰۰») is rewritten in the old value's own magnitude («۱۸ میلیون» ⇒ «۱۸٫۵ میلیون») so the digit-based gate and engine see one numeric pair; the old path skipped the staleness engine entirely | A34-33 |
| `Q31.S35_MAG` | a38 `staleCore25` `rootOf` | a number written with a money magnitude word («۵ میلیون») is never the datum of a physical unit («۵ میلی‌متر») | C29-10 |
### Take-back family, round 35 (fixer «take35») — opt-back flags `APP.Q31.TK35_*` (a27_tour.js, a38_live.js of `apps/learning-architecture/src/app/`) — 2026-12-24
Context (round-34 live tour regressions; roadmap §10.2, FIX35 «take35»): what a take-back or a correction of a correction reaches comes from the corrections' own journal (`coach.retracts`: the message each correction targeted, its quote, its old and new value, its window), never from her words. Old paths kept behind their flags (runtime-read, presettable via `window.__llaQ31`; flag on = old behaviour; two-sided tests in `tests/test_tour1_r35_take.js`).
| Flag | Function | What is off by default (what replaces it) | Reopens if set |
|---|---|---|---|
| `Q31.TK35_CHAIN` | a27 `undoFind33` (+ `undoMatch35`, `undoPrev35`, `undoRun35`), `undoDo33` statement rule | the model's `fix` was compared with every number of the correction's quote, so «18 was right» after «18 ⇒ 18.5 ⇒ 19» undid only the last link (statement 18.5); «۱۲۰» was not seen in «… ۱۲۰ هزار». Now the fix is compared with the correction's recorded `old`; no match ⇒ the correction before it in the journal (the one whose message it targeted, or same key and source whose new value was its old value), up to three links, undone newest first | A34-35, R34-D-14 (tD3 p15) |
| `Q31.TK35_T1` | a27 `w1Of35` / `stampT1_35` (a27 coach_state, ✏️, «بله»; a38 outer coach_state after `liveRetractSess`) | the window of a correction ended at its journal row, before the session follow (`storyFollow26`) put the «⟳ کهنه» mark on her calc line ⇒ a take-back left that mark. Now the window ends after the whole action | B34·D4, dp2 p8 |
| `Q31.TK35_TBFIRST` | a27 `retractRun20` → `tbPre35` | the meaning guards of a NEW correction (refuted guess/result, sign, …) vetoed the take-back of an accepted correction. Now a report whose quote is in an accepted correction message, whose value is in her message and which the journal confirms as a take-back only undoes that correction | A33-8 |
| `Q31.TK35_ARITH` | a27 `retractCheck` → `arithVeto35`; `retractRun20` `tb35` line | a model report that changed the result of her own computation the page had read ✓ (and makes it ✗ with the same expression) was applied («۲۰ × ۱۰ = ۲۲۰»). Now it is not applied and her line shows the line's own arithmetic; a later take-back of that refused correction says the earlier value stays | R34-D-11, R34-D-14 (dp2 p8) |
| `Q31.TK35_REBASE` | a27 `retractRun20` (rebase onto `E.src`/`E.frag`/`E.old`, `retractCheck` opt `rb35`) | a correction aimed at an accepted correction's message reached only records built from that message ⇒ «nothing recorded» when the first correction only marked lines stale. Now: the first correction is undone exactly (quietly) and the new value is applied to the same datum at its source quote | R34-D-14 (tD1 p27, tD3 p54), R32-D-14, R32-D-7 |
| `Q31.TK35_GUESS` | a38 `setAsideDeps` (guess gate, `gKeep35`) | with no model `rests` (✏️), «based on every datum» set aside a guess verdict whose own written computation does not use the edited datum. Now the round-25 check `A.liveRestsOn` (= «no») keeps it | C25-8 form 2 |
Status: code kept, flags false. Delete only with the owner's approval.

### Round-35 merge (merge35) — opt-back flag `APP.Q31.M35_TBASK` (a27_tour.js of `apps/learning-architecture/src/app/`) — 2026-12-24
Context: on the merged tree of stale35 + take35 + bind35, stale35's `S35_ANS` (an answer correction no longer leaves the result «refuted») removed the refuted-guess error that take35's take-back gate (`R.err && !R.ask31`) rode on, so a journal-verified take-back with no correction sign («باشه، پس ۳ تا میله») got the F8 closed ask instead.
| Flag | Function | What is off by default (what replaces it) | Reopens if set |
|---|---|---|---|
| `Q31.M35_TBASK` | a27 `retractRun20` (`tbA35`, `cf31`) | a take-back the corrections' journal confirms (`tbPre35`) was turned into the closed ask «❓ اصلاحِ X به Y؟» when its only F8 hint was «sign». Now it runs take35's take-back path; nothing restored or any other hint ⇒ the same ask | the closed ask on a journal-verified take-back without a correction sign |
Status: code kept, flag false. Delete only with the owner's approval.

### lla Pólya round 36 — fixer «bind36» (2026-12-25)
| flag | where | old behaviour (flag on) | replaced by (flag off, default) |
|---|---|---|---|
| `Q31.BN36_PROB` | a45 `ST.prob36` and its readers (onState, ownCalc28, `ST.owns`, `importChat`, splitNote ask), a40 `own30`, a41 `start_practice` | which problem a message's data, 📜 lines, chat-work lines and practice file belong to was decided only by word overlap, the page's own ordinal list, the chat window and the turn's focus; the page told the coach «only ask "which one?"» over its word guess | the model's verified `coach_state.prob` (an id the prompt showed) decides; missing/unverifiable ⇒ the old path, no new question |
| `Q31.BN36_STAGE` | a45 `ST.wholeRes` | a result became «the whole answer» (chat stage ⇒ review, 🧭 «حل به نتیجه رسید») from the page's word evidence (`finOf`) even when the model reported an earlier stage | when the model reports ph u/p/e/c the page does not promote; it only vetoes |
### Round-36 date36 — opt-back flags `APP.Q31.DT36_*` (a41_practice.js, a47_answer.js, a27_tour.js of `apps/learning-architecture/src/app/`) — 2026-12-25
Context: the round-35 regressions of the date/plan readers (B35·D2, B33·D21, C35-9, C35-5) each came from the page deciding which question or plan her words belong to; the fix takes it from a provenance the page has already recorded (when a question was put to her, which day a plan carries) and adds one model field for recurring plans (`coach_state.plan.every`, verified against her words). Test: `apps/learning-architecture/tests/test_tour1_r36_date36.js` (two-sided for every flag).
| Flag | Old path kept | What it did | Ids |
|---|---|---|---|
| `Q31.DT36_PRL` | a47 `ARB.provide("prior")` `last: … \|\| turns <= 1` | counted the verdict ledger as «the previous turn's question» one message after its reply turn, so a bare «آره» to the date question the page asked right before became «کدام؟» and booked nothing | B35·D2 |
| `Q31.DT36_NOR` | a41 `PR.dateAnswer` `exNo` («ثبت نکن» part) | a bare «ثبت نکن» about something else (a new problem the coach offered to file) closed any newest date question, also one that had already «بی‌جواب ماند» | B33·D21 |
| `Q31.DT36_PAST` | a41 `doneFromHer28` (K33 suggestion, past33 pick) | offered a past report («ماهِ پیش رفتم بانک») a plan whose own day lies after the report's last possible day | C35-9 |
| `Q31.DT36_SEEN` | a41 `doneFromHer28` `unseen35` | any older «روزش گذشت» row of a plan the model saw by id (and did not close) still let the page suggest that plan; now only a row asked right before her message (the seen35 sense); bind35's `BD35_R3` (its own old R3 path) also keeps this old reading | C35-9 |
| `Q31.DT36_EDG` | a41 `PR.datePend` ✏️ re-read of asked items (`z.free` skip) | a ✏️ to the day of a plan whose asked day had passed (gone31 row) left the plan undated and asked nothing | C35-5 |
| `Q31.DT36_LATER` | a41 `PR.later36` (after `PR.datePend` in the after-turn hook) | the same answer that booked a plan on a day («باشه، جمعه پیگیری کن» to «… جمعه — درست است؟») also stayed a separate «↩ خواسته‌ای که گذاشتی برای بعد» promise for that day | A35-8 |
| `Q31.DT36_REC` | a41 `PR.every36` / `roll36` / `occDone36` / `rollItem36`, a27 `plan18` same-path, `planDone18`, plan lists, a41 same36 own-day filter | (all off ⇒ old behaviour) recurring plans were one-day plans: a passed day got «روزش گذشت — انجام شد؟», a second mention made a second row/ask, plan_done closed every occurrence | R35-REC, A33-26, C33-17 residual |
### Take-back family, round 36 (fixer «take36») — opt-back flags `APP.Q31.TK36_*` (a27_tour.js, a38_live.js, a41_practice.js, a31_tools.js of `apps/learning-architecture/src/app/`) — 2026-12-25
Context (round-35 live tour regressions A35-4, A35-2 and family ids; roadmap §10.2, FIX36 «take36»): what a take-back or correction reaches comes from provenance the page already recorded (the corrections' journal, the 🎯 verdict's own evidence quote, the time a «solved»/verdict was recorded) or from the model's `rests`; the page never decides meaning from her words. Old paths kept behind their flags (runtime-read, presettable via `window.__llaQ31`; flag on = old behaviour).
| Flag | Function | What is off by default (what replaces it) | Reopens if set |
|---|---|---|---|
| `Q31.TK36_TBNO` | a27 `retractRun20` → `tbNone36` / the `tbA35` branch | a take-back of a correction that the journal shows never landed (no changes, no pending) got the F8 closed ask «❓ اصلاحِ X به Y؟» beside other asks. Now one plain line «اصلاحِ «X» پیش‌تر هم ثبت نشده بود؛ «Y» همان‌طور که بود ماند» | A35-2 |
| `Q31.TK36_FCEV` | a27 `retractRun20` → `fcEv36`, `undoDo33` → `fcUndo36`; a31 🎯 row | a correction of a message that is the evidence of a 🎯 verdict said «nothing recorded». Now the correction is recorded beside the verdict's evidence (`judgedBy.corr36`; her quote is not rewritten), the verdict is set aside only if the model's `rests` names `verdict`, and a take-back removes it | A35-4 (s05) |
| `Q31.TK36_ANS` | a38 `A.liveRetract` (ans with no answer text) | a model `what: ans` correction whose answer had no text record said «nothing recorded» although «solved» and the check verdict were recorded after that message in that session. Now what the model's `rests` names (solved / verdict) is set aside with history when the record's evidence names the old answer | A35-4 (s08) |
| `Q31.TK36_ACC` | a38 `accept28` (+ `accAsk36`) | «کدام پیشنهاد را پذیرفتی؟» was asked from equal digits over proposals of ONE correction («هر دو» for five), the parts of a compound amount («۶» and «۶۰۰» of «۶ میلیون و ۶۰۰») counted as separate numbers, and her answer to the page's own ask was not read. Now proposals of one correction (same `c29` or source message + pair) are one list; same record + value is one proposal; a compound amount is one number; the answer to the open ask is read by the options' values | A35-7, B35·D1 |
| `Q31.TK36_GUESS` | a38 `setAsideDeps` (`gMeth36`), a27 coach guesses (C20-4 block) | a guess she refuted was reopened by a datum correction when the model's `rests` did not name the guess (words of her refutation message overrode the report), or when the refutation evidence held the value only as a digit inside another number. Now: `rests` without `guess` ⇒ the refutation stays; otherwise it is re-judged only if the evidence (her refutation message, the test, the guess's own sentence) holds the old value as a number. The r26 bank case C26-37 (✏️ «۳۵ ⇐ ۴۰ دقیقه» reopened the method-refuted time guess and named «یعنی ۱۰۰ دقیقه») is two-sided (`q33`): green with the flag, «REOPENED-BY-QUARANTINE» without it | C25-8, W2, C26-37 |
| `Q31.TK36_GQ` | a41 `PR.guessOwnTest` (rule 5) | a guess that is itself a question («… پس ۸ لیتر جوابه؟») was marked «confirmed» from her own test in the same message | R34-D-5 |
| `Q31.TK36_GSPAN` | a27 coach guesses (`gSpan36`) | a ✏️ pair that crossed the guess's boundary put her whole new sentence in place of the guess. Now only the guess's own words take the aligned ✏️ words (equal word count), else the guess is left | R34-D-5 |
| `Q31.TK36_CUR` | a27 `retractCheck` (`cur36`) | a retract quote that is the current message's own correction clause (quote and new value in one clause, not verbatim in any earlier message) was bound to an earlier message by word overlap or the re-quote rule | C35-10 |
| `Q31.TK36_TBK` | a38 `storyFollow26` → `held31` (`base.tb36`, passed as `undo33` from a27 `retractApply`) | after a journal take-back, the ordinary path on the correction message's records marked her own line stale although every written computation in it is right («… چون ۹ + ۵ = ۱۴ ⟳ کهنه … دوباره سنجیده شود»). Now that line is kept | A35-5 |
| `Q31.TK36_RT` | a38 `A.liveCorrStale` (🧭 «مانده») | the statement history's take-back row (and the row it undid) counted as the last statement change, so after a take-back the 🧭 still said «نتیجه با عددِ پیشین به دست آمده بود». Now the last effective change is the last row that is neither a take-back nor undone | R34-D-8 |
| `Q31.TK36_NUMW` | a27 `vals36` (used by `undoMatch35`, `undoFind33`) | a number word glued to its unit («سی‌روزه») was not a number, so the take-back of an accepted correction did not match the journal and became a chained correction | R34-D-8 |
### Round-36 merge36 — bank rulings (rulings36 §date36), opt-back flags `APP.Q31.M36_*` (a41_practice.js, a27_tour.js) — 2026-12-25
| Flag | Old path kept | What it did | Ids |
|---|---|---|---|
| `Q31.M36_SHOWN` | a41 `doneFromHer28` `sh35` without the a27 `coach.csRep36.plan` gate | any turn whose prompt listed the plan ids counted as «the model saw it and did not close it», also when the turn's coach_state said nothing about her plans (plan/plan_done/past/step) — the page then neither closed nor suggested | r28 R3 #16/#18, r29 R4 #3/#23 |
| `Q31.M36_R3` | a41 `doneFromHer28` `seen35` chat-line rule only (`PR.shown36`/`today36` off) | a «روزش گذشت — انجام شد؟» row shown to her in «امروز» after her previous message was not «asked», so her «فرستادم» did not close it | r31_dates C211 |
| `Q31.M36_RETRY` | a27 coach_state wrapper without `retry36`; the «# اصلاحی که صفحه نپذیرفت» line «… از خودش جویا شو» | a correction refused because the model quoted her current message (take36 TK36_CUR) could only come back by asking her; the model's re-send next turn was refused (fix not in her new message) | C35-10 (rulings36 §take36-2) |
| `Q31.M36_PSTMT` | a45 `prop28` calling `A.livePriorStale` with the ledger steps only | the problem statement was not an origin for the stale engine, so an operand given in the statement («هر بار ۲۰۰ هزار») read as orphan (S35_ORPH) and the dependent step got no exact proposal | r28_prior #221/#234 (rulings36 §take36-3) |
Status: code kept, flags false. Delete only with the owner's approval.
### Round-36 fix36b — FILTER36 defects on merge36, opt-back flags `APP.Q31.FX36_*` (a27_tour.js, a45_story.js, a41_practice.js) — 2026-12-26
| Flag | Old path kept | What it did | Ids |
|---|---|---|---|
| `Q31.FX36_RETRY` | a27 coach_state wrapper with merge36's `retry36` (the whole report checked against the refused message; the live `retNote` read per action) | when the model re-sent a refused correction beside a new correction of the current message, the new one was checked against the old message and refused silently; a second coach_state action read the note the first action had just written (re-send lost); a refused item beside a landed one reached neither her nor the next prompt | FILTER36 D1 (C pwC1 p29–p30) |
| `Q31.FX36_LEDGER` | a45 `onState` → `priorTurn25` with the current message only | a re-send that landed against her correction message did not mark the «کارِ پیشینِ تو» steps stale and her «✓ در «کارِ پیشینِ تو» نشست» line did not come | FILTER36 D2 |
| `Q31.FX36_REVB` | a27 stage credit from the turn's question list only | a review answer (lesson / helpful question / taste that the page itself recorded from that message via chat_solved, model ph "b") was not counted while the page stage was still execution | FILTER36 D3 (A tA1 t77) |
| `Q31.FX36_PDONE` | a41 `doneFromHer28` `rep36` without the a27 `coach.csRep36.pdBad` gate | a plan_done whose id named no open plan still counted as «the model saw the plans and did not close this one» ⇒ no ask, no close | FILTER36 W1 (A oA1 t63) |
Status: code kept, flags false (= fix on). Delete only with the owner's approval.

### Round-37 date37 — opt-back flag `APP.Q31.RB37_DATE37_OLD` (a50_date37.js and its call sites in a47_answer.js, a41_practice.js, a27_tour.js of `apps/learning-architecture/src/app/`) — 2026-12-26
One flag for the whole rebuilt family (date / plan / recurring / deadline reader, `APP.D37`). Set ⇒ every decision below goes back to its old path, unchanged.
| decision (owner now) | old path kept behind the flag | what the old path did | ids |
|---|---|---|---|
| previous turn's question `D37.askedLast` | a47 prior provider `last` by `pr.turns < 1` (DT36_PRL: `≤ 1`) | the prior-work ledger counted as «asked in the previous turn» whenever its reply counter had not moved (turns of another problem never move it) ⇒ a bare «آره» to a date question got «کدام؟» and booked nothing | B35·D2 |
| «آره + day» in a multi-item ask `D37.yesRedateOk` | a41 dateAnswer C72 branch for every item | the other items were moved to the day she said for one item, with her yes sentence as their text | R36-D-22, D31-2 |
| provenance `D37.filed/filedElse` (practice_log) | a41 doneFromHer28 suggestion from shared words | «همان ⟨plan⟩ بود؟ انجام شد؟» for a message the model filed as a practice session | A36-3 |
| open lifetime `D37.keepOpen` | a27 plansDue / plansDueR18 `state = "expired"` | one unanswered «موعد رسید — انجام شد؟» removed the plan from the coach's open list | R36-D-1 |
| conditional veto `D37.condVeto` | a27 plan18 veto on any «اگه/اگر» | a reported, verbatim plan with a condition inside it was dropped | R35-D-11 |
| intake `D37.corrOfDatum` / `noAct` / `resent` | a41 datePend own-day reader | date questions for a datum correction, for «امروز ۲۰ آذره», and a second «کدام یکی؟» for a re-sent sentence | A32-7, A33-3, B33·D20, B34·D14 |
| recurring grid `D37.rec.*` (behind `PR.every36/nextOcc36/roll36/occDone36/rollItem36/everyLab36`, originals in `PR._old36`) | a41 date36 functions | «یک روز در میان» rejected; next occurrence stepped from whatever day it had (skipped one after a roll; lost the «اولِ ماه» anchor); a passed ask of a recurring plan drawn as «روزش گذشت»; «next-session» label | R36-D-3, R36-D-4, B36·D3, B36·D2, C36-8, NS37 |
| same recurring plan with a new day | a27 same-path return before any date question | «قولِ بی‌تاریخ», no date asked | C36-6 |
| deadline_done of an unconfirmed deadline `D37.deadlineDone` | a33 deadline_done quiet refusal only | no effect, the «روزش گذشت — انجام شد؟» row stayed | B36·D1 |
Status: code kept, flag false (= rebuild on). Delete only with the owner's approval.

### Round-37 dossier37 — rebuilt family «📜 dossier rows, labels, binding of records to problem/tool, 🧭 stage bar», opt-back flag `APP.Q31.RB37_DOSSIER37_OLD` (a52_dossier37.js + call sites in a27/a38/a40/a44/a45 of `apps/learning-architecture/src/app/`) — 2026-12-26

One flag for the whole family (brief `docs/tours/polya-batch1/runners/REBUILD37.md`; spec `reports/rebuild37/dossier37_spec.md`). Set ⇒ every decision below takes its round-36 path again; the old code is kept unchanged at each call site.

| decision (owner in a52 `DS37`) | old path kept behind the flag | why it was replaced | ids |
|---|---|---|---|
| `livedPk` — which live problem a reported `c:N` names | a45 `ST.livedPk` in `probRes36` / `probOwns36` / `probDest36` (any `chatImp` with that key) | the verifier mapped `c:0` to the job problem while the same prompt showed `c:0` as the handshake chat problem (a45 `lived26`) | A34-28, B28·D9 |
| `bornOfMsg` + items since the message — drop the chat problem made from her message when the verified `prob` names an existing one | a45 `dropNew36` gate `C.prev.intro` and «no story items under the key» | the word-derived `intro` flag was false and the key `c:1` was reused, so the system question stayed «مسئلهٔ ۳ ⟵ کانون» | C31-45 |
| `ownLab` — a corrected calculation result is «حسابِ تو» | a27 `put(pn + " به حرفِ خودت")` | her calculation was labelled «شرط به حرفِ خودت» | A36-2 |
| `qtyPair` — whole quantities in a correction pair | a38 `note()` / a27 `put()` minimal diff | «میلیون.» ⇐ «هزار.» | A36-2 |
| `retHead` / `askPair` — 📜 correction head says «اصلاح شد» only when something changed | a40 `hd27` / `chFa24` heads | «… (اصلاح شد ⇐ …)» over «پرسشِ صفحه (چیزی عوض نشد…)» / «صفحه نپذیرفت» | A35-1 |
| `MV_SUMMARY` — «↪» move offers folded under one question per row | a40 `mvApply28` buttons on every row | tens of «↪ این سطر مالِ مسئلهٔ «…» است» under her own rows | B32·D13, C31-18, D31-26, A34-28 (s01) |
| `chatListed` / `chatOpen` — a chat destination / the 🧭 chat bar only while the prompt list still shows that chat problem | a40 `dests28` chat groups; a44 `openRouteId` | the n²−1 dossier carried the bar of her opening sentence; move offers named a stale chat title | B29·D15, B34·D18 |
| `destOf` — 🧭 «مقصد» of a chat problem from the model-reported unknown, then its pinned goal | a45 `ST.dest` question-sentence pick first | «مقصد: از اول بگو چیکار کنیم — ولی قبلش بگو: …» | B36·D8 |
| `herQuote` — her own words in a page line are not re-registered | a27 register filter `quoteMap(l, toShoma)` on every first-level quote | «شما آزمونِ نمونه‌ی پنجشنبه…» in the coach prompt | B36·D7 |
| `planList` — every open recurring plan stays in the coach's id list | a27 10-item window | the monthly pl1 fell out of the list | C34-16 |
| `NAMED_FA` — the word match is stated as a word match | a45 «او مسئله‌ای را نام برد …» | a question about the page named no problem | B27·D14 |
| `NODAY_FA` — a 📜 plan row without a recorded day says so | a40 `whenFa` «جلسهٔ بعد» | «موعد: جلسهٔ بعد» for «پنجشنبه …» | A34-8, C35-1 |
| `doneByTool` / `TOOLDONE_FA` — a step done right after her take-back in a tool tie | a44 `sysDone` «از راهِ دیگری برداشته شد» | the record said «از راهِ دیگری» although she used the arrived tool | C36-5 (part) |

Status: code kept, flag false (= rebuilt path on). Delete only with the owner's approval.

#### Round-37 dossier37b — rulings 1–3 under the same flag `APP.Q31.RB37_DOSSIER37_OLD` — 2026-12-27
| decision | old path kept behind the flag | why | ids |
|---|---|---|---|
| `DS37.itemProb` — an item of coach_state with its own prob (`probs {kind: id}`, or plan/step/result `.prob`) is filed under that problem; the turn prob is the default | a45 onState files every item of a message under the turn's one prob | one message with two problems' pieces went to one side | A34-28 oA1 p16 |
| `DS37.newProb` + a45 `newProb37` — prob "new" opens a chat problem only with the model's title and a verified quote of her words | prob "new" unverifiable ⇒ the old binding | a new problem had no id the model could name | A34-28 oA1 meeting |
| `DS37.toolPick` / `toolOfAsk` — `sys_fit.tool` / `sys_done.tool` binds a take-back or a done step to a tool the page showed; a confirmed arrived tool is the tool she used | a44 `takeBack` re-asks «کدام؟»; `sysDone` writes «از راهِ دیگری» | her «همون بود» bound nothing; the record said «از راهِ دیگری» | C36-5 |

Status: code kept, flag false (= rebuilt path on). Delete only with the owner's approval.

#### Round-37 dossier37c — same flag `APP.Q31.RB37_DOSSIER37_OLD` — 2026-12-27
| decision | old path kept behind the flag | why | ids |
|---|---|---|---|
| `DS37.planDue` — 📜 plan row day from `APP.PR.dueOf37`, else `q.whenPend`, else the old label | a40 `whenFa(q.when)` | the row said «جلسهٔ بعد» / no day while her open ask held the day | A34-8, C35-1 |
| `DS37.planList` — every open plan stays in the coach's id list | a27 10-item window (due first, then newest) | confirmed plans not yet due fell out of the list | R36-D-43, C34-16 |
### Round-37 date37b — same flag `APP.Q31.RB37_DATE37_OLD` (a41_practice.js, a27_tour.js, a50_date37.js) — 2026-12-27
| decision (owner now) | old path kept behind the flag | what the old path did | ids |
|---|---|---|---|
| 🎯 due from her own day words `D37.whenOk` + a41 `PR.bookPred` | due read from the outcome text only | a forecast whose day she gave in another clause («تا پس‌فردا انجامش میدم») was «بی موعد» | D31-27 |
| «X افتاد ⟨روز⟩» replaces the older unanswered question of the same act (a41 fell31 branch) | only booked plans/deadlines were moved | the old question stayed beside the new day; two records for one act | A33-7 |
Status: code kept, flag false (= rebuild on). Delete only with the owner's approval.

### REBUILD37 engine37 — the correction / take-back / stale / proposal engine rebuilt as one module, opt-back flag `APP.Q31.RB37_ENGINE37_OLD` (a50_engine37.js; call sites in a27_tour.js, a38_live.js) — 2026-12-26
One flag for the whole family (REBUILD37 brief: «the old paths stay behind one flag»). Set ⇒ every decision of `APP.E37` answers «not mine» and the round-36 path runs unchanged.
| old path kept | what it did | why it is quarantined | case |
|---|---|---|---|
| a27 `retractRun20` accepting a report whose value is still only a pending ❓ (`coach.corrAsk31`) | the take-back of a pending correction became a new correction of her own line, with stale proposals by equal digits | the page's own record (the pending ask) says nothing was written; E2 withdraws the ask instead | A36-4 (A s06 p15) |
| a38 unit table without the second | «۱۰ ثانیه ⇐ یه دقیقه» was read as 10 ⇒ 1 | 1 min = 60 s is the unit's definition; E1 adds the unit | R35-D-10 (D dp2 p9–p10) |
| a27 `cands36` re-send only for «quoted from the current message» refusals | a refusal for a quote not found could never be re-sent; the exact-quote re-send was refused again | E3: both refusals are re-sendable (same fix, new quote, checked against the refused message) | B36·D5 (B nB3 p13) |
| a38 `fragClause` / `rootOf` first clause with the same digits | «۷ تا سرور داریم» was taken for the datum «۷ تا می‌مونه» ⇒ «۴۲ ⇒ ۴۸», «۵۶ ⇒ ۴۹» | E4: the clause the model quoted locates the datum in its source message; an equal bare small count written BEFORE it is another quantity | A36-4 p16, W2/W3 |
| a27 `retractApply` chat results under the page's relation reader with an explicit `rests: []` | unrelated results «دیگر برقرار نیست» | E6: with `rests: []` a result is marked only on a verified written relation from the old value or when the same correction's stale run reached one of its numbers | B36·D4 (B nB2 p8) |
| a27 `aff` class key (`ans`) = every event of that kind in the source message | the mind event of the other, correct result was withdrawn | E7: a class key binds by the event's recorded span | B36·D4 (B nB1 p4) |
| a27 `fcEv36` evidence quote only at the start of the source message | «سلام. جلسهٔ شنبه …» ⇒ «چیزی ثبت نشده بود» | E8: containment of the recorded evidence quote | A35-4 (A s05 p28) |
| a27 `replyFix` passing the reported `fix` as written | her copula clitic went into her records («۱۵ تان», «۲۰ هزار تومنه») | E11: the clitic after a number / «تا» / a unit or amount word is dropped from the reported value (form only) | C36-10 (C s23 p17), B34·D8 (B nB2 p8) |
| a27 `retractRun20` result lines as each correction produced them | two corrections in one message gave the same number two values (the first list computed before the second applied) | E13: a number proposed again by a later list of the same turn leaves the earlier list | R36-D-28 shape (B nB3 p13) |
| a27 take-back (undo33/tb35) without the ledger | the steps she rewrote from the taken-back value kept «✓ همه درست» | E10: steps whose own derivation record names the taken-back value are ⟳ | A36-5 (A s01 p74–p75) |
| a38 `staleCore25` items as the tiers made them (engine37b E9) | a datum got a number from the guessed one-op relation («۱۰ ⇒ ۱۶», «۳ ⇒ ۰»); a page-rewritten step with a stale operand was recomputed («۳٫۷۵ ⇒ ۳٫۳۳») | E9: a number only from her written relation with verified operands; a datum is never a result | C36-10, C32-7 (C s23) |
| a38 `props29` «all current data» across problems (E12) | another problem's correction became an input («تخم‌مرغ ۸ ⇒ ۹» into «۲۴ ÷ ۸») | E12: same problem only (story items' message ids) | C36-10 p17 |
| a27 page pair from the quote's first number (E14) | «هر کیک ۸ … ۱۰ …» with old «۱۰» was paired 8 ⇒ 9 | E14: the model's old when it is in the quote | C s23 p25 |
| a45 `priorMerge` by the model's n (E15) | «با ۱۸ همون ۳۷ درصده» went to step 1 | E15: a one-step report numbered from 1 binds by the model's step name | A36-5 |
Status: code kept, flag false (= rebuild on). Delete only with the owner's approval.

#### Round-37 dossier37d — same flag `APP.Q31.RB37_DOSSIER37_OLD` — 2026-12-27
| decision | old path kept behind the flag | why | ids |
|---|---|---|---|
| `DS37.qtyPair(…, pos)` grows both sides at the changed place (`DS37.diffPos`, `growAt`); not one quantity ⇒ no pair | the first-match `grow()` (still used when no position is known) and, with the flag, a38's diff fragment | the first «میلیون» was grown: «۱۸ میلیون» ⇐ «۲۱۶ هزار» | F37-1 |
| a40 no-op 📜 row body without the repeated «چیزی عوض نشد — » | the body «چیزی عوض نشد — از آن تکه رکوردی ساخته نشده بود» | the head (DS37.retHead) already says it | FILTER37 W1 |

#### Round-37 dossier37e — same flag `APP.Q31.RB37_DOSSIER37_OLD` — 2026-12-28
| decision | old path kept behind the flag | why | ids |
|---|---|---|---|
| `DS37.fixHead` — a 📜 head pair with a bare-unit side grows at the change (`full37` + `qtyPair`/`diffPos`) or shows «اصلاح» with no pair | a40 `chFa24(frag, fix)` head as-is | «میلیون» (اصلاح شد ⇐ «هزار») is a unit with no number | r28 bank B181 (watch item of dossier37d) |
