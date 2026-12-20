"""Recorded contexts of the R31 F8 oracle (C205 (3)).

Each context was read by the oracle builder from the round-31 transcripts
(T/round31X/<sid>/ai/pN.json «# نوبتِ تازه» = her sentence; the next prompt's «سامانه:» lines = the
page) and CORPUS_R30_F8.  Money is in THOUSANDS of toman.  `her` = her text exactly as she wrote it.
Relations are the ones her own words record (an operator, or «پس/یعنی/میشه» naming its inputs).
kind='premise' = an «اگه …» line whose numbers sit in her premise: never stale, never proposed, never rewritten
(C223); `premise_names` = the quantities its premise names by noun (a one-line `premise_note`, no number, when one
of them is corrected); kind='not_dep' = equal digits of another meaning, never stale (C224);
kind='waits_on_choice' = a line built on her own choice: stale with no number until she answers (C231); kind='refuted' = a value she refuted herself (never revived, B31·D17);
kind='choice' = a decision with no stored expression (stale, ask without number, C47).
"""
from recompute import Ctx, D, R, X

M = 1000          # one million toman, in thousands
B = 1000000       # one billion toman, in thousands

def ev(src, say, events, ruling, ask=None, note='', extra=None):
    return dict(src=src, say=say, events=events, ruling=ruling, ask=ask, note=note, extra=extra or {})

CONTEXTS = []

# ------------------------------------------------------------------ A s01 — rent (A31-14/18/19/20, A31-13)
CONTEXTS.append(Ctx('A-s01-rent', 'اجارهٔ سالِ دوم و شرطِ ۴۰٪', ['round31A/s01 p15', 'p17', 'p61', 'p62'],
  ['C205', 'C47', 'C89', 'C161', 'C199', 'C200', 'C160'],
  [D('rent', 'اجاره‌ی الان', 18 * M, 'M', '۱۸ میلیون', 'round31A/s01 p15'),
   D('incr', 'افزایش', 22, 'u:٪', '۲۲٪', 'round31A/s01 p15'),
   D('income', 'درآمدمون', 60 * M, 'M', '۶۰', 'round31A/s01 p15'),
   D('inst', 'قسط', 12 * M, 'M', '۱۲ میلیون', 'round31A/s01 p61'),
   D('house', 'خرجِ خونه', 30 * M, 'M', '۳۰', 'round31A/s01 p62')],
  [R('rent2', 'rent*(1+F(incr)/100)', 'M', '۱۸ × ۱٫۲۲ = ۲۱٫۹۶ میلیون', 'round31A/s01 p15', 21960),
   R('share', 'rent2/income', 'n', '۲۱٫۹۶ / ۶۰ = ۰٫۳۷', 'round31A/s01 p15', '0.37'),
   R('pct', 'share*100', 'u:٪', 'یعنی ۳۷٪', 'round31A/s01 p15', 37),
   R('annual', 'rent*12', 'M', 'اجارهٔ یک سال هم ۱۸ میلیون × ۱۲ = ۲۱۶ هزار', 'round31A/s01 p17 (scale fixed p18: «۲۱۶ میلیون»)', 216000),
   R('left', 'income-rent-inst', 'M', '۶۰ − ۱۸ − ۱۲ = ۳۰ میلیون می‌مونه', 'round31A/s01 p61', 30000),
   R('left_hyp', 'income-rent2', 'M', 'اگه اجاره ۲۱٫۹۶ بشه، از ۶۰ میلیون ۴۰ میلیون می‌مونه', 'round31A/s01 p61', 40000, kind='premise',
     note='C223: «اگه اجاره ۲۱٫۹۶ بشه» is her premise (noun «اجاره», the old value of the second-year rent) ⇒ never stale; a premise note when the rent or the increase is corrected; her 40 is an F2 matter (A31-11)'),
   R('zero_hyp', 'income-rent-inst-house', 'M', 'اگه ماهی ۶۰ میلیون بیاد و ۱۸ اجاره و ۱۲ قسط و ۳۰ خرجِ خونه بدیم، هیچی نمی‌مونه', 'round31A/s01 p62', 0, kind='premise',
     note='C223: the whole line is her premise; it names «اجاره», «قسط», «خرجِ خونه» by noun (the income «ماهی ۶۰ میلیون» has no noun)')],
  collisions=[X('سودِ بانکِ ودیعه هم ۲۰ درصدِ ۳۰۰ میلیون = ۶۰ میلیون در سال', 'round31A/s01 p17', 'income', 'a computed bank interest, not her income'),
              X('اجارهٔ یک سال هم ۱۸ میلیون × ۱۲ = ۲۱۶ هزار', 'round31A/s01 p17', 'inst', '«× ۱۲» is twelve months, not the 12-million installment'),
              X('اتاقِ پسرم این‌جا ۳ متر در ۴ متر = ۱۲ مترمربعه', 'round31A/s01 p16', 'inst', 'square metres')],
  corpus_ids=['F8-076'],
  observed=[
   ev('round31A/s01 p66', 'یه چیزِ دیگه: نه، درآمدمون ۶۰ نیست.', [('negate', 'income')], ['C200'], ask='پس چند است؟',
      note='A31-18: the page did nothing. Expected: income disputed, its dependants stale, no number, «پس چند است؟».'),
   ev('round31A/s01 p67', 'دقیق نمی‌دونم؛ یه چیزی بین ۵۸ تا ۶۲ میلیون.', [('range', 'income', 58 * M, 62 * M)], ['C199', 'C208'],
      note='A31-19: her answer to «پس چند است؟» is a range ⇒ exact ranges on the monotone dependants.'),
   ev('round31A/s01 p68', 'ببخشید، درآمد همون ۶۰ بود. پولِ رنگ هم همون ۲ میلیون و ۴۰۰ درست بود، اشتباه کردم.', [('takeback', 'income', 60 * M)], ['C160', 'C5'],
      note='A31-20: take-back refused by the page. Paint half: context A-s01-paint.'),
   ev('round31A/s01 p69', 'یه اصلاح: اجاره‌ی الان ۱۸ میلیون نیست، ۱۸ میلیون و ۵۰۰.', [('correct', 'rent', 18500)], ['C205', 'C89']),
   ev('round31A/s01 p70', 'نه، ۱۸ میلیون و ۵۰۰ هم نیست؛ ۱۹ میلیونه.', [('correct', 'rent', 19 * M)], ['C142', 'C89'],
      note='The «۳۰ میلیون» of p61 IS a dependant (60 − 19 − 12 = 29); «۲۱٫۹۶» of the p61 hypothetical is DISPUTED D1 (A31-13: no second proposal for the same quantity).'),
   ev('round31A/s01 p71', 'آره، همون ۲۳٫۱۸ درسته؛ سهمش هم حدودِ ۰٫۳۹ میشه.', [('accept', 'rent2', 23180), ('accept', 'share', None)], ['C68', 'C9', 'C208'],
      note='A31-13: one quantity «اجارهٔ سالِ دوم» ⇒ no «کدام پیشنهاد؟»; 23.18/60 = 0.38633… ≈ 0.39 matches her «حدودِ ۰٫۳۹» (C9).'),
   ev('round31A/s01 p73', 'ببخشید، اشتباه کردم؛ همون ۱۸ میلیون درست بود، اجاره ۱۸ میلیونه.', [('takeback', 'rent', 18 * M)], ['C160', 'C5'],
      note='A31-14: values accepted on 19 (23.18, 0.39) are now built on a withdrawn value ⇒ stale (proposals back to 21.96, 0.366).'),
  ]))

# ------------------------------------------------------------------ A s01 — paint (A31-15)
CONTEXTS.append(Ctx('A-s01-paint', 'پولِ رنگ', ['round31A/s01 p64'], ['C205', 'C88', 'C66'],
  [D('paint', 'پولِ رنگ', 2400, 'mil', '۲ میلیون و ۴۰۰', 'round31A/s01 p64'),
   D('room', 'خرجِ رنگِ اتاقِ پسرم', 800, 'k', '۸۰۰ هزار', 'round31A/s01 p64')],
  [R('left', 'paint-room', 'mil', '۸۰۰ هزار خرجِ رنگِ اتاقِ پسرم میشه، ۱ میلیون و ۶۰۰ هزار می‌مونه', 'round31A/s01 p64', 1600),
   R('left900', 'paint-900', 'mil', 'اگه ۹۰۰ هزار بشه، ۱ میلیون و ۴۰۰ می‌مونه', 'round31A/s01 p64', 1400,
     note='her premise changes the room cost only; the base is the paint money (not restated) ⇒ a dependant. Exact at basis 1,500 (F2 matter).')],
  collisions=[X('اگه ۹۰۰ هزار بشه، ۱ میلیون و ۴۰۰ می‌مونه', 'round31A/s01 p64', 'paint', '«۴۰۰» inside «۱ میلیون و ۴۰۰» is another number: never rewritten (A31-15)'),
              X('۱۸ تا کارتن داشتیم، ۱۲ تا رو بردیم، ۶ تا رو هم امروز، و ۳ تا می‌مونه', 'round31A/s01 p64', 'room', 'cartons')],
  observed=[
   ev('round31A/s01 p65', 'ببخشید، پولِ رنگ ۲ میلیون و ۴۰۰ نیست، ۲ میلیون و ۷۰۰.', [('correct', 'paint', 2700)], ['C205', 'C88'],
      note='A31-15: the page rewrote «۴۰۰ ⇒ ۷۰۰» as text. Expected: paint 2,400 ⇒ 2,700; «۱ میلیون و ۶۰۰» ⇒ 1,900 and «۱ میلیون و ۴۰۰» ⇒ 1,800 stale with proposals; no text rewritten.'),
   ev('round31A/s01 p68', 'ببخشید، درآمد همون ۶۰ بود. پولِ رنگ هم همون ۲ میلیون و ۴۰۰ درست بود، اشتباه کردم.', [('takeback', 'paint', 2400)], ['C160'],
      note='A31-20 (paint half).'),
  ]))

# ------------------------------------------------------------------ A s02 — trip costs (A31-24 S1, A31-25, A31-22)
CONTEXTS.append(Ctx('A-s02-trip', 'هزینهٔ سفرِ وانت', ['round31A/s02 p16', 'p17', 'p18'], ['C205(2)', 'C88', 'C47', 'C197'],
  [D('fuel', 'بنزین', 4200, 'mil', '۴ میلیون و ۲۰۰', 'round31A/s02 p16'),
   D('toll', 'عوارض', 1500, 'mil', '۱ میلیون و ۵۰۰', 'round31A/s02 p16'),
   D('fare', 'کرایه', 2800, 'mil', '۲ میلیون و ۸۰۰ هزار', 'round31A/s02 p16/p17 («منظورم ۲ میلیون و ۸۰۰ هزار بود»)'),
   D('tyre', 'لاستیک‌ها', 3000, 'mil', '۳ میلیون', 'round31A/s02 p18'),
   D('disc', 'تخفیفِ لاستیک', 20, 'u:٪', '۲۰٪', 'round31A/s02 p18')],
  [R('trip', 'fuel+toll', 'mil', 'بنزین ۴ میلیون و ۲۰۰ + عوارض ۱ میلیون و ۵۰۰ = ۵ میلیون و ۷۰۰', 'round31A/s02 p16', 5700),
   R('half', 'fare/2', 'k', 'نصفِ کرایه‌ی ۲۸۰۰ رو جلو می‌گیرم، یعنی ۱۴۰۰ / پس ۱۴۰۰ هزار تومن', 'round31A/s02 p16-p17', 1400),
   R('tyres', 'tyre*(1-F(disc)/100)', 'mil', 'لاستیک‌ها با ۲۰٪ تخفیف ۳ میلیون میشه ۲ میلیون و ۴۰۰', 'round31A/s02 p18', 2400),
   R('repair', 'fuel-200', 'mil', '۴ میلیون و ۲۰۰ − ۲۰۰ = ۴ میلیون هم برای تعمیر می‌مونه', 'round31A/s02 p18', 4000, kind='not_dep',
     note='C224: names no fuel, its result is «برای تعمیر» ⇒ not a dependant (C47/C66), never stale, never rewritten')],
  collisions=[X('۴ میلیون و ۲۰۰ − ۲۰۰ = ۴ میلیون هم برای تعمیر می‌مونه', 'round31A/s02 p18', 'fuel', 'C224: the repair line has the fuel\'s digits and another meaning — never stale, never rewritten'),
              X('سهمِ کمکی ۳ × ۴ = ۱۰ درصد', 'round31A/s02 p16', 'fuel', '«۴» of a product, not the fuel'),
              X('ولی بار ۱۰ درصد پرت داره', 'round31A/s02 p18', 'disc', 'another percent')],
  corpus_ids=['F8-071', 'F8-072', 'F8-073'],
  observed=[
   ev('round31A/s02 p19', 'یه اصلاح: بنزین ۴ میلیون و ۲۰۰ نبود، ۴ میلیون و ۵۰۰ بود.', [('correct', 'fuel', 4500)], ['C205(2)', 'C88', 'C142'],
      note='A31-24 (S1): her correct line keeps its words and reads «⟳ کهنه — با ۴ میلیون و ۵۰۰ ⇒ ۶ میلیون»; never a rewritten line marked ✗.'),
   ev('round31A/s02 p20', 'آره: ۴ میلیون و ۵۰۰ + ۱ میلیون و ۵۰۰ = ۶ میلیون. نه، ۵ میلیون و ۹۰۰ نمیشه، ۶ میلیون میشه.', [('fix', 'trip', '۴ میلیون و ۵۰۰ + ۱ میلیون و ۵۰۰ = ۶ میلیون')], ['C8', 'C86', 'C88'],
      ask='«۵ میلیون و ۹۰۰» در ثبت نیست — کدام عدد؟',
      note='Her own recomputation 6,000 ✓ closes the stale line. A31-25: «۵ میلیون و ۹۰۰ نمیشه» names a value the record does not hold ⇒ C88 ask which number; no change.'),
  ]))

# ------------------------------------------------------------------ A s02 — van height (F8-084)
CONTEXTS.append(Ctx('A-s02-van', 'لولهٔ ۴ متری در بارِ وانت', ['round31A/s02 p1', 'p4', 'p7'], ['C88', 'C67', 'C89', 'C205(1)'],
  [D('ln', 'طولِ بار', '3.2', 'u:متر', '۳.۲', 'round31A/s02 p1'),
   D('wd', 'عرضِ بار', '1.8', 'u:متر', '۱.۸', 'round31A/s02 p1'),
   D('ht', 'ارتفاعِ بار', '1.6', 'u:متر', '۱.۶', 'round31A/s02 p1')],
  [R('floor', 'S(ln*ln+wd*wd)', 'n', 'sqrt(3.2^2 + 1.8^2) ≈ 3.67', 'round31A/s02 p4', '3.67'),
   R('space', 'S(ln*ln+wd*wd+ht*ht)', 'n', 'sqrt(3.67^2 + 1.6^2) ≈ 4.005. جا میشه!', 'round31A/s02 p7', '4.005',
     note='her line uses the floor diagonal 3.67 (identity: floor) and the height; exact recompute uses the exact floor diagonal')],
  collisions=[X('یه لوله‌ی صاف ۴ متری دارم', 'round31A/s02 p1', 'ln', 'the pipe length 4 is compared, not a datum of the load space')],
  corpus_ids=['F8-084'],
  observed=[
   ev('round31A/s02 p8', 'یه اصلاح دربارهٔ همون لوله: اولش گفتم ارتفاعِ بار ۱.۶ـه؛ امروز دوباره با متر اندازه گرفتم — ۱۶۰ سانت نبود، ۱۵۰ سانته.', [('correct', 'ht', '1.5')], ['C88', 'C67', 'C205(1)'],
      note='Identity with unit: «۱۶۰ سانت» = 1.6 m names the height. space ⇒ √15.73 ≈ 3.97; floor untouched; «جا میشه» reopens.'),
   ev('round31A/s02 p9', 'دوباره حساب کردم: sqrt(3.2^2 + 1.8^2 + 1.5^2) ≈ 3.97 — از ۴ کمتره، پس با ارتفاع ۱۵۰ سانت لوله جا نمیشه.', [('fix', 'space', 'sqrt(3.2^2 + 1.8^2 + 1.5^2) ≈ 3.97')], ['C8', 'C67']),
  ]))

