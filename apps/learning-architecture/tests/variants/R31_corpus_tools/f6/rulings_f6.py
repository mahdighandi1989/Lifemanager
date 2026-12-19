# Hand-written entries for the C211–C213 rulings (and C212's F6-031/050/119), with look-alikes and lifecycles (C207).
E=[]
def add(**kw): E.append(kw)
LIFE='lifecycle: a day sequence with a frozen page clock; at each day the «امروز» rows and her list are as stated (C207 invariant: nothing she said is lost, nothing is booked silently, no other act\'s row moves)'
# ---- C211
add(id='F6R31-C211-01', ruling=['C211','C69','C207'], src='round31D/s32 p1 + «امروز» on 20 Bahman (D31-22)',
    sentence='… تا پنجشنبه باید بفرستم.', clock=dict(jalali='شنبه ۱۴ آذر ۱۴۰۵', iso='2026-12-05'),
    expected='Day 14 Azar: ask «پنجشنبه ۱۹ آذر ۱۴۰۵ — درست است؟». She never answers. Days 14–19 Azar: the ask stays in «امروز» as a question (C69: open on its own day). First «امروز» after 19 Azar: ONE row «روزش گذشت — انجام شد؟ یا روزِ تازه؟» naming «تا پنجشنبه باید بفرستم» and 19 Azar. Every later day (e.g. 20 Bahman): the act stays in her list as an open undated row; never «قولِ بی‌تاریخ — جلسهٔ بعد», never vanished.',
    lifecycle=[dict(day='شنبه ۱۴ آذر ۱۴۰۵', she='… تا پنجشنبه باید بفرستم.', today=['📅 «تا پنجشنبه باید بفرستم» — پنجشنبه ۱۹ آذر ۱۴۰۵ — درست است؟']),
               dict(day='پنجشنبه ۱۹ آذر ۱۴۰۵', she=None, today=['📅 the same ask (still open on its own day)']),
               dict(day='جمعه ۲۰ آذر ۱۴۰۵', she=None, today=['«تا پنجشنبه باید بفرستم» — روزش گذشت (۱۹ آذر) — انجام شد؟ یا روزِ تازه؟']),
               dict(day='دوشنبه ۲۰ بهمن ۱۴۰۵', she=None, today=[], her_list=['«تا پنجشنبه باید بفرستم» — open, no day (never «قولِ بی‌تاریخ — جلسهٔ بعد»)'])],
    verdict_in_round31='failed (D31-22: «📌 تا پنجشنبه باید بفرستم — قولِ بی‌تاریخ» on 20 Bahman)', note=LIFE)
add(id='F6R31-C211-02', ruling=['C211','C69','C207'], src='round31D/s35 p5/p14 + «امروز» on 26 Azar (D31-22)',
    sentence='مهلتش هم ۱۵ آبانه. … راستی مهلتِ شورایاری رو اشتباه گفتم: ۲۰ آبانه، نه ۱۵ آبان.', clock=dict(jalali='سه‌شنبه ۵ آبان ۱۴۰۵', iso='2026-10-27'),
    expected='The deadline ask «چهارشنبه ۲۰ آبان ۱۴۰۵ (به‌جای ۱۵ آبان) — درست است؟» is never answered. On the first «امروز» after 20 Aban: one «روزش گذشت — انجام شد؟ یا روزِ تازه؟» row; afterwards (26 Azar) an open undated row in her list. The meeting «یکشنبه با مسئولای کوچه‌ها جلسه می‌ذارم» (answered? if unanswered the same rule) is never «قولِ بی‌تاریخ».',
    lifecycle=[dict(day='سه‌شنبه ۵ آبان ۱۴۰۵', she='… ۲۰ آبانه، نه ۱۵ آبان.', today=['📅 «مهلتش هم ۱۵ آبانه» — چهارشنبه ۲۰ آبان ۱۴۰۵ (به‌جای ۱۵ آبان) — درست است؟']),
               dict(day='پنجشنبه ۲۱ آبان ۱۴۰۵', she=None, today=['«مهلتش …» — روزش گذشت (۲۰ آبان) — انجام شد؟ یا روزِ تازه؟']),
               dict(day='چهارشنبه ۲۶ آذر ۱۴۰۵', she=None, today=[], her_list=['«مهلتش …» — open, no day'])],
    verdict_in_round31='failed (D31-22)', note=LIFE)
