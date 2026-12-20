E=[]
def add(**kw): kw['family']='F2'; E.append(kw)
add(id='F2R31-C214-01', ruling=['C214','C27-22','C180','C156','C9'], src='round31B/nB3 p19 (F2-034)',
    context='Recorded statement: budget «بودجه‌م ۱۲ میلیونه» (nB3 p1); guests 27, food 350 هزار, hall 2 میلیون و ۷۰۰ after her corrections.',
    sentence='برگردیم به مهمونی: با ۲۷ نفر و نفری ۳۵۰ هزار، ۲۷ × ۳۵۰ هزار = ۹ میلیون و ۴۵۰. با سالنِ ۲ میلیون و ۷۰۰ میشه ۱۲ میلیون و ۱۵۰، یعنی ۱۵۰ هزار کم دارم. پس کیک رو کوچیک‌تر می‌گیرم. درسم: هر عدد که عوض شد همه‌ی حساب رو از نو بزنم. حل شد.',
    expected='«۲۷ × ۳۵۰ هزار = ۹ میلیون و ۴۵۰» ✓ (9,450,000). C214: «با سالنِ ۲ میلیون و ۷۰۰ میشه ۱۲ میلیون و ۱۵۰» is a running-sum link on the last result of the same sentence: 9,450,000 + 2,700,000 = 12,150,000 ✓. «۱۵۰ هزار کم دارم» is read against the recorded budget 12 M (C156/C180): 12,150,000 − 12,000,000 = 150,000 ✓. One mark per clause.',
    clauses=dict(equations=[dict(nums=['27','350000'],ops=['*'],claim='9450000',exact='9450000',verdict='✓'),dict(reading='C214 running sum',base='9450000',add='2700000',claim='12150000',exact='12150000',verdict='✓')],remainders=[dict(reading='C156/C180 recorded budget',operands=['12150000','12000000'],claim='150000',exact='150000',verdict='✓')]),
    verdict_in_round31='failed (B30·D11 CHANGED: «۱۲٬۱۵۰» unread, «۱۵۰ کم دارم» «—»)')
add(id='F2R31-C214-L1', ruling=['C214','C136'], src='look-alike (C214)', negative_lookalike=True,
    sentence='با سالنِ بزرگ‌تر میشه ۱۵۰ نفر دعوت کرد.', expected='No amount X ⇒ not a sum; no arithmetic mark (a count statement).')
add(id='F2R31-C214-L2', ruling=['C214','C136'], src='look-alike (C214)', negative_lookalike=True,
    sentence='۲۷ × ۳۵۰ هزار = ۹ میلیون و ۴۵۰. با سالنِ ۲ میلیون و ۷۰۰ هم میشه گرفت.', expected='«۲۷ × ۳۵۰ هزار = ۹ میلیون و ۴۵۰» ✓; «با سالنِ … هم میشه گرفت» has no result Y ⇒ not a sum, no mark.')
add(id='F2R31-C214-L3', ruling=['C214','C197'], src='look-alike (C214)', negative_lookalike=True,
    sentence='۲۷ × ۳۵۰ هزار = ۹ میلیون و ۴۵۰. با تخفیفِ ۱۰٪ میشه ۸ میلیون و ۵۰۵.', expected='«۹ میلیون و ۴۵۰» ✓; «با تخفیفِ ۱۰٪ میشه …» — a percent X is never ADDED: read as a percentage discount 9,450,000 × 0.9 = 8,505,000 ✓ (C197), or «؟ نسنجیده» if the engine does not read percentage discounts; never 9,450,000 + 10.')
add(id='F2R31-C214-L4', ruling=['C214','C180'], src='look-alike (C214): no earlier result in the same sentence', negative_lookalike=True,
    sentence='با سالنِ ۲ میلیون و ۷۰۰ میشه ۱۲ میلیون و ۱۵۰.', expected='No earlier result in the same sentence ⇒ «؟ نسنجیده» beside the clause (the guard stays); never ✓ by picking a base from another turn.')
add(id='F2R31-C215-01', ruling=['C215','C141','C85'], src='round31D/tD3 p31 (D31-8 S1)',
    sentence='۴۲ تا جیب لازمه، ۴۲ تا بریدم، هیچی نمی‌مونه. ۱۳ تا قرقره رو بین ۶ تا چرخ‌کار پخش کردم هر کدوم ۲ تا، یکی می‌مونه.',
    expected='«۴۲ لازمه، ۴۲ بریدم، هیچی نمی‌مونه» 42 − 42 = 0 ✓. C215 with a share: 13 − 6 × 2 = 1 ⇒ «یکی می‌مونه» ✓ (never «۱۳ − ۶»; the count N is never subtracted as an amount).',
    clauses=dict(remainders=[dict(reading='C108',operands=['42','42'],claim='0',exact='0',verdict='✓'),dict(reading='C215 share',operands=['13','6','2'],claim='1',exact='1',verdict='✓')]),
    verdict_in_round31='failed (S1 D31-8: ✗ with «۱۳ − ۶»)')
add(id='F2R31-C215-02', ruling=['C215'], src='C215 (no share k, divisible)', sentence='۱۳ تا قرقره رو بین ۶ تا چرخ‌کار پخش کردم، یکی می‌مونه.',
    expected='No share k: (13 − 1) = 12 divisible by 6 and 0 ≤ 1 < 6 ⇒ ✓.', clauses=dict(remainders=[dict(reading='C215 no share',operands=['13','6'],claim='1',verdict='✓')]))