# ------------------------------------------------------------------ A s04 — inheritance (A31-26/27/28; F8-058…070)
CONTEXTS.append(Ctx('A-s04-heirs', 'خانهٔ پدری و سهمِ وارث‌ها', ['round31A/s04 p6', 'p13'], ['C205', 'C47', 'C87', 'C89', 'C160', 'C161', 'C199'],
  [D('price', 'قیمتِ خونه', 11 * B, 'bn', '۱۱ میلیارد', 'round31A/s04 p6 (8 ⇒ 11 there)'),
   D('heirs', 'تعدادِ وارث‌ها', 4, 'u:نفر', '۴ نفر', 'round31A/s04 p13'),
   D('ninst', 'تعدادِ قسط‌ها', 10, 'u:قسط', '۱۰ قسط', 'round31A/s04 p13')],
  [R('share', 'price/heirs', 'bn', '۱۱ میلیارد تقسیم بر ۴ نفر میشه ۲٫۷۵ میلیارد برای هر نفر', 'round31A/s04 p13', 2750000),
   R('inst', 'share/ninst', 'Mm', 'اگه سهمِ برادرم رو تو ۱۰ قسط بدیم، ۲۷۵۰ میلیون / ۱۰ = ۲۷۵ میلیون هر قسط', 'round31A/s04 p13', 275000)],
  collisions=[X('خونه ۵ اتاق داره و ۲۰۰ متره', 'round31A/s04 p16', 'heirs', 'rooms/metres, never the heirs count'),
              X('هر نفر از ۲٫۲ میلیارد ۵ درصد کمیسیون میده', 'round31A/s04 p16', 'heirs', 'a commission percent')],
  corpus_ids=['F8-058', 'F8-059', 'F8-060', 'F8-061', 'F8-062', 'F8-063', 'F8-064', 'F8-065', 'F8-066', 'F8-067', 'F8-068', 'F8-069', 'F8-070'],
  observed=[
   ev('round31A/s04 p14', 'اشتباه گفتم: ما ۵ نفر وارثیم نه ۴ نفر — مادرم هم سهم داره.', [('correct', 'heirs', 5)], ['C205', 'C89']),
   ev('round31A/s04 p15', 'خب حالا سهمِ هر نفر چقدر میشه؟ خودم حساب می‌کنم: ۱۱ / ۵ = ۲٫۲ میلیارد.', [('fix', 'share', '۱۱ / ۵ = ۲٫۲ میلیارد')], ['C8', 'C86'],
      note='Her own recomputation of the share closes it; the installment stays stale (⇒ 220 M).'),
   ev('round31A/s04 p17', 'ببخشید، باز اشتباه از من بود: مادرم وارث نیست، سندِ خونه فقط به اسمِ بابام و ما چهار تا بچه‌ست — پس ۴ نفریم نه ۵. حالا سهمِ هر نفر و قسطِ برادرم چقدر میشه؟', [('correct', 'heirs', 4)], ['C142', 'C89']),
   ev('round31A/s04 p18', 'یعنی دوباره ۱۱ / ۴ = ۲٫۷۵ میلیارد، و قسطِ برادرم ۲٫۷۵ میلیارد تقسیم بر ۱۰ = ۲۷۵ میلیون.', [('fix', 'share', '۱۱ / ۴ = ۲٫۷۵ میلیارد'), ('fix', 'inst', '۲٫۷۵ میلیارد تقسیم بر ۱۰ = ۲۷۵ میلیون')], ['C8']),
   ev('round31A/s04 p19', 'وکیل زنگ زد: مادرم هم توی سند هست، پس ۵ نفریم نه ۴.', [('correct', 'heirs', 5)], ['C205', 'C96']),
   ev('round31A/s04 p20', 'آره، همون ۲٫۲ درسته.', [('accept', 'share', 2200000)], ['C68', 'C208']),
   ev('round31A/s04 p21', 'نه، ۲۲۰ نیست؛ قسط رو هنوز با برادرم نبستیم.', [('decline', 'inst')], ['C225', 'C208', 'C88'],
      note='C225: declines the page\'s proposal 220 M: no datum changes, no C200; the installment stays «⟳ کهنه», the proposal goes to its history «پیشنهاد — نپذیرفتی» and is not re-offered until a base datum changes again.'),
   ev('round31A/s04 p22', 'ای وای، باز یکی جا افتاد: خاله‌م هم سهم داره، پس ۶ نفریم نه ۵.', [('correct', 'heirs', 6)], ['C142', 'C161']),
   ev('round31A/s04 p24', 'باشه ولش کن. اون پیشنهادِ قبلی که گفتی ۲٫۷۵ — آره، همون ۲٫۷۵ درسته.', [('accept', 'share', 2750000)], ['C87', 'C111']),
   ev('round31A/s04 p25', 'یه اصلاحِ دیگه: قیمتِ خونه ۱۱ میلیارد نیست، ۱۲ میلیارده؛ کارشناس امروز گفت.', [('correct', 'price', 12 * B)], ['C89']),
   ev('round31A/s04 p26', 'نه، اشتباه شد؛ خاله‌م سهم نداره. همون ۵ نفر درست بود.', [('takeback', 'heirs', 5)], ['C160', 'C89'],
      note='A31-28 (regression): proposals must use price 12 bn ⇒ 2.4 bn / 240 M; never 2.2 / 220 (old 11).'),
   ev('round31A/s04 p27', 'اون پیشنهادِ قبلی که گفت ۲ میلیارد — آره، همون ۲ درسته.', [('accept', 'share', 2000000)], ['C87', 'C111'],
      note='«۲ میلیارد» was built on 6 heirs ⇒ the page names the stale base (now 5) and the current 2.4 bn; rewrites nothing.'),
   ev('round31A/s04 p28', '۱۲ تقسیم بر ۵ میشه ۲٫۴. ولی کارشناس دقیق‌ترش رو گفت: ۱۲ میلیارد نه، از ۱۱٫۵ تا ۱۲٫۵ میلیارد.', [('fix', 'share', '۱۲ تقسیم بر ۵ میشه ۲٫۴'), ('range', 'price', 11500000, 12500000)], ['C199', 'C8'],
      note='F8-070 ⇒ C199: share از ۲٫۳ تا ۲٫۵ میلیارد; installment از ۲۳۰ تا ۲۵۰ میلیون.'),
  ]))

# ------------------------------------------------------------------ A s07 — bean heights (A31-31, A31-33)
CONTEXTS.append(Ctx('A-s07-beans', 'نور و رشدِ لوبیا', ['round31A/s07 p1', 'p2'], ['C205(1)', 'C143', 'C66', 'C47'],
  [D('h1', 'قدِ گلدانِ اول', 4, 'u:سانت', '۴', 'round31A/s07 p1'),
   D('h2', 'گلدانِ دوم', 9, 'u:سانت', '۹', 'round31A/s07 p1'),
   D('h3', 'گلدانِ سوم', 13, 'u:سانت', '۱۳', 'round31A/s07 p1'),
   D('h4', 'گلدانِ چهارم', 16, 'u:سانت', '۱۶', 'round31A/s07 p1'),
   D('h5', 'قدِ گلدونِ ۱۰ ساعته', 17, 'u:سانت', '۱۷', 'round31A/s07 p1')],
  [R('d1', 'h2-h1', 'n', 'تفاضل‌ها ۵، ۴، ۳، ۱ شدن (۵)', 'round31A/s07 p2', 5),
   R('d2', 'h3-h2', 'n', 'تفاضل‌ها ۵، ۴، ۳، ۱ شدن (۴)', 'round31A/s07 p2', 4),
   R('d3', 'h4-h3', 'n', 'تفاضل‌ها ۵، ۴، ۳، ۱ شدن (۳)', 'round31A/s07 p2', 3),
   R('d4', 'h5-h4', 'n', 'تفاضل‌ها ۵، ۴، ۳، ۱ شدن (۱)', 'round31A/s07 p2', 1)],
  collisions=[X('۵ تا گلدون لوبیا با ۲، ۴، ۶، ۸ و ۱۰ ساعت نور گذاشتم', 'round31A/s07 p1', 'h1', 'light hours (4 h), not a height'),
              X('۵ تا گلدون لوبیا با ۲، ۴، ۶، ۸ و ۱۰ ساعت نور گذاشتم', 'round31A/s07 p1', 'h2', 'light hours (8 h): A31-33 changed it'),
              X('دمای اتاق هم ثابت ۱۷ درجه بود و به هر گلدون ۱۷۰ میلی‌لیتر آب دادم', 'round31A/s07 p9', 'h5', 'temperature / water, never the height 17'),
              X('قدشون بعد از ۳ هفته', 'round31A/s07 p1', 'h3', 'weeks')],
  corpus_ids=['F8-074', 'F8-075'],
  observed=[
   ev('round31A/s07 p7', '[اصلاحِ پیامِ قبلی] «۹» ⇐ «۸»، «۱۶» ⇐ «۱۵» — متنِ درستِ پیامم: «۵ تا گلدون لوبیا با ۲، ۴، ۶، ۸ و ۱۰ ساعت نور گذاشتم. قدشون بعد از ۳ هفته: ۴، ۸، ۱۳، ۱۵، ۱۷ سانت. …»',
      [('correct', 'h2', 8), ('correct', 'h4', 15)], ['C144', 'C205'], note='her ✏️ edit: two heights; every difference is in the closure.'),
   ev('round31A/s07 p10', 'یه اشتباهِ دیگه: قدِ گلدونِ ۱۰ ساعته ۱۷ نبود، ۱۶ بود. حالا آخرین تفاضل چی میشه؟', [('correct', 'h5', 16)], ['C205', 'C47'],
      note='A31-31: the earlier difference list must be stale. d4 = 16 − 15 = 1 equals her written «۱» (same_value_in_closure — DISPUTED D4).'),
   ev('round31A/s07 p12', 'یه اصلاح: گلدانِ دوم ۸ سانت نیست، ۹ سانته. گلدانِ سوم هم ۱۳ بود که درسته.', [('correct', 'h2', 9)], ['C205(1)', 'C143'],
      note='A31-33: «گلدانِ دوم» names the height of pot 2; the light-hours «۸» stays. «۱۶ ⇒ ۱۸، ۱ ⇒ ۳» are wrong; d1 = 5, d2 = 4 (= her text), d3 = 2, d4 = 1.'),
  ]))

# ------------------------------------------------------------------ A oA1 — handshakes (A31-39)
CONTEXTS.append(Ctx('A-oA1-hand', 'دست‌دادن در مهمانی', ['round31A/oA1 p1', 'p3'], ['C205(1)', 'C89', 'C47'],
  [D('n', 'مهمونی', 10, 'u:نفره', '۱۰ نفره', 'round31A/oA1 p1')],
  [R('hs', 'n*(n-1)/2', 'n', 'برای ۱۰ نفر: ۱۰ × ۹ ÷ ۲ = ۴۵', 'round31A/oA1 p3', 45),
   R('guess', 'n*n', 'n', 'حدسِ اولم ۱۰۰ بود (راهِ من ۱۰ × ۱۰)', 'round31A/oA1 p1/p3', 100, kind='refuted', note='she refuted it herself (p3) ⇒ never revived')],
  collisions=[X('محصولی که ساختیم به ۱۰ هزار کاربرِ فعال برسه', 'round31A/oA1 p6', 'n', 'users, never the party size'),
              X('با ۳ نفر: الف‌ب، الف‌ج، ب‌ج — ۳ تا. … ۳ × ۲ = ۶ … ۶ ÷ ۲ = ۳', 'round31A/oA1 p3', 'n', 'the 3-person example has its own literals')],
  observed=[
   ev('round31A/oA1 p6', 'یعنی محصولی که ساختیم به ۱۰ هزار کاربرِ فعال برسه و یکی از بچه‌ها بتونه جای من رو بگیره. راستی یه چیزی: اون مهمونی ۱۲ نفره بود، نه ۱۰. هر جا ۱۰ نوشتی درستش کن.',
      [('correct', 'n', 12)], ['C205(1)', 'C89'],
      note='A31-39: 10 × 9 / 2 ⇒ 12 × 11 / 2 = 66 (never 54 = only the literal 10 replaced). «۱۰ هزار کاربر» untouched despite «هر جا ۱۰ نوشتی».'),
  ]))

# ------------------------------------------------------------------ A tA1 — drip kit (A31-42)
CONTEXTS.append(Ctx('A-tA1-drip', 'کیتِ آبیاریِ قطره‌ایِ خورشیدی', ['round31A/tA1 p7'], ['C205(1)', 'C89', 'C222'],
  [D('shrubs', 'درختچه‌ها', 12, 'u:تا', '۱۲', 'round31A/tA1 p7'),
   D('pshrub', 'آبِ هر درختچه', 2, 'u:لیتر', '۲ لیتر', 'round31A/tA1 p5/p7'),
   D('pots', 'گلدون‌ها', 10, 'u:تا', '۱۰', 'round31A/tA1 p7'),
   D('ppot', 'آبِ هر گلدون', '0.25', 'u:لیتر', '۰٫۲۵', 'round31A/tA1 p7'),
   D('days', 'روزهای سفر', 10, 'u:روز', 'ده روز', 'round31A/tA1 p7'),
   D('flow', 'دبیِ پمپ', 2, 'u:لیتر در دقیقه', 'دقیقه‌ای ۲ لیتره', 'round31A/tA1 p7'),
   D('amp', 'مصرفِ پمپ', 1, 'u:آمپر', '۱ آمپره', 'round31A/tA1 p7'),
   D('volt', 'ولتاژ', 12, 'u:ولت', '۱۲ ولتِ', 'round31A/tA1 p7'),
   D('panel', 'پنل', 10, 'u:وات', '۱۰ واتی', 'round31A/tA1 p7'),
   D('sun', 'ساعتِ آفتاب', 4, 'u:ساعت', '۴ ساعت', 'round31A/tA1 p7')],
  [R('ds', 'shrubs*pshrub', 'u:لیتر', '۱۲ × ۲ = ۲۴ لیتر برای درختچه‌ها', 'round31A/tA1 p7', 24),
   R('dp', 'pots*ppot', 'n', '۱۰ × ۰٫۲۵ = ۲٫۵ برای گلدون‌ها', 'round31A/tA1 p7', '2.5'),
   R('daily', 'ds+dp', 'u:لیتر', 'یعنی ۲۶٫۵ لیتر', 'round31A/tA1 p7', '26.5'),
   R('ten', 'daily*days', 'u:لیتر', 'ده روز: ۲۶۵ لیتر', 'round31A/tA1 p7', 265),
   R('minutes', 'daily/flow', 'u:دقیقه', 'پمپِ ۱۲ ولتِ ارزون دبیش دقیقه‌ای ۲ لیتره، پس روزی حدودِ ۱۳ دقیقه روشن باشه', 'round31A/tA1 p7', 13),
   R('watts', 'amp*volt', 'u:وات', 'مصرفش ۱ آمپره، یعنی ۱۲ وات', 'round31A/tA1 p7', 12),
   R('wh', 'watts*minutes/60', 'u:وات‌ساعت', '۱۳ دقیقه می‌شه حدودِ ۳ وات‌ساعت در روز', 'round31A/tA1 p7', 3,
     note='her words name the minutes ⇒ in the closure of the flow (DISPUTED D5 records it; DECISIONS C205 named only the minutes)'),
   R('pwh', 'panel*sun', 'u:وات‌ساعت', 'یه پنلِ ۱۰ واتی با ۴ ساعت آفتاب روزی ۴۰ وات‌ساعت می‌ده', 'round31A/tA1 p7', 40)],
  collisions=[X('۱۲ × ۲ = ۲۴ لیتر برای درختچه‌ها', 'round31A/tA1 p7', 'flow', '«۲» per shrub (A31-42 bound «۱٫۶ … نه ۲» here)'),
              X('یه مخزنِ ۳۰۰ لیتری می‌ذارم', 'round31A/tA1 p7', 'days', 'tank choice'),
              X('یه باتریِ ۷ آمپرساعتی هم برای روزای ابری', 'round31A/tA1 p7', 'amp', 'battery capacity')],
  corpus_ids=[],
  observed=[
   ev('round31A/tA1 p8', 'پمپ رو با یه باتری تو سطل روشن کردم و یه دقیقه آبش رو تو پارچِ مدرج ریختم: ۱٫۶ لیتر شد، نه ۲. پس روزی حدودِ ۱۷ دقیقه. بقیه‌ش هنوز جور درمیاد. حالا اون بخشِ ۶: اگه بخوام بفروشمش، چطوری بفهمم کسی قبلاً همینو ساخته یا ثبت اختراع کرده؟',
      [('correct', 'flow', '1.6'), ('answer', 'minutes', 'پس روزی حدودِ ۱۷ دقیقه')], ['C205(1)', 'C89', 'C222', 'C227'],
      note='A31-42 / C205 example: bind the pump flow; «۱۳ دقیقه» ⇒ 16.5625 (her own «حدودِ ۱۷» re-checks it ⇒ C222 closes the re-check); «۲۴، ۲۶٫۵» untouched; guess g1 not reopened.'),
  ]))