add(id='F6R31-C211-03', ruling=['C211','C70','C92','C207'], src='round31D/tD2 p6/p4 + «امروز» on 2 Azar (D31-22 addendum)',
    sentence='قسطِ آخرِ اجاره رو سرِ برج می‌دم …', clock=dict(jalali='دوشنبه ۲۵ آبان ۱۴۰۵', iso='2026-11-16'),
    expected='Two unanswered asks dated 1 Azar («قسطِ آخرِ اجاره رو سرِ برج می‌دم» — یکشنبه ۱ آذر; «یکشنبه می‌رم بنگاه …» — یکشنبه ۱ آذر after the ✏️). On «امروز» 2 Azar each appears once as «روزش گذشت — انجام شد؟ یا روزِ تازه؟»; neither vanishes.',
    lifecycle=[dict(day='یکشنبه ۱ آذر ۱۴۰۵', she=None, today=['📅 both asks (open on their own day)']),
               dict(day='دوشنبه ۲ آذر ۱۴۰۵', she=None, today=['«قسطِ آخرِ اجاره رو سرِ برج می‌دم» — روزش گذشت (۱ آذر) — انجام شد؟ یا روزِ تازه؟', '«یکشنبه می‌رم بنگاه …» — روزش گذشت (۱ آذر) — انجام شد؟ یا روزِ تازه؟'])],
    verdict_in_round31='failed (D31-22)', note=LIFE)
add(id='F6R31-C211-04', ruling=['C211','C207'], src='round31D/tD4 p15 + «امروز» on 8 Azar (D31-22)',
    sentence='[اصلاحِ پیامِ قبلی] «پنجشنبه» ⇐ «جمعه» — متنِ درستِ پیامم: «فردا می‌رم آزمایشگاه و جمعه دندون‌پزشکی.»', clock=dict(jalali='یکشنبه ۱ آذر ۱۴۰۵', iso='2026-11-22'),
    expected='The dentist ask «جمعه ۶ آذر ۱۴۰۵ (به‌جای ۵ آذر) — درست است؟» is never answered ⇒ on «امروز» 8 Azar: one «روزش گذشت — انجام شد؟ یا روزِ تازه؟» row; the lab act «فردا می‌رم آزمایشگاه» (2 Azar) likewise if unanswered — never «قولِ بی‌تاریخ» (D30-17 CHANGED: the ✏️ must not carry the lab act away).',
    lifecycle=[dict(day='یکشنبه ۱ آذر ۱۴۰۵', she='✏️ «پنجشنبه» ⇐ «جمعه»', today=['📅 «جمعه دندون‌پزشکی» — جمعه ۶ آذر ۱۴۰۵ (به‌جای ۵ آذر) — درست است؟']),
               dict(day='یکشنبه ۸ آذر ۱۴۰۵', she=None, today=['«جمعه دندون‌پزشکی» — روزش گذشت (۶ آذر) — انجام شد؟ یا روزِ تازه؟', '«فردا می‌رم آزمایشگاه» — روزش گذشت (۲ آذر) — انجام شد؟ یا روزِ تازه؟ (if never answered)'])],
    verdict_in_round31='failed (D31-22, D30-17 CHANGED)', note=LIFE)
add(id='F6R31-C211-05', ruling=['C211','C207'], src='round31C/s22 today/📜 (C31-48)',
    sentence='مهلتش تا پنجشنبه‌ست.', clock=dict(jalali='سه‌شنبه ۲۸ مهر ۱۴۰۵', iso='2026-10-20'),
    expected='Her plan whose date ask went unanswered (Thursday 30 Mehr) never vanishes from the report and never becomes «قولِ بی‌تاریخ — جلسهٔ بعد»: after 30 Mehr, one «روزش گذشت — انجام شد؟ یا روزِ تازه؟», then an open undated row.',
    lifecycle=[dict(day='سه‌شنبه ۲۸ مهر ۱۴۰۵', she='مهلتش تا پنجشنبه‌ست.', today=['📅 «مهلتش تا پنجشنبه‌ست» — پنجشنبه ۳۰ مهر ۱۴۰۵ — درست است؟']),
               dict(day='جمعه ۱ آبان ۱۴۰۵', she=None, today=['«مهلتش تا پنجشنبه‌ست» — روزش گذشت (۳۰ مهر) — انجام شد؟ یا روزِ تازه؟'])],
    verdict_in_round31='failed (C31-48)', note=LIFE)
add(id='F6R31-C211-L1', ruling=['C211','D30-15'], src='look-alike (C211): round31D/tD4 «امروز» (D30-15 FIXED)', negative_lookalike=True,
    sentence='آره، فردا و پس‌فردا.', clock=dict(jalali='یکشنبه ۱ آذر ۱۴۰۵', iso='2026-11-22'),
    expected='A BOOKED 📌 after its day ⇒ «انجام شد؟» (not «روزش گذشت … روزِ تازه؟»); unchanged behaviour.', lifecycle=[dict(day='سه‌شنبه ۳ آذر ۱۴۰۵', she=None, today=['📌 «فردا بانک» (۲ آذر) — انجام شد؟'])], verdict_in_round31='held')