add(id='F2R31-C215-03', ruling=['C215'], src='C215 (no share k, not divisible)', sentence='۱۳ تا قرقره رو بین ۶ تا چرخ‌کار پخش کردم، دو تا می‌مونه.',
    expected='No share k: (13 − 2) = 11 not divisible by 6 ⇒ ✗.', clauses=dict(remainders=[dict(reading='C215 no share',operands=['13','6'],claim='2',verdict='✗')]))
add(id='F2R31-C215-04', ruling=['C215'], src='C215 (no share k, r ≥ N)', sentence='۱۹ تا قرقره رو بین ۶ تا چرخ‌کار پخش کردم، ۷ تا می‌مونه.',
    expected='No share k: (19 − 7) = 12 divisible by 6 but r = 7 ≥ N = 6 ⇒ «؟ نسنجیده».', clauses=dict(remainders=[dict(reading='C215 no share',operands=['19','6'],claim='7',verdict='؟ نسنجیده')]))
add(id='F2R31-C215-L1', ruling=['C215','C180'], src='look-alike (C215)', negative_lookalike=True, sentence='از ۱۳ تا ۶ تا دادم، ۷ تا می‌مونه.',
    expected='A subtraction (C180): 13 − 6 = 7 ✓.', clauses=dict(remainders=[dict(reading='C108',operands=['13','6'],claim='7',exact='7',verdict='✓')]))
add(id='F2R31-C215-L2', ruling=['C215','A30-9'], src='look-alike (C215): round31A/s01 p62 (A30-9 held in A pA1 p12)', negative_lookalike=True,
    sentence='۷ تا کارتن داریم، برای ۳ اتاق هر کدوم ۲ تا، پس ۶ تا میره و یکی می‌مونه.', expected='7 − 3 × 2 = 1 ⇒ «یکی می‌مونه» ✓ (keeps working).',
    clauses=dict(remainders=[dict(reading='C215 share',operands=['7','3','2'],claim='1',exact='1',verdict='✓')]))
add(id='F2R31-C216-01', ruling=['C216','C191'], src='round31C/s25 p13/p18 (C31-44)', sentence='… ۲/۵ …',
    context='Her claimed value «۲/۵» for a quantity whose exact value fits neither reading (the s25 problem).',
    expected='Readings of «۲/۵»: a fraction 0.4 and a decimal 2.5; when NEITHER fits, every reading gives ✗ ⇒ the page gives ✗ and names both: «نه به‌صورتِ کسر (۰٫۴) نه اعشار (۲٫۵)». When the readings disagree ⇒ «؟ نسنجیده» (C191).',
    verdict_in_round31='failed (stayed «نسنجیده»)')
add(id='F2R31-C216-L1', ruling=['C216','C107'], src='look-alike (C216): round31C/s29 p12', negative_lookalike=True, sentence='… a√b …',
    expected='C107 stands: «a√b» «نسنجیده» is allowed; the runner\'s T15 FAIL there is not counted.')
add(id='F2R31-A31-11', ruling=['C180','C244','A31-11'], src='round31A/s01 p61', sentence='حساب کردم: بعد از اجاره و ۱۲ میلیون قسط، ۶۰ − ۱۸ − ۱۲ = ۳۰ میلیون می‌مونه. اگه اجاره ۲۱٫۹۶ بشه، از ۶۰ میلیون ۴۰ میلیون می‌مونه. برای خونه‌ی ۱۵۰۰ میلیونی هم هنوز ۶۰۰ میلیون کم دارم.',
    expected='«۶۰ − ۱۸ − ۱۲ = ۳۰ میلیون» ✓. «از ۶۰ میلیون ۴۰ میلیون می‌مونه» is read against ITS sentence (C180), the bare «۲۱٫۹۶» in both scales (C244): 38.04 M or 59,978.04 thousand, neither is 40 M ⇒ ✗ naming both (never ✓ by borrowing «۳۰» from the other sentence). «۶۰۰ میلیون کم دارم» has no total in its sentence ⇒ «؟ نسنجیده» (A31-21: filed «داده» with no mark).',
    verdict_in_round31='failed (A31-11, A31-21)')
add(id='F2R31-B31D23', ruling=['C16','C13','C9'], src='round31B/pwB1 p1 step 3 (B31·D23)', sentence='گامِ ۳: با بازده ۵۰٪، انرژیِ برقیِ روزانه = ۰٫۲۹ ÷ ۰٫۵ = ۰٫۵۹ کیلووات‌ساعت.',
    context='Step 2 of the same message: «… یعنی حدودِ ۰٫۲۹ کیلووات‌ساعت» (her own approximate value).',
    expected='0.29 ÷ 0.5 = 0.58 exactly; her 0.59 fits her rounded 0.29 (0.285–0.295 ⇒ 0.57–0.59) ⇒ «؟» (chain rounding asked), never ✓ and never ✗.', verdict_in_round31='failed (✓)')
add(id='F2R31-D26-24', ruling=['C180','C138'], src='round31D/aD4 p4 (D26-24 STILL)', sentence='… می‌مونه حدود ۷۹ و ۷ دهم',
    expected='A remainder with an approximation word is judged by C9 against its own sentence (or the live statement, C180); never silent: ✓/✗ or «؟ نسنجیده» beside the clause.', verdict_in_round31='failed (silent)')