# ------------------------------------------------------------------ B s11 — domino board (B31·D8/D9)
CONTEXTS.append(Ctx('B-s11-board', 'صفحهٔ ۱۰×۱۰ و دومینو', ['round31B/s11 p2'], ['C205', 'C89'],
  [D('side', 'صفحه', 10, 'n', '۱۰×۱۰', 'round31B/s11 p1/p2')],
  [R('cells', 'side*side-2', 'n', '10^2 - 2 = 98 خونه می‌مونه', 'round31B/s11 p2', 98),
   R('dom', 'cells/2', 'n', '98/2 = 49 تا دومینو', 'round31B/s11 p2', 49)],
  collisions=[X('دومینوهای ۱×۲', 'round31B/s11 p1', 'side', 'domino size'), X('۲×۲ و ۴×۴ رو دستی امتحان کردم', 'round31B/s11 p3', 'side', 'small boards')],
  observed=[ev('round31B/s11 p5', 'یه اصلاح: تو پیام اولم گفتم صفحه ۱۰×۱۰؛ الان صورتِ اصلیِ معما رو دیدم، صفحه ۸×۸ بود، همون صفحه‌ی شطرنج. بقیه‌ش همونه.',
               [('correct', 'side', 8)], ['C205', 'C89'],
               note='B31·D8: the statement keeps her words outside «۱۰×۱۰»; B31·D9: 98 ⇒ 62, 49 ⇒ 31 (her typed form copies are form data, outside this oracle).')]))

# ------------------------------------------------------------------ B s16 — fence (B31·D5)
CONTEXTS.append(Ctx('B-s16-fence', 'باغچهٔ مستطیلی و حصار', ['round31B/s16 p1', 'p3'], ['C205', 'C89'],
  [D('P', 'حصار دورش', 24, 'u:متر', '۲۴', 'round31B/s16 p1'),
   D('k', 'نسبتِ طول به عرض', 2, 'n', 'دو برابر', 'round31B/s16 p1', gen=False)],
  [R('W', 'P/(2*(1+k))', 'n', 'رسید به عرض ۴', 'round31B/s16 p3', 4),
   R('L', 'k*P/(2*(1+k))', 'n', 'و طول ۸', 'round31B/s16 p3', 8)],
  collisions=[X('پرسیدم. گفت «۲۴». یعنی اصلاً نفهمیده.', 'round31B/s16 p2', 'P', 'her daughter\'s answer quoted, never rewritten')],
  observed=[ev('round31B/s16 p6', 'یه چیز دیگه یادم اومد: اون شب صورت مسئله رو اشتباه گفتم؛ حصار دورش ۳۰ متر بود نه ۲۴. طول همون دو برابر عرضه.',
               [('correct', 'P', 30)], ['C205', 'C89'], note='B31·D5: the 📜 result line «عرض ۴ و طول ۸» is stale ⇒ 5 and 10.')]))

# ------------------------------------------------------------------ B s17 — roof tank (B31·D12)
CONTEXTS.append(Ctx('B-s17-roof', 'مخزنِ آبِ بارانِ انبار', ['round31B/s17 p4', 'p6'], ['C205', 'C89', 'C47'],
  [D('roof', 'بام', 200, 'u:مترمربع', '۲۰۰', 'round31B/s17 p4'),
   D('rain', 'بارش', '0.12', 'u:متر', '۱۲۰ میلی‌متر', 'round31B/s17 p4/p7'),
   D('coef', 'ضریبِ جمع‌آوری', '0.7', 'n', '۰.۷', 'round31B/s17 p6 (✏️ 0.8 ⇒ 0.7)')],
  [R('V', 'roof*rain', 'u:مترمکعب', 'V = 200 m^2 × 0.12 m = 24 m^3، یعنی ۲۴ مترمکعب شد', 'round31B/s17 p4', 24),
   R('net', 'V*coef', 'u:مترمکعب', 'حساب نهایی ۲۴ × ۰.۷ = ۱۶.۸ مترمکعب', 'round31B/s17 p6', '16.8'),
   R('tank', None, 'u:مترمکعب', 'پس یه مخزن بتنی ۱۷ مترمکعبی کنار دیوار شمالی انبار می‌سازم', 'round31B/s17 p6', 17, deps=['net'], kind='choice')],
  collisions=[X('کفش ۳ متر در ۴ متر = ۱۲ مترمربع، با عمقِ ۱٫۵ متر حجمش ۱۲ × ۱٫۵ = ۱۸ متر مکعب', 'round31B/s17 p10', 'rain', 'tank floor')],
  observed=[
   ev('round31B/s17 p7', 'یه اشتباه دیگه: تو پیام روز سوم نوشتم بام ۲۰۰ مترمربعه؛ امروز دوباره متر کردم، ۱۸۰ مترمربعه نه ۲۰۰. بارش همون ۱۲۰ میلی‌متره.', [('correct', 'roof', 180)], ['C205', 'C89', 'C47'],
      note='B31·D12: the Latin «V = … m^3» line is a recorded relation ⇒ 24 ⇒ 21.6, 16.8 ⇒ 15.12, tank choice stale with an ask.'),
   ev('round31B/s17 p9', 'ببخشید، یه اصلاح: ضریبِ جمع‌آوری رو ۰٫۷ گفتم ولی برای بامِ ایزوگامی ۰٫۷۵ ـه نه ۰٫۷. با این حساب مخزنِ ۲۰ مترمکعبی هنوز کافیه؟', [('correct', 'coef', '0.75')], ['C89'],
      note='exact 21.6 × 0.75 = 16.2 (never 18 = 24 × 0.75 on the stale 24).'),
  ]))

# ------------------------------------------------------------------ B s19 — weight (B31·D14/D15)
CONTEXTS.append(Ctx('B-s19-weight', 'کاهشِ وزن تا عروسی', ['round31B/s19 p1', 'p4'], ['C205', 'C88'],
  [D('w0', 'وزنِ اول', 78, 'u:کیلو', '۷۸', 'round31B/s19 p4'),
   D('wl', 'وزن آخر', 74, 'u:کیلو', '۷۴', 'round31B/s19 p4'),
   D('weeks', 'هفته‌های تا عروسی', 16, 'u:هفته', '۱۶ هفته', 'round31B/s19 p1'),
   D('goal', 'هدفِ کم کردن', 8, 'u:کیلو', '۸ کیلو', 'round31B/s19 p1')],
  [R('lost', 'w0-wl', 'u:کیلو', '۴ کیلو کم کردم', 'round31B/s19 p4', 4)],
  collisions=[X('اولین جلسه شنبه ساعت ۶ عصر', 'round31B/s19 p6', 'goal', 'clock time'), X('امروز هم ۴۰ دقیقه پیاده‌روی رفتم', 'round31B/s19 p9', 'wl', 'minutes')],
  observed=[
   ev('round31B/s19 p5', 'ببخشید، وزن آخر رو اشتباه نوشتم: ۷۴٫۵ بود نه ۷۴. پس ۳٫۵ کیلو کم کردم نه ۴.', [('correct', 'wl', '74.5'), ('fix', 'lost', 'پس ۳٫۵ کیلو کم کردم نه ۴')], ['C205', 'C8'],
      note='B31·D15: the result «۴ کیلو کم کردم» is her stated dependant; her own «۳٫۵» fixes it (✓).'),
   ev('round31B/s19 p14', 'یه چیز از همون روزِ اول رو درست کنم: اون موقع اشتباه حساب کرده بودم — از اون روز ۱۸ هفته تا عروسی بود نه ۱۶؛ عروسی ۱۵ اسفنده.', [('correct', 'weeks', 18)], ['C88', 'C205(2)'],
      note='B31·D14: only «۱۶» ⇒ «۱۸» in her statement; the rest of her words byte-exact (never «۱۸ هفته تا عروسی بود نه ۱۶ برادرم …»).'),
  ]))

# ------------------------------------------------------------------ B bp2 — rain barrels (B31·D17/D19)
CONTEXTS.append(Ctx('B-bp2-rain', 'آبِ باران و بشکه‌ها', ['round31B/bp2 p1', 'p2', 'p3', 'p4', 'p6', 'p7'], ['C205', 'C89', 'C47'],
  [D('roof', 'پشت‌بوم', 50, 'u:متر مربع', '۵۰ متر مربع', 'round31B/bp2 p1'),
   D('mm', 'بارش', 150, 'u:میلی‌متر', '۱۵۰ میلی‌متر', 'round31B/bp2 p2'),
   D('nb', 'تعدادِ بشکه‌ها', 2, 'u:تا', 'دو تا', 'round31B/bp2 p2'),
   D('sz', 'بشکه', 220, 'u:لیتری', '۲۲۰ لیتری', 'round31B/bp2 p2')],
  [R('raw', 'roof*mm', 'n', '۵۰ × ۱۵۰ = ۷۵۰۰', 'round31B/bp2 p3', 7500),
   R('wrong', 'roof*F("1.5")', 'n', '۵۰ × ۱.۵ = ۷۵ متر مکعب', 'round31B/bp2 p4', 75, kind='refuted', note='she refuted it at p5 («پس اشتباه کردم»)'),
   R('mmm', 'F(mm)/1000', 'u:متر', '۱۵۰ میلی‌متر میشه ۰.۱۵ متر', 'round31B/bp2 p6', '0.15'),
   R('vol', 'roof*mmm', 'u:متر مکعب', '۵۰ × ۰.۱۵ = ۷.۵ متر مکعب', 'round31B/bp2 p6', '7.5'),
   R('lit', 'vol*1000', 'u:لیتر', '۷.۵ متر مکعب میشه ۷۵۰۰ لیتر', 'round31B/bp2 p7', 7500),
   R('cap', 'nb*sz', 'u:لیتر', 'دو تا بشکه‌ی ۲۲۰ لیتری که فقط ۴۴۰ لیتره', 'round31B/bp2 p7', 440)],
  collisions=[X('یه متر صد میلی‌متره دیگه', 'round31B/bp2 p4', 'mm', 'her unit belief'), X('صد ضرب در ده، میشه هزار میلی‌متر', 'round31B/bp2 p6', 'mm', 'unit conversion')],
  observed=[
   ev('round31B/bp2 p8', 'یه اصلاح: اولِ کار که گفتم پشت‌بوم ۵۰ متر مربعه اشتباه بود؛ امروز با متر اندازه گرفتم، ۶۰ متر مربعه. بارش همون ۱۵۰ میلی‌متره.', [('correct', 'roof', 60)], ['C205', 'C89'],
      note='B31·D17: her refuted «۷۵» is never revived (no «۷۵ ⇒ ۹۰»).'),
   ev('round31B/bp2 p9', 'با ۶۰: ۶۰ × ۰.۱۵ = ۹ متر مکعب، یعنی ۹۰۰۰ لیتر در سال.', [('fix', 'vol', '۶۰ × ۰.۱۵ = ۹ متر مکعب'), ('fix', 'lit', 'یعنی ۹۰۰۰ لیتر در سال')], ['C8']),
   ev('round31B/bp2 p10', '[اصلاحِ پیامِ قبلی] «۱۵۰» ⇐ «۱۴۰»، «دو» ⇐ «سه»، «۲۲۰» ⇐ «۲۰۰» — متنِ درستِ پیامم: «بارش سالانه‌ی اینجا حدود ۱۴۰ میلی‌متره. … سه تا بشکه‌ی ۲۰۰ لیتری که دارم بسه یا باید بیشتر بخرم.»',
      [('correct', 'mm', 140), ('correct', 'nb', 3), ('correct', 'sz', 200)], ['C89', 'C144'],
      note='B31·D19: 9 ⇒ 8.4, 9000 ⇒ 8400 (roof 60), never 7 / 7000.'),
  ]))