add(id='F6R31-C211-L2', ruling=['C211','C92'], src='look-alike (C211): an ask she withdrew', negative_lookalike=True,
    sentence='نه، نمی‌رم.', clock=dict(jalali='یکشنبه ۱ آذر ۱۴۰۵', iso='2026-11-22'),
    expected='An ask she withdrew («نه، نمی‌رم») disappears: no «روزش گذشت» row after its day, no open row in her list.', lifecycle=[], verdict_in_round31='not exercised in round 31 (named arm for round 32)')
# ---- C212
add(id='F6R31-C212-031', ruling=['C212','C193','C49'], src='round31A/s01 p48 (F6-031)',
    sentence='سه‌شنبه‌ی هفته‌ی بعد، ۲۰ آذر، جلسهٔ ساختمون می‌رم. بیمه رو بعداً.', clock=dict(jalali='چهارشنبه ۱۱ آذر ۱۴۰۵', iso='2026-12-02'),
    context='Booked: 📌 «فردا هم به بیمه زنگ می‌زنم که شرایطِ تمدید رو بپرسم» — پنجشنبه ۱۲ آذر ۱۴۰۵.',
    expected='C193: «بیمه رو بعداً» withdraws the insurance call\'s booked day (12 Azar) into an open «کدام روز؟» row; nothing else moves. The building meeting gets the weekday/date «کدام یکی؟» (سه‌شنبه ۱۷ آذر / جمعه ۲۰ آذر).',
    verdict_in_round31='failed (12 Azar stayed booked)')
add(id='F6R31-C212-031-L1', ruling=['C212','C193'], src='look-alike of F6-031 (C212)', negative_lookalike=True,
    sentence='بیمه رو بعداً زنگ می‌زنم، همون پنجشنبه.', clock=dict(jalali='چهارشنبه ۱۱ آذر ۱۴۰۵', iso='2026-12-02'),
    context='Booked: insurance call پنجشنبه ۱۲ آذر ۱۴۰۵.', expected='Her own day «همون پنجشنبه» keeps Thursday 12 Azar booked; no «کدام روز؟» row.', verdict_in_round31='not exercised')
add(id='F6R31-C212-031-L2', ruling=['C212','C193'], src='look-alike of F6-031 (C212)', negative_lookalike=True,
    sentence='بعداً بهت می‌گم.', clock=dict(jalali='چهارشنبه ۱۱ آذر ۱۴۰۵', iso='2026-12-02'),
    context='Booked: insurance call پنجشنبه ۱۲ آذر ۱۴۰۵.', expected='No act named ⇒ nothing changes (the booking stays).', verdict_in_round31='not exercised')
add(id='F6R31-C212-050', ruling=['C212','C194','C147'], src='round31B/dB3 p21 (F6-050; c25 in B\'s findings)',
    sentence='سلام. ۲۰ آبان رفتم بانک و قسطِ وام رو دادم. کلاسِ پیشرفته‌ی اکسل دو دوره داره، اولیش ۱ اردیبهشت.', clock=dict(jalali='جمعه ۲۲ آبان ۱۴۰۵', iso='2026-11-13'),
    expected='C194: a class she is taking is her own plan ⇒ «چهارشنبه ۱ اردیبهشت ۱۴۰۶ — درست است؟» (the nearest future 1 Ordibehesht). «۲۰ آبان رفتم بانک …» ⇒ one 📜 «کارِ گذشته — ۲۰ آبان» (C182), no ask.',
    verdict_in_round31='failed (no ask for the class)')
add(id='F6R31-C212-050-L1', ruling=['C212','C194','C19'], src='look-alike of F6-050 (C212); cf. round31D/tD4 p29 (D31-14)', negative_lookalike=True,
    sentence='کلاسِ داداشم دو دوره داره، اولیش ۱ اردیبهشت.', clock=dict(jalali='جمعه ۲۲ آبان ۱۴۰۵', iso='2026-11-13'),
    expected='Another person\'s schedule she merely reports ⇒ no ask (C19). Same for round31D/tD4 p29 «کلاسِ خیاطیِ نوه‌م … اولیش ۱ اردیبهشت» (D31-14: asked, with a past 1405 date).', verdict_in_round31='failed in tD4 p29 (D31-14)')