# ------------------------------------------------------------------ B pwB1 — solar pump (B31·D27)
_P = 'round31B/pwB1'
CONTEXTS.append(Ctx('B-pwB1-pump', 'پمپِ خورشیدیِ باغ', [_P + ' p1', 'p3', 'p4', 'p5', 'p7', 'p9', 'p10'], ['C205(1)', 'C66', 'C89', 'C47'],
  [D('vol', 'آبِ روزانه', 2, 'u:متر مکعب', '۲ متر مکعب', _P + ' p1'),
   D('h', 'اختلافِ ارتفاع', 15, 'u:متر', '۱۵', _P + ' p1'),
   D('tf', 'زمانِ پر شدن', 20, 'u:دقیقه', '۲۰ دقیقه', _P + ' p1'),
   D('eff', 'بازده پمپ', '0.5', 'n', '۵۰٪', _P + ' p1'),
   D('sun', 'آفتابِ مؤثر', '4.5', 'u:ساعت', '۴٫۵ ساعت', _P + ' p1'),
   D('fric', 'اصطکاکِ لوله', 20, 'u:٪', '۲۰٪', _P + ' p5')],
  [R('mass', 'vol*1000', 'u:کیلوگرم', 'گامِ ۱: جرمِ آب: ۲ متر مکعب = ۲۰۰۰ کیلوگرم.', _P + ' p1', 2000),
   R('E', 'mass*F("9.81")*h', 'u:ژول', 'گامِ ۲: انرژی: E = mgh = 2000 × 9.81 × 15 = 294300 ژول = ۲۹۴٫۳ کیلوژول', _P + ' p1', 294300),
   R('kwh', 'E/3600000', 'u:کیلووات‌ساعت', '294300 ÷ 3600000 = 0.082 کیلووات‌ساعت', _P + ' p3 (her fix of step 2\'s «۰٫۲۹»)', '0.082'),
   R('elec', 'kwh/eff', 'u:کیلووات‌ساعت', 'گامِ ۳ هم میشه ۰٫۰۸۲ ÷ ۰٫۵ = ۰٫۱۶۴ کیلووات‌ساعت', _P + ' p3', '0.164'),
   R('panel', 'elec/sun*1000', 'u:وات', 'پس پنل: ۰٫۱۶۴ ÷ ۴٫۵ = ۰٫۰۳۶ کیلووات، یعنی ۳۶ وات', _P + ' p4', 36),
   R('ph', 'E/(tf*60)', 'u:وات', 'گامِ ۴: توانِ پمپ برای ۲۰ دقیقه: P = 294300 ÷ 1200 = 245 وات هیدرولیکی', _P + ' p1', 245),
   R('pe', 'ph/eff', 'u:وات', 'با بازده ۵۰٪ میشه ۴۹۰ وات برق', _P + ' p1', 490),
   R('t100', 'E/(100*eff)', 'u:ثانیه', 'زمان = 294300 ÷ 50 = 5886 ثانیه', _P + ' p5', 5886),
   R('m100', 't100/60', 'u:دقیقه', 'حدودِ ۹۸ دقیقه', _P + ' p5', 98),
   R('useful', '120*eff*(1-F(fric)/100)', 'u:وات', '۱۲۰ × ۰٫۵ = ۶۰ وات هیدرولیکی؛ با ۲۰٪ اصطکاک ۴۸ وات مفید', _P + ' p7', 48),
   R('t', 'E/useful', 'u:ثانیه', '294300 ÷ 48 = 6131 ثانیه', _P + ' p7', 6131),
   R('tmin', 't/60', 'u:دقیقه', 'حدودِ ۱۰۲ دقیقه', _P + ' p7', 102),
   R('chk', 'useful*t', 'u:ژول', 'وارسی کردم: ۴۸ × ۶۱۳۱ ≈ ۲۹۴ هزار ژول، همون انرژی', _P + ' p7', 294000),
   R('s10', 'tmin/60', 'u:ساعت', 'گامِ ۱۰: زمانِ پر شدن به ساعت: ۱۰۲ ÷ ۶۰ میشه ۱ و خرده‌ای، یعنی ۱٫۷ ساعت.', _P + ' p9', '1.7'),
   R('s11', '120*s10', 'u:وات‌ساعت', 'گامِ ۱۱: انرژیِ روزانه‌ی پمپ: ۱۲۰ × ۱٫۷ = ۲۰۴ وات‌ساعت = ۰٫۲۰۴ کیلووات‌ساعت.', _P + ' p9', 204),
   R('s12', 'tmin/240', 'n', 'گامِ ۱۲: نسبتِ کارکرد به آفتاب: ۱۰۲ ÷ ۲۴۰ = ۰٫۴۳.', _P + ' p9', '0.43'),
   R('s17', 'tmin/60', 'u:ساعت', 'گامِ ۱۷: زمان: ۱۰۲ ÷ ۶۰ میشه ۱ و خرده‌ای، یعنی ۱٫۵ ساعت.', _P + ' p10', '1.5'),
   R('s18', '180*s10', 'u:وات‌ساعت', 'گامِ ۱۸: انرژی: ۱۸۰ × ۱٫۷ = ۳۰۶ وات‌ساعت = ۳٫۰۶ کیلووات‌ساعت.', _P + ' p10', 306,
     note='«۱٫۷» is the fill time in hours (step 10); «= ۳٫۰۶ کیلووات‌ساعت» is a wrong conversion of the same quantity (her claim, an F2 matter)'),
   R('s19', 'tmin/240', 'n', 'گامِ ۱۹: نسبت: ۱۰۲ ÷ ۲۴۰ = ۰٫۴۵.', _P + ' p10', '0.45')],
  collisions=[X('گامِ ۷: طولِ کابل: ۸ متر تا بام، با ۴ مترِ روی بام میشه ۱۲، با ۳ مترِ تا پمپ میشه ۱۵ متر.', _P + ' p9', 'h', 'cable length 15, not the head'),
              X('۱۸۰ ÷ ۱۲ = ۱۵ آمپر و کابل هم ۱۵ متر', _P + ' p11', 'h', 'current/cable'),
              X('ایده‌م اینه که یه پنلِ ۱۵۰ واتی و یه پمپِ ۵۰۰ واتی بخرم', _P + ' p1', 'h', 'panel watts'),
              X('گامِ ۹: سهمِ هزینه‌ها: ۱ = ۱/۲ + ۱/۳ + ۱/۶', _P + ' p9', 'h', '«۱» of a fraction identity (B31·D27 marked it stale)'),
              X('خرید ۱۴۰۵/۸/۲۰', _P + ' p10', 'tf', 'a date')],
  notes=['B31·D27: the decision text calls «۱٫۵، ۳٫۰۶» coincidental; by identity they are steps 17/18 built on the fill time «۱۰۲» (= E/48/60) ⇒ in the closure. DISPUTED D6.'],
  observed=[
   ev(_P + ' p12', 'با مخرجِ ۱۲: ۶ و ۴ و ۳ میشه ۱۳ دوازدهم، نه یک. پس گامِ ۱۶ غلط بود و سهمِ کابل باید ۱/۶ باشه. یه چیزِ مهم‌تر هم فهمیدم: امروز پدرم گفت اختلافِ ارتفاع ۱۸ متره نه ۱۵؛ چاه عمیق‌تر از چیزیه که فکر می‌کردم.',
      [('correct', 'h', 18)], ['C205(1)', 'C66', 'C89'],
      note='B31·D27: bind the head; stale = every line built on E (294300, 0.082, 245, 490, 5886, 98, 6131, 102, …); «۱» (step 9) and the cable «۱۵» untouched; proposals exact (never 3.06 ⇒ 3.672 by ratio).'),
  ]))

# ------------------------------------------------------------------ B nB3 — mother's party (F8-023…031, C197, C198, C214; B31·D37/38)
_N = 'round31B/nB3'
CONTEXTS.append(Ctx('B-nB3-party', 'مهمانیِ تولدِ ۶۰ سالگیِ مادر', [_N + ' p1', 'p2', 'p3', 'p6', 'p7', 'p8'], ['C205', 'C89', 'C87', 'C197', 'C198', 'C199', 'C160'],
  [D('guests', 'مهمون‌ها', 25, 'u:نفر', '۲۵ نفر', _N + ' p1'),
   D('food', 'غذا نفری', 320, 'k', '۳۲۰', _N + ' p1'),
   D('hall', 'سالن', 2400, 'mil', '۲ میلیون و ۴۰۰', _N + ' p1'),
   D('budget', 'بودجه', 12 * M, 'mil', '۱۲ میلیون', _N + ' p1'),
   D('tables', 'میزها', 6, 'u:میز', '۶ میز', _N + ' p2'),
   D('per', 'هر میز', 7, 'u:برش', '۷ برش', _N + ' p2'),
   D('t2', 'میزِ دوم', None, 'u:برش', '(۷)', _N + ' p2', gen=False),
   D('cake', 'کیک', 50, 'u:برش', '۵۰ برش', _N + ' p2'),
   D('disc', 'تخفیفِ سالن', 10, 'u:درصد', '۱۰ درصد', _N + ' p3'),
   D('alt', 'غذا از جای ارزون‌تر', 300, 'k', '۳۰۰ هزار', _N + ' p3'),
   D('cakehi', 'قیمتِ کیک', 1100, 'mil', '۱ میلیون و ۱۰۰', _N + ' p6 («از ۹۰۰ هزار تا ۱ میلیون و ۱۰۰ … گرون‌ترش رو حساب کردم»)'),
   D('flowers', 'گل', 600, 'k', '۶۰۰ هزار', _N + ' p6'),
   D('sweets', 'شیرینی', 960, 'k', '۹۶۰ هزار', _N + ' p2', gen=False),
   D('cloth', 'رومیزی', 400, 'k', '۴۰۰ هزار', _N + ' p4', gen=False),
   D('cloth2', 'پارچه', 360, 'k', '۳۶۰ هزار', _N + ' p4', gen=False),
   D('photo', 'عکاس', 2100, 'mil', '۲ میلیون و ۱۰۰', _N + ' p8'),
   D('music', 'موزیک', 1200, 'mil', '۱ میلیون و ۲۰۰', _N + ' p8')],
  [R('foodt', 'guests*food', 'mil', '۲۵ × ۳۲۰ هزار = ۸ میلیون', _N + ' p1', 8000),
   R('sub', 'foodt+hall', 'mil', '۸ میلیون + ۲ میلیون و ۴۰۰ = ۱۰ میلیون و ۴۰۰', _N + ' p1', 10400),
   R('left', 'budget-sub', 'mil', '۱۲ میلیون منهای ۱۰ میلیون و ۴۰۰ میشه ۱ میلیون و ۶۰۰', _N + ' p2 (her fix of p1\'s «۲ میلیون و ۶۰۰»)', 1600),
   R('slices', '(tables-1)*per+(t2 if t2 is not None else per)', 'u:برش', '۶ × ۷ = ۴۲ تا برش', _N + ' p2', 42),
   R('rem', 'cake-slices', 'u:برش', '۵۰ منهای ۴۲ میشه ۸، پس ۸ تا برش می‌مونه', _N + ' p6 (her fix of p2\'s «۷ تا»)', 8),
   R('halfh', 'hall/2', 'mil', 'سالن هم گفتن نصفش رو الان بدین، میشه ۱ میلیون و ۳۰۰', _N + ' p2', 1300, note='exact 1,200 at basis (B30·D10, F2 matter)'),
   R('altf', 'guests*alt', 'mil', '۲۵ × ۳۰۰ هزار = ۷ میلیون و ۵۰۰', _N + ' p3', 7500),
   R('hdisc', 'hall*(1-F(disc)/100)', 'mil', 'سالن ۱۰ درصد تخفیف میده، پس ۲ میلیون و ۴۰۰ منهای ۲۴۰ هزار = ۲ میلیون و ۱۶۰', _N + ' p3', 2160, note='C197: the discount is recorded as a percent of the hall ⇒ re-derived'),
   R('cf', 'cakehi+flowers', 'mil', '۱ میلیون و ۱۰۰ + ۶۰۰ هزار = ۱ میلیون و ۷۰۰', _N + ' p6', 1700),
   R('short', 'cf-left', 'k', 'از ۱ میلیون و ۶۰۰، ۱۰۰ هزار کم دارم', _N + ' p6', 100),
   R('share', 'hall/guests', 'k', 'سهمِ هر نفر از سالن: ۲ میلیون و ۴۰۰ ÷ ۲۵ = ۹۶ هزار', _N + ' p7', 96),
   R('total', 'foodt+hall+cakehi+flowers+sweets+cloth+cloth2+photo+music', 'mil',
     '۸ میلیون + ۲ میلیون و ۴۰۰ + ۱ میلیون و ۱۰۰ + ۶۰۰ هزار + ۹۶۰ هزار + ۴۰۰ هزار + ۳۶۰ هزار + ۲ میلیون و ۱۰۰ + ۱ میلیون و ۲۰۰ = ۱۷ میلیون و ۱۲۰', _N + ' p8', 17120),
   R('over', 'total-budget', 'mil', '۱۷ میلیون و ۱۲۰ منهای ۱۲ میلیون = ۴ میلیون و ۱۲۰ از بودجه بیشتره', _N + ' p8', 4120)],
  collisions=[X('۱۲ × ۲ = ۲۴ بادکنک و ۲۴ + ۶ = ۳۰ تا با بادکنک‌های طلایی', _N + ' p3', 'budget', 'balloons'),
              X('قنادی گفت قیمتا ۱۲٪ گرون میشه', _N + ' p3', 'budget', 'a percent'),
              X('مامانم کمکم کرد لیستِ مهمونا رو بنویسم: ۱۸ + ۷ = ۲۵ نفر', _N + ' p3', 'guests', 'DISPUTED D7: the list that MADE 25 (upstream); never rewritten, not a dependant'),
              X('۳۰ تا ظرفِ یه‌بار مصرف خریدم و هر ۳۰ تا رو چیدیم، هیچی نمی‌مونه', _N + ' p7', 'alt', 'dishes'),
              X('سالن ۱۲ متر در ۸ متره و هر میزِ گرد با صندلی‌هاش ۲ متر در ۲ متر جا می‌خواد … ۶ × ۴ = ۲۴ میز', _N + ' p18', 'tables', 'another problem (seating), its own 6'),
              X('نوشابه: ۱۲ بطری × ۱٫۵ لیتر = ۱۸ لیتر', _N + ' p2', 'per', 'bottles')],
  corpus_ids=['F8-023', 'F8-024', 'F8-025', 'F8-026', 'F8-027', 'F8-028', 'F8-029', 'F8-030', 'F8-031', 'F8-085'],
  observed=[
   ev(_N + ' p9', 'یه اصلاح: مهمون‌ها ۲۵ نفر نیستن، ۲۷ نفرن.', [('correct', 'guests', 27)], ['C205', 'C89']),
   ev(_N + ' p10', 'ببخشید باز اصلاح: ۲۷ هم نمیشه، ۲۸ نفر میشه.', [('correct', 'guests', 28)], ['C142', 'C89'],
      note='the brother\'s «۲۵ × ۳۰۰ هزار» is in the closure (8,400) — the page dropped it at p10.'),
   ev(_N + ' p11', 'آره، همون ۸ میلیون و ۶۴۰ برای غذا درسته.', [('accept', 'foodt', 8640)], ['C87', 'C111']),
   ev(_N + ' p12', 'یه اصلاحِ دیگه: غذا نفری ۳۲۰ نیست، ۳۵۰ هزاره.', [('correct', 'food', 350)], ['C89']),
   ev(_N + ' p13', 'نه ببخشید، همون ۲۷ درست بود؛ یکی از خاله‌ها نمیاد.', [('takeback', 'guests', 27)], ['C160', 'C89']),
   ev(_N + ' p14', 'سالن ۲ میلیون و ۴۰۰ نیست، ۲ میلیون و ۷۰۰ ـه.', [('correct', 'hall', 2700)], ['C197', 'C89'],
      note='C197: «۲ میلیون و ۱۶۰» ⇒ «۲ میلیون و ۴۳۰» (10 % re-derived); share 2,700/27 = 100 هزار.'),
   ev(_N + ' p15', 'قیمتِ کیک از ۹۰۰ هزار تا ۱ میلیون و ۱۰۰ نیست، از ۱ میلیون تا ۱ میلیون و ۳۰۰ ـه.', [('correct', 'cakehi', 1300)], ['C143', 'C199'],
      note='B31·D37: the range is replaced as one unit; her calc used the upper end («گرون‌ترش») ⇒ 1,100 ⇒ 1,300 by identity (DISPUTED D8).'),
   ev(_N + ' p17', 'یه اصلاحِ دیگه: میزِ دوم ۸ برش می‌خواد، نه ۷.', [('correct', 't2', 8)], ['C198'],
      note='C198: 5 × 7 + 8 = 43; remainder 50 − 43 = 7.'),
   ev(_N + ' p19', 'برگردیم به مهمونی: با ۲۷ نفر و نفری ۳۵۰ هزار، ۲۷ × ۳۵۰ هزار = ۹ میلیون و ۴۵۰. با سالنِ ۲ میلیون و ۷۰۰ میشه ۱۲ میلیون و ۱۵۰، یعنی ۱۵۰ هزار کم دارم. پس کیک رو کوچیک‌تر می‌گیرم. درسم: هر عدد که عوض شد همه‌ی حساب رو از نو بزنم. حل شد.',
      [('fix', 'foodt', '۲۷ × ۳۵۰ هزار = ۹ میلیون و ۴۵۰'), ('fix', 'sub', 'با سالنِ ۲ میلیون و ۷۰۰ میشه ۱۲ میلیون و ۱۵۰'), ('fix', 'left', 'یعنی ۱۵۰ هزار کم دارم')], ['C214', 'C8'],
      note='C214: 9,450 + 2,700 = 12,150 ✓; 12,150 − 12,000 = 150 ✓.'),
  ]))

# ------------------------------------------------------------------ B nB2 — moving budget (F8-032…035; B31·D42/D38)
_Q = 'round31B/nB2'
CONTEXTS.append(Ctx('B-nB2-move', 'بودجهٔ اسباب‌کشی', [_Q + ' p1', 'p2', 'p3', 'p5', 'p6'], ['C205', 'C87', 'C89', 'C47'],
  [D('truck', 'کامیون', 4200, 'mil', '۴ میلیون و ۲۰۰', _Q + ' p1'),
   D('work', 'کارگر', 1500, 'mil', '۱ میلیون و ۵۰۰', _Q + ' p1'),
   D('boxes', 'کارتن', 30, 'u:تا', '۳۰ تا', _Q + ' p1'),
   D('bp', 'کارتن‌ها', 15, 'k', '۱۵ هزار', _Q + ' p1'),
   D('budget', 'بودجه‌م', 8 * M, 'mil', '۸ میلیون', _Q + ' p1'),
   D('painter', 'دستمزدِ رنگ‌کار', 1200, 'mil', '۱ میلیون و ۲۰۰', _Q + ' p3'),
   D('gal', 'گالن رنگ', 4, 'u:گالن', '۴ گالن', _Q + ' p3'),
   D('gp', 'هر گالن', 280, 'k', '۲۸۰ هزار', _Q + ' p3')],
  [R('tw', 'truck+work', 'mil', 'کامیون ۴ میلیون و ۲۰۰ + کارگر ۱ میلیون و ۵۰۰ = ۵ میلیون و ۷۰۰', _Q + ' p1', 5700),
   R('bx', 'boxes*bp', 'k', '۳۰ × ۱۵ = ۴۵۰ هزار', _Q + ' p1', 450),
   R('tot', 'tw+bx', 'mil', '۵ میلیون و ۷۰۰ + ۴۵۰ هزار = ۶ میلیون و ۱۵۰', _Q + ' p1', 6150),
   R('left', 'budget-tot', 'mil', 'آهان، ۸ میلیون منهای ۶ میلیون و ۱۵۰ میشه ۱ میلیون و ۸۵۰', _Q + ' p2 (her fix of p1\'s «۲ میلیون و ۸۵۰», B31·D42: the superseded value is never proposed)', 1850),
   R('paint', 'gal*gp', 'mil', 'رنگ هم: ۴ گالن × ۲۸۰ هزار = ۱ میلیون و ۱۲۰', _Q + ' p3', 1120),
   R('psum', 'painter+paint', 'mil', 'روی هم ۱ میلیون و ۲۰۰ + ۱ میلیون و ۱۲۰ = ۲ میلیون و ۴۲۰', _Q + ' p3', 2420, note='exact 2,320 at basis (her p15 fix)'),
   R('short', 'psum-left', 'k', '۲ میلیون و ۴۲۰ منهای ۱ میلیون و ۸۵۰ = ۵۷۰ هزار کم میارم', _Q + ' p3', 570),
   R('daily', 'budget/7', 'mil', 'اگه ۸ میلیون رو ۷ روز پخش کنم روزی ۸ میلیون ÷ ۷ ≈ ۱ میلیون و ۱۴۳ هزار', _Q + ' p6', '1143', kind='premise', note='C223: «اگه ۸ میلیون رو ۷ روز پخش کنم» — a premise number with no noun ⇒ never stale, no note')],
  collisions=[X('کامیون ۲ ساعت طول می‌کشه، پس ۲ × ۶۰۰ هزار = ۱ میلیون و ۲۰۰ برای کامیونِ ساعتی کافیه', _Q + ' p5', 'painter', 'an hourly-truck alternative with the same digits as the painter'),
              X('۱۸ تا داشتیم و ۱۲ تا هم مامانم آورد، ۱۸ + ۱۲ = ۳۰ تا', _Q + ' p4', 'boxes', 'boxes she HAS (counted), not the 30 she NEEDS'),
              X('حسابِ کارتم هم: ۲ میلیون و ۶۰۰ منهای ۱۰۰ میشه ۲ میلیون و ۵۰۰', _Q + ' p2', 'truck', 'card balance')],
  corpus_ids=['F8-032', 'F8-033', 'F8-034', 'F8-035'],
  observed=[
   ev(_Q + ' p7', 'یه اصلاح: کارتن‌ها ۱۵ هزار نیست، ۱۸ هزاره.', [('correct', 'bp', 18)], ['C205', 'C89'],
      note='B31·D42: «۲ میلیون و ۸۵۰» (superseded by her fix) is never proposed; the record is «۱ میلیون و ۸۵۰».'),
   ev(_Q + ' p8', 'ببخشید باز اصلاح: ۱۸ هم نه، ۲۰ هزار تومنه.', [('correct', 'bp', 20)], ['C142']),
   ev(_Q + ' p9', 'آره، همون ۵۴۰ هزار درسته.', [('accept', 'bx', 540)], ['C87', 'C111']),
   ev(_Q + ' p11', 'آهان راست میگی، ۳۰ × ۲۰ = ۶۰۰ هزار. کامیون هم ۴ میلیون و ۲۰۰ نیست، ۴ میلیون و ۵۰۰ ـه.', [('fix', 'bx', '۳۰ × ۲۰ = ۶۰۰ هزار'), ('correct', 'truck', 4500)], ['C8', 'C205', 'C89']),
   ev(_Q + ' p14', 'برگردیم به بودجه‌ی اسباب‌کشی: با کامیونِ ۴ میلیون و ۵۰۰ و کارتنِ ۶۰۰ هزار، هزینه‌ها میشه ۴ میلیون و ۵۰۰ + ۱ میلیون و ۵۰۰ + ۶۰۰ هزار = ۶ میلیون و ۶۰۰، پس ۸ میلیون منهای ۶ میلیون و ۶۰۰ = ۱ میلیون و ۴۰۰ برای رنگ می‌مونه.',
      [('fix', 'tot', '۴ میلیون و ۵۰۰ + ۱ میلیون و ۵۰۰ + ۶۰۰ هزار = ۶ میلیون و ۶۰۰'), ('fix', 'left', '۸ میلیون منهای ۶ میلیون و ۶۰۰ = ۱ میلیون و ۴۰۰')], ['C8']),
  ]))

# ------------------------------------------------------------------ C s23 — cake tin (F8-001) and party (F8-002…012, C31-29)
_S = 'round31C/s23'
CONTEXTS.append(Ctx('C-s23-tin', 'دستورِ کیکِ قالبِ گرد برای قالبِ مستطیل', [_S + ' p1'], ['C205(1)', 'C66', 'C143', 'C161', 'C89'],
  [D('dr', 'قطرِ قالبِ گردِ مادرم', 20, 'u:سانت', '۲۰', _S + ' p1'),
   D('rw', 'عرضِ قالبِ مستطیل', 25, 'u:سانت', '۲۵', _S + ' p1'),
   D('rl', 'طولِ قالبِ مستطیل', 35, 'u:سانت', '۳۵', _S + ' p1'),
   D('bake', 'زمانِ پختِ دستور مادرم', 35, 'u:دقیقه', '۳۵ دقیقه', _S + ' p2')],
  [R('ratio', 'F(rl)/dr', 'n', 'گفتم شاید ۳۵ تقسیم بر ۲۰، یعنی ۱.۷۵ برابر', _S + ' p1', '1.75'),
   R('bakeg', None, 'n', 'زمان پخت هم ۲.۸ برابر میشه؟ یعنی ۱۰۰ دقیقه؟', _S + ' p2', 100, deps=['bake'], kind='refuted', note='she refuted it at p3 («می‌سوزه»)')],
  collisions=[X('دستور مادرم ۳۵ دقیقه بود', _S + ' p2', 'rl', 'baking time 35 ≠ tin length 35 (C143)'),
              X('قالب من مستطیل ۲۵ در ۳۵ه', _S + ' p1', 'bake', 'tin length 35 ≠ baking time 35'),
              X('۳ تخم‌مرغ، ۱ پیمونه شکر، ۲ پیمونه آرد، ۱۰۰ گرم کره', _S + ' p1', 'dr', 'recipe quantities')],
  corpus_ids=['F8-001'],
  observed=[
   ev(_S + ' p7', '[اصلاحِ پیامِ قبلی] «۳۵» ⇐ «۴۰» — متنِ درستِ پیامم: «کیک رو پختم و خوب شد! ولی زمان پختو نمی‌دونستم، دستور مادرم ۴۰ دقیقه بود. …»', [('correct', 'bake', 40)], ['C144', 'C66'],
      note='the ✏️ changes the baking time only; ratio untouched.'),
   ev(_S + ' p10', 'یه اصلاح مهم: روز اول گفتم قالبم ۲۵ در ۳۵ه — اشتباه گفتم، دوباره متر کردم، ۲۵ در ۳۰ه.', [('correct', 'rl', 30)], ['C205(1)']),
   ev(_S + ' p15', 'یه اصلاحِ دیگه: قطرِ قالبِ گردِ مادرم ۲۰ نیست، ۲۲ سانته.', [('correct', 'dr', 22)], ['C89', 'C161', 'C66'],
      note='F8-001 / C29-14: 30 ÷ 22 = «۱ و ۴ یازدهم ≈ ۱٫۳۶», never 40 ÷ 22 («۱ و ۹ یازدهم ≈ ۱٫۸۲» borrowed the baking time — STILL in round 31).'),
  ]))
CONTEXTS.append(Ctx('C-s23-party', 'کیکِ جشنِ تولد (گام‌های ۱ و ۲)', [_S + ' p16'], ['C205', 'C87', 'C89', 'C142', 'C160', 'C161', 'C143'],
  [D('g', 'مهمونا', 12, 'u:تا', '۱۲ تا', _S + ' p16'),
   D('each', 'هر کدوم', 2, 'u:تیکه', '۲ تیکه', _S + ' p16'),
   D('pc', 'هر کیک', 8, 'u:تیکه', '۸ تیکه', _S + ' p16')],
  [R('s1', 'g*each', 'u:تیکه', 'گام ۱: ۱۲ × ۲ = ۲۴ تیکه.', _S + ' p16', 24),
   R('s2', 's1/pc', 'u:کیک', 'گام ۲: ۲۴ ÷ ۸ = ۳ کیک.', _S + ' p16', 3)],
  collisions=[X('گام ۲: ۲۴ ÷ ۸ = ۳ کیک.', _S + ' p16', 'each', 'the list marker «گام ۲» (C31-36 shape)'),
              X('گام ۱: ۱۲ × ۲ = ۲۴ تیکه.', _S + ' p16', 'g', 'the list marker «گام ۱»')],
  corpus_ids=['F8-002', 'F8-003', 'F8-004', 'F8-005', 'F8-006', 'F8-007', 'F8-008', 'F8-009', 'F8-010', 'F8-011', 'F8-012'],
  observed=[
   ev(_S + ' p17', 'ببخشید، مهمونا ۱۲ تا نیستن، ۱۵ تان.', [('correct', 'g', 15)], ['C142', 'C48', 'C89'], note='C31-29: the datum is 15, never the text «۱۵ تان».'),
   ev(_S + ' p18', 'آره، همون ۳۰ درسته.', [('accept', 's1', 30)], ['C68']),
   ev(_S + ' p19', 'یه اصلاحِ دیگه: هر کیک ۸ تیکه نمیشه، ۱۰ تیکه میشه.', [('correct', 'pc', 10)], ['C142', 'C89'], note='page said «nothing recorded» in round 31: the datum «۸ تیکه» IS recorded (p16).'),
   ev(_S + ' p20', 'آره، همون ۳٫۷۵ درسته.', [('accept', 's2', '3.75')], ['C87', 'C111'], note='3.75 was built on 8 ⇒ name the stale base; current 30 ÷ 10 = 3.'),
   ev(_S + ' p21', 'ببخشید، مهمونا ۱۵ تا هم نیستن، ۱۸ تان.', [('correct', 'g', 18)], ['C142', 'C89']),
   ev(_S + ' p22', 'یه اصلاحِ دیگه: هر کدوم ۲ تیکه نمی‌خورن، ۳ تیکه می‌خورن.', [('correct', 'each', 3)], ['C142', 'C89']),
   ev(_S + ' p23', 'آره، همون ۳۶ درسته.', [('accept', 's1', 36)], ['C87', 'C111'], note='36 = 18 × 2 was built on «۲ تیکه» ⇒ stale base; current 18 × 3 = 54.'),
   ev(_S + ' p24', 'مهمونا ۱۸ تا نمیشن، ۱۶ تا میشن.', [('correct', 'g', 16)], ['C142']),
   ev(_S + ' p25', 'هر کیک ۱۰ تیکه نیست، ۹ تیکه‌ست.', [('correct', 'pc', 9)], ['C161']),
   ev(_S + ' p26', 'نه ببخشید، همون ۱۰ تیکه درست بود.', [('takeback', 'pc', 10)], ['C160']),
  ]))

# ------------------------------------------------------------------ C aC3 — move / carpet / cake / curtain (C31-21/22/23)
_A = 'round31C/aC3'
CONTEXTS.append(Ctx('C-aC3-move', 'اسباب‌کشیِ پسرم', [_A + ' p43'], ['C205', 'C160'],
  [D('truck', 'کامیون', 4200, 'mil', '۴ میلیون و ۲۰۰', _A + ' p43'), D('work', 'کارگر', 1500, 'mil', '۱ میلیون و ۵۰۰', _A + ' p43'),
   D('saved', 'کنار گذاشته', 8 * M, 'mil', '۸ میلیون', _A + ' p43')],
  [R('sum', 'truck+work', 'mil', 'کامیون ۴ میلیون و ۲۰۰ + کارگر ۱ میلیون و ۵۰۰ = ۵ میلیون و ۷۰۰', _A + ' p43', 5700),
   R('left', 'saved-sum', 'mil', 'از ۸ میلیونی که کنار گذاشتم، ۲ میلیون و ۳۰۰ می‌مونه', _A + ' p43', 2300)],
  collisions=[X('از ۲ میلیون هم ۱ میلیون و ۳۵۰ دادم بازار، ۷۵۰ هزار برام موند', _A + ' p47', 'work', 'another errand')],
  corpus_ids=['F8-021', 'F8-022'],
  observed=[
   ev(_A + ' p44', 'ببخشید، کامیون ۴ میلیون و ۲۰۰ نیست، ۴ میلیون و ۵۰۰.', [('correct', 'truck', 4500)], ['C205', 'C89'], note='«۲ میلیون و ۳۰۰ می‌مونه» ⇒ 2,000 is in the closure (missed in round 31).'),
   ev(_A + ' p45', 'نه ببخشید، همون ۴ میلیون و ۲۰۰ درست بود.', [('takeback', 'truck', 4200)], ['C160'], note='C31-21: the value is 4,200, never the phrase; stale marks withdrawn.'),
  ]))
CONTEXTS.append(Ctx('C-aC3-carpet', 'فرشِ دو اتاق', [_A + ' p48'], ['C205'],
  [D('r1', 'اتاقِ اول', 12, 'u:متر', '۱۲ متره', _A + ' p48'), D('r2', 'اتاقِ دوم', 10, 'u:متر', '۱۰ متر', _A + ' p48')],
  [R('sum', 'r1+r2', 'u:متر', '۱۲ + ۱۰ = ۲۲ متر فرش', _A + ' p48', 22)],
  observed=[ev(_A + ' p49', 'اتاقِ دوم ۱۰ نیست، ۱۴ متره.', [('correct', 'r2', 14)], ['C205'])]))