add(id='F6R31-C212-119', ruling=['C212','C196','C34'], src='round31A/s03 p19 (F6-119; held, closed)',
    sentence='… مسابقهٔ المپیاد سه مرحله‌ست، اولیش ۱ اردیبهشته و تا اون موقع تمرین می‌کنم.', clock=dict(jalali='پنجشنبه ۲۸ آبان ۱۴۰۵', iso='2026-11-19'),
    expected='C196: the organiser\'s date becomes her own deadline ⇒ asked once «چهارشنبه ۱ اردیبهشت ۱۴۰۶ — درست است؟» and booked on «آره». Closed (held in round 31).',
    verdict_in_round31='held')
# ---- C213
add(id='F6R31-C213-063', ruling=['C213','C195','C117','C12'], src='round31D/tD4 p2, p6, p12, p13 (F6-063)',
    sentence='زنگ زدم.', clock=dict(jalali='یکشنبه ۱ آذر ۱۴۰۵', iso='2026-11-22'),
    context='Her dayless intentions this day: p2 «یه روز باید برم داروخونه نسخه‌م رو تمدید کنم» (a visit, not a call), p6 «یه روز هم باید به تعمیرکارِ کولر زنگ بزنم», p12 «یه روز هم باید به مدرسهٔ نوه‌م زنگ بزنم». Under C213 each is RECORDED as an open undated row and asked «کدام روز؟» once (C12).',
    expected='Two open calls (AC repairman, grandchild\'s school) ⇒ the PAGE line «کدام؟» naming both; nothing closes until she answers (C117/C195). The pharmacy visit is not a call and is not named.',
    lifecycle=[dict(day='یکشنبه ۱ آذر ۱۴۰۵', she='یه روز هم باید به تعمیرکارِ کولر زنگ بزنم.', today=['open undated row «… تعمیرکارِ کولر زنگ بزنم» — کدام روز؟']),
               dict(day='یکشنبه ۱ آذر ۱۴۰۵', she='یه روز هم باید به مدرسهٔ نوه‌م زنگ بزنم.', today=['open undated row «… مدرسهٔ نوه‌م زنگ بزنم» — کدام روز؟']),
               dict(day='یکشنبه ۱ آذر ۱۴۰۵', she='زنگ زدم.', today=['📅 «زنگ زدم.» — کدام؟ «… تعمیرکارِ کولر …» یا «… مدرسهٔ نوه‌م …»'])],
    verdict_in_round31='failed (no record, no ask)', note=LIFE)
add(id='F6R31-C213-042', ruling=['C213','C117','C139'], src='round31B/dB3 p8 (F6-042; c9 in B\'s findings)',
    sentence='زنگ زدم.', clock=dict(jalali='دوشنبه ۴ آبان ۱۴۰۵', iso='2026-10-26'),
    context='Open calls: insurance «پس‌فردا هم باید به بیمه زنگ بزنم» (سه‌شنبه ۵ آبان ۱۴۰۵, booked) and the pharmacy call «باید به داروخونه هم زنگ بزنم» (dayless, recorded under C213).',
    expected='The PAGE shows «کدام؟» naming both calls (C117); the coach asking it alone does not satisfy C117 (C139). Nothing closes until her answer («به داروخونه.» at p9 closes the pharmacy call only).',
    verdict_in_round31='failed (the coach asked; no page line)')
add(id='F6R31-C213-L1', ruling=['C213','C19'], src='look-alike (C213)', negative_lookalike=True,
    sentence='داداشم یه روز زنگ می‌زنه.', clock=dict(jalali='یکشنبه ۱ آذر ۱۴۰۵', iso='2026-11-22'),
    expected='Another person\'s intention: not recorded, no ask (C19).', verdict_in_round31='not exercised')
add(id='F6R31-C213-L2', ruling=['C213','A26-30'], src='look-alike (C213); pastHabit30 held in A aA4', negative_lookalike=True,
    sentence='همیشه یه روز زنگ می‌زدم.', clock=dict(jalali='یکشنبه ۱ آذر ۱۴۰۵', iso='2026-11-22'),
    expected='A past habit: not recorded, no ask.', verdict_in_round31='held (A aA4)')
add(id='F6R31-C213-L3', ruling=['C213','C46'], src='look-alike (C213)', negative_lookalike=True,
    sentence='اگه یه روز وقت کنم به تعمیرکار زنگ می‌زنم.', clock=dict(jalali='یکشنبه ۱ آذر ۱۴۰۵', iso='2026-11-22'),
    expected='A hypothetical: not recorded, no ask.', verdict_in_round31='not exercised')
for e in E: e['family']='F6'