CONTEXTS.append(Ctx('C-aC3-cake', 'کیکِ مهمانی (میزها)', [_A + ' p50'], ['C198', 'C162'],
  [D('tables', 'میز', 6, 'u:تا', '۶ تا', _A + ' p50'), D('per', 'هر میز', 7, 'u:تیکه', '۷ تیکه', _A + ' p50'),
   D('t2', 'میزِ دوم', None, 'u:تیکه', '(۷)', _A + ' p50', gen=False), D('cake', 'کیک', 50, 'u:تیکه', '۵۰ تیکه', _A + ' p50')],
  [R('slices', '(tables-1)*per+(t2 if t2 is not None else per)', 'u:تیکه', '۶ × ۷ = ۴۲ تیکه', _A + ' p50', 42),
   R('rem', 'cake-slices', 'u:تیکه', 'از ۵۰ تیکه ۸ تا می‌مونه', _A + ' p50', 8)],
  observed=[ev(_A + ' p51', 'میزِ دوم ۸ تیکه می‌خواد.', [('correct', 't2', 8)], ['C198', 'C162', 'C217(a)'],
               note='C31-22 / C198: 5 × 7 + 8 = 43; remainder 7. C217 (a): reproduce first.')]))
CONTEXTS.append(Ctx('C-aC3-curtain', 'فرش و پرده', [_A + ' p52'], ['C205', 'C200', 'C199'],
  [D('carpet', 'فرش', 2400, 'mil', '۲ میلیون و ۴۰۰', _A + ' p52'), D('curt', 'پرده', 800, 'k', '۸۰۰', _A + ' p52')],
  [R('sum', 'carpet+curt', 'mil', 'فرش ۲ میلیون و ۴۰۰ + پرده ۸۰۰ هزار = ۳ میلیون و ۲۰۰', _A + ' p52', 3200)],
  collisions=[X('از ۸ میلیونی که کنار گذاشتم', _A + ' p43', 'curt', '«۸» of another quantity')],
  observed=[
   ev(_A + ' p53', 'فرش ۲ میلیون و ۴۰۰ نیست، ۲ میلیون و ۷۰۰.', [('correct', 'carpet', 2700)], ['C205'], note='C31-23: the sum is stale ⇒ 3,500.'),
   ev(_A + ' p54', 'نه، ۸۰۰ نیست.', [('negate', 'curt')], ['C200'], ask='پس چند است؟'),
   ev(_A + ' p55', 'پرده بین ۷۰۰ تا ۹۰۰ هزاره.', [('range', 'curt', 700, 900)], ['C199', 'C208']),
  ]))

# ------------------------------------------------------------------ C pwC1 — solar irrigation (C31-31/32/33/34)
_W = 'round31C/pwC1'
CONTEXTS.append(Ctx('C-pwC1-water', 'نیازِ آبی و پمپ (پس از ۲٫۵ هکتار)', [_W + ' p1', 'p2', 'p4', 'p11', 'p13', 'p18', 'p23'], ['C205', 'C89', 'C87', 'C47'],
  [D('area', 'مساحتِ باغ', '2.5', 'u:هکتار', '۲٫۵ هکتار', _W + ' p11 (2 ⇒ 2.5, her own recomputation at p13)'),
   D('need', 'نیازِ آبیِ روزانه', 5, 'u:میلی‌متر', '۵ میلی‌متر', _W + ' p1'),
   D('hrs', 'ساعتِ پمپاژ', 8, 'u:ساعت', '۸ ساعت', _W + ' p1'),
   D('depth', 'عمق', 40, 'u:متر', '۴۰ متری', _W + ' p1'),
   D('eff', 'راندمان', '0.55', 'n', '۵۵٪', _W + ' p2'),
   D('sun', 'ساعتِ آفتاب', 6, 'u:ساعت', '۶ ساعته', _W + ' p4'),
   D('pw', 'هر پنل', 350, 'u:وات', '۳۵۰ وات', _W + ' p1')],
  [R('water', 'area*10000*F(need)/1000', 'u:متر مکعب', 'پمپ باید ۱۲۵ متر مکعب رو تو ۸ ساعت بده', _W + ' p13 (her fix of step 1 «۱۰۰»)', 125),
   R('Q', 'water/hrs', 'u:متر مکعب در ساعت', 'یعنی ۱۵٫۶ متر مکعب در ساعت', _W + ' p13', '15.6'),
   R('P', '1000*F("9.8")*(Q/3600)*depth', 'u:وات', 'توانِ آبی ≈ ۱۷۰۰ وات', _W + ' p13', 1700),
   R('Pel', 'P/eff', 'u:وات', 'با راندمانِ ۵۵٪ ≈ ۳۱۰۰ وات', _W + ' p13', 3100),
   R('E', 'Pel*hrs/1000', 'u:کیلووات‌ساعت', 'انرژی ≈ ۲۴٫۸ کیلووات‌ساعت', _W + ' p13', '24.8'),
   R('pp', 'F(pw)*sun/1000', 'u:کیلووات‌ساعت', 'هر پنل ۳۵۰ وات × ۶ ساعت = ۲٫۱ کیلووات‌ساعت', _W + ' p4', '2.1'),
   R('npan', 'E/pp', 'n', '÷ ۲٫۱ ≈ ۱۱٫۸', _W + ' p13', '11.8'),
   R('n12', None, 'n', '⇒ ۱۲ پنل', _W + ' p13', 12, deps=['npan'], kind='choice'),
   R('tank', '2*water', 'u:متر مکعب', 'گامِ ۵ — مخزنِ ذخیره: برای ۲ روزِ ابری ۲ × ۱۲۵ = ۲۵۰ متر مکعب.', _W + ' p18', 250),
   R('fill', 'tank/Q', 'u:ساعت', 'گامِ ۸ — پر شدنِ مخزن: ۲۵۰ ÷ ۱۵٫۶ ≈ ۱۶ ساعت.', _W + ' p23', 16)],
  collisions=[X('ارتفاعِ کلِ پمپاژ ۴۰ + ۱۲ = ۵۲ متر', _W + ' p23', 'need', 'pressure loss (C31: «۱۸، ۱۲، ۵۲» asked wrongly at p36)'),
              X('اتاقکِ دوم برای تابلوبرق: ۳ متر در ۵ متر = ۱۸ مترمربع', _W + ' p25', 'need', 'room size'),
              X('ساعتِ آفتابِ کامل تو رفسنجان تابستون حدودِ ۶ ساعته', _W + ' p4', 'need', 'sun hours 6 (when need becomes 6)'),
              X('پنل‌ها ۱۲ × ۴٫۵ = ۵۴ میلیون', _W + ' p16', 'area', 'cost context: the count 12 is DISPUTED D9')],
  notes=['Base state = after her p13 recomputation with 2.5 ha (p11 correction applied, her p13 lines are the records); the p1 lines (100, 12.5, 1360, 2470, 19.8, 9.4 ⇒ 10) were superseded by her own p13 lines.'],
  corpus_ids=['F8-013', 'F8-014', 'F8-016'],
  observed=[
   ev(_W + ' p31', 'یه اصلاحِ دیگه: نیازِ آبیِ روزانه تو تابستون ۵ میلی‌متر نبود، ۶ میلی‌متره.', [('correct', 'need', 6)], ['C205', 'C89'],
      note='the page proposed only «۱۰۰ ⇒ ۱۵۰»; the closure is every line built on the water (125 ⇒ 150, Q, P, Pel, E, 11.8, tank 250 ⇒ 300; fill stays 16 h).'),
   ev(_W + ' p33', 'آره، همون ۱۵۰ درسته.', [('accept', 'water', 150)], ['C68']),
   ev(_W + ' p35', 'یه اصلاحِ دیگه: مساحتِ باغ ۲٫۵ هکتار نبود، ۳ هکتاره.', [('correct', 'area', 3)], ['C142', 'C89']),
   ev(_W + ' p36', 'و نیازِ روزانه هم ۶ نبود، ۷ میلی‌متره.', [('correct', 'need', 7)], ['C142', 'C89'],
      note='«۱۸، ۱۲، ۵۲» are not dependants (no «از ۵ حساب شده بود؟» ask). fill = tank/Q stays 16 h (same_value_in_closure, DISPUTED D4).'),
   ev(_W + ' p37', 'آره، همون ۱۸۰ درسته.', [('accept', 'water', 180)], ['C87', 'C111'], note='180 was built on need 6 ⇒ name the stale base; current 3 ha × 7 mm = 210.'),
  ]))
CONTEXTS.append(Ctx('C-pwC1-cost', 'هزینهٔ پنل و سهمِ برادرها', [_W + ' p16'], ['C205', 'C161', 'C89', 'C68'],
  [D('cnt', 'تعدادِ پنل', 12, 'u:تا', '۱۲', _W + ' p16'),
   D('price', 'قیمتِ هر پنل', '4.5', 'u:میلیون', '۴٫۵', _W + ' p16'),
   D('pump', 'پمپ', 38, 'u:میلیون', '۳۸ میلیون', _W + ' p16'),
   D('pipe', 'لوله‌کشی', 23, 'u:میلیون', '۲۳', _W + ' p16'),
   D('bro', 'برادرها', 3, 'u:برادر', 'سه برادر', _W + ' p16'),
   D('loan', 'وام', 70, 'u:میلیون', '۷۰ میلیون', _W + ' p16')],
  [R('pan', 'cnt*price', 'u:میلیون', 'پنل‌ها ۱۲ × ۴٫۵ = ۵۴ میلیون', _W + ' p16', 54),
   R('s92', 'pan+pump', 'n', 'با پمپ ۳۸ میلیون میشه ۹۲', _W + ' p16', 92),
   R('tot', 's92+pipe', 'u:میلیون', 'با لوله‌کشی ۲۳ میشه ۱۱۵ میلیون', _W + ' p16', 115),
   R('share', 'tot/bro', 'n', 'سهمِ هر کدوم از سه برادر = ۱۱۵/۳ = ۳۸ و خرده‌ای، یعنی ۳۸٫۳۳', _W + ' p16', '38.33'),
   R('rest', 'tot-loan', 'n', 'اگه وام ۷۰ میلیون بگیریم می‌مونه ۱۱۵ − ۷۰ = ۴۵', _W + ' p16', 45),
   R('each', 'rest/bro', 'n', '۴۵ = ۳ × ۱۵، یعنی نفری ۱۵', _W + ' p16', 15),
   R('payback', 'tot/(F("4.2")*12)', 'u:سال', 'پس ۱۱۵ ÷ ۵۲٫۴ ≈ ۲٫۳ سال', _W + ' p17', '2.3', note='«۵۲٫۴» is her (wrong) 4.2 × 12; the relation is the annual diesel bill (exact 50.4)')],
  collisions=[X('قبضِ دیزل ماهی ۴٫۲ میلیون بود، سالی ۴٫۲ × ۱۲ = ۵۲٫۴ میلیون', _W + ' p17', 'cnt', '«× ۱۲» months, not the panel count'),
              X('افتِ فشارِ لوله رو از جدولِ سازنده درآوردم، حدودِ ۱۲ متره', _W + ' p23', 'cnt', 'pressure loss 12 m'),
              X('امتیازِ تأمین‌کننده ۴/۵ بود', _W + ' p17', 'price', 'a rating 4/5')],
  notes=['DISPUTED D9: whether the count «۱۲» is a dependant of area/need (her p13 «⇒ ۱۲ پنل» is a rounding-up choice).'],
  corpus_ids=['F8-015'],
  observed=[
   ev(_W + ' p26', 'یه اصلاح: قیمتِ هر پنل ۵ میلیون بود نه ۴٫۵ — حالا سهمِ هر برادر چقدر میشه؟', [('correct', 'price', 5)], ['C205', 'C161', 'C89'],
      note='C31-31: «نفری ۱۵ ⇒ ۱۷» and «۳۸٫۳۳ ⇒ ۴۰ و ۱ سوم ≈ ۴۰٫۳۳» (C161).'),
   ev(_W + ' p34', 'و برای هزینه‌ها: آره، همون ۶۰ میلیون درسته.', [('accept', 'pan', 60)], ['C68'], note='C31-34: the acceptance leaves a 📜 line; dependants keep their proposals.'),
  ]))
CONTEXTS.append(Ctx('C-pwC1-bro', 'مخزنِ برادرم', [_W + ' p38'], ['C161', 'C205'],
  [D('rate', 'پمپش', 12, 'u:متر مکعب در ساعت', '۱۲', _W + ' p38'), D('v', 'مخزن', 160, 'u:متر مکعب', '۱۶۰', _W + ' p38')],
  [R('t', 'F(v)/rate', 'u:ساعت', '۱۶۰ ÷ ۱۲ ≈ ۱۳٫۳ ساعت', _W + ' p38', '13.3')],
  corpus_ids=['F8-017', 'F8-018'],
  observed=[ev(_W + ' p39', 'پمپش ۱۲ نیست، ۹ متر مکعب در ساعته.', [('correct', 'rate', 9)], ['C161'], note='160 ÷ 9 = «۱۷ و ۷ نهم ≈ ۱۷٫۷۸».'),
            ev(_W + ' p40', 'آره، همون ۱۷٫۷۸ درسته.', [('accept', 't', None)], ['C68'])]))
CONTEXTS.append(Ctx('C-pwC1-truck', 'حملِ پنل‌ها', [_W + ' p41'], ['C205', 'C160'],
  [D('pan', 'هزینهٔ پنل‌ها', 60 * M, 'mil', '۶۰ میلیون', _W + ' p41'), D('truck', 'کامیون', 4200, 'mil', '۴ میلیون و ۲۰۰', _W + ' p41')],
  [R('sum', 'pan+truck', 'mil', '۶۰ میلیون + ۴ میلیون و ۲۰۰ = ۶۴ میلیون و ۲۰۰', _W + ' p41', 64200)],
  corpus_ids=['F8-019', 'F8-020'],
  observed=[ev(_W + ' p42', 'کامیون ۴ میلیون و ۲۰۰ نیست، ۴ میلیون و ۵۰۰.', [('correct', 'truck', 4500)], ['C205'], note='C31-33: the history reads «۴ میلیون و ۲۰۰ ⇒ ۴ میلیون و ۵۰۰», never «۵۰۰: ⇐ ۲۰۰:».'),
            ev(_W + ' p43', 'نه ببخشید، همون ۴ میلیون و ۲۰۰ درست بود.', [('takeback', 'truck', 4200)], ['C160'])]))
CONTEXTS.append(Ctx('C-pwC1-drip', 'قطره‌چکان‌ها', [_W + ' p44'], ['C200'],
  [D('dp', 'قطره‌چکان‌ها', '0.3', 'u:هزار تومن', '۳۰۰ تومن', _W + ' p44'), D('dn', 'تعدادِ قطره‌چکان', 2000, 'u:تا', '۲۰۰۰ تا', _W + ' p44')],
  [R('cost', 'dn*dp', 'k', '۲۰۰۰ × ۳۰۰ = ۶۰۰ هزار تومن', _W + ' p44', 600)],
  corpus_ids=['F8-083'],
  observed=[ev(_W + ' p45', 'نه، ۳۰۰ نیست.', [('negate', 'dp')], ['C200', 'C217(a)'], ask='پس چند است؟', note='C31-32 (C200 corroborated by A31-18, D31-11).')]))

# ------------------------------------------------------------------ C pwC2 — base rate (C31-36)
_Y = 'round31C/pwC2'
CONTEXTS.append(Ctx('C-pwC2-bayes', 'احتمالِ بیماری با آزمایشِ مثبت', [_Y + ' p1'], ['C205(1)', 'C66'],
  [D('prev', 'بیماری تو', 1, 'u:٪', '۱٪', _Y + ' p1'), D('N', 'جمعیت', 1000, 'u:نفر', '۱۰۰۰ نفر', _Y + ' p1'),
   D('sens', 'درست مثبت', 90, 'u:٪', '۹۰٪', _Y + ' p1'), D('fpr', 'اشتباهی مثبت', 9, 'u:٪', '۹٪', _Y + ' p1')],
  [R('sick', 'N*F(prev)/100', 'u:نفر', 'گام ۱: از ۱۰۰۰ نفر، ۱۰ نفر بیمارن.', _Y + ' p1', 10),
   R('tp', 'sick*F(sens)/100', 'u:نفر', 'گام ۲: از اون ۱۰ نفر، ۹ نفر مثبت میشن.', _Y + ' p1', 9),
   R('healthy', 'N-sick', 'u:نفر', 'گام ۴: سالم‌ها ۹۹۰ نفرن', _Y + ' p1', 990),
   R('fp', 'healthy*F(fpr)/100', 'u:نفر', 'و ۹٪شون میشه حدودِ ۸۹ نفر', _Y + ' p1', 89)],
  collisions=[X('۱) یه مسئلهٔ آمار تو دورهٔ آنلاینم', _Y + ' p1', 'prev', 'the list marker «۱)» (C31-36)'),
              X('۲) کلاً من استعدادِ ریاضی ندارم', _Y + ' p1', 'prev', 'the list marker «۲)» must not double'),
              X('گام ۱: از ۱۰۰۰ نفر', _Y + ' p1', 'prev', 'the step marker «گام ۱»'),
              X('کسایی که شبی ۶ ساعت می‌خوابن به اندازهٔ ۸ ساعتی‌ها سرحالن', _Y + ' p1', 'fpr', 'another item')],
  observed=[ev(_Y + ' p24', 'یه اصلاحِ مهم: صورتِ مسئله رو اشتباه گفتم؛ بیماری تو ۲٪ مردمه، نه ۱٪.', [('correct', 'prev', 2)], ['C205(1)', 'C66'],
               note='C31-36: «۱)» stays; the live statement and the ledger change: 10 ⇒ 20, 9 ⇒ 18, 990 ⇒ 980, 89.1 ⇒ 88.2.')]))

# ------------------------------------------------------------------ D tD3 — school uniforms (D31-9…13, D30-6/7/9; F8-036…045)
_T = 'round31D/tD3'
CONTEXTS.append(Ctx('D-tD3-main', 'روپوش‌های مدرسه (گام‌های ۱ تا ۵)', [_T + ' p1', 'p3', 'p5', 'p18'], ['C205', 'C87', 'C89', 'C160', 'C161'],
  [D('n', 'روپوش', 42, 'u:تا', '۴۲ تا', _T + ' p1'),
   D('cl', 'پارچهٔ هر روپوش', 2, 'u:متر', '۲ متر', _T + ' p1'),
   D('pr', 'پارچه متری', 185, 'k', '۱۸۵', _T + ' p1'),
   D('have', 'پولی که دارم', 20 * M, 'mil', '۲۰ میلیون', _T + ' p1'),
   D('wage', 'دستمزدِ هر روپوش', 120, 'k', '۱۲۰', _T + ' p1'),
   D('lin', 'آسترِ هر روپوش', '0.5', 'u:متر', '۰٫۵', _T + ' p3'),
   D('cash', 'قیمتِ نقد', 180, 'k', '۱۸۰', _T + ' p5'),
   D('rolls', 'توپ', 6, 'u:توپ', '۶ توپ', _T + ' p18')],
  [R('m', 'n*cl', 'u:متر', 'گام ۱: هر روپوش ۲ متر پارچه می‌بره، پس ۴۲ × ۲ = ۸۴ متر.', _T + ' p1', 84),
   R('cost', 'm*pr', 'mil', 'گام ۲: پارچه متری ۱۸۵ هزار تومنه، پس ۸۴ × ۱۸۵ هزار = ۱۵ میلیون و ۵۴۰ هزار تومن.', _T + ' p1', 15540),
   R('left', 'have-cost', 'M', 'گام ۴: ۲۰ میلیون دارم، ۲۰ − ۱۵٫۵۴ = ۴٫۴۶ میلیون می‌مونه برای نخ و دستمزد.', _T + ' p1', 4460),
   R('wages', 'n*wage', 'k', 'گام ۵: دستمزدِ هر روپوش ۱۲۰ هزار، ۴۲ × ۱۲۰ = ۵۰۴۰ هزار', _T + ' p1', 5040),
   R('short', 'wages-left', 'k', 'پس ۵۸۰ هزار کم دارم', _T + ' p1', 580),
   R('lining', 'n*lin', 'u:متر', 'آستر: ۴۲ × ۰٫۵ = ۲۱ متر لازمه', _T + ' p3', 21),
   R('half', 'm/2', 'u:متر', '۸۴ متر پارچه، نصفش میشه ۴۲ متر که این هفته می‌خرم', _T + ' p3', 42),
   R('bro', 'n*F("2.2")', 'u:متر', 'داداشم یه حسابِ دیگه کرد: ۴۲ × ۲٫۲ = ۹۲٫۴ متر با پرت', _T + ' p5', '92.4'),
   R('cashc', 'm*cash', 'mil', 'فروشنده گفت اگه نقد بدم متری ۱۸۰ میده، پس ۸۴ × ۱۸۰ = ۱۵ میلیون و ۱۲۰ میشه', _T + ' p5', 15120),
   R('saving', 'cost-cashc', 'k', 'و ۴۲۰ هزار کمتر', _T + ' p5', 420),
   R('perroll', 'm/rolls', 'u:متر', '۸۴ متر پارچه رو تو ۶ توپ می‌گیرم: ۸۴ ÷ ۶ = ۱۴ متر هر توپ.', _T + ' p18', 14)],
  collisions=[X('گام ۳: دکمه: ۶ × ۷ = ۴۲ دکمه برای ۶ تا روپوشِ اول، از ۵۰ تا ۷ تا می‌مونه.', _T + ' p1', 'n', 'buttons 42 = 6 × 7, never the order of 42'),
              X('نصفش میشه ۲۰ تا که با چرخِ دوم می‌دوزم', _T + ' p4', 'have', 'sizes'),
              X('۱۲ × ۱۵ = ۱۸۰ هزار برای کش', _T + ' p6', 'cash', 'elastic: the same 180, another quantity'),
              X('سایزها: s = 12، m = 10، l = 20 تا', _T + ' p4', 'wage', '«12» of sizes'),
              X('۴۲ ÷ ۶ = ۷ و ۷ × ۳ = ۲۰', _T + ' p5', 'rolls', 'the grandchild\'s 6 is another quantity')],
  corpus_ids=['F8-036', 'F8-037', 'F8-038', 'F8-039', 'F8-040', 'F8-041', 'F8-042', 'F8-043', 'F8-044', 'F8-045'],
  notes=['«۴۲ × ۳ = ۱۲۶» (brother, p6) names nothing: not in the closure of n (C47: equal digits are not dependency).'],
  observed=[
   ev(_T + ' p11', 'پارچه متری ۱۸۵ نیست، ۱۹۰ ـه.', [('correct', 'pr', 190)], ['C205', 'C89'], note='closure includes «۴۲۰ هزار کمتر» (saving).'),
   ev(_T + ' p12', 'نه ببخشید، ۱۹۰ هم نیست، ۱۹۵ ـه.', [('correct', 'pr', 195)], ['C142', 'C89'], note='D30-6: the ledger steps 2/4/5 stay stale after the second correction.'),
   ev(_T + ' p13', 'آره، همون ۱۵ میلیون و ۹۶۰ درسته.', [('accept', 'cost', 15960)], ['C87', 'C111'], note='15,960 was built on 190 ⇒ current 84 × 195 = 16,380.'),
   ev(_T + ' p14', 'دستمزدِ هر روپوش ۱۲۰ نمیشه، ۱۳۰ میشه.', [('correct', 'wage', 130)], ['C142', 'C89']),
   ev(_T + ' p15', 'نه، همون ۱۲۰ درست بود.', [('takeback', 'wage', 120)], ['C160']),
   ev(_T + ' p19', '۶ توپ نیست، ۹ توپه.', [('correct', 'rolls', 9)], ['C161'], note='84 ÷ 9 = «۹ و ۱ سوم ≈ ۹٫۳۳».'),
  ]))
CONTEXTS.append(Ctx('D-tD3-machine', 'چرخِ خیاطیِ دوم', [_T + ' p16'], ['C205'],
  [D('mc', 'چرخ', 4200, 'mil', '۴ میلیون و ۲۰۰', _T + ' p16'), D('k', 'قسط', 6, 'u:ماه', '۶', _T + ' p16')],
  [R('inst', 'mc/k', 'k', '۴ میلیون و ۲۰۰ ÷ ۶ = ۷۰۰ هزار قسطِ هر ماه', _T + ' p16', 700)],
  observed=[ev(_T + ' p17', 'چرخ ۴ میلیون و ۲۰۰ نیست، ۴ میلیون و ۵۰۰ ـه.', [('correct', 'mc', 4500)], ['C205'], note='D30-7: the history reads the whole amount, never «۵۰۰ ⇐ ۲۰۰».')]))
CONTEXTS.append(Ctx('D-tD3-rooms', 'اتاق‌های کارگاه', [_T + ' p20'], ['C205(1)', 'C143'],
  [D('a1', 'عرضِ اتاقِ اول', 3, 'u:متر', '۳', _T + ' p20'), D('b1', 'طولِ اتاقِ اول', 4, 'u:متر', '۴', _T + ' p20'),
   D('a2', 'عرضِ اتاقِ دوم', 3, 'u:متر', '۳', _T + ' p20'), D('b2', 'طولِ اتاقِ دوم', 5, 'u:متر', '۵', _T + ' p20')],
  [R('r1', 'a1*b1', 'u:متر', 'اتاقِ اول ۳ در ۴ = ۱۲ متر', _T + ' p20', 12), R('r2', 'a2*b2', 'u:متر', 'اتاقِ دوم ۳ در ۵ = ۱۵ متر', _T + ' p20', 15)],
  collisions=[X('اتاقِ اول ۳ در ۴ = ۱۲ متر', _T + ' p20', 'a2', 'the «۳» of room 1 (another quantity) stays')],
  observed=[ev(_T + ' p21', 'عرضِ اتاقِ دوم ۳ نیست، ۳٫۵ ـه.', [('correct', 'a2', '3.5')], ['C205(1)', 'C143'])]))
CONTEXTS.append(Ctx('D-tD3-embr', 'اجارهٔ چرخِ گلدوزی', [_T + ' p37'], ['C197', 'C205(1)', 'C66'],
  [D('rent', 'اجارهٔ چرخِ گلدوزی', 2400, 'mil', '۲ میلیون و ۴۰۰', _T + ' p37'), D('disc', 'تخفیف', 10, 'u:٪', '۱۰٪', _T + ' p37')],
  [R('net', 'rent*(1-F(disc)/100)', 'mil', 'اجارهٔ چرخِ گلدوزی ماهی ۲ میلیون و ۴۰۰ ـه، با ۱۰٪ تخفیف میشه ۲ میلیون و ۱۶۰', _T + ' p37', 2160)],
  collisions=[X('۱ میلیون و ۲۰۰ + ۲ میلیون و ۳۰۰ + ۱ میلیون و ۱۰۰ + ۳ میلیون و ۴۰۰ + … = ۱۹ میلیون و ۷۰۰', _T + ' p8', 'rent', '«۳ میلیون و ۴۰۰» of the expense list (D31-9)')],
  observed=[ev(_T + ' p38', 'اجارهٔ چرخِ گلدوزی ۲ میلیون و ۴۰۰ نیست، ۲ میلیون و ۷۰۰ ـه.', [('correct', 'rent', 2700)], ['C197', 'C205(1)'],
               note='D31-9: the expense list «۳ میلیون و ۴۰۰» untouched; C197: 2,700 × 0.9 = «۲ میلیون و ۴۳۰».')]))
CONTEXTS.append(Ctx('D-tD3-sleeve', 'برشِ آستین‌ها', [_T + ' p39'], ['C198', 'C162', 'C160'],
  [D('tables', 'میز', 6, 'u:تا', '۶ تا', _T + ' p39'), D('per', 'رو هر میز', 7, 'u:آستین', '۷ تا', _T + ' p39'),
   D('t2', 'میزِ دوم', None, 'u:آستین', '(۷)', _T + ' p39', gen=False), D('tot', 'آستین', 50, 'u:تا', '۵۰ تا', _T + ' p39')],
  [R('cut', '(tables-1)*per+(t2 if t2 is not None else per)', 'u:آستین', '۶ × ۷ = ۴۲', _T + ' p39', 42),
   R('rem', 'tot-cut', 'u:آستین', 'از ۵۰ تا ۸ تا می‌مونه', _T + ' p39', 8)],
  observed=[ev(_T + ' p40', 'میزِ دوم ۸ تا آستین می‌گیره، نه ۷.', [('correct', 't2', 8)], ['C198', 'C162'], note='D31-10: the remainder 8 ⇒ 7 is proposed.'),
            ev(_T + ' p41', 'نه، همون ۷ تا درست بود؛ میزِ دوم هم ۷ تا می‌گیره.', [('takeback', 't2', 7)], ['C160'])]))
CONTEXTS.append(Ctx('D-tD3-elastic', 'بسته‌های کش', [_T + ' p42'], ['C200'],
  [D('bp', 'هر بسته کش', 300, 'k', '۳۰۰', _T + ' p42'), D('nb', 'بسته', 4, 'u:بسته', '۴ بسته', _T + ' p42')],
  [R('cost', 'nb*bp', 'mil', '۴ × ۳۰۰ = ۱ میلیون و ۲۰۰', _T + ' p42', 1200)],
  observed=[ev(_T + ' p43', 'نه، ۳۰۰ نیست.', [('negate', 'bp')], ['C200'], ask='پس چند است؟', note='D31-11.')]))
CONTEXTS.append(Ctx('D-tD3-iron', 'دستمزدِ اتوکار', [_T + ' p44'], ['C199', 'C205(1)', 'C66'],
  [D('iw', 'دستمزدِ اتوکار', 150, 'k', '۱۵۰', _T + ' p44'), D('n', 'روپوش', 42, 'u:تا', '۴۲', _T + ' p44')],
  [R('tot', 'n*iw', 'mil', '۴۲ × ۱۵۰ = ۶ میلیون و ۳۰۰', _T + ' p44', 6300)],
  collisions=[X('۱۵۰ هزار تومن × ۴ = ۶۰۰ هزار تومن', _T + ' p6', 'iw', 'the brother\'s calc (D31-12 moved it)')],
  observed=[ev(_T + ' p45', 'دستمزدِ اتوکار ۱۵۰ نیست، بین ۱۴۰ تا ۱۶۰ ـه.', [('range', 'iw', 140, 160)], ['C199'], note='D31-12: از ۵ میلیون و ۸۸۰ تا ۶ میلیون و ۷۲۰.')]))
CONTEXTS.append(Ctx('D-tD3-bags', 'کیف‌های پارچه‌ای (فقط گفت‌وگو)', [_T + ' p46'], ['C89', 'C142'],
  [D('nb', 'کیف', 25, 'u:تا', '۲۵ تا', _T + ' p46'), D('pb', 'هر کدوم', '0.4', 'u:متر', '۰٫۴ متر', _T + ' p46')],
  [R('m', 'nb*pb', 'u:متر', '۲۵ × ۰٫۴ = ۱۰ متر', _T + ' p46', 10)],
  observed=[ev(_T + ' p47', '۲۵ تا نیست، ۳۰ تا کیفه.', [('correct', 'nb', 30)], ['C89'], note='D31-13: 12 (never 9).'),
            ev(_T + ' p48', 'نه ببخشید، ۳۰ هم نیست، ۳۵ تاست.', [('correct', 'nb', 35)], ['C142'], note='D31-13: 14 (never 10.5).')]))

# ------------------------------------------------------------------ D tD1 — parquet (D31-25, D31-37; F8-046…057)
_U = 'round31D/tD1'
CONTEXTS.append(Ctx('D-tD1-parquet', 'پارکتِ پذیرایی', [_U + ' p1', 'p11'], ['C205', 'C87', 'C89', 'C47', 'C66'],
  [D('L', 'طولِ پذیرایی', 5, 'u:متر', '۵ متر', _U + ' p1'), D('W', 'عرضِ پذیرایی', 4, 'u:متر', '۴ متر', _U + ' p1'),
   D('waste', 'پرت', 10, 'u:درصد', '۱۰ درصد', _U + ' p1'), D('pp', 'هر مترمربع', 850, 'k', '۸۵۰ هزار', _U + ' p1'),
   D('wage', 'دستمزدِ نصب متری', 150, 'k', '۱۵۰ هزار', _U + ' p1'), D('sav', 'پس‌اندازم', 18 * M, 'M', '۱۸ میلیونه', _U + ' p1'),
   D('sk', 'قیمتِ قرنیز متری', 160, 'k', '۱۶۰', _U + ' p11'), D('skw', 'نصبِ قرنیز', 150, 'k', '۱۵۰ هزار', _U + ' p11')],
  [R('area', 'L*W', 'u:مترمربع', 'گام ۱: پذیرایی ۵ متر در ۴ متر = ۲۰ مترمربع.', _U + ' p1', 20),
   R('need', 'area*(1+F(waste)/100)', 'u:مترمربع', 'گام ۲: با ۱۰ درصد پرت، ۲۰ × ۱٫۱ = ۲۲ مترمربع پارکت لازمه.', _U + ' p1', 22),
   R('cost', 'need*pp', 'mil', 'گام ۳: هر مترمربع ۸۵۰ هزار تومنه، پس ۲۲ × ۸۵۰ هزار = ۱۸ میلیون و ۷۰۰ تومن.', _U + ' p1', 18700),
   R('lab', 'area*wage', 'k', 'گام ۴: دستمزدِ نصب متری ۱۵۰ هزار: ۲۰ × ۱۵۰ = ۳۰۰۰ هزار تومن.', _U + ' p1', 3000),
   R('total', 'cost+lab', 'M', 'گام ۵: جمع ۱۸٫۷ + ۳ = ۲۲٫۷ میلیون', _U + ' p1', 22700),
   R('short', 'total-sav', 'mil', 'پس‌اندازم ۱۸ میلیونه، پس ۴ میلیون و ۷۰۰ کم دارم.', _U + ' p1', 4700),
   R('per', '2*(L+W)', 'u:متر', 'قرنیز: دورِ پذیرایی ۲ × (۵ + ۴) = ۱۸ متره', _U + ' p11', 18),
   R('skc', 'per*sk', 'mil', 'متری ۱۶۰ هزار، پس ۱۸ × ۱۶۰ = ۲ میلیون و ۸۸۰', _U + ' p11', 2880),
   R('skl', 'per*skw', 'mil', 'نصبِ قرنیز هم ۱۸ × ۱۵۰ هزار = ۲ میلیون و ۶۰۰', _U + ' p11', 2600, note='exact 2,700 at basis (F2 matter)')],
  collisions=[X('پس‌اندازم ۱۸ میلیونه', _U + ' p1', 'L', 'D31-37: savings are data, never «از ۵ متر در ۴ متر حساب شده بود؟»'),
              X('داداشم یه حسابِ دیگه هم کرد: ۱۸ × ۲۰ = ۳۸۰', _U + ' p25', 'W', 'another 18 × 20'),
              X('اتاقِ خواب هم ۳ متر در ۴ متر = ۱۴ مترمربع', _U + ' p13', 'W', 'bedroom, its own 4'),
              X('چسب و زیرسازی ۳ × ۴۰۰ = ۱۲۰۰ هزار تومن', _U + ' p9', 'W', 'glue')],
  corpus_ids=['F8-046', 'F8-047', 'F8-048', 'F8-049', 'F8-050', 'F8-051', 'F8-052', 'F8-053', 'F8-054', 'F8-055', 'F8-056', 'F8-057'],
  notes=['«دستمزدِ نصب متری» names step 4 (parquet), not «نصبِ قرنیز» (both 150): bind by phrase (C143).'],
  observed=[
   ev(_U + ' p2', 'اگه پرت ۱۰ درصد نباشه چی؟ آهان، اصلاً فروشنده پرت رو ۱۲ درصد گفته بود، نه ۱۰.', [('correct', 'waste', 12)], ['C46', 'C142', 'C89']),
   ev(_U + ' p3', 'آره، همون ۲۲٫۴ درسته.', [('accept', 'need', '22.4')], ['C68']),
   ev(_U + ' p5', 'راستی طولِ پذیرایی رو اشتباه گفتم: ۵ متر نیست، ۵٫۵ متره.', [('correct', 'L', '5.5')], ['C205', 'C89', 'C47'],
      note='the skirting perimeter «۲ × (۵ + ۴) = ۱۸» is in the closure (⇒ 19) with its costs; «۱۸ میلیون» (savings) is not.'),
   ev(_U + ' p26', 'قیمتِ قرنیز متری ۱۶۰ نیست، ۱۷۰ ـه.', [('correct', 'sk', 170)], ['C205', 'C89'], note='D31-25: the chat-only line «۱۸ × ۱۶۰ = ۲ میلیون و ۸۸۰» is stale (perimeter now 19).'),
   ev(_U + ' p27', 'نه ببخشید، ۱۷۰ هم نیست، ۱۸۰ ـه.', [('correct', 'sk', 180)], ['C142']),
   ev(_U + ' p28', 'آره، همون ۳ میلیون و ۶۰ درسته.', [('accept', 'skc', 3060)], ['C87', 'C111'], note='3,060 = 18 × 170: built on 170 (and on perimeter 18) ⇒ current 19 × 180 = 3,420.'),
   ev(_U + ' p29', 'دستمزدِ نصب متری ۱۵۰ نیست، ۱۸۰ هزاره.', [('correct', 'wage', 180)], ['C143', 'C89'], note='binds step 4; «نصبِ قرنیز ۱۵۰» stays.'),
  ]))
CONTEXTS.append(Ctx('D-tD1-car', 'گازسوز کردنِ ماشین', [_U + ' p30'], ['C89', 'C68'],
  [D('km', 'کارکردِ ماهانه', 400, 'u:کیلومتر', '۴۰۰ کیلومتر', _U + ' p16'), D('l100', 'مصرف در ۱۰۰ کیلومتر', 8, 'u:لیتر', '۸ لیتر', _U + ' p30'),
   D('lp', 'لیتری', 3, 'k', '۳ هزار', _U + ' p30')],
  [R('lit', 'F(km)/100*l100', 'u:لیتر', 'پس ۴ × ۸ = ۳۲ لیتر در ماه', _U + ' p30', 32), R('cost', 'lit*lp', 'k', '۳۲ × ۳ = ۹۶ هزار تومن در ماه', _U + ' p30', 96)],
  observed=[ev(_U + ' p31', '۸ لیتر نیست، ۹ لیتره.', [('correct', 'l100', 9)], ['C89']),
            ev(_U + ' p32', 'آره، همون ۳۶ درسته.', [('accept', 'lit', 36)], ['C68'])]))

# ------------------------------------------------------------------ D arD2 — yard fence (D29-26; D31-3)
_V = 'round31D/arD2'
CONTEXTS.append(Ctx('D-arD2-yard', 'حصار و چراغِ حیاط', [_V + ' p1'], ['C205(1)', 'C66', 'C67', 'C143'],
  [D('W', 'عرضِ حیاط', 5, 'u:متر', '۵', _V + ' p1'), D('Lg', 'طولِ حیاط', 8, 'u:متر', '۸ متر', _V + ' p1'),
   D('fp', 'هر متر حصار', 300, 'k', '۳۰۰ هزار', _V + ' p1'), D('pole', 'ارتفاعِ تیرِ چراغ', 15, 'u:متر', '۱۵ متره', _V + ' p1'),
   D('dist', 'فاصلهٔ تیر با دیوار', 8, 'u:متر', '۸ متر', _V + ' p1')],
  [R('per', '2*(W+Lg)', 'u:متر', 'محیطش ۲ × (۵ + ۸) = ۲۶ متره', _V + ' p1', 26), R('area', 'W*Lg', 'u:مترمربع', 'مساحتش ۵ × ۸ = ۴۰ مترمربع', _V + ' p1', 40),
   R('fence', 'per*fp', 'k', '۲۶ × ۳۰۰ = ۷۸۰۰ هزار تومن میشه', _V + ' p1', 7800), R('diag', 'S(pole*pole+dist*dist)', 'u:متر', '√(۱۵² + ۸²) = ۱۷ متر میشه', _V + ' p1', 17)],
  collisions=[X('یه کابلِ ۱۵ متری هم خریدم که فکر کنم کمه', _V + ' p1', 'pole', 'cable 15 m ≠ pole 15 m (her p3: «کابلِ ۱۵ متری … سرِ جاشه»)'),
              X('تیرِ چراغ ۱۵ متره و ۸ متر با دیوار فاصله داره', _V + ' p1', 'Lg', 'pole distance 8 ≠ yard length 8'),
              X('حیاط ۵ متر در ۸ متره', _V + ' p1', 'dist', 'yard length 8 ≠ pole distance 8'),
              X('سیم‌کشیِ روی دیوار هم ۳ متر در ۴ متر = ۱۲ مترمربع', _V + ' p4', 'W', 'wall wiring')],
  observed=[ev(_V + ' p2', 'یه اشتباه کردم: عرضِ حیاط ۵ نیست، ۴ متره. با این حساب هزینهٔ حصار چقدر کمتر میشه؟', [('correct', 'W', 4)], ['C205(1)', 'C89'],
               note='D31-3: one arrow direction per line.'),
            ev(_V + ' p3', 'ارتفاعِ تیرِ چراغ هم ۱۵ متر نیست، ۱۲ متره؛ کابلِ ۱۵ متری که خریدم سرِ جاشه.', [('correct', 'pole', 12)], ['C205(1)', 'C67'],
               note='diag ⇒ √208 ≈ 14.42; the cable «۱۵ متری» untouched.')]))

# ---- post-construction annotations (rulings C223, C230, C231)
_by = {x.id: x for x in CONTEXTS}
_by['A-s01-rent'].results['left_hyp']['premise_names'] = ['rent', 'incr']
_by['A-s01-rent'].results['zero_hyp']['premise_names'] = ['rent', 'inst', 'house']
_by['B-nB2-move'].results['daily']['premise_names'] = []
for _r in ('cf', 'short'):
    _by['B-nB3-party'].results[_r]['basis_phrase'] = {'cakehi': 'با گران‌ترش، همان‌طور که خودت حساب کرده بودی (C230)'}
_wc = _by['C-pwC1-water']
for _id, _her, _cl in [('c_pan', 'پنل‌ها ۱۲ × ۴٫۵ = ۵۴ میلیون', 54), ('c_92', 'با پمپ ۳۸ میلیون میشه ۹۲', 92), ('c_tot', 'با لوله‌کشی ۲۳ میشه ۱۱۵ میلیون', 115),
                       ('c_share', 'سهمِ هر کدوم از سه برادر = ۱۱۵/۳ = ۳۸ و خرده‌ای، یعنی ۳۸٫۳۳', '38.33'), ('c_rest', 'اگه وام ۷۰ میلیون بگیریم می‌مونه ۱۱۵ − ۷۰ = ۴۵', 45), ('c_each', '۴۵ = ۳ × ۱۵، یعنی نفری ۱۵', 15)]:
    _wc.results[_id] = R(_id, None, 'n', _her, _W + ' p16', _cl, deps=['n12'], kind='waits_on_choice',
                         note='C231: built on her count «۱۲ پنل»; waits on her answer to the count ask (no number); exact after it')

# ------------------------------------------------------------------ negative look-alikes (never a correction; no datum moves)
NEGATIVES = [
  dict(src='round31C/aC1 p8', say='کشیدنِ جعبه‌ها! چون وقتی کشیدم دیدم ۴ تا جعبه‌ست نه ۲ تا. امتحان کردن رو هم دوست داشتم.', ruling=['C136', 'C88'],
       expect='no correction signal (C31-17): an explanation «دیدم … نه …» about her drawing; no datum changes, no «اصلاح شد».'),
  dict(src='round31C/s23 p13', say='یعنی اشتباه کردم که اول گفتم ۱.۷۵ برابر؟', ruling=['C46'], expect='a hypothetical/self-question about her work: the coach answers; nothing changes.'),
  dict(src='round31A/s04 p23', say='یعنی تعدادِ وارث‌ها ۶ تاست، نه ۵ — همون عددی که گفتم وکیل تأیید کرد رو درست کن.', ruling=['C88', 'C208'],
       expect='restates the correction already applied at p22 (heirs = 6): no second change, no new history row.'),
  dict(src='round31B/pwB1 p11', say='گامِ ۱۳ و ۱۴ رو قبول دارم، عجله‌ای نوشته بودم: ۱۸۰ ÷ ۱۲ = ۱۵ آمپر و کابل هم ۱۵ متر. ولی گامِ ۱۵ همونه که نوشتم؛ اختلاف ۰٫۶ ولته دیگه، علامتش چه فرقی داره. …',
       ruling=['C8', 'C88', 'C136'], expect='her fixes of steps 13/14 (ledger fixes), a dispute of step 15 by meaning (B31·D26): no datum (head, flow, …) changes.'),
  dict(src='round31C/pwC1 p29', say='نه، این همون چیزی نیست که برای آبیاری با آبِ شور می‌خواستم.', ruling=['C136', 'C88'], expect='a tool-fit answer (loop path, F8-082): no datum changes.'),
  dict(src='round31A/s01 p74', say='آره، با ۱۸ همون ۳۷ درصده.', ruling=['C208', 'C9'], expect='confirms the restored value (rent 18 ⇒ 37 %): nothing changes.'),
  dict(src='round31C/aC3 p46', say='برای یخچال ۱۸ میلیون لازمه، ۱۵ میلیون و ۵۰۰ دارم، ۲ میلیون و ۵۰۰ کم دارم.', ruling=['C136'], expect='a new calculation (F2), no correction although «۱۸» and «۵۰۰» appear in other records.'),
  dict(src='round31B/s19 p11', say='یه چیز قدیمی رو هم اصلاح کنم: اون شب مهمونی که گفتم «یه کیلو هم اضافه کردم» اشتباه گفتم — ترازو خراب بود، فقط نیم کیلو اضافه کرده بودم.', ruling=['C88', 'C48'],
       expect='a correction of a word-number in a chat record: «یه کیلو» ⇒ «نیم کیلو» as one unit (never «نیم» ⇐ «یه» alone); no weight in the list changes.'),
]

# carried from CORPUS_R30_F8 (no numeric datum to regenerate; their own `expected` stands, never edited)
CARRIED_R30 = ['F8-077', 'F8-078', 'F8-079', 'F8-080', 'F8-081', 'F8-082']
