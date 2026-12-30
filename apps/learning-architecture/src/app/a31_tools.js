/* ===== دو ابزارِ تازه برای کمبودهای «🗺 قلمروِ سامانه‌ها» (۲۰۲۶-۱۰-۱۴) =====
   ۱) «⛓ زنجیرهٔ نگرانی» (کمبودِ md_worry_uncertainty / md_anxiety_fear / dc_career_income): ترسی مثلِ «کارم را از دست می‌دهم ⇒ هیچ‌وقت کار پیدا
      نمی‌کنم ⇒ نابود می‌شوم» به حلقه‌ها شکسته می‌شود؛ هر حلقه احتمالی دارد. بر پایهٔ اصول: کلِ زنجیره از ضعیف‌ترین حلقه محتمل‌تر نیست (A1،
      T_weakest) و با حلقه‌های مستقل حاصل‌ضرب است (A3، T_product). کنارِ «حسِ اول» ِ خودت گذاشته می‌شود؛ حلقه‌هایی که در دستِ توست جدا می‌شوند؛
      در موعد نتیجهٔ واقعی ثبت می‌شود و به کالیبراسیونِ «ذهن و هیجان» در «🧠 کارنامهٔ ذهن» می‌رود.
   ۲) «🎯 دفترِ پیش‌بینی» (کمبودِ dc_calibration_forecasting / pr_calibration_forecasting / ln_metacognition_jol / sf_blind_spots): پیش‌بینیِ زندگی با احتمال و
      موعد؛ در موعد «شد/نشد» ⇒ امتیازِ Brier (قضیه: میانگینِ مربعِ فاصلهٔ احتمال تا رخداد، A2/A3) و نمودارِ کالیبراسیون در کارنامه.
   هر دو رکوردِ معمولی‌اند (S.put) و در «امروز» موعدشان می‌آید. */
(function (A) {
  var h = A.h, fa = A.fa, S = A.S;
  function num(v) { v = parseFloat(String(v == null ? "" : v).replace(/[۰-۹]/g, function (c) { return "۰۱۲۳۴۵۶۷۸۹".indexOf(c); })); return isNaN(v) ? null : Math.max(0, Math.min(100, v)); }
  var DIMS = function () { return A.MIND ? A.MIND.dims() : [{ id: "s_mind", fa: "ذهن و هیجان" }]; };

  /* ---------- ⛓ زنجیرهٔ نگرانی ---------- */
  A.chainCalc = function (c) {
    var ps = (c.links || []).map(function (l) { return num(l.p); }).filter(function (p) { return p != null; });
    if (!ps.length) return null;
    var prod = ps.reduce(function (t, p) { return t * p / 100; }, 1) * 100, min = Math.min.apply(null, ps);
    return { prod: Math.round(prod * 10) / 10, min: min, n: ps.length };
  };
  A.V.chain = function (arg) {
    var root = h("div", { class: "page", dir: "rtl" });
    root.appendChild(A.head("ذهن و هیجان", "⛓ زنجیرهٔ نگرانی", "ترسی که در ذهن یک‌جا و قطعی به نظر می‌رسد را به حلقه‌هایش بشکن. کلِ زنجیره هیچ‌وقت از ضعیف‌ترین حلقه‌اش محتمل‌تر نیست، و اگر حلقه‌ها مستقل باشند احتمالِ کل حاصل‌ضربِ آن‌هاست — قضیه، نه دلداری."));
    var c = arg && S.get(arg);
    if (!c) {
      var list = S.all("wchain").sort(function (a, b) { return String(b.created || "").localeCompare(String(a.created || "")); });
      var t = h("input", { type: "text", id: "wcT", placeholder: "ترس در یک جمله؛ مثلاً «کارم را از دست می‌دهم و دیگر کاری پیدا نمی‌کنم»" });
      var f = h("input", { type: "number", id: "wcF", min: 0, max: 100, placeholder: "۰ تا ۱۰۰" });
      root.appendChild(h("section", { class: "card" }, h("h2", {}, "زنجیرهٔ تازه"), h("label", { for: "wcT" }, "ترس"), t,
        h("label", { for: "wcF" }, "حسِ اولت: چقدر محتمل به نظر می‌رسد؟ (درصد)"), f,
        h("button", { class: "btn", type: "button", onclick: function () {
          if (!t.value.trim()) { A.toast("اول ترس را بنویس.", "bad"); return; }
          var r = S.put({ id: A.uid("wc"), type: "wchain", title: t.value.trim(), feel: num(f.value), links: [{ text: "", p: "", ctrl: false }], due: A.addDays(A.today(), 30) });
          A.go("chain", r.id);
        } }, "ساختنِ زنجیره")));
      root.appendChild(h("section", { class: "card" }, h("h2", {}, "زنجیره‌های تو (" + fa(list.length) + ")"), list.length ? h("ul", {}, list.map(function (x) { var k = A.chainCalc(x); return h("li", {}, h("button", { class: "linkish", type: "button", onclick: function () { A.go("chain", x.id); } }, x.title), h("span", { class: "small muted" }, " — حس: " + (x.feel == null ? "—" : fa(x.feel) + "٪") + (k ? " · زنجیره: ≤ " + fa(k.min) + "٪، اگر مستقل: " + fa(k.prod) + "٪" : "") + (x.outcome ? " · نتیجه: " + x.outcome : ""))); })) : h("p", { class: "small muted" }, "هنوز زنجیره‌ای نساخته‌ای.")));
      return root;
    }
    function save() { S.put(c); A.render(); }
    var k = A.chainCalc(c);
    var rows = (c.links || []).map(function (l, i) {
      return h("div", { class: "row gap wrap card soft wc-link", "data-i": i },
        h("b", {}, fa(i + 1) + ")"),
        h("input", { type: "text", "aria-label": "حلقهٔ " + fa(i + 1), placeholder: "اگر … آن‌گاه …", value: l.text || "", onchange: function (e) { l.text = e.target.value; S.put(c); } }),
        h("input", { type: "number", min: 0, max: 100, "aria-label": "احتمالِ حلقهٔ " + fa(i + 1) + " (درصد)", placeholder: "٪", value: l.p == null ? "" : l.p, style: { width: "6em" }, onchange: function (e) { l.p = e.target.value; save(); } }),
        h("label", { class: "row gap small" }, h("input", { type: "checkbox", checked: l.ctrl ? true : null, onchange: function (e) { l.ctrl = e.target.checked; save(); } }), "در دستِ من است"),
        h("input", { type: "text", "aria-label": "شاهد یا نرخِ پایهٔ حلقهٔ " + fa(i + 1), placeholder: "شاهد / نرخِ پایه (اختیاری)", value: l.ev || "", onchange: function (e) { l.ev = e.target.value; S.put(c); } }));
    });
    root.appendChild(h("section", { class: "card" }, h("h2", {}, "«" + c.title + "»"),
      h("p", { class: "small" }, "حسِ اول: " + (c.feel == null ? "—" : fa(c.feel) + "٪")),
      h("div", { class: "col gap" }, rows),
      h("div", { class: "row gap wrap" },
        h("button", { class: "btn sm", type: "button", onclick: function () { c.links.push({ text: "", p: "", ctrl: false }); save(); } }, "+ حلقهٔ دیگر"),
        c.links.length > 1 ? h("button", { class: "btn sm ghost", type: "button", onclick: function () { c.links.pop(); save(); } }, "برداشتنِ حلقهٔ آخر") : null)));
    root.appendChild(h("section", { class: "card", "aria-live": "polite" }, h("h2", {}, "حسابِ زنجیره"),
      k ? h("div", {},
        h("p", {}, "سقفِ کلِ زنجیره (هر چه باشد): ", h("b", {}, "≤ " + fa(k.min) + "٪"), h("span", { class: "small muted" }, " — A1: رخدادِ همهٔ حلقه‌ها مستلزمِ رخدادِ ضعیف‌ترین است.")),
        h("p", {}, "اگر حلقه‌ها مستقل باشند: ", h("b", {}, fa(k.prod) + "٪"), h("span", { class: "small muted" }, " — A3: حاصل‌ضرب.")),
        c.feel != null ? h("p", { class: c.feel > k.min ? "warnline" : "" }, c.feel > k.min ? "حسِ اولت (" + fa(c.feel) + "٪) از سقفِ منطقیِ زنجیره (" + fa(k.min) + "٪) بالاتر است — این همان «فاجعه‌سازی» است: حس، کلِ زنجیره را از حلقه‌هایش محتمل‌تر می‌بیند." : "حسِ اولت از سقفِ زنجیره بالاتر نیست.") : null,
        (c.links || []).some(function (l) { return l.ctrl; }) ? h("p", {}, h("b", {}, "حلقه‌هایی که در دستِ توست: "), c.links.filter(function (l) { return l.ctrl; }).map(function (l) { return "«" + (l.text || "؟") + "»"; }).join("، "), " — برای هر کدام یک کارِ کوچک بنویس (مثلاً در «⏳ آزمایشِ واقعی» ِ گره‌گشا).") : null)
        : h("p", { class: "small muted" }, "برای هر حلقه احتمالی (۰ تا ۱۰۰) بنویس.")));
    var due = h("input", { type: "date", "aria-label": "موعدِ وارسیِ نتیجه", value: c.due || "", onchange: function (e) { c.due = e.target.value; S.put(c); } });
    root.appendChild(h("section", { class: "card" }, h("h2", {}, "نتیجهٔ واقعی (در موعد)"), h("div", { class: "row gap wrap" }, h("label", {}, "موعد: "), due,
      h("select", { "aria-label": "نتیجهٔ واقعی", onchange: function (e) { c.outcome = e.target.value; c.outcomeAt = A.nowISO(); save(); } }, ["", "رخ داد", "رخ نداد"].map(function (o) { return h("option", { value: o, selected: (c.outcome || "") === o ? true : null }, o || "— هنوز —"); }))),
      h("p", { class: "small muted" }, "نتیجه به کالیبراسیونِ «ذهن و هیجان» در «🧠 کارنامهٔ ذهن» می‌رود: حسِ اولت در برابرِ آنچه واقعاً شد.")));
    root.appendChild(h("button", { class: "linkish", type: "button", onclick: function () { A.go("chain"); } }, "← همهٔ زنجیره‌ها"));
    return root;
  };

  /* ---------- 🎯 دفترِ پیش‌بینی ---------- */
  /* دورِ ۳۰ (forecast؛ N5، C30 «Brier = ۰.۲۴۹»): Brier با ممیزِ فارسی («۰٫۲۴۹») — fa فقط رقم‌ها را برمی‌گرداند */
  A.fcastBrier = function (list) { var r = (list || S.all("fcast")).filter(function (x) { return x.outcome === "شد" || x.outcome === "نشد"; }); if (!r.length) return null; var s = 0; r.forEach(function (x) { var p = num(x.p) / 100; s += Math.pow(p - (x.outcome === "شد" ? 1 : 0), 2); }); return { n: r.length, brier: Math.round(1000 * s / r.length) / 1000 }; };
  A.V.fcast = function () {
    /* دورِ ۲۹ (forecast R5، C152): موعدِ خوانده‌شده از حرفِ خودش که تأییدش باز است (a41 PR.predPendDue29) */
    var pend29 = function (x) { try { return !x.due && A.PR && A.PR.predPendDue29 ? A.PR.predPendDue29(x.id) : ""; } catch (e) { return ""; } };
    var root = h("div", { class: "page", dir: "rtl" });
    root.appendChild(A.head("تصمیم و خودتنظیمی", "🎯 دفترِ پیش‌بینی", "پیش‌بینی‌های زندگی‌ات را با احتمال و موعد بنویس؛ در موعد بگو «شد» یا «نشد». امتیازِ Brier (هر چه کمتر بهتر؛ همیشه ۵۰٪ گفتن = ۰٫۲۵) و کالیبراسیونت در «🧠 کارنامهٔ ذهن» می‌آید."));
    var q = h("input", { type: "text", id: "fcQ", placeholder: "مثلاً «تا آخرِ آذر از شرکت تعدیل می‌شوم»" });
    var p = h("input", { type: "number", id: "fcP", min: 0, max: 100, placeholder: "۰ تا ۱۰۰" });
    var d = h("input", { type: "date", id: "fcD", value: A.addDays(A.today(), 30) });
    var dim = h("select", { id: "fcM", "aria-label": "بُعد" }, DIMS().map(function (x) { return h("option", { value: x.id }, x.fa); }));
    root.appendChild(h("section", { class: "card" }, h("h2", {}, "پیش‌بینیِ تازه"), h("label", { for: "fcQ" }, "پیش‌بینی (چیزی که بعداً معلوم می‌شود شد یا نشد)"), q,
      h("div", { class: "row gap wrap" }, h("label", { for: "fcP" }, "احتمال (٪)"), p, h("label", { for: "fcD" }, "موعد"), d, h("label", { for: "fcM" }, "بُعد"), dim),
      h("button", { class: "btn", type: "button", onclick: function () {
        if (!q.value.trim() || num(p.value) == null) { A.toast("پیش‌بینی و احتمال را بنویس.", "bad"); return; }
        S.put({ id: A.uid("fc"), type: "fcast", q: q.value.trim(), p: num(p.value), due: d.value || A.addDays(A.today(), 30), dim: dim.value }); A.render();
      } }, "ثبتِ پیش‌بینی")));
    var all = S.all("fcast").sort(function (a, b) { return String(a.due || "").localeCompare(String(b.due || "")); }), br = A.fcastBrier(all);
    /* دورِ ۲۸ (forecast R4، C91؛ A28-35 oA1): 🎯 ِ داوری‌شده از فهرستِ «باز» بیرون می‌رود — زیرِ «داوری‌شده» با سرانجام و نقلِ خودش، و همان گزینه برای تغییرِ داوری (هیچ کنشی حذف نشد).
       پیش‌تر هر دو با یک «— هنوز — / شد / نشد» کنارِ هم بودند و 🎯 ِ «⇐ شد» باز دیده می‌شد. */
    var judged = function (x) { return x.outcome === "شد" || x.outcome === "نشد" || (x.live && x.live.pid && !!x.outcome); }, openL = all.filter(function (x) { return !judged(x); }), doneL = all.filter(judged);
    var row = function (x) {
        /* پیش‌بینیِ گامِ «🔭 مسئلهٔ حل‌نشدهٔ خودم»: نتیجه را خودِ گام ثبت می‌کند (شد/نشد/تاحدی/انجام نشد) — این‌جا فقط نشان داده و به گام پیوند داده می‌شود تا دو جا ناهم‌خوان نشوند */
        var jd = judged(x), how = jd ? " ⇐ " + x.outcome + (x.judgedBy && x.judgedBy.quote ? " — به گفتهٔ خودت: «" + String(x.judgedBy.quote).slice(0, 80) + "»" : "") : "";
        if (x.live && x.live.pid) return h("li", { class: "row gap wrap fc-live" + (jd ? " fc-done" : " fc-open"), dir: "rtl" }, h("span", {}, x.q + " — " + (x.p != null ? fa(x.p) + "٪ · " : "") + (x.due ? "موعد " + A.fdate(x.due) : pend29(x) ? "موعدِ پیشنهادی " + A.fdate(pend29(x)) + " — از حرفِ خودت؛ منتظرِ «آره»ی تو در گفت‌وگو" : "بی موعد — داوری با گزارشِ خودت") + how),
          h("span", { class: "chip fc-liveout" }, x.outcome || "— هنوز —"), h("button", { class: "btn ghost sm fc-golive", type: "button", onclick: function () { A.go("lprob", x.live.pid, "exec"); } }, "🔭 نتیجه در گامِ همان مسئله"));
        return h("li", { class: "row gap wrap " + (jd ? "fc-done" : "fc-open") }, h("span", {}, x.q + " — " + (x.p != null ? fa(x.p) + "٪ · " : "") + (x.due ? "موعد " + A.fdate(x.due) : pend29(x) ? "موعدِ پیشنهادی " + A.fdate(pend29(x)) + " — از حرفِ خودت؛ منتظرِ «آره»ی تو در گفت‌وگو" : "بی موعد — داوری با گزارشِ خودت") + how),
          jd ? h("label", { class: "small muted" }, "تغییرِ داوری: ") : null,
          h("select", { "aria-label": "نتیجهٔ «" + x.q + "»", onchange: function (e) { x.outcome = e.target.value; x.outcomeAt = A.nowISO(); S.put(x); A.render(); } }, ["", "شد", "نشد"].map(function (o) { return h("option", { value: o, selected: (x.outcome || "") === o ? true : null }, o || (jd ? "— دوباره باز —" : "— هنوز —")); })));
    };
    root.appendChild(h("section", { class: "card" }, h("h2", {}, "پیش‌بینی‌ها (" + fa(all.length) + ")" + (br ? " · Brier = " + fa(String(br.brier).replace(/(\d)\.(\d)/, "$1٫$2")) + " از " + fa(br.n) + " نتیجه" : "")),
      all.length ? h("div", {}, h("h3", { class: "fc-open-h" }, "باز (" + fa(openL.length) + ")"), openL.length ? h("ul", { class: "plain fc-openl" }, openL.map(row)) : h("p", { class: "small muted" }, "پیش‌بینیِ بازی نمانده."),
        doneL.length ? h("h3", { class: "fc-done-h" }, "داوری‌شده (" + fa(doneL.length) + ")") : null, doneL.length ? h("ul", { class: "plain fc-donel" }, doneL.map(row)) : null) : h("p", { class: "small muted" }, "هنوز پیش‌بینی‌ای ثبت نشده.")));
    return root;
  };

  /* ---------- 🧭 ارزش‌ها و معنا (کمبودِ sf_values / sf_meaning — کارزارِ آزمون: کارِ معنا جایی ثبت نمی‌شد) ----------
     ارزش‌ها: اهمیت (۰ تا ۱۰) کنارِ ساعتِ واقعیِ هفته — ناهم‌خوانی دیده می‌شود، داوری نمی‌شود. دو ارزشِ در کشمکش بی «قاعدهٔ ترجیح»
     ناقص‌اند (قضیه، A0: تحققِ کاملِ هر دو یعنی «الف و نه‌الف»). معنا: «حضور» و «جست‌وجو» دو بُعدِ جدا (استگر ۲۰۰۶)، هر ماه یک وارسی
     با واژه‌های خودت — نه پرسشنامهٔ رسمی؛ کدام ارزش «درست» است بیرون از این ابزار است (st_truth). */
  A.valsCheck = function () {
    var vs = S.all("value"), tot = vs.reduce(function (t, v) { return t + (num(v.hours) || 0); }, 0), out = { gaps: [], open: [] };
    vs.forEach(function (v) { var imp = num(v.imp), sh = tot ? (num(v.hours) || 0) / tot : 0; if (imp != null && imp >= 7 && tot && sh < 0.1) out.gaps.push(v.title); });
    vs.forEach(function (v) { (v.vs || []).forEach(function (c) { if (!(c.rule || "").trim()) out.open.push(v.title + " ⟷ " + c.with); }); });
    out.tot = tot; return out;
  };
  A.V.vals = function () {
    var root = h("div", { class: "page", dir: "rtl" });
    root.appendChild(A.head("خودشناسی، ارزش‌ها و معنا", "🧭 ارزش‌ها و معنا", "چه چیزی برایت واقعاً مهم است، وقتت واقعاً کجا می‌رود، و دو ارزشِ در کشمکش را با چه قاعده‌ای ترجیح می‌دهی. داوری نمی‌کند کدام ارزش درست است — فقط آینه است."));
    var t = h("input", { type: "text", id: "vlT", placeholder: "مثلاً «خانواده»، «امنیتِ مالی»، «یادگیری»" });
    var im = h("input", { type: "number", id: "vlI", min: 0, max: 10, placeholder: "۰ تا ۱۰" });
    var hr = h("input", { type: "number", id: "vlH", min: 0, max: 100, placeholder: "ساعت در هفته" });
    root.appendChild(h("section", { class: "card" }, h("h2", {}, "ارزشِ تازه"), h("label", { for: "vlT" }, "ارزش"), t,
      h("div", { class: "row gap wrap" }, h("label", { for: "vlI" }, "اهمیت برای تو (۰ تا ۱۰)"), im, h("label", { for: "vlH" }, "ساعتِ واقعیِ هفتهٔ گذشته"), hr),
      h("button", { class: "btn", type: "button", onclick: function () {
        if (!t.value.trim()) { A.toast("اول نامِ ارزش را بنویس.", "bad"); return; }
        S.put({ id: A.uid("vl"), type: "value", title: t.value.trim(), imp: num(im.value), hours: num(hr.value), vs: [] }); A.render();
      } }, "افزودنِ ارزش")));
    var vs = S.all("value").sort(function (a, b) { return (num(b.imp) || 0) - (num(a.imp) || 0); }), k = A.valsCheck();
    root.appendChild(h("section", { class: "card" }, h("h2", {}, "ارزش‌های تو (" + fa(vs.length) + ")"),
      vs.length ? h("div", { class: "col gap" }, vs.map(function (v) {
        var sh = k.tot ? Math.round(100 * (num(v.hours) || 0) / k.tot) : 0;
        var other = h("select", { "aria-label": "در کشمکش با (برای «" + v.title + "»)" }, [h("option", { value: "" }, "— در کشمکش با … —")].concat(vs.filter(function (x) { return x.id !== v.id; }).map(function (x) { return h("option", { value: x.title }, x.title); })));
        return h("div", { class: "card soft" }, h("div", { class: "row gap wrap" }, h("b", {}, v.title),
          h("span", { class: "small" }, "اهمیت " + (v.imp == null ? "—" : fa(v.imp)) + " · ساعت " + (v.hours == null ? "—" : fa(v.hours)) + " (" + fa(sh) + "٪ از ساعت‌های ثبت‌شده)"),
          h("input", { type: "number", min: 0, max: 100, "aria-label": "ساعتِ این هفتهٔ «" + v.title + "»", value: v.hours == null ? "" : v.hours, style: { width: "6em" }, onchange: function (e) { v.hours = num(e.target.value); S.put(v); A.render(); } })),
          (v.vs || []).map(function (c, i) { return h("div", { class: "row gap wrap small" }, "⟷ «" + c.with + "» — قاعدهٔ ترجیحِ تو: ",
            h("input", { type: "text", "aria-label": "قاعدهٔ ترجیح میانِ «" + v.title + "» و «" + c.with + "»", placeholder: "مثلاً «سلامتِ خانواده پیش از درآمدِ بیشتر، مگر …»", value: c.rule || "", onchange: function (e) { c.rule = e.target.value; S.put(v); A.render(); } })); }),
          h("div", { class: "row gap" }, other, h("button", { class: "btn sm ghost", type: "button", onclick: function () { if (!other.value) return; (v.vs = v.vs || []).push({ with: other.value, rule: "" }); S.put(v); A.render(); } }, "+ کشمکش")));
      })) : h("p", { class: "small muted" }, "هنوز ارزشی ننوشته‌ای.")));
    if (vs.length) root.appendChild(h("section", { class: "card", "aria-live": "polite" }, h("h2", {}, "آینه"),
      k.gaps.length ? h("p", { class: "warnline" }, "مهم می‌دانی ولی کمتر از ۱۰٪ ِ وقتت به آن می‌رسد: " + k.gaps.map(function (x) { return "«" + x + "»"; }).join("، ") + " — داوری نیست؛ یا وقت جابه‌جا شود، یا اهمیت بازنگری شود.") : h("p", { class: "small" }, "ناهم‌خوانیِ بزرگی میانِ اهمیت و وقت دیده نشد (با همین ساعت‌هایی که نوشتی)."),
      k.open.length ? h("p", { class: "warnline" }, "کشمکش بی قاعدهٔ ترجیح (A0: هر دو با هم کاملاً برآورده نمی‌شوند): " + k.open.map(function (x) { return "«" + x + "»"; }).join("، ")) : null));
    var ms = S.all("meaning").sort(function (a, b) { return String(b.date || "").localeCompare(String(a.date || "")); });
    var pr = h("input", { type: "number", id: "mnP", min: 1, max: 7, placeholder: "۱ تا ۷" }), se = h("input", { type: "number", id: "mnS", min: 1, max: 7, placeholder: "۱ تا ۷" });
    var w = h("input", { type: "text", id: "mnW", placeholder: "به چه چیزی وصل است؟ کارِ این ماه کدام هدفِ بزرگ‌ترت را جلو برد؟" });
    root.appendChild(h("section", { class: "card" }, h("h2", {}, "وارسیِ ماهانهٔ معنا"),
      h("p", { class: "small muted" }, "«حضورِ معنا» (زندگی‌ام برایم معنا دارد) و «جست‌وجوی معنا» (دنبالِ معنایش هستم) دو چیزِ جدایند — هر دو را جدا بنویس. این‌که زندگی معنای عینی دارد یا نه، بیرون از این ابزار است (صدقِ معرفتی)."),
      h("div", { class: "row gap wrap" }, h("label", { for: "mnP" }, "حضورِ معنا"), pr, h("label", { for: "mnS" }, "جست‌وجوی معنا"), se), h("label", { for: "mnW" }, "با واژه‌های خودت"), w,
      h("button", { class: "btn", type: "button", onclick: function () {
        var a = parseInt(pr.value, 10), b = parseInt(se.value, 10); if (!(a >= 1 && a <= 7) || !(b >= 1 && b <= 7)) { A.toast("هر دو عدد ۱ تا ۷.", "bad"); return; }
        S.put({ id: A.uid("mn"), type: "meaning", date: A.today(), presence: a, search: b, note: w.value.trim() }); A.render();
      } }, "ثبتِ وارسی"),
      ms.length ? h("ul", { class: "plain small" }, ms.slice(0, 12).map(function (m) { return h("li", {}, A.fdate(m.date) + " — حضور " + fa(m.presence) + "، جست‌وجو " + fa(m.search) + (m.note ? " — " + m.note : "")); })) : null));
    return root;
  };

  /* ---------- 🤝 کاربرگِ مذاکره (کمبودِ sc_negotiation، ناظرِ عمومی ۲۰۲۶-۱۲-۰۲) ----------
     «اگر توافق نشود بهترین گزینه‌ام چیست؟ محدوده‌ای هست که هر دو بپذیرند؟ چند موضوع برای معامله هست؟» — سه پرسشِ کلیدیِ حوزه.
     قضیه (A0 + تعریفِ «عقلانی»): توافقی که برای هر دو طرف عقلانی است فقط درونِ هم‌پوشانیِ دو محدودهٔ پذیرش است ⇒ ZOPA = [حدِ فروشنده، حدِ خریدار]
     اگر حدِ فروشنده ≤ حدِ خریدار، وگرنه تهی. حدِ طرفِ مقابل همیشه «برآوردِ تو» است و همین‌طور برچسب می‌خورد. پذیرفتنِ چیزی بدتر از جایگزینِ خودت
     (حدی بدتر از ارزشِ BATNA) همان تناقض است و هشدار می‌گیرد. موضوع‌ها: اگر تو موضوعِ «الف» را از «ب» مهم‌تر می‌دانی و طرفِ مقابل برعکس، دادنِ «ب»
     در برابرِ گرفتنِ «الف» هر دو را بهتر می‌کند (تعریفِ ترجیح؛ همان «کیکِ ثابت» نیست — Thompson 2010). بی آستانهٔ قراردادی: فقط ترتیبِ اولویت‌ها.
     پیشنهادِ اولِ طرفِ مقابل لنگر است (Galinsky & Mussweiler 2001) و اثرش با تمرکز بر جایگزینِ او، حدِ او یا هدفِ خودت از بین رفت ⇒ همین سه کنارِ پیشنهاد. */
  function n0(v) { v = parseFloat(String(v == null ? "" : v).replace(/[۰-۹]/g, function (c) { return "۰۱۲۳۴۵۶۷۸۹".indexOf(c); }).replace(/[٬,\s]/g, "").replace("٫", ".")); return isNaN(v) ? null : v; }
  A.negCalc = function (c) {
    var sell = c.role === "sell", mine = n0(c.res), theirs = n0(c.theirRes), batna = n0(c.batnaVal), out = { warn: [] };
    /* بهتر برای من: فروشنده ⇒ بیشتر، خریدار ⇒ کمتر */
    var better = function (a, b) { return sell ? a > b : a < b; };
    if (mine != null && batna != null && better(batna, mine)) out.warn.push("حدِ تو (" + fa(mine) + ") از ارزشِ جایگزینت (" + fa(batna) + ") بدتر است — پذیرفتنِ آن یعنی انتخابِ چیزی بدتر از گزینه‌ای که بی توافق هم داری (A0). حد را دست‌کم به اندازهٔ جایگزین بگذار.");
    var tgt = n0(c.target); if (tgt != null && mine != null && better(mine, tgt)) out.warn.push("هدفت از حدِ خودت هم بدتر است — هدف باید جایی میانِ حدِ تو و بهترین نتیجهٔ ممکن باشد.");
    if (mine != null && theirs != null) {
      var lo = sell ? mine : theirs, hi = sell ? theirs : mine;   // lo = حدِ فروشنده، hi = حدِ خریدار
      out.zopa = lo <= hi ? { lo: lo, hi: hi } : null; out.gap = lo > hi ? lo - hi : 0;
    }
    var fo = n0(c.firstOffer); if (fo != null && mine != null) out.offerOk = !better(mine, fo);   // پیشنهاد دست‌کم به خوبیِ حدِ تو
    var fin = n0(c.final); if (c.outcome === "توافق شد" && fin != null && mine != null) out.finalOk = !better(mine, fin);
    /* معاملهٔ موضوع‌ها: جفتِ (الف، ب) که ترتیبِ اولویتِ دو طرف در آن برعکس است */
    var is = (c.issues || []).filter(function (x) { return (x.t || "").trim() && n0(x.me) != null && n0(x.them) != null; }), trades = [];
    for (var i = 0; i < is.length; i++) for (var j = 0; j < is.length; j++) if (i !== j && n0(is[i].me) > n0(is[j].me) && n0(is[i].them) < n0(is[j].them)) trades.push({ get: is[i].t, give: is[j].t });
    out.trades = trades; out.nIssues = is.length; return out;
  };
  A.V.negot = function (arg) {
    var root = h("div", { class: "page", dir: "rtl" });
    root.appendChild(A.head("ارتباط و گفت‌وگو", "🤝 کاربرگِ مذاکره", "پیش از مذاکره: اگر توافق نشود بهترین گزینه‌ات چیست، تا کجا کوتاه می‌آیی، طرفِ مقابل احتمالاً تا کجا، و چه موضوع‌های دیگری برای معامله هست. توافقی که برای هر دو عقلانی باشد فقط در هم‌پوشانیِ دو حد ممکن است — قضیه، نه فن."));
    var c = arg && S.get(arg);
    if (!c) {
      var list = S.all("negot").sort(function (a, b) { return String(b.created || "").localeCompare(String(a.created || "")); });
      var t = h("input", { type: "text", id: "ngT", placeholder: "مثلاً «حقوقِ کارِ تازه»، «فروشِ ماشین»، «اجارهٔ خانه»" });
      var r = h("select", { id: "ngR", "aria-label": "نقشِ تو" }, [h("option", { value: "sell" }, "من می‌گیرم (فروشنده/کارجو) — عددِ بیشتر بهتر"), h("option", { value: "buy" }, "من می‌پردازم (خریدار/کارفرما) — عددِ کمتر بهتر")]);
      root.appendChild(h("section", { class: "card" }, h("h2", {}, "مذاکرهٔ تازه"), h("label", { for: "ngT" }, "دربارهٔ چه؟"), t, h("label", { for: "ngR" }, "نقشِ تو"), r,
        h("button", { class: "btn", type: "button", onclick: function () {
          if (!t.value.trim()) { A.toast("اول بنویس مذاکره دربارهٔ چیست.", "bad"); return; }
          var x = S.put({ id: A.uid("ng"), type: "negot", title: t.value.trim(), role: r.value, issues: [{ t: "", me: "", them: "" }] });
          A.go("negot", x.id);
        } }, "ساختنِ کاربرگ")));
      root.appendChild(h("section", { class: "card" }, h("h2", {}, "کاربرگ‌های تو (" + fa(list.length) + ")"), list.length ? h("ul", {}, list.map(function (x) { var k = A.negCalc(x); return h("li", {}, h("button", { class: "linkish", type: "button", onclick: function () { A.go("negot", x.id); } }, x.title), h("span", { class: "small muted" }, (k.zopa ? " — محدودهٔ توافق: " + fa(k.zopa.lo) + " تا " + fa(k.zopa.hi) : k.zopa === null ? " — محدودهٔ توافقی دیده نمی‌شود" : "") + (x.outcome ? " · " + x.outcome : ""))); })) : h("p", { class: "small muted" }, "هنوز کاربرگی نساخته‌ای.")));
      return root;
    }
    function save() { S.put(c); A.render(); }
    function fld(key, label, ph, type) { var id = "ng_" + key; return h("div", { class: "col" }, h("label", { for: id }, label), h("input", { type: type || "text", id: id, placeholder: ph || "", value: c[key] == null ? "" : c[key], onchange: function (e) { c[key] = e.target.value; save(); } })); }
    var sell = c.role === "sell", k = A.negCalc(c);
    root.appendChild(h("section", { class: "card" }, h("h2", {}, "«" + c.title + "» — " + (sell ? "تو می‌گیری (بیشتر بهتر)" : "تو می‌پردازی (کمتر بهتر)")),
      h("h3", {}, "۱) اگر توافق نشود"), fld("batna", "بهترین گزینهٔ جایگزینِ تو (BATNA)", "مثلاً «پیشنهادِ شرکتِ دیگر»، «ماشین را نگه می‌دارم»"), fld("batnaVal", "ارزشِ همان جایگزین به عدد (اگر می‌شود)", "مثلاً ۴۰ (میلیون)", "text"),
      h("h3", {}, "۲) حدها و هدف"), fld("res", "حدِ تو (نقطهٔ مقاومت): بدتر از این را نمی‌پذیری", "عدد", "text"), fld("target", "هدفِ تو (بلندپروازانه ولی موجه)", "عدد", "text"),
      h("h3", {}, "۳) طرفِ مقابل — برآوردِ تو"), fld("theirBatna", "جایگزینِ احتمالیِ او اگر با تو توافق نکند", "مثلاً «کارجوی دیگر»، «خریدارِ دیگر»"), fld("theirRes", "حدِ احتمالیِ او (برآورد)", "عدد", "text"),
      h("h3", {}, "۴) پیشنهادِ اول"), h("div", { class: "row gap wrap" }, fld("firstOffer", "پیشنهادِ اول (عدد)", "عدد", "text"),
        h("div", { class: "col" }, h("label", { for: "ng_firstBy" }, "از طرفِ"), h("select", { id: "ng_firstBy", onchange: function (e) { c.firstBy = e.target.value; save(); } }, [["", "— هنوز —"], ["me", "من"], ["them", "او"]].map(function (o) { return h("option", { value: o[0], selected: (c.firstBy || "") === o[0] ? true : null }, o[1]); }))))));
    var rows = (c.issues || []).map(function (x, i) {
      return h("div", { class: "row gap wrap card soft ng-issue", "data-i": i }, h("b", {}, fa(i + 1) + ")"),
        h("input", { type: "text", "aria-label": "موضوعِ " + fa(i + 1), placeholder: "مثلاً «روزِ شروع»، «دورکاری»، «زمانِ تحویل»", value: x.t || "", onchange: function (e) { x.t = e.target.value; save(); } }),
        h("span", { class: "small" }, "اهمیت برای تو:"), h("input", { type: "number", min: 1, max: 5, "aria-label": "اهمیتِ موضوعِ " + fa(i + 1) + " برای تو (۱ تا ۵)", placeholder: "برای تو ۱–۵", value: x.me == null ? "" : x.me, style: { width: "8em" }, onchange: function (e) { x.me = e.target.value; save(); } }),
        h("span", { class: "small" }, "برای او (برآورد):"), h("input", { type: "number", min: 1, max: 5, "aria-label": "اهمیتِ موضوعِ " + fa(i + 1) + " برای او (۱ تا ۵، برآورد)", placeholder: "برای او ۱–۵", value: x.them == null ? "" : x.them, style: { width: "8em" }, onchange: function (e) { x.them = e.target.value; save(); } }));
    });
    root.appendChild(h("section", { class: "card" }, h("h2", {}, "۵) موضوع‌های دیگر برای معامله"), h("p", { class: "small muted" }, "مذاکره اغلب فقط «یک عدد» دیده می‌شود (کیکِ ثابت). هر موضوعِ دیگری که برای یکی مهم‌تر از دیگری است جای ارزش‌آفرینی است."),
      h("div", { class: "col gap" }, rows),
      h("div", { class: "row gap wrap" }, h("button", { class: "btn sm", type: "button", onclick: function () { (c.issues = c.issues || []).push({ t: "", me: "", them: "" }); save(); } }, "+ موضوعِ دیگر"),
        (c.issues || []).length > 1 ? h("button", { class: "btn sm ghost", type: "button", onclick: function () { c.issues.pop(); save(); } }, "برداشتنِ موضوعِ آخر") : null)));
    var lines = [];
    if (k.zopa) lines.push(h("p", { class: "ng-zopa" }, "محدودهٔ توافقِ ممکن (با برآوردِ تو از حدِ او): ", h("b", {}, fa(k.zopa.lo) + " تا " + fa(k.zopa.hi)), h("span", { class: "small muted" }, " — هر توافقی بیرون از این بازه برای یکی از دو طرف بدتر از جایگزینش است.")));
    else if (k.zopa === null) lines.push(h("p", { class: "warnline ng-nozopa" }, "با این برآورد، دو حد هم‌پوشانی ندارند (فاصله " + fa(k.gap) + ") — روی همین یک عدد توافقی که برای هر دو عقلانی باشد ممکن نیست (قضیه). سه راه: برآوردِ حدِ او را با شاهد بازبینی کن، موضوعِ دیگری بیفزا که برای او ارزان و برای تو باارزش باشد، یا آمادهٔ رفتن به سراغِ جایگزینت باش."));
    else lines.push(h("p", { class: "small muted" }, "حدِ خودت و برآوردِ حدِ او را بنویس تا محدودهٔ توافق حساب شود."));
    k.warn.forEach(function (w) { lines.push(h("p", { class: "warnline" }, w)); });
    if (c.firstBy === "them" && n0(c.firstOffer) != null) lines.push(h("p", { class: "ng-anchor" }, h("b", {}, "پیشنهادِ اولِ او لنگر است. "), "پیش از پاسخ به این سه نگاه کن (در آزمایش‌ها همین سه اثرِ لنگر را از بین برد): جایگزینِ او «" + (c.theirBatna || "؟") + "»، حدِ احتمالیِ او " + (n0(c.theirRes) == null ? "«؟»" : fa(n0(c.theirRes))) + "، و هدفِ خودت " + (n0(c.target) == null ? "«؟»" : fa(n0(c.target))) + "." + (k.offerOk === false ? " این پیشنهاد از حدِ خودت هم بدتر است." : "")));
    if (c.firstBy === "me" && k.offerOk === false) lines.push(h("p", { class: "warnline" }, "پیشنهادِ اولِ خودت از حدِ خودت بدتر است."));
    if (k.trades.length) lines.push(h("div", { class: "ng-trades" }, h("b", {}, "معامله‌های بُرد‌بُرد (ترتیبِ اولویتِ دو طرف برعکس است):"), h("ul", {}, k.trades.map(function (tr) { return h("li", {}, "«" + tr.give + "» را بده، «" + tr.get + "» را بگیر"); }))));
    else if (k.nIssues >= 2) lines.push(h("p", { class: "small muted" }, "در موضوع‌هایی که نوشتی ترتیبِ اولویتِ دو طرف یکی است — معاملهٔ بُرد‌بُردی از این‌ها درنمی‌آید؛ موضوعِ دیگری پیدا کن."));
    root.appendChild(h("section", { class: "card", "aria-live": "polite" }, h("h2", {}, "حسابِ کاربرگ"), lines));
    root.appendChild(h("section", { class: "card" }, h("h2", {}, "نتیجهٔ واقعی"), h("div", { class: "row gap wrap" },
      h("select", { "aria-label": "نتیجهٔ مذاکره", onchange: function (e) { c.outcome = e.target.value; c.outcomeAt = A.nowISO(); save(); } }, ["", "توافق شد", "توافق نشد — سراغِ جایگزین رفتم"].map(function (o) { return h("option", { value: o, selected: (c.outcome || "") === o ? true : null }, o || "— هنوز —"); })),
      fld("final", "عددِ نهایی (اگر توافق شد)", "عدد", "text")),
      k.finalOk === false ? h("p", { class: "warnline" }, "توافقِ نهایی از حدِ خودت بدتر شد — بازبینی کن چه چیزی حد را شکست (لنگر؟ فشارِ زمان؟).") : k.finalOk ? h("p", { class: "small" }, "توافق در محدودهٔ خودت ماند.") : null,
      fld("lesson", "درسِ این مذاکره برای دفعهٔ بعد", "یک جمله")));
    root.appendChild(h("button", { class: "linkish", type: "button", onclick: function () { A.go("negot"); } }, "← همهٔ کاربرگ‌های مذاکره"));
    return root;
  };

  /* ---------- ✂️ از صفر (کمبودِ dc_sunk_cost، ناظرِ عمومی ۲۰۲۶-۱۲-۰۶) ----------
     سه پرسشِ کلیدیِ حوزه همان سه بخشِ فرم‌اند: «اگر امروز از صفر شروع می‌کردم باز همین را برمی‌گزیدم؟»، «کدام بخش از هزینه‌ها واقعاً برمی‌گردد؟»،
     «ادامه‌دادن چه چیزِ آینده‌ای برایم دارد؟». قضیهٔ حوزه (تعریف + جمع‌پذیریِ A3): هزینهٔ برنگشتنیِ c از همهٔ شاخه‌ها یکسان کم می‌شود ⇒
     (سودِ آیندهٔ الف − c) − (سودِ آیندهٔ ب − c) = تفاوتِ سودِ آینده ⇒ رتبه‌بندی بی c همان است. پس حساب فقط «سودِ آینده − هزینهٔ آینده» ِ هر گزینه را
     می‌سنجد و گذشته را جدا نشان می‌دهد. بخشِ برگشت‌پذیرِ گذشته (فروشِ دوباره، بازپرداخت) هزینهٔ ازدست‌رفته نیست ⇒ در سودِ آیندهٔ گزینه‌ای می‌آید که آن را
     برمی‌گرداند. گزارهٔ outside ِ حوزه («پایبندی همیشه خطاست») ادعا نمی‌شود: پیامدِ آیندهٔ پنهان (اعتبار، تعهد، اطلاع) اگر واقعی است عددش در سودِ آینده
     می‌آید و دیگر هزینهٔ ازدست‌رفته نیست. هشدار فقط وقتی که گرایشِ تو یا انتخابِ «از صفر» ِ تو از بهترینِ حساب پایین‌تر است — بی آستانهٔ قراردادی. */
  A.freshCalc = function (c) {
    var out = { sunk: 0, back: 0, opts: [], best: [], warn: [] };
    (c.sunk || []).forEach(function (x) { var a = n0(x.amt), b = n0(x.back); if (a == null) return; b = b == null ? 0 : Math.min(Math.max(b, 0), a); out.sunk += a - b; out.back += b; });
    (c.opts || []).forEach(function (o, i) { var g = n0(o.gain), k = n0(o.cost); if (!(o.t || "").trim() || g == null) return; out.opts.push({ i: i, t: o.t.trim(), net: g - (k == null ? 0 : k) }); });
    if (out.opts.length) { var mx = Math.max.apply(null, out.opts.map(function (o) { return o.net; })); out.best = out.opts.filter(function (o) { return o.net === mx; }).map(function (o) { return o.i; }); out.max = mx; }
    var byI = function (i) { return out.opts.filter(function (o) { return String(o.i) === String(i); })[0]; };
    var ln = c.lean === "" || c.lean == null ? null : byI(c.lean), fr = c.fresh === "" || c.fresh == null ? null : byI(c.fresh);
    if (out.opts.length >= 2 && ln && ln.net < out.max) { out.leanBelow = ln.net - out.max; out.warn.push("گرایشِ فعلی‌ات «" + ln.t + "» در حسابِ آینده " + fa(out.max - ln.net) + " واحد از بهترین گزینه پایین‌تر است. هزینهٔ گذشته (" + fa(out.sunk) + ") در همهٔ گزینه‌ها یکسان است و فرقی نمی‌سازد (قضیه) — اگر چیزِ دیگری تو را به این سو می‌کشد، پیامدِ آینده‌اش را در بخشِ ۳ بنویس."); }
    if (ln && fr && ln.i !== fr.i) { out.freshDiff = true; out.warn.push("اگر امروز از صفر شروع می‌کردی «" + fr.t + "» را برمی‌گزیدی ولی گرایشت «" + ln.t + "» است. فرقِ این دو موقعیت فقط گذشته است — یا پیامدی در آینده که هنوز ننوشته‌ای."); }
    return out;
  };
  A.V.fresh = function (arg) {
    var root = h("div", { class: "page", dir: "rtl" });
    root.appendChild(A.head("تصمیم و برنامه‌ریزی", "✂️ از صفر: هزینه‌ای که برنمی‌گردد", "ادامه بدهم چون این‌همه خرج کرده‌ام؟ پول، وقت یا زحمتی که در هیچ گزینه برنمی‌گردد از همهٔ گزینه‌ها یکسان کم می‌شود؛ پس فقط آینده گزینه‌ها را از هم جدا می‌کند — قضیه، نه پند."));
    var c = arg && S.get(arg);
    if (!c) {
      var list = S.all("fresh").sort(function (a, b) { return String(b.created || "").localeCompare(String(a.created || "")); });
      var t = h("input", { type: "text", id: "frT", placeholder: "مثلاً «ادامهٔ این رشته»، «تعمیرِ دوبارهٔ ماشین»، «پروژه‌ای که نیمه‌کاره است»" });
      root.appendChild(h("section", { class: "card" }, h("h2", {}, "تصمیمِ تازه"), h("label", { for: "frT" }, "دربارهٔ چه؟"), t,
        h("button", { class: "btn", type: "button", onclick: function () {
          if (!t.value.trim()) { A.toast("اول بنویس تصمیم دربارهٔ چیست.", "bad"); return; }
          var x = S.put({ id: A.uid("fr"), type: "fresh", title: t.value.trim(), sunk: [{ t: "", amt: "", back: "" }], opts: [{ t: "ادامه", gain: "", cost: "" }, { t: "رهاکردن", gain: "", cost: "" }] });
          A.go("fresh", x.id);
        } }, "ساختنِ کاربرگ")));
      root.appendChild(h("section", { class: "card" }, h("h2", {}, "کاربرگ‌های تو (" + fa(list.length) + ")"), list.length ? h("ul", {}, list.map(function (x) { var k = A.freshCalc(x); return h("li", {}, h("button", { class: "linkish", type: "button", onclick: function () { A.go("fresh", x.id); } }, x.title), h("span", { class: "small muted" }, (k.best.length ? " — بهترین در حسابِ آینده: " + k.best.map(function (i) { return "«" + x.opts[i].t + "»"; }).join("، ") : "") + (x.chose ? " · برگزیدی: " + x.chose : ""))); })) : h("p", { class: "small muted" }, "هنوز کاربرگی نساخته‌ای.")));
      return root;
    }
    function save() { S.put(c); A.render(); }
    function inp(o, key, label, ph, w) { return h("input", { type: "text", "aria-label": label, placeholder: ph, value: o[key] == null ? "" : o[key], style: w ? { width: w } : null, onchange: function (e) { o[key] = e.target.value; save(); } }); }
    var k = A.freshCalc(c);
    c.sunk = c.sunk || []; c.opts = c.opts || [];
    root.appendChild(h("section", { class: "card" }, h("h2", {}, "«" + c.title + "» — ۱) آنچه تا امروز خرج شده"),
      h("p", { class: "small muted" }, "پول، وقت یا زحمت — هر کدام با یک واحد (مثلاً میلیون تومان یا ساعت؛ در یک کاربرگ یک واحد). ستونِ دوم: اگر رها کنی چقدرش برمی‌گردد (فروشِ دوباره، بازپرداخت)؛ همان بخش هزینهٔ ازدست‌رفته نیست."),
      h("div", { class: "col gap" }, c.sunk.map(function (x, i) {
        return h("div", { class: "row gap wrap card soft fr-sunk", "data-i": i }, h("b", {}, fa(i + 1) + ")"), inp(x, "t", "هزینهٔ گذشتهٔ " + fa(i + 1), "مثلاً «شهریهٔ دو ترم»"),
          h("span", { class: "small" }, "مقدار:"), inp(x, "amt", "مقدارِ هزینهٔ گذشتهٔ " + fa(i + 1), "عدد", "7em"),
          h("span", { class: "small" }, "برمی‌گردد:"), inp(x, "back", "بخشِ برگشت‌پذیرِ هزینهٔ گذشتهٔ " + fa(i + 1), "عدد یا خالی", "7em"));
      })),
      h("div", { class: "row gap wrap" }, h("button", { class: "btn sm", type: "button", onclick: function () { c.sunk.push({ t: "", amt: "", back: "" }); save(); } }, "+ هزینهٔ دیگر"),
        c.sunk.length > 1 ? h("button", { class: "btn sm ghost", type: "button", onclick: function () { c.sunk.pop(); save(); } }, "برداشتنِ آخری") : null),
      h("p", { class: "fr-sunktotal" }, "برنگشتنی: ", h("b", {}, fa(k.sunk)), k.back ? h("span", { class: "small muted" }, " · برگشت‌پذیر: " + fa(k.back) + " — این را در سودِ آیندهٔ گزینه‌ای بنویس که آن را برمی‌گرداند.") : null)));
    var optSel = function (key, label) { return h("div", { class: "col" }, h("label", { for: "fr_" + key }, label), h("select", { id: "fr_" + key, onchange: function (e) { c[key] = e.target.value; save(); } },
      [h("option", { value: "" }, "— هنوز —")].concat(c.opts.map(function (o, i) { return (o.t || "").trim() ? h("option", { value: String(i), selected: String(c[key]) === String(i) ? true : null }, o.t) : null; })))); };
    root.appendChild(h("section", { class: "card" }, h("h2", {}, "۲) گزینه‌ها — فقط از امروز به بعد"),
      h("p", { class: "small muted" }, "برای هر گزینه: سودِ آینده (با همان واحد) و هزینهٔ آینده‌ای که هنوز نپرداخته‌ای. هزینهٔ گذشته این‌جا نمی‌آید."),
      h("div", { class: "col gap" }, c.opts.map(function (o, i) {
        var mine = k.opts.filter(function (z) { return z.i === i; })[0];
        return h("div", { class: "row gap wrap card soft fr-opt" + (k.best.indexOf(i) >= 0 && k.opts.length >= 2 ? " fr-best" : ""), "data-i": i, style: k.best.indexOf(i) >= 0 && k.opts.length >= 2 ? { outline: "2px solid var(--ok, #2e7d32)" } : null }, h("b", {}, fa(i + 1) + ")"), inp(o, "t", "گزینهٔ " + fa(i + 1), "نامِ گزینه"),
          h("span", { class: "small" }, "سودِ آینده:"), inp(o, "gain", "سودِ آیندهٔ گزینهٔ " + fa(i + 1), "عدد", "7em"),
          h("span", { class: "small" }, "هزینهٔ آینده:"), inp(o, "cost", "هزینهٔ آیندهٔ گزینهٔ " + fa(i + 1), "عدد", "7em"),
          mine ? h("span", { class: "small" }, "خالصِ آینده: ", h("b", {}, fa(mine.net))) : null,
          inp(o, "hidden", "پیامدِ آیندهٔ دیگرِ گزینهٔ " + fa(i + 1), "پیامدِ دیگر؟ (اعتبار، قول، اطلاع)", "16em"));
      })),
      h("div", { class: "row gap wrap" }, h("button", { class: "btn sm", type: "button", onclick: function () { c.opts.push({ t: "", gain: "", cost: "" }); save(); } }, "+ گزینهٔ دیگر"),
        c.opts.length > 2 ? h("button", { class: "btn sm ghost", type: "button", onclick: function () { c.opts.pop(); save(); } }, "برداشتنِ آخری") : null)));
    root.appendChild(h("section", { class: "card" }, h("h2", {}, "۳) آزمونِ «از صفر»"),
      h("div", { class: "row gap wrap" }, optSel("fresh", "اگر امروز از صفر شروع می‌کردی (بی هیچ خرجِ گذشته)، کدام را برمی‌گزیدی؟"), optSel("lean", "گرایشِ فعلی‌ات کدام است؟"))));
    var lines = [];
    if (k.opts.length >= 2) lines.push(h("p", { class: "fr-bestline" }, "بهترین در حسابِ آینده: ", h("b", {}, k.best.map(function (i) { return "«" + c.opts[i].t + "»"; }).join(" و ")), " (خالص " + fa(k.max) + ")", h("span", { class: "small muted" }, " — اگر هزینهٔ برنگشتنی (" + fa(k.sunk) + ") را از همه کم کنی، ترتیب همین می‌ماند.")));
    else lines.push(h("p", { class: "small muted" }, "دست‌کم دو گزینه را با نام و سودِ آینده بنویس تا حساب شود."));
    k.warn.forEach(function (w) { lines.push(h("p", { class: "warnline fr-warn" }, w)); });
    var hid = c.opts.filter(function (o) { return (o.hidden || "").trim(); });
    if (hid.length) lines.push(h("p", { class: "small fr-hidden" }, "پیامدهای دیگری که نوشتی (" + hid.map(function (o) { return "«" + o.hidden.trim() + "»"; }).join("، ") + ") آینده‌اند نه گذشته: اگر واقعی‌اند، ارزششان را در «سودِ آینده» ِ همان گزینه بیاور — آن‌وقت ادامه‌دادن خطای هزینهٔ ازدست‌رفته نیست."));
    root.appendChild(h("section", { class: "card", "aria-live": "polite" }, h("h2", {}, "حسابِ کاربرگ"), lines));
    root.appendChild(h("section", { class: "card" }, h("h2", {}, "تصمیم و بازبینی"), h("div", { class: "row gap wrap" },
      h("div", { class: "col" }, h("label", { for: "fr_chose" }, "چه کردی؟"), h("select", { id: "fr_chose", onchange: function (e) { c.chose = e.target.value; c.choseAt = A.nowISO(); save(); } },
        [h("option", { value: "" }, "— هنوز —")].concat(c.opts.map(function (o) { return (o.t || "").trim() ? h("option", { value: o.t, selected: c.chose === o.t ? true : null }, o.t) : null; })))),
      h("div", { class: "col" }, h("label", { for: "fr_lesson" }, "بعداً: آینده همان‌طور شد که حساب کرده بودی؟"), h("input", { type: "text", id: "fr_lesson", placeholder: "یک جمله", value: c.lesson || "", onchange: function (e) { c.lesson = e.target.value; save(); } })))));
    root.appendChild(h("button", { class: "linkish", type: "button", onclick: function () { A.go("fresh"); } }, "← همهٔ کاربرگ‌های «از صفر»"));
    return root;
  };

  /* ---------- 🌳 درختِ تصمیم (کمبودِ dc_expected_utility، ناظرِ عمومی ۲۰۲۶-۱۲-۰۹) ----------
     سه پرسشِ کلیدیِ حوزه سه خروجیِ حساب‌اند: «جمعِ احتمال‌ها یک می‌شود؟»، «گزینه‌ای هست که در هر حالت از دیگری بدتر نباشد؟»، «ارزش دارد پیش از تصمیم
     اطلاعات جمع کنم؟». جدولِ گزینه × حالت: حالت‌ها ناسازگار و فراگیرند و احتمالشان برای همهٔ گزینه‌ها یکی است (احتمالِ حالتِ جهان به انتخابِ تو بسته
     نیست؛ اگر هست، حالت‌ها را جدا تعریف کن). سه قضیهٔ حوزه (A1–A3 + تعریف): (۱) Σp = ۱۰۰٪ وگرنه درخت ناسازگار است و EU گزارش نمی‌شود؛
     (۲) چیرگی (در هر حالت ≥ و دست‌کم در یکی >) با هر توزیعی EU کمتر نمی‌دهد ⇒ بی احتمال هم گفته می‌شود؛ (۳) ارزشِ اطلاعاتِ کامل
     EVPI = Σ pᵢ·maxₒ uₒᵢ − maxₒ EU ≥ ۰ — سقفِ آنچه دانستنِ حالت پیش از انتخاب می‌ارزد. گزارهٔ outside («EU تنها معیارِ عقلانی است») ادعا نمی‌شود:
     کنارِ EU بدترین پیامدِ هر گزینه هم نشان داده می‌شود و گرایشِ دور از بیشینهٔ EU فقط با عدد گفته می‌شود، نه «خطا». بی آستانهٔ قراردادی. */
  A.dtreeCalc = function (c) {
    var st = (c.states || []).map(function (s, i) { return { i: i, t: (s.t || "").trim(), p: n0(s.p) }; }).filter(function (s) { return s.t; });
    var out = { states: st, opts: [], sum: null, probOk: false, dom: [], warn: [], best: [] };
    var ps = st.map(function (s) { return s.p; });
    if (st.length && ps.every(function (p) { return p != null; })) { out.sum = ps.reduce(function (a, b) { return a + b; }, 0); out.probOk = ps.every(function (p) { return p >= 0; }) && Math.abs(out.sum - 100) < 1e-9; }
    (c.opts || []).forEach(function (o, i) {
      if (!(o.t || "").trim()) return;
      var u = st.map(function (s) { return n0((o.u || {})[s.i]); });
      var full = u.length > 0 && u.every(function (x) { return x != null; });
      var r = { i: i, t: o.t.trim(), u: u, full: full, min: full ? Math.min.apply(null, u) : null };
      if (full && out.probOk) r.eu = Math.round(u.reduce(function (a, x, k) { return a + x * st[k].p / 100; }, 0) * 1e9) / 1e9;
      out.opts.push(r);
    });
    var full = out.opts.filter(function (o) { return o.full; });
    full.forEach(function (a) { full.forEach(function (b) {
      if (a === b) return;
      var ge = a.u.every(function (x, k) { return x >= b.u[k]; }), gt = a.u.some(function (x, k) { return x > b.u[k]; });
      if (ge && gt) out.dom.push({ by: a.i, of: b.i, byT: a.t, ofT: b.t });
    }); });
    if (out.sum != null && !out.probOk) out.warn.push(ps.some(function (p) { return p < 0; }) ? "احتمالِ منفی معنا ندارد (A2)." : "جمعِ احتمالِ حالت‌ها " + fa(out.sum) + "٪ است نه ۱۰۰٪ — حالتی جا افتاده یا دوبار شمرده شده (قضیه). تا درست نشود ارزشِ مورد انتظار حساب نمی‌شود.");
    var withEU = full.filter(function (o) { return o.eu != null; });
    if (withEU.length) {
      out.max = Math.max.apply(null, withEU.map(function (o) { return o.eu; }));
      out.best = withEU.filter(function (o) { return o.eu === out.max; }).map(function (o) { return o.i; });
      if (withEU.length === full.length && full.length >= 2) out.evpi = Math.round((st.reduce(function (a, s, k) { return a + s.p / 100 * Math.max.apply(null, full.map(function (o) { return o.u[k]; })); }, 0) - out.max) * 1e9) / 1e9;
    }
    var ln = c.lean === "" || c.lean == null ? null : out.opts.filter(function (o) { return String(o.i) === String(c.lean); })[0];
    if (ln) {
      var d = out.dom.filter(function (x) { return x.of === ln.i; })[0];
      if (d) out.warn.push("گرایشِ فعلی‌ات «" + ln.t + "» زیرِ چیرگیِ «" + d.byT + "» است: در هیچ حالتی بهتر نیست و دست‌کم در یکی بدتر است — با هر احتمالی (قضیه). اگر چیزی در جدول نیامده، حالت یا پیامدش را بیفزا.");
      else if (ln.eu != null && out.best.length && ln.eu < out.max) { out.leanGap = out.max - ln.eu; out.warn.push("گرایشِ فعلی‌ات «" + ln.t + "» در مطلوبیتِ مورد انتظار " + fa(Math.round(out.leanGap * 1e6) / 1e6) + " واحد زیرِ بیشینه است. این به‌تنهایی خطا نیست (EU تنها معیار نیست — بدترین پیامد را هم ببین)، ولی اگر دلیلش اطمینان از پیامدِ قطعی است، همان را در مطلوبیت‌ها بیاور."); }
    }
    return out;
  };
  A.V.dtree = function (arg) {
    var root = h("div", { class: "page", dir: "rtl" });
    root.appendChild(A.head("تصمیم و برنامه‌ریزی", "🌳 درختِ تصمیم: گزینه × حالت", "هر گزینه در هر حالتِ جهان چه پیامدی دارد؟ با احتمالِ حالت‌ها ارزشِ مورد انتظار، با مقایسهٔ حالت‌به‌حالت چیرگی، و با «اگر از پیش می‌دانستم» ارزشِ اطلاعات — هر سه قضیه، نه پند."));
    var c = arg && S.get(arg);
    if (!c) {
      var list = S.all("dtree").sort(function (a, b) { return String(b.created || "").localeCompare(String(a.created || "")); });
      var t = h("input", { type: "text", id: "dtT", placeholder: "مثلاً «پذیرفتنِ پیشنهادِ کارِ تازه»، «خریدِ خانه امسال یا سالِ بعد»" });
      root.appendChild(h("section", { class: "card" }, h("h2", {}, "تصمیمِ تازه"), h("label", { for: "dtT" }, "دربارهٔ چه؟"), t,
        h("button", { class: "btn", type: "button", onclick: function () {
          if (!t.value.trim()) { A.toast("اول بنویس تصمیم دربارهٔ چیست.", "bad"); return; }
          var x = S.put({ id: A.uid("dt"), type: "dtree", title: t.value.trim(), states: [{ t: "", p: "" }, { t: "", p: "" }], opts: [{ t: "", u: {} }, { t: "", u: {} }] });
          A.go("dtree", x.id);
        } }, "ساختنِ جدول")));
      root.appendChild(h("section", { class: "card" }, h("h2", {}, "جدول‌های تو (" + fa(list.length) + ")"), list.length ? h("ul", {}, list.map(function (x) { var k = A.dtreeCalc(x); return h("li", {}, h("button", { class: "linkish", type: "button", onclick: function () { A.go("dtree", x.id); } }, x.title), h("span", { class: "small muted" }, (k.best.length ? " — بیشینهٔ مطلوبیتِ مورد انتظار: " + k.best.map(function (i) { return "«" + x.opts[i].t + "»"; }).join("، ") : "") + (x.chose ? " · برگزیدی: " + x.chose : ""))); })) : h("p", { class: "small muted" }, "هنوز جدولی نساخته‌ای.")));
      return root;
    }
    c.states = c.states || []; c.opts = c.opts || [];
    function save() { S.put(c); A.render(); }
    function inp(o, key, label, ph, w) { return h("input", { type: "text", "aria-label": label, placeholder: ph, value: o[key] == null ? "" : o[key], style: w ? { width: w } : null, onchange: function (e) { o[key] = e.target.value; save(); } }); }
    var k = A.dtreeCalc(c);
    root.appendChild(h("section", { class: "card" }, h("h2", {}, "«" + c.title + "» — ۱) حالت‌های جهان"),
      h("p", { class: "small muted" }, "چیزهایی که دستِ تو نیست و یکی‌شان رخ می‌دهد (ناسازگار و فراگیر)، هر کدام با احتمالِ درصدی. جمع باید ۱۰۰ شود."),
      h("div", { class: "col gap" }, c.states.map(function (s, i) {
        return h("div", { class: "row gap wrap card soft dt-state", "data-i": i }, h("b", {}, fa(i + 1) + ")"), inp(s, "t", "حالتِ " + fa(i + 1), "مثلاً «شرکت رشد می‌کند»"),
          h("span", { class: "small" }, "احتمال (٪):"), inp(s, "p", "احتمالِ حالتِ " + fa(i + 1), "۰ تا ۱۰۰", "6em"));
      })),
      h("div", { class: "row gap wrap" }, h("button", { class: "btn sm", type: "button", onclick: function () { c.states.push({ t: "", p: "" }); save(); } }, "+ حالتِ دیگر"),
        c.states.length > 1 ? h("button", { class: "btn sm ghost", type: "button", onclick: function () { c.states.pop(); save(); } }, "برداشتنِ آخری") : null),
      h("p", { class: "dt-sum" + (k.sum != null && !k.probOk ? " warnline" : "") }, "جمعِ احتمال‌ها: ", h("b", {}, k.sum == null ? "—" : fa(k.sum) + "٪"), k.probOk ? " ✓" : "")));
    root.appendChild(h("section", { class: "card" }, h("h2", {}, "۲) گزینه‌ها و پیامد در هر حالت"),
      h("p", { class: "small muted" }, "برای هر گزینه، پیامدِ آن در هر حالت را با یک عدد (یک واحدِ مشترک: میلیون تومان، یا نمرهٔ مطلوبیت از دیدِ خودت) بنویس."),
      h("div", { class: "col gap" }, c.opts.map(function (o, i) {
        o.u = o.u || {};
        var mine = k.opts.filter(function (z) { return z.i === i; })[0], isBest = k.best.indexOf(i) >= 0 && k.opts.length >= 2, isDom = k.dom.some(function (d) { return d.of === i; });
        return h("div", { class: "row gap wrap card soft dt-opt" + (isBest ? " dt-best" : "") + (isDom ? " dt-dominated" : ""), "data-i": i, style: isBest ? { outline: "2px solid var(--ok, #2e7d32)" } : null },
          h("b", {}, fa(i + 1) + ")"), inp(o, "t", "گزینهٔ " + fa(i + 1), "نامِ گزینه"),
          c.states.map(function (s, j) { return (s.t || "").trim() ? h("span", { class: "row gap" }, h("span", { class: "small" }, "اگر «" + s.t.trim() + "»:"), inp(o.u, j, "پیامدِ گزینهٔ " + fa(i + 1) + " در حالتِ " + fa(j + 1), "عدد", "6em")) : null; }),
          mine && mine.eu != null ? h("span", { class: "small" }, "مطلوبیتِ مورد انتظار: ", h("b", {}, fa(mine.eu))) : null,
          mine && mine.min != null ? h("span", { class: "small muted" }, " · بدترین: " + fa(mine.min)) : null,
          isDom ? h("span", { class: "small warnline" }, " · زیرِ چیرگی") : null);
      })),
      h("div", { class: "row gap wrap" }, h("button", { class: "btn sm", type: "button", onclick: function () { c.opts.push({ t: "", u: {} }); save(); } }, "+ گزینهٔ دیگر"),
        c.opts.length > 2 ? h("button", { class: "btn sm ghost", type: "button", onclick: function () { c.opts.pop(); save(); } }, "برداشتنِ آخری") : null)));
    root.appendChild(h("section", { class: "card" }, h("h2", {}, "۳) گرایشِ فعلی"), h("div", { class: "col" }, h("label", { for: "dt_lean" }, "پیش از دیدنِ حساب، به کدام گرایش داری؟"),
      h("select", { id: "dt_lean", onchange: function (e) { c.lean = e.target.value; save(); } }, [h("option", { value: "" }, "— هنوز —")].concat(c.opts.map(function (o, i) { return (o.t || "").trim() ? h("option", { value: String(i), selected: String(c.lean) === String(i) ? true : null }, o.t) : null; }))))));
    var lines = [];
    k.dom.forEach(function (d) { lines.push(h("p", { class: "dt-domline" }, "«" + d.byT + "» بر «" + d.ofT + "» چیره است: در هیچ حالتی بدتر نیست و دست‌کم در یکی بهتر است — با هر احتمالی کنار گذاشتنِ «" + d.ofT + "» چیزی کم نمی‌کند.")); });
    if (k.best.length && k.opts.length >= 2) lines.push(h("p", { class: "dt-bestline" }, "بیشینهٔ مطلوبیتِ مورد انتظار: ", h("b", {}, k.best.map(function (i) { return "«" + c.opts[i].t + "»"; }).join(" و ")), " (" + fa(k.max) + ")"));
    else if (!k.dom.length) lines.push(h("p", { class: "small muted" }, "حالت‌ها با احتمالِ جمعاً ۱۰۰ و دست‌کم دو گزینه با همهٔ پیامدها را بنویس تا حساب شود."));
    if (k.evpi != null) lines.push(h("p", { class: "dt-evpi" }, "ارزشِ اطلاعاتِ کامل: ", h("b", {}, fa(k.evpi)), h("span", { class: "small muted" }, k.evpi > 0 ? " — اگر پیش از انتخاب می‌دانستی کدام حالت رخ می‌دهد، تا این اندازه بهتر می‌شدی؛ پرس‌وجو، آزمایش یا صبری که بیش از این بیرزد، نمی‌ارزد (و اطلاعاتِ ناقص کمتر از این می‌ارزد)." : " — دانستنِ حالت پیش از انتخاب چیزی را عوض نمی‌کند: یک گزینه در همهٔ حالت‌ها بهترین است؛ جمع‌کردنِ اطلاعات برای این تصمیم لازم نیست.")));
    k.warn.forEach(function (w) { lines.push(h("p", { class: "warnline dt-warn" }, w)); });
    root.appendChild(h("section", { class: "card", "aria-live": "polite" }, h("h2", {}, "حسابِ جدول"), lines));
    root.appendChild(h("section", { class: "card" }, h("h2", {}, "تصمیم و بازبینی"), h("div", { class: "row gap wrap" },
      h("div", { class: "col" }, h("label", { for: "dt_chose" }, "چه کردی؟"), h("select", { id: "dt_chose", onchange: function (e) { c.chose = e.target.value; c.choseAt = A.nowISO(); save(); } },
        [h("option", { value: "" }, "— هنوز —")].concat(c.opts.map(function (o) { return (o.t || "").trim() ? h("option", { value: o.t, selected: c.chose === o.t ? true : null }, o.t) : null; })))),
      h("div", { class: "col" }, h("label", { for: "dt_happened" }, "بعداً: کدام حالت رخ داد؟"), h("select", { id: "dt_happened", onchange: function (e) { c.happened = e.target.value; save(); } },
        [h("option", { value: "" }, "— هنوز —")].concat(c.states.map(function (s) { return (s.t || "").trim() ? h("option", { value: s.t, selected: c.happened === s.t ? true : null }, s.t) : null; })))),
      h("div", { class: "col" }, h("label", { for: "dt_lesson" }, "درس: پیامد همان بود که نوشته بودی؟"), h("input", { type: "text", id: "dt_lesson", placeholder: "یک جمله", value: c.lesson || "", onchange: function (e) { c.lesson = e.target.value; save(); } }))),
      h("p", { class: "small muted" }, "نتیجهٔ خوب یا بد به‌تنهایی کیفیتِ این تصمیم را نشان نمی‌دهد؛ جدولِ زمانِ تصمیم همین‌جا می‌ماند تا بعداً با آن بسنجی.")));
    root.appendChild(h("button", { class: "linkish", type: "button", onclick: function () { A.go("dtree"); } }, "← همهٔ جدول‌های تصمیم"));
    return root;
  };

  /* ---------- 🧯 پیش‌مرگ (کمبودِ dc_premortem_redteam، ناظرِ عمومی ۲۰۲۶-۱۲-۱۳) ----------
     روشِ Klein (2007): «فرض کن یک سال بعد است و این طرح شکست خورده — چرا؟» (آیندهٔ گذشته‌نگر؛ گزارهٔ empirical ِ حوزه با منبع، نه وعدهٔ نتیجه).
     سه پرسشِ کلیدیِ حوزه سه بخشِ کاربرگ‌اند: دلیل‌های شکست (هر کدام با احتمال و اقدامِ پیشگیرانه)، صدای مخالف (تیمِ قرمز)، و «خطرهای کوچک روی‌هم».
     قضیهٔ حوزه (A1–A3): برای خطرهای مستقل P(دست‌کم یکی) = ۱ − Π(۱ − pᵢ)؛ و **بی فرضِ استقلال** همیشه maxᵢ pᵢ ≤ P(دست‌کم یکی) ≤ min(۱, Σpᵢ)
     (هر جزء زیرمجموعهٔ اجتماع است — A1؛ کرانِ بالا جمع‌پذیری/بول). پس «حسِ کلیِ» شکست که از بزرگ‌ترین دلیل کمتر باشد ناسازگار است و هشدار می‌گیرد؛
     بالاتر از جمع هم. اقدامِ پیشگیرانه احتمالِ «پس از اقدام» دارد و همان سه عدد برای «پس از اقدام» هم حساب می‌شود — تفاوت = سهمِ اقدام‌ها از دیدِ خودت.
     گزارهٔ outside («پیش‌مرگ تصمیم را بهتر می‌کند») ادعا نمی‌شود؛ بی آستانهٔ قراردادی. پیگیری: تاریخِ بازبینی در «امروز»، و این‌که کدام دلیل رخ داد. */
  A.pmCalc = function (c) {
    var out = { rs: [], warn: [] };
    (c.reasons || []).forEach(function (r, i) {
      if (!(r.t || "").trim()) return;
      var p = n0(r.p), q = n0(r.pa);
      out.rs.push({ i: i, t: r.t.trim(), p: p, pa: q == null ? p : q, act: (r.act || "").trim() });
    });
    var bad = out.rs.filter(function (r) { return (r.p != null && (r.p < 0 || r.p > 100)) || (r.pa != null && (r.pa < 0 || r.pa > 100)); });
    if (bad.length) out.warn.push("احتمال باید میانِ ۰ و ۱۰۰ باشد (A2) — «" + bad[0].t + "».");
    function agg(key) {
      var ps = out.rs.map(function (r) { return r[key]; });
      if (!ps.length || ps.some(function (p) { return p == null || p < 0 || p > 100; })) return null;
      var none = ps.reduce(function (a, p) { return a * (1 - p / 100); }, 1), sum = ps.reduce(function (a, p) { return a + p; }, 0);
      var r6 = function (x) { return Math.round(x * 1e6) / 1e6; };
      return { indep: r6(100 * (1 - none)), lo: Math.max.apply(null, ps), hi: Math.min(100, r6(sum)) };
    }
    out.before = agg("p"); out.after = agg("pa");
    out.noAct = out.rs.filter(function (r) { return !r.act; }).map(function (r) { return r.i; });
    out.worse = out.rs.filter(function (r) { return r.p != null && r.pa != null && r.pa > r.p; }).map(function (r) { return r.t; });
    if (out.worse.length) out.warn.push("پس از اقدام، احتمالِ «" + out.worse[0] + "» بیشتر از پیش از اقدام نوشته شده — اگر اقدام خطر را بیشتر می‌کند، خودش یک دلیلِ شکستِ تازه است؛ جدا بنویسش.");
    var g = n0(c.gut);
    if (g != null && out.before) {
      if (g < out.before.lo) out.warn.push("پیش از فهرست‌کردن، احتمالِ شکست را " + fa(g) + "٪ دانستی، ولی یک دلیلِ تنها را " + fa(out.before.lo) + "٪ می‌دانی — شکست دست‌کم به اندازهٔ هر یک از دلیل‌هایش محتمل است (قضیه). یکی از این دو برآورد را بازبینی کن.");
      else if (g > out.before.hi) out.warn.push("حسِ کلیِ شکست (" + fa(g) + "٪) از جمعِ همهٔ دلیل‌ها (" + fa(out.before.hi) + "٪) بیشتر است — یعنی دلیلی هست که هنوز ننوشته‌ای. بنویسش.");
    }
    return out;
  };
  A.V.pmort = function (arg) {
    var root = h("div", { class: "page", dir: "rtl" });
    root.appendChild(A.head("تصمیم و برنامه‌ریزی", "🧯 پیش‌مرگ: اگر شکست خورده باشد، چرا؟", "پیش از اجرای یک طرح، فرض کن زمانش گذشته و شکست خورده؛ دلیل‌ها را با احتمال و اقدامِ پیشگیرانه بنویس، صدای مخالف را بشنو، و ببین خطرهای کوچک روی‌هم چقدر می‌شوند."));
    var c = arg && S.get(arg);
    if (!c) {
      var list = S.all("pmort").sort(function (a, b) { return String(b.created || "").localeCompare(String(a.created || "")); });
      var t = h("input", { type: "text", id: "pmT", placeholder: "مثلاً «مهاجرت تا پایانِ سال»، «راه‌اندازیِ کسب‌وکارِ کوچک»" });
      root.appendChild(h("section", { class: "card" }, h("h2", {}, "طرحِ تازه"), h("label", { for: "pmT" }, "کدام طرح یا تصمیم؟"), t,
        h("button", { class: "btn", type: "button", onclick: function () {
          if (!t.value.trim()) { A.toast("اول بنویس طرح چیست.", "bad"); return; }
          var x = S.put({ id: A.uid("pm"), type: "pmort", title: t.value.trim(), reasons: [{ t: "", p: "", act: "", pa: "" }, { t: "", p: "", act: "", pa: "" }, { t: "", p: "", act: "", pa: "" }] });
          A.go("pmort", x.id);
        } }, "شروعِ پیش‌مرگ")));
      root.appendChild(h("section", { class: "card" }, h("h2", {}, "پیش‌مرگ‌های تو (" + fa(list.length) + ")"), list.length ? h("ul", {}, list.map(function (x) { var k = A.pmCalc(x); return h("li", {}, h("button", { class: "linkish", type: "button", onclick: function () { A.go("pmort", x.id); } }, x.title), h("span", { class: "small muted" }, (k.before ? " — دست‌کم یک دلیل (مستقل): " + fa(k.before.indep) + "٪" : "") + (x.happened ? " · نتیجه: " + x.happened : ""))); })) : h("p", { class: "small muted" }, "هنوز پیش‌مرگی ننوشته‌ای.")));
      return root;
    }
    c.reasons = c.reasons || [];
    function save() { S.put(c); A.render(); }
    function inp(o, key, label, ph, w, type) { return h("input", { type: type || "text", "aria-label": label, placeholder: ph, value: o[key] == null ? "" : o[key], style: w ? { width: w } : null, onchange: function (e) { o[key] = e.target.value; save(); } }); }
    var k = A.pmCalc(c);
    root.appendChild(h("section", { class: "card" }, h("h2", {}, "«" + c.title + "» — ۰) پیش از فهرست"),
      h("div", { class: "row gap wrap" },
        h("div", { class: "col" }, h("label", { for: "pm_hz" }, "شکست را در چه زمانی تصور می‌کنی؟"), h("input", { type: "text", id: "pm_hz", placeholder: "مثلاً «یک سال بعد»", value: c.horizon || "", onchange: function (e) { c.horizon = e.target.value; save(); } })),
        h("div", { class: "col" }, h("label", { for: "pm_gut" }, "همین حالا، به حس، احتمالِ شکستِ این طرح چند درصد است؟"), h("input", { type: "text", id: "pm_gut", placeholder: "۰ تا ۱۰۰", style: { width: "6em" }, value: c.gut == null ? "" : c.gut, onchange: function (e) { c.gut = e.target.value; save(); } })))));
    root.appendChild(h("section", { class: "card" }, h("h2", {}, "۱) " + (c.horizon ? c.horizon.trim() + " است" : "زمانش گذشته است") + " و طرح شکست خورده — چرا؟"),
      h("p", { class: "small muted" }, "هر دلیل را به زمانِ گذشته بنویس («پول تمام شد»)، با احتمالِ رخ‌دادنش از دیدِ خودت، کاری که از حالا جلویش را می‌گیرد، و احتمالش پس از آن کار."),
      h("div", { class: "col gap" }, c.reasons.map(function (r, i) {
        var noAct = k.noAct.indexOf(i) >= 0 && (r.t || "").trim();
        return h("div", { class: "row gap wrap card soft pm-reason" + (noAct ? " pm-noact" : ""), "data-i": i }, h("b", {}, fa(i + 1) + ")"),
          inp(r, "t", "دلیلِ شکستِ " + fa(i + 1), "چه شد که شکست خورد؟"),
          h("span", { class: "small" }, "احتمال (٪):"), inp(r, "p", "احتمالِ دلیلِ " + fa(i + 1), "۰ تا ۱۰۰", "6em"),
          inp(r, "act", "اقدامِ پیشگیرانهٔ " + fa(i + 1), "از حالا چه می‌کنم؟"),
          h("span", { class: "small" }, "پس از اقدام (٪):"), inp(r, "pa", "احتمالِ دلیلِ " + fa(i + 1) + " پس از اقدام", "اگر خالی: همان", "8em"),
          noAct ? h("span", { class: "small warnline" }, "· هنوز اقدامی ندارد") : null);
      })),
      h("div", { class: "row gap wrap" }, h("button", { class: "btn sm", type: "button", onclick: function () { c.reasons.push({ t: "", p: "", act: "", pa: "" }); save(); } }, "+ دلیلِ دیگر"),
        c.reasons.length > 1 ? h("button", { class: "btn sm ghost", type: "button", onclick: function () { c.reasons.pop(); save(); } }, "برداشتنِ آخری") : null)));
    root.appendChild(h("section", { class: "card" }, h("h2", {}, "۲) صدای مخالف"),
      h("div", { class: "col" }, h("label", { for: "pm_red_who" }, "چه کسی بیشترین دلیل را برای ردِ این طرح دارد؟"), h("input", { type: "text", id: "pm_red_who", placeholder: "یک نفر یا یک نقش", value: c.redWho || "", onchange: function (e) { c.redWho = e.target.value; save(); } }),
        h("label", { for: "pm_red" }, "قوی‌ترین حرفش چیست؟ (به زبانِ خودِ او)"), h("textarea", { id: "pm_red", rows: 3, onchange: function (e) { c.red = e.target.value; save(); } }, c.red || ""),
        h("label", { for: "pm_red_ans" }, "پاسخِ تو — یا اگر حق با اوست، کدام دلیل را به فهرست افزودی؟"), h("input", { type: "text", id: "pm_red_ans", placeholder: "یک جمله", value: c.redAns || "", onchange: function (e) { c.redAns = e.target.value; save(); } }))));
    var lines = [];
    function aggLine(lbl, a, cls) { return h("p", { class: cls }, lbl, h("b", {}, fa(a.indep) + "٪"), h("span", { class: "small muted" }, " اگر دلیل‌ها مستقل باشند؛ بی فرضِ استقلال میانِ " + fa(a.lo) + "٪ و " + fa(a.hi) + "٪ (هرگز کمتر از بزرگ‌ترین دلیل، هرگز بیشتر از جمعشان).")); }
    if (k.before) {
      lines.push(aggLine("احتمالِ این‌که دست‌کم یکی از این دلیل‌ها رخ دهد: ", k.before, "pm-before"));
      if (k.after && (k.after.indep !== k.before.indep || k.after.hi !== k.before.hi)) lines.push(aggLine("پس از اقدام‌ها: ", k.after, "pm-after"));
    } else lines.push(h("p", { class: "small muted" }, "برای هر دلیلِ نوشته‌شده احتمالی بنویس تا جمعِ خطرها حساب شود."));
    k.warn.forEach(function (w) { lines.push(h("p", { class: "warnline pm-warn" }, w)); });
    lines.push(h("p", { class: "small muted" }, "این حساب فقط از برآوردهای خودت است؛ پیش‌مرگ دلیل‌های پنهان را پیدا می‌کند، ولی تضمینی برای بهترشدنِ تصمیم نیست."));
    root.appendChild(h("section", { class: "card", "aria-live": "polite" }, h("h2", {}, "۳) خطرهای کوچک روی‌هم"), lines));
    var dts = S.all("dtree").concat(S.all("fresh"));
    root.appendChild(h("section", { class: "card" }, h("h2", {}, "پیگیری"), h("div", { class: "row gap wrap" },
      h("div", { class: "col" }, h("label", { for: "pm_link" }, "به کدام جدولِ تصمیم مربوط است؟ (اختیاری)"), h("select", { id: "pm_link", onchange: function (e) { c.link = e.target.value; save(); } },
        [h("option", { value: "" }, "— هیچ —")].concat(dts.map(function (d) { return h("option", { value: d.id, selected: c.link === d.id ? true : null }, (d.type === "dtree" ? "🌳 " : "✂️ ") + d.title); })))),
      h("div", { class: "col" }, h("label", { for: "pm_rev" }, "تاریخِ بازبینی"), h("input", { type: "date", id: "pm_rev", value: c.rev || "", onchange: function (e) { c.rev = e.target.value; save(); } })),
      h("div", { class: "col" }, h("label", { for: "pm_hap" }, "در بازبینی: چه شد؟"), h("select", { id: "pm_hap", onchange: function (e) { c.happened = e.target.value; c.happenedAt = A.nowISO(); save(); } },
        [h("option", { value: "" }, "— هنوز —"), h("option", { value: "موفق شد", selected: c.happened === "موفق شد" ? true : null }, "موفق شد")]
          .concat(k.rs.map(function (r) { return h("option", { value: r.t, selected: c.happened === r.t ? true : null }, "شکست: " + r.t); }))
          .concat([h("option", { value: "شکست به دلیلی که ننوشته بودم", selected: c.happened === "شکست به دلیلی که ننوشته بودم" ? true : null }, "شکست به دلیلی که ننوشته بودم")]))),
      h("div", { class: "col" }, h("label", { for: "pm_lesson" }, "درس"), h("input", { type: "text", id: "pm_lesson", placeholder: "یک جمله", value: c.lesson || "", onchange: function (e) { c.lesson = e.target.value; save(); } })))));
    root.appendChild(h("button", { class: "linkish", type: "button", onclick: function () { A.go("pmort"); } }, "← همهٔ پیش‌مرگ‌ها"));
    return root;
  };

  /* ---------- 🔁 اگر–آنگاه (کمبودِ dc_implementation_intentions، ناظرِ عمومی ۲۰۲۶-۱۲-۱۶) ----------
     نیتِ اجرایی (Gollwitzer & Sheeran 2006؛ Sheeran, Listrom & Gollwitzer 2024): هدف به یک نشانهٔ موقعیتی بسته می‌شود — «اگر [کی + کجا]، آنگاه [کار]» —
     و برای هر مانعِ محتمل یک پاسخِ از پیش آماده («اگر مانعِ M، آنگاه R»). سه پرسشِ کلیدیِ حوزه سه بخشِ کاربرگ‌اند: کی و کجا، مانع و پاسخ، و دیدنی‌بودنِ نشانه.
     گزارهٔ empirical ِ حوزه (اثرِ متوسط؛ بزرگ‌تر با قالبِ شرطی، انگیزهٔ بالا و تمرینِ برنامه) فقط با منبع گفته می‌شود — وعدهٔ نتیجه نیست، و هیچ آستانه‌ای برای «انگیزهٔ کافی» گذاشته نمی‌شود.
     ثبتِ واقعی: هر بار که نشانه رخ داد، «انجام دادم / ندادم». برآوردِ نرخِ اجرای هر برنامه (k+1)/(n+2) است (A4، همان قاعدهٔ a34_psy) — بی داده ½، نه صفر و نه یک.
     بازبینی: تاریخی که اگر رسید و از آن به بعد هیچ ثبتی نیست، در «امروز» می‌آید. */
  A.itCalc = function (c) {
    var out = { plans: [], miss: [], warn: [] };
    var m = c.main || {}, tw = function (s) { return String(s || "").trim(); };
    if (!tw(m.when)) out.miss.push("کی");
    if (!tw(m.where)) out.miss.push("کجا");
    if (!tw(m.act)) out.miss.push("چه کاری");
    out.sentence = out.miss.length ? "" : "اگر " + tw(m.when) + "، در " + tw(m.where) + "، آنگاه " + tw(m.act) + ".";
    out.plans.push({ i: 0, label: "برنامهٔ اصلی", ok: !out.miss.length });
    (c.obst || []).forEach(function (o, j) {
      if (!tw(o.ob)) return;
      if (!tw(o.act)) out.warn.push("برای مانعِ «" + tw(o.ob) + "» هنوز پاسخی آماده نیست — مانعِ بی‌پاسخ همان جایی است که برنامه می‌شکند.");
      out.plans.push({ i: j + 1, label: "اگر " + tw(o.ob) + (tw(o.act) ? "، آنگاه " + tw(o.act) : ""), ok: !!tw(o.act) });
    });
    var log = c.log || [];
    out.plans.forEach(function (p) {
      var L = log.filter(function (e) { return e.i === p.i; }), k = L.filter(function (e) { return e.done; }).length;
      p.n = L.length; p.k = k; p.est = Math.round(1000 * (k + 1) / (L.length + 2)) / 10;
    });
    var K = log.filter(function (e) { return e.done; }).length;
    out.all = { n: log.length, k: K, est: Math.round(1000 * (K + 1) / (log.length + 2)) / 10 };
    out.reh = (c.reh || []).length; out.lastReh = (c.reh || []).slice().sort().pop() || "";
    return out;
  };
  A.itDue = function (c, t) {
    if (!c.rev || c.rev > t || c.closed) return false;
    return !(c.log || []).some(function (e) { return e.d && e.d >= c.rev; });
  };
  A.V.ifthen = function (arg) {
    var root = h("div", { class: "page", dir: "rtl" });
    root.appendChild(A.head("تصمیم و برنامه‌ریزی", "🔁 اگر–آنگاه: هدف را به یک لحظهٔ مشخص ببند", "به‌جای «باید ورزش کنم» بنویس «اگر ساعتِ ۷ صبح در آشپزخانه چای ریختم، آنگاه کفشِ ورزشی را می‌پوشم»؛ برای مانع‌های محتمل پاسخِ آماده بگذار، و هر بار که لحظه رسید ثبت کن انجام دادی یا نه."));
    var c = arg && S.get(arg);
    if (!c) {
      var list = S.all("ifthen").sort(function (a, b) { return String(b.created || "").localeCompare(String(a.created || "")); });
      var t = h("input", { type: "text", id: "itT", placeholder: "مثلاً «هر روز ۲۰ دقیقه انگلیسی»، «سه بار در هفته ورزش»" });
      root.appendChild(h("section", { class: "card" }, h("h2", {}, "هدفِ تازه"), h("label", { for: "itT" }, "کدام هدف؟"), t,
        h("button", { class: "btn", type: "button", onclick: function () {
          if (!t.value.trim()) { A.toast("اول بنویس هدف چیست.", "bad"); return; }
          var x = S.put({ id: A.uid("it"), type: "ifthen", title: t.value.trim(), main: { when: "", where: "", act: "" }, obst: [{ ob: "", act: "" }, { ob: "", act: "" }], reh: [], log: [] });
          A.go("ifthen", x.id);
        } }, "ساختنِ برنامهٔ اگر–آنگاه")));
      root.appendChild(h("section", { class: "card" }, h("h2", {}, "برنامه‌های اگر–آنگاهِ تو (" + fa(list.length) + ")"), list.length ? h("ul", {}, list.map(function (x) { var k = A.itCalc(x); return h("li", {}, h("button", { class: "linkish", type: "button", onclick: function () { A.go("ifthen", x.id); } }, x.title), h("span", { class: "small muted" }, k.all.n ? " — اجرا: " + fa(k.all.k) + " از " + fa(k.all.n) + " بار" : (k.sentence ? " — هنوز ثبتی نیست" : " — برنامه کامل نیست"))); })) : h("p", { class: "small muted" }, "هنوز برنامه‌ای نساخته‌ای.")));
      return root;
    }
    c.main = c.main || { when: "", where: "", act: "" }; c.obst = c.obst || []; c.reh = c.reh || []; c.log = c.log || [];
    function save() { S.put(c); A.render(); }
    function inp(o, key, id, label, ph) { return h("div", { class: "col" }, h("label", { for: id }, label), h("input", { type: "text", id: id, placeholder: ph, value: o[key] || "", onchange: function (e) { o[key] = e.target.value; save(); } })); }
    var k = A.itCalc(c);
    root.appendChild(h("section", { class: "card" }, h("h2", {}, "«" + c.title + "» — ۱) کی و کجا؟"),
      h("p", { class: "small muted" }, "نشانه باید لحظه‌ای باشد که خودت بی‌فکر می‌بینی‌اش (پس از یک کارِ همیشگی، یک ساعت و یک جا) — نه «وقتی وقت داشتم»."),
      h("div", { class: "row gap wrap" }, inp(c.main, "when", "it_when", "اگر… (کی؟ پس از چه کارِ همیشگی؟)", "مثلاً «ساعتِ ۷ صبح که چای ریختم»"),
        inp(c.main, "where", "it_where", "در… (کجا؟)", "مثلاً «آشپزخانه»"),
        inp(c.main, "act", "it_act", "آنگاه… (دقیقاً چه کاری؟)", "مثلاً «کفشِ ورزشی را می‌پوشم»")),
      k.sentence ? h("p", { class: "it-sentence" }, h("b", {}, k.sentence)) : h("p", { class: "warnline it-miss" }, "هنوز کامل نیست — مانده: " + k.miss.join("، ") + ".")));
    root.appendChild(h("section", { class: "card" }, h("h2", {}, "۲) مانعِ محتمل و پاسخِ آماده"),
      h("p", { class: "small muted" }, "چه چیزی محتمل است جلویت را بگیرد؟ برای هر کدام از حالا تصمیم بگیر چه می‌کنی — تا در آن لحظه لازم نباشد فکر کنی."),
      h("div", { class: "col gap" }, c.obst.map(function (o, j) {
        return h("div", { class: "row gap wrap card soft it-obst", "data-i": j }, h("b", {}, fa(j + 1) + ")"),
          h("input", { type: "text", "aria-label": "مانعِ " + fa(j + 1), placeholder: "اگر… (مانع؛ مثلاً «باران بارید»)", value: o.ob || "", onchange: function (e) { o.ob = e.target.value; save(); } }),
          h("input", { type: "text", "aria-label": "پاسخ به مانعِ " + fa(j + 1), placeholder: "آنگاه… (پاسخِ آماده)", value: o.act || "", onchange: function (e) { o.act = e.target.value; save(); } }));
      })),
      k.warn.map(function (w) { return h("p", { class: "warnline it-warn" }, w); }),
      h("div", { class: "row gap wrap" }, h("button", { class: "btn sm", type: "button", onclick: function () { c.obst.push({ ob: "", act: "" }); save(); } }, "+ مانعِ دیگر"),
        c.obst.length > 1 ? h("button", { class: "btn sm ghost", type: "button", onclick: function () { c.obst.pop(); save(); } }, "برداشتنِ آخری") : null)));
    root.appendChild(h("section", { class: "card" }, h("h2", {}, "۳) مرورِ برنامه"),
      h("p", { class: "small muted" }, "جمله را چند بار در ذهن (یا بلند) تکرار کن و لحظه را تصور کن. فراتحلیل‌ها اثرِ نیتِ اجرایی را متوسط یافته‌اند و بزرگ‌تر وقتی برنامه قالبِ «اگر–آنگاه» داشت، هدف برایت مهم بود و برنامه تمرین شد (Gollwitzer و Sheeran ۲۰۰۶؛ Sheeran و همکاران ۲۰۲۴) — این وعدهٔ نتیجه برای تو نیست؛ نتیجهٔ خودت را پایین ثبت کن."),
      h("div", { class: "col" }, h("label", { for: "it_why" }, "چرا این هدف برایت مهم است؟ (به زبانِ خودت)"), h("input", { type: "text", id: "it_why", placeholder: "یک جمله", value: c.why || "", onchange: function (e) { c.why = e.target.value; save(); } })),
      h("div", { class: "row gap wrap" }, h("button", { class: "btn sm", type: "button", id: "it_reh", disabled: k.sentence ? null : true, onclick: function () { c.reh.push(A.today()); save(); } }, "مرور کردم"),
        h("span", { class: "small it-reh" }, "مرور: " + fa(k.reh) + " بار" + (k.lastReh ? " · آخرین: " + A.fdate(k.lastReh) : "")))));
    var rows = k.plans.map(function (p) {
      return h("div", { class: "row gap wrap it-plan", "data-i": p.i }, h("span", {}, p.label),
        h("button", { class: "btn sm", type: "button", "aria-label": "انجام دادم — " + p.label, onclick: function () { c.log.push({ d: A.today(), i: p.i, done: true }); save(); } }, "✓ انجام دادم"),
        h("button", { class: "btn sm ghost", type: "button", "aria-label": "انجام ندادم — " + p.label, onclick: function () { c.log.push({ d: A.today(), i: p.i, done: false }); save(); } }, "✗ انجام ندادم"),
        h("span", { class: "small muted it-rate" }, p.n ? fa(p.k) + " از " + fa(p.n) + " بار · برآوردِ نرخِ اجرا " + fa(p.est) + "٪" : "هنوز ثبتی نیست (برآورد بی داده: ۵۰٪)"));
    });
    root.appendChild(h("section", { class: "card", "aria-live": "polite" }, h("h2", {}, "۴) لحظه رسید — چه کردی؟"),
      h("p", { class: "small muted" }, "هر بار که نشانه (یا مانع) پیش آمد یک ثبت بزن. برآوردِ نرخ (k+1)/(n+2) است: با دادهٔ کم به ۵۰٪ نزدیک می‌ماند و با ثبت‌های بیشتر به نرخِ واقعیِ تو می‌رسد."),
      rows, k.all.n ? h("p", { class: "it-all" }, "روی‌هم: " + fa(k.all.k) + " از " + fa(k.all.n) + " بار · برآورد " + fa(k.all.est) + "٪") : null));
    root.appendChild(h("section", { class: "card" }, h("h2", {}, "پیگیری"), h("div", { class: "row gap wrap" },
      h("div", { class: "col" }, h("label", { for: "it_rev" }, "تاریخِ بازبینی"), h("input", { type: "date", id: "it_rev", value: c.rev || "", onchange: function (e) { c.rev = e.target.value; save(); } })),
      h("div", { class: "col" }, h("label", { for: "it_lesson" }, "درس / تغییرِ برنامه"), h("input", { type: "text", id: "it_lesson", placeholder: "مثلاً «نشانه را به بعد از ناهار بردم»", value: c.lesson || "", onchange: function (e) { c.lesson = e.target.value; save(); } })))));
    root.appendChild(h("button", { class: "linkish", type: "button", onclick: function () { A.go("ifthen"); } }, "← همهٔ برنامه‌های اگر–آنگاه"));
    return root;
  };

  /* ---------- 💭 پیش‌بینیِ احساس (کمبودِ dc_affective_forecasting، ناظرِ عمومی ۲۰۲۶-۱۲-۲۰) ----------
     Wilson و Gilbert (۲۰۰۵)؛ Gilbert و همکاران (۱۹۹۸): مردم شدت و دوامِ واکنشِ عاطفیِ خود را بیش از واقع برآورد می‌کنند (سوگیریِ اثر)،
     با دو سازوکار: تمرکزگرایی (بقیهٔ زندگی فراموش می‌شود) و نادیده‌گرفتنِ توانِ سازگاری. سه پرسشِ کلیدیِ حوزه سه بخشِ کاربرگ‌اند:
     «چقدر و تا کی؟» (پیش‌بینیِ عددی و هفته‌ها)، «چه چیزهای دیگری هم‌زمان ادامه دارند؟» (فهرست؛ خالی ⇒ هشدارِ تمرکزگرایی)،
     و «تجربه‌کنندگان چه گفتند؟» (اختیاری؛ فقط فرق نشان داده می‌شود، داوری نه).
     حلقهٔ بازخورد: پیش‌بینی پیش از رخداد «قفل» می‌شود (دیگر ویرایش نمی‌شود — وگرنه سنجش بی‌معناست)، در تاریخِ سنجش احساسِ واقعی ثبت می‌شود.
     خطای اثر = |تغییرِ پیش‌بینی‌شده| − |تغییرِ واقعی| نسبت به حالِ پایه (مثبت = بیش‌برآوردی). جمع‌بندی روی سنجش‌های بسته: نرخِ بیش‌برآوردیِ خودت
     با (k+1)/(n+2) (A4) — بی داده ½. هیچ آستانه‌ای برای «خطای بزرگ» گذاشته نمی‌شود؛ و گزارهٔ «بیش‌برآوردی همیشه زیان‌آور است» (outside) گفته نمی‌شود. */
  A.afNum = function (v) { if (v === "" || v == null) return null; var n = Number(v); return isFinite(n) ? Math.max(-5, Math.min(5, n)) : null; };
  A.afCalc = function (c) {
    var N = A.afNum, out = { miss: [], warn: [], note: "" }, b = N(c.base), p = N(c.pred), a = N(c.actual);
    if (b === null) out.miss.push("حالِ امروز");
    if (p === null) out.miss.push("حالِ پیش‌بینی‌شده");
    if (!c.check) out.miss.push("تاریخِ سنجش");
    out.ready = !out.miss.length;
    if (!(c.others || []).some(function (x) { return String(x || "").trim(); })) out.warn.push("هنوز ننوشته‌ای چه چیزهای دیگری از زندگی‌ات در همان روزها ادامه دارند — پیش‌بینیِ احساس وقتی فقط به همین یک رویداد نگاه کند، معمولاً شدت را بیش از واقع می‌بیند (تمرکزگرایی).");
    var sv = c.sur ? N(c.sur.val) : null;
    if (sv !== null && p !== null && sv !== p) out.note = "کسانی که همین را تجربه کرده‌اند حالشان را " + fa(sv) + " گفتند؛ پیش‌بینیِ تو " + fa(p) + " است.";
    out.predD = b !== null && p !== null ? p - b : null;
    out.closed = !!c.locked && a !== null && b !== null && p !== null;
    if (out.closed) {
      out.actD = a - b;
      out.err = Math.abs(out.predD) - Math.abs(out.actD);
      out.dirMiss = out.predD * out.actD < 0;
      var pw = c.predWeeks === "" || c.predWeeks == null ? null : Number(c.predWeeks), aw = c.actWeeks === "" || c.actWeeks == null ? null : Number(c.actWeeks);
      out.durErr = pw !== null && aw !== null && isFinite(pw) && isFinite(aw) ? pw - aw : null;
    }
    return out;
  };
  A.afSum = function (list) {
    var cl = (list || []).map(function (x) { return A.afCalc(x); }).filter(function (k) { return k.closed; });
    var over = cl.filter(function (k) { return k.err > 0; }).length, under = cl.filter(function (k) { return k.err < 0; }).length, n = cl.length;
    var d = cl.filter(function (k) { return k.durErr !== null; });
    return { n: n, over: over, under: under, exact: n - over - under, est: Math.round(1000 * (over + 1) / (n + 2)) / 10,
      mean: n ? Math.round(10 * cl.reduce(function (s, k) { return s + k.err; }, 0) / n) / 10 : null,
      dn: d.length, dOver: d.filter(function (k) { return k.durErr > 0; }).length };
  };
  A.afDue = function (c, t) { return !!(c.locked && c.check && c.check <= t && A.afNum(c.actual) === null); };
  A.V.affect = function (arg) {
    var root = h("div", { class: "page", dir: "rtl" });
    root.appendChild(A.head("تصمیم و برنامه‌ریزی", "💭 پیش‌بینیِ احساس: پیش از تصمیم بنویس چه حالی خواهی داشت، بعد بسنج", "«اگر این شغل را بگیرم خوشحال‌تر می‌شوم» یک پیش‌بینی است. عددش را پیش از رخداد بنویس و قفل کن؛ در تاریخِ سنجش حالِ واقعی‌ات را ثبت کن تا ببینی پیش‌بینی‌های احساسیِ خودت چقدر درست‌اند."));
    var c = arg && S.get(arg);
    if (!c) {
      var list = S.all("aforec").sort(function (a, b) { return String(b.created || "").localeCompare(String(a.created || "")); }), sm = A.afSum(list);
      var t = h("input", { type: "text", id: "afT", placeholder: "مثلاً «اگر به شهرِ دیگر نقل‌مکان کنم»، «اگر این خانه را بخرم»" });
      root.appendChild(h("section", { class: "card" }, h("h2", {}, "پیش‌بینیِ تازه"), h("label", { for: "afT" }, "کدام تصمیم یا رخداد؟"), t,
        h("button", { class: "btn", type: "button", onclick: function () {
          if (!t.value.trim()) { A.toast("اول بنویس دربارهٔ کدام تصمیم است.", "bad"); return; }
          var x = S.put({ id: A.uid("af"), type: "aforec", title: t.value.trim(), base: "", pred: "", predWeeks: "", check: "", others: ["", ""], sur: { txt: "", val: "" }, actual: "", actWeeks: "" });
          A.go("affect", x.id);
        } }, "ساختنِ پیش‌بینیِ احساس")));
      root.appendChild(h("section", { class: "card af-sum", "aria-live": "polite" }, h("h2", {}, "پیش‌بینی‌های احساسیِ خودت تا امروز"),
        sm.n ? h("p", {}, fa(sm.n) + " سنجشِ بسته: " + fa(sm.over) + " بار شدت را بیش از واقع دیدی، " + fa(sm.under) + " بار کمتر، " + fa(sm.exact) + " بار درست. میانگینِ خطای اثر " + fa(sm.mean) + " واحد. برآوردِ این‌که پیش‌بینیِ بعدی‌ات بیش‌برآورد باشد: " + fa(sm.est) + "٪." + (sm.dn ? " دوام: در " + fa(sm.dOver) + " از " + fa(sm.dn) + " بار ماندگاری را بیشتر از واقع دیدی." : ""))
          : h("p", { class: "small muted" }, "هنوز سنجشِ بسته‌ای نیست — بی داده برآورد ۵۰٪ است، نه صفر و نه یک. پژوهش‌ها (Wilson و Gilbert ۲۰۰۵) بیش‌برآوردی را رایج یافته‌اند؛ این‌که برای تو هم چنین است را فقط ثبتِ خودت نشان می‌دهد.")));
      root.appendChild(h("section", { class: "card" }, h("h2", {}, "همهٔ پیش‌بینی‌ها (" + fa(list.length) + ")"), list.length ? h("ul", {}, list.map(function (x) { var k = A.afCalc(x); return h("li", {}, h("button", { class: "linkish", type: "button", onclick: function () { A.go("affect", x.id); } }, x.title), h("span", { class: "small muted" }, k.closed ? " — سنجیده شد (خطای اثر " + fa(k.err) + ")" : x.locked ? " — قفل شد؛ منتظرِ " + A.fdate(x.check) : " — هنوز قفل نشده")); })) : h("p", { class: "small muted" }, "هنوز پیش‌بینی‌ای ننوشته‌ای.")));
      return root;
    }
    c.others = c.others || []; c.sur = c.sur || { txt: "", val: "" };
    function save() { S.put(c); A.render(); }
    var k = A.afCalc(c), lk = !!c.locked;
    function num(key, id, label, o) { o = o || c; return h("div", { class: "col" }, h("label", { for: id }, label), h("input", { type: "number", id: id, min: "-5", max: "5", step: "1", value: o[key] === "" || o[key] == null ? "" : String(o[key]), disabled: lk ? true : null, onchange: function (e) { o[key] = e.target.value === "" ? "" : A.afNum(e.target.value); save(); } })); }
    root.appendChild(h("section", { class: "card" }, h("h2", {}, "«" + c.title + "» — ۱) چقدر و تا کی؟"),
      h("p", { class: "small muted" }, "مقیاس از −۵ (بسیار بد) تا +۵ (بسیار خوب)؛ ۰ یعنی معمولی."),
      h("div", { class: "row gap wrap" }, num("base", "af_base", "حالِ معمولِ این روزهایت"), num("pred", "af_pred", "پیش‌بینی: حالت در تاریخِ سنجش"),
        h("div", { class: "col" }, h("label", { for: "af_pw" }, "پیش‌بینی: چند هفته طول می‌کشد تا به حالِ معمول برگردی؟"), h("input", { type: "number", id: "af_pw", min: "0", step: "1", value: c.predWeeks === "" || c.predWeeks == null ? "" : String(c.predWeeks), disabled: lk ? true : null, onchange: function (e) { c.predWeeks = e.target.value === "" ? "" : Math.max(0, Number(e.target.value) || 0); save(); } })),
        h("div", { class: "col" }, h("label", { for: "af_check" }, "تاریخِ سنجش (کی حالت را می‌سنجی؟)"), h("input", { type: "date", id: "af_check", value: c.check || "", disabled: lk ? true : null, onchange: function (e) { c.check = e.target.value; save(); } }))),
      k.predD !== null ? h("p", { class: "af-pd" }, "تغییرِ پیش‌بینی‌شده نسبت به امروز: " + (k.predD > 0 ? "+" : "") + fa(k.predD) + " واحد.") : null));
    root.appendChild(h("section", { class: "card" }, h("h2", {}, "۲) چه چیزهای دیگری هم‌زمان ادامه دارند؟"),
      h("p", { class: "small muted" }, "کار، رابطه‌ها، سلامت، رفت‌وآمد، کارهای روزمره… این‌ها در همان روزها هم هستند و بخشِ بزرگی از حالت را می‌سازند."),
      h("div", { class: "col gap" }, c.others.map(function (o, j) { return h("input", { type: "text", "aria-label": "چیزِ هم‌زمانِ " + fa(j + 1), placeholder: "مثلاً «همان رفت‌وآمدِ هرروزه»", value: o || "", disabled: lk ? true : null, onchange: function (e) { c.others[j] = e.target.value; save(); } }); })),
      lk ? null : h("button", { class: "btn sm", type: "button", onclick: function () { c.others.push(""); save(); } }, "+ یکی دیگر"),
      k.warn.map(function (w) { return h("p", { class: "warnline af-warn" }, w); })));
    root.appendChild(h("section", { class: "card" }, h("h2", {}, "۳) کسانی که همین را تجربه کرده‌اند چه حالی داشتند؟ (اختیاری)"),
      h("div", { class: "row gap wrap" }, h("div", { class: "col" }, h("label", { for: "af_sur" }, "از چه کسی/کجا شنیدی؟"), h("input", { type: "text", id: "af_sur", placeholder: "مثلاً «دو دوستی که همین کار را کردند»", value: c.sur.txt || "", disabled: lk ? true : null, onchange: function (e) { c.sur.txt = e.target.value; save(); } })),
        num("val", "af_surv", "حالی که گفتند (−۵ تا +۵)", c.sur)),
      k.note ? h("p", { class: "af-note" }, k.note) : null));
    root.appendChild(h("section", { class: "card" }, h("h2", {}, "۴) قفلِ پیش‌بینی"),
      lk ? h("p", { class: "af-locked" }, "پیش‌بینی در " + A.fdate(c.locked) + " قفل شد و دیگر عوض نمی‌شود — سنجش فقط همین‌طور معنا دارد.")
        : h("div", {}, h("p", { class: "small muted" }, "پیش از رخداد قفلش کن؛ پس از قفل، بخش‌های ۱ تا ۳ ویرایش نمی‌شوند."),
          k.ready ? null : h("p", { class: "warnline af-miss" }, "هنوز کامل نیست — مانده: " + k.miss.join("، ") + "."),
          h("button", { class: "btn", type: "button", id: "af_lock", disabled: k.ready ? null : true, onclick: function () { c.locked = A.today(); save(); } }, "قفل کن"))));
    if (lk) {
      var actIn = h("div", { class: "col" }, h("label", { for: "af_act" }, "حالِ واقعی‌ات در تاریخِ سنجش (−۵ تا +۵)"), h("input", { type: "number", id: "af_act", min: "-5", max: "5", step: "1", value: c.actual === "" || c.actual == null ? "" : String(c.actual), onchange: function (e) { c.actual = e.target.value === "" ? "" : A.afNum(e.target.value); save(); } }));
      var awIn = h("div", { class: "col" }, h("label", { for: "af_aw" }, "در واقع چند هفته طول کشید تا به حالِ معمول برگردی؟ (اگر می‌دانی)"), h("input", { type: "number", id: "af_aw", min: "0", step: "1", value: c.actWeeks === "" || c.actWeeks == null ? "" : String(c.actWeeks), onchange: function (e) { c.actWeeks = e.target.value === "" ? "" : Math.max(0, Number(e.target.value) || 0); save(); } }));
      root.appendChild(h("section", { class: "card", "aria-live": "polite" }, h("h2", {}, "۵) سنجش — واقعاً چه حالی داشتی؟"),
        h("p", { class: "small muted" }, "حالِ خودِ آن روز را بنویس، نه آنچه فکر می‌کنی «باید» می‌بود."),
        h("div", { class: "row gap wrap" }, actIn, awIn),
        k.closed ? h("div", { class: "af-res" },
          h("p", {}, "تغییرِ پیش‌بینی‌شده " + (k.predD > 0 ? "+" : "") + fa(k.predD) + "، تغییرِ واقعی " + (k.actD > 0 ? "+" : "") + fa(k.actD) + " ⇒ خطای اثر " + (k.err > 0 ? "+" : "") + fa(k.err) + " واحد" + (k.err > 0 ? " (شدت را بیش از واقع دیدی)." : k.err < 0 ? " (شدت را کمتر از واقع دیدی)." : " (درست بود).")),
          k.dirMiss ? h("p", { class: "warnline" }, "جهت هم برعکس شد: پیش‌بینی بهتر/بدترشدن بود و واقعیت عکسش.") : null,
          k.durErr !== null ? h("p", {}, "دوام: پیش‌بینی " + fa(c.predWeeks) + " هفته، واقعیت " + fa(c.actWeeks) + " هفته.") : null) : null,
        h("div", { class: "col" }, h("label", { for: "af_lesson" }, "چه چیزی را پیش‌بینی نکرده بودی؟"), h("input", { type: "text", id: "af_lesson", placeholder: "مثلاً «زود به خانهٔ تازه عادت کردم»", value: c.lesson || "", onchange: function (e) { c.lesson = e.target.value; save(); } }))));
    }
    root.appendChild(h("button", { class: "linkish", type: "button", onclick: function () { A.go("affect"); } }, "← همهٔ پیش‌بینی‌های احساس"));
    return root;
  };

  /* ---------- ⏱ پیش‌بینیِ زمان (کمبودِ dc_planning_fallacy، ناظرِ عمومی ۲۰۲۶-۱۲-۲۳) ----------
     Buehler، Griffin و Ross (۱۹۹۴)؛ Flyvbjerg (۲۰۰۶): مردم زمانِ کارِ خود را دست‌کم می‌گیرند چون به سناریوی همین‌بار نگاه می‌کنند، نه به نتیجهٔ
     کارهای مشابه. سه پرسشِ کلیدیِ حوزه سه بخشِ کاربرگ‌اند: «کارهای مشابه واقعاً چقدر طول کشیدند؟» (زمان‌هایی که یادت است؛ خالی ⇒ هشدار)،
     «برآوردم از سناریوی بهترین حالت است یا از کلاسِ مرجع؟» (برآورد در برابرِ همان زمان‌ها)، «به چند گامِ مستقل وابسته است؟» (حاصل‌ضرب — قضیه).
     حلقهٔ بازخورد: برآورد پیش از شروع «قفل» می‌شود، زمانِ واقعی بعداً ثبت می‌شود. نسبت = واقعی ÷ برآورد؛ کلاسِ مرجعِ شخصی = کارهای بستهٔ همان نوع
     (بی خودِ همین کار). ضریبِ تصحیح = میانهٔ نسبت‌ها. کران: اگر کارِ بعدی با n کارِ گذشته هم‌جنس باشد، هیچ رتبه‌ای میانِ n+۱ نسبت مرجح نیست (A4)،
     پس احتمالِ این‌که از بزرگ‌ترین نسبتِ گذشته بیشتر نشود دست‌کم n/(n+1) است. نرخِ به‌موقع: (k+1)/(n+2) (A4) — بی داده ½. بی آستانهٔ قراردادی. */
  A.ptNum = function (v) { if (v === "" || v == null) return null; var n = Number(v); return isFinite(n) && n > 0 ? n : null; };
  A.ptClosed = function (c) { return !!c.locked && A.ptNum(c.est) !== null && A.ptNum(c.actual) !== null; };
  function ptMed(a) { var s = a.slice().sort(function (x, y) { return x - y; }), m = Math.floor(s.length / 2); return !s.length ? null : s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; }
  function r2(x) { return Math.round(x * 100) / 100; }
  function ptKind(c) { return String(c.kind || "").trim().replace(/\s+/g, " "); }
  A.ptRef = function (list) {
    var r = (list || []).filter(A.ptClosed).map(function (x) { return A.ptNum(x.actual) / A.ptNum(x.est); }), n = r.length, k = r.filter(function (x) { return x <= 1; }).length;
    return { n: n, k: k, onTime: Math.round(1000 * (k + 1) / (n + 2)) / 10, med: n ? ptMed(r) : null, max: n ? Math.max.apply(null, r) : null, cover: n ? Math.round(1000 * n / (n + 1)) / 10 : null };
  };
  A.ptCalc = function (c, all) {
    var out = { miss: [], warn: [] }, est = A.ptNum(c.est), act = A.ptNum(c.actual), kd = ptKind(c);
    if (est === null) out.miss.push("برآوردِ زمان");
    if (!kd) out.miss.push("نوعِ کار");
    if (!c.check) out.miss.push("تاریخِ پایان");
    out.ready = !out.miss.length;
    var past = (c.past || []).map(A.ptNum).filter(function (x) { return x !== null; });
    out.pastN = past.length; out.pastMed = ptMed(past);
    if (!past.length) out.warn.push("هنوز ننوشته‌ای کارهای مشابهِ قبلی واقعاً چقدر طول کشیدند — برآوردی که فقط از تصورِ همین‌بار بیاید معمولاً کوتاه‌تر از واقع است (خطای برنامه‌ریزی).");
    else if (est !== null && past.every(function (x) { return est < x; })) out.warn.push("برآوردت (" + fa(est) + ") از همهٔ " + fa(past.length) + " کارِ مشابهی که نوشتی کوتاه‌تر است؛ کوتاه‌ترینشان " + fa(Math.min.apply(null, past)) + " بود. چه چیزی این‌بار واقعاً فرق دارد؟");
    var ps = (c.steps || []).filter(function (s) { return String(s.t || "").trim() && s.p !== "" && s.p != null && isFinite(Number(s.p)); }).map(function (s) { return Math.max(0, Math.min(100, Number(s.p))); });
    if (ps.length) { out.steps = ps.length; out.prod = Math.round(ps.reduce(function (t, p) { return t * p / 100; }, 1) * 1000) / 10; out.min = Math.min.apply(null, ps); }
    var others = (all || []).filter(function (x) { return x.id !== c.id && x.type === "ptime"; });
    out.ref = A.ptRef(others.filter(function (x) { return kd && ptKind(x) === kd; }));
    out.wide = false;
    if (!out.ref.n) { var w = A.ptRef(others); if (w.n) { out.ref = w; out.wide = true; } }
    if (est !== null && out.ref.n) { out.corr = r2(est * out.ref.med); out.upper = r2(est * out.ref.max); }
    out.closed = A.ptClosed(c);
    if (out.closed) { out.ratio = r2(act / est); out.onTime = act <= est; }
    return out;
  };
  A.ptDue = function (c, t) { return !!(c.locked && c.check && c.check <= t && A.ptNum(c.actual) === null); };
  A.V.ptime = function (arg) {
    var root = h("div", { class: "page", dir: "rtl" });
    root.appendChild(A.head("تصمیم و برنامه‌ریزی", "⏱ پیش‌بینیِ زمان: چقدر طول می‌کشد، و واقعاً چقدر کشید؟", "پیش از شروعِ هر کار برآوردت را بنویس و قفل کن؛ وقتی تمام شد زمانِ واقعی را ثبت کن. بعد از چند کار، صفحه از سابقهٔ خودت می‌گوید برآوردِ تازه‌ات را در چه عددی ضرب کنی."));
    var all = S.all("ptime"), c = arg && S.get(arg);
    if (!c) {
      var list = all.slice().sort(function (a, b) { return String(b.created || "").localeCompare(String(a.created || "")); });
      var t = h("input", { type: "text", id: "ptT", placeholder: "مثلاً «نوشتنِ گزارشِ فصل»، «رنگ‌کردنِ اتاق»" });
      root.appendChild(h("section", { class: "card" }, h("h2", {}, "کارِ تازه"), h("label", { for: "ptT" }, "چه کاری؟"), t,
        h("button", { class: "btn", type: "button", onclick: function () {
          if (!t.value.trim()) { A.toast("اول بنویس چه کاری است.", "bad"); return; }
          var x = S.put({ id: A.uid("pt"), type: "ptime", title: t.value.trim(), kind: "", unit: "ساعت", est: "", past: ["", "", ""], steps: [{ t: "", p: "" }, { t: "", p: "" }], check: "", actual: "" });
          A.go("ptime", x.id);
        } }, "ساختنِ برآوردِ زمان")));
      var sm = A.ptRef(all), kinds = {}; all.filter(A.ptClosed).forEach(function (x) { (kinds[ptKind(x)] = kinds[ptKind(x)] || []).push(x); });
      root.appendChild(h("section", { class: "card pt-sum", "aria-live": "polite" }, h("h2", {}, "سابقهٔ برآوردهای خودت"),
        sm.n ? h("div", {}, h("p", {}, fa(sm.n) + " کارِ بسته: " + fa(sm.k) + " بار در زمانِ برآوردشده یا زودتر تمام شد. برآوردِ این‌که کارِ بعدی به‌موقع تمام شود: " + fa(sm.onTime) + "٪."),
          h("ul", {}, Object.keys(kinds).map(function (kd) { var r = A.ptRef(kinds[kd]); return h("li", {}, "«" + kd + "»: " + fa(r.n) + " کار، ضریبِ تصحیح ×" + fa(r2(r.med)) + "، بدترین ×" + fa(r2(r.max))); })))
          : h("p", { class: "small muted" }, "هنوز کارِ بسته‌ای نیست — بی داده برآوردِ به‌موقع‌بودن ۵۰٪ است، نه صفر و نه یک. پژوهش‌ها (Buehler و همکاران ۱۹۹۴) دست‌کم‌گرفتنِ زمان را رایج یافته‌اند؛ این‌که برای تو هم چنین است را فقط ثبتِ خودت نشان می‌دهد.")));
      root.appendChild(h("section", { class: "card" }, h("h2", {}, "همهٔ کارها (" + fa(list.length) + ")"), list.length ? h("ul", {}, list.map(function (x) { var k = A.ptCalc(x, all); return h("li", {}, h("button", { class: "linkish", type: "button", onclick: function () { A.go("ptime", x.id); } }, x.title), h("span", { class: "small muted" }, k.closed ? " — تمام شد (×" + fa(k.ratio) + ")" : x.locked ? " — قفل شد؛ پایان " + A.fdate(x.check) : " — هنوز قفل نشده")); })) : h("p", { class: "small muted" }, "هنوز کاری ننوشته‌ای.")));
      return root;
    }
    c.past = c.past || []; c.steps = c.steps || []; c.unit = c.unit || "ساعت";
    function save() { S.put(c); A.render(); }
    var k = A.ptCalc(c, all), lk = !!c.locked, dis = lk ? true : null;
    function posIn(id, label, get, set, off) { var v = get(); return h("div", { class: "col" }, h("label", { for: id }, label), h("input", { type: "number", id: id, min: "0", step: "any", value: v === "" || v == null ? "" : String(v), disabled: off, onchange: function (e) { var n = A.ptNum(e.target.value); set(n === null ? "" : n); save(); } })); }
    var known = {}; all.forEach(function (x) { if (ptKind(x)) known[ptKind(x)] = 1; });
    root.appendChild(h("section", { class: "card" }, h("h2", {}, "«" + c.title + "» — ۱) برآوردِ تو"),
      h("div", { class: "row gap wrap" },
        h("div", { class: "col" }, h("label", { for: "pt_kind" }, "نوعِ کار (کارهای هم‌نوع با هم سنجیده می‌شوند)"), h("input", { type: "text", id: "pt_kind", list: "pt_kinds", placeholder: "مثلاً «نوشتن»، «کارِ خانه»، «برنامه‌نویسی»", value: c.kind || "", disabled: dis, onchange: function (e) { c.kind = e.target.value.trim(); save(); } }), h("datalist", { id: "pt_kinds" }, Object.keys(known).map(function (x) { return h("option", { value: x }); }))),
        posIn("pt_est", "چقدر طول می‌کشد؟", function () { return c.est; }, function (n) { c.est = n; }, dis),
        h("div", { class: "col" }, h("label", { for: "pt_unit" }, "واحد"), h("select", { id: "pt_unit", disabled: dis, onchange: function (e) { c.unit = e.target.value; save(); } }, ["دقیقه", "ساعت", "روز", "هفته"].map(function (u) { return h("option", { value: u, selected: c.unit === u ? true : null }, u); }))),
        h("div", { class: "col" }, h("label", { for: "pt_check" }, "تا چه تاریخی باید تمام شود؟"), h("input", { type: "date", id: "pt_check", value: c.check || "", disabled: dis, onchange: function (e) { c.check = e.target.value; save(); } })))));
    root.appendChild(h("section", { class: "card" }, h("h2", {}, "۲) کارهای مشابهِ قبلی واقعاً چقدر طول کشیدند؟"),
      h("p", { class: "small muted" }, "زمانِ واقعی‌شان را به " + c.unit + " بنویس، نه زمانی که قرار بود بکشند."),
      h("div", { class: "row gap wrap" }, c.past.map(function (v, j) { return h("input", { type: "number", min: "0", step: "any", "aria-label": "زمانِ واقعیِ کارِ مشابهِ " + fa(j + 1), placeholder: "کارِ مشابهِ " + fa(j + 1) + " (" + c.unit + ")", value: v === "" || v == null ? "" : String(v), disabled: dis, onchange: function (e) { var n = A.ptNum(e.target.value); c.past[j] = n === null ? "" : n; save(); } }); })),
      lk ? null : h("button", { class: "btn sm", type: "button", onclick: function () { c.past.push(""); save(); } }, "+ یکی دیگر"),
      k.pastN ? h("p", { class: "pt-past" }, "میانهٔ آن‌ها: " + fa(r2(k.pastMed)) + " " + c.unit + (k.ready || A.ptNum(c.est) !== null ? "؛ برآوردِ تو: " + fa(c.est) + " " + c.unit : "") + ".") : null,
      k.warn.map(function (w) { return h("p", { class: "warnline pt-warn" }, w); })));
    root.appendChild(h("section", { class: "card" }, h("h2", {}, "۳) به چند گامِ مستقل وابسته است؟ (اختیاری)"),
      h("p", { class: "small muted" }, "گام‌هایی که اگر یکی دیر شود کلِ کار دیر می‌شود، با احتمالِ به‌موقع‌بودنِ هر کدام (٪)."),
      c.steps.map(function (s, j) { return h("div", { class: "row gap wrap" },
        h("input", { type: "text", "aria-label": "گامِ " + fa(j + 1), placeholder: "مثلاً «رسیدنِ مصالح»", value: s.t || "", disabled: dis, onchange: function (e) { s.t = e.target.value; save(); } }),
        h("input", { type: "number", min: "0", max: "100", "aria-label": "احتمالِ به‌موقع‌بودنِ گامِ " + fa(j + 1), placeholder: "احتمالِ به‌موقع‌بودن (٪)", value: s.p === "" || s.p == null ? "" : String(s.p), disabled: dis, onchange: function (e) { s.p = e.target.value === "" ? "" : Math.max(0, Math.min(100, Number(e.target.value) || 0)); save(); } })); }),
      lk ? null : h("button", { class: "btn sm", type: "button", onclick: function () { c.steps.push({ t: "", p: "" }); save(); } }, "+ گام"),
      k.steps ? h("p", { class: "pt-prod" }, "احتمالِ به‌موقع‌بودنِ کلِ کار: از کمترین گام (" + fa(k.min) + "٪) بیشتر نیست؛ اگر گام‌ها مستقل باشند " + fa(k.prod) + "٪ است.") : null));
    root.appendChild(h("section", { class: "card pt-ref", "aria-live": "polite" }, h("h2", {}, "۴) سابقهٔ خودت چه می‌گوید؟"),
      k.ref.n ? h("div", {}, k.wide ? h("p", { class: "small muted" }, "از این نوع هنوز کارِ بسته‌ای نداری؛ این عددها از همهٔ کارهای دیگرت است و شباهتشان کمتر.") : null,
        h("p", {}, "در " + fa(k.ref.n) + " کارِ بسته، " + fa(k.ref.k) + " بار به‌موقع تمام شد؛ برآوردِ به‌موقع‌بودنِ این یکی: " + fa(k.ref.onTime) + "٪."),
        k.corr != null ? h("p", { class: "pt-corr" }, "برآوردِ تصحیح‌شده: ", h("b", {}, fa(k.corr) + " " + c.unit), " (×" + fa(r2(k.ref.med)) + "، میانهٔ نسبتِ واقعی به برآورد). اگر این کار با آن‌ها هم‌جنس باشد، دست‌کم با احتمالِ " + fa(k.ref.cover) + "٪ از " + fa(k.upper) + " " + c.unit + " بیشتر نمی‌کشد.") : null)
        : h("p", { class: "small muted" }, "هنوز کارِ بستهٔ دیگری نداری؛ برآوردِ به‌موقع‌بودن بی داده ۵۰٪ است. با ثبتِ همین کار، سابقه‌ات شروع می‌شود.")));
    root.appendChild(h("section", { class: "card" }, h("h2", {}, "۵) قفلِ برآورد"),
      lk ? h("p", { class: "pt-locked" }, "برآورد در " + A.fdate(c.locked) + " قفل شد و دیگر عوض نمی‌شود — مقایسه فقط همین‌طور معنا دارد.")
        : h("div", {}, h("p", { class: "small muted" }, "پیش از شروعِ کار قفلش کن؛ پس از قفل، بخش‌های ۱ تا ۳ ویرایش نمی‌شوند."),
          k.ready ? null : h("p", { class: "warnline pt-miss" }, "هنوز کامل نیست — مانده: " + k.miss.join("، ") + "."),
          h("button", { class: "btn", type: "button", id: "pt_lock", disabled: k.ready ? null : true, onclick: function () { c.locked = A.today(); save(); } }, "قفل کن"))));
    if (lk) root.appendChild(h("section", { class: "card", "aria-live": "polite" }, h("h2", {}, "۶) تمام شد — واقعاً چقدر طول کشید؟"),
      posIn("pt_act", "زمانِ واقعی (" + c.unit + ")", function () { return c.actual; }, function (n) { c.actual = n; c.actualAt = n === "" ? "" : A.nowISO(); }, null),
      k.closed ? h("p", { class: "pt-res" }, "برآورد " + fa(c.est) + "، واقعیت " + fa(c.actual) + " " + c.unit + " ⇒ ×" + fa(k.ratio) + (k.onTime ? " (به‌موقع)." : " (بیشتر از برآورد).")) : null,
      h("div", { class: "col" }, h("label", { for: "pt_lesson" }, "چه چیزی را در برآورد ندیده بودی؟"), h("input", { type: "text", id: "pt_lesson", placeholder: "مثلاً «دو بار منتظرِ جوابِ دیگران ماندم»", value: c.lesson || "", onchange: function (e) { c.lesson = e.target.value; save(); } }))));
    root.appendChild(h("button", { class: "linkish", type: "button", onclick: function () { A.go("ptime"); } }, "← همهٔ پیش‌بینی‌های زمان"));
    return root;
  };

  /* ---------- 📓 دفترِ تصمیم (کمبودِ dc_decision_review و dc_regret، ناظرِ عمومی ۲۰۲۶-۱۲-۲۷) ----------
     Baron و Hershey (۱۹۸۸): مردم کیفیتِ تصمیم را با نتیجه‌اش داوری می‌کنند. پس گزینه‌ها، دلیل‌ها، دانسته‌ها و ندانسته‌ها و احتمالِ موفقیت پیش از نتیجه «قفل»
     می‌شوند و در بازبینی روش با سه پرسش دربارهٔ همان روز داوری می‌شود، جدا از «شد/نشد». پشیمانی (Gilovich و Medvec ۱۹۹۵؛ Zeelenberg و Pieters ۲۰۰۷): پیش از
     تصمیم هر دو سو (انجام/انجام‌ندادن) و تعویقِ از سرِ ترس پرسیده می‌شود؛ پس از نتیجه صفحه می‌گوید روشِ آن روز ایراد داشت یا نه. جمع‌بندی: نرخِ نشدن، میانگینِ احتمالِ گفته‌شده
     در برابرِ واقعیت، Brier، (k+1)/(n+2) (A4)، و شانسِ دیدنِ چنین شماری اگر احتمال‌ها درست و تصمیم‌ها مستقل باشند (A3، حاصل‌ضرب و جمع) — بی آستانهٔ قراردادی. */
  var DJ_Q = [["q1", "پیش از تصمیم، چیزی بود که می‌شد بررسی کنی و نکردی؟", "بررسی‌نکردنِ چیزی که در دسترس بود"], ["q2", "یکی از دلیل‌هایی که نوشتی همان روز هم نادرست یا بی‌پشتوانه بود؟", "دلیلِ نادرست یا بی‌پشتوانه"], ["q3", "گزینهٔ بهتری همان روز شدنی بود که اصلاً ننوشتی؟", "ندیدنِ گزینهٔ بهتر"]];
  function djTxt(a) { return (a || []).map(function (x) { return String(x || "").trim(); }).filter(Boolean); }
  function r1(x) { return Math.round(x * 10) / 10; }
  A.djP = function (v) { if (v === "" || v == null) return null; var n = Number(v); return isFinite(n) && n >= 0 && n <= 100 ? n : null; };
  A.djCalc = function (c) {
    var out = { miss: [], warn: [], opts: djTxt(c.opts), p: A.djP(c.p) }, whys = djTxt(c.whys);
    if (!out.opts.length || out.opts.indexOf(String(c.chosen || "").trim()) < 0) out.miss.push("گزینهٔ انتخاب‌شده");
    if (!whys.length) out.miss.push("دستِ‌کم یک دلیل");
    if (!String(c.success || "").trim()) out.miss.push("نشانهٔ موفقیت");
    if (out.p === null) out.miss.push("احتمالِ موفقیت");
    if (!c.check) out.miss.push("تاریخِ بازبینی");
    out.ready = !out.miss.length;
    if (out.opts.length === 1) out.warn.push("فقط یک گزینه نوشته‌ای؛ «همین یا هیچ» هم دو گزینه است — «انجامش ندهم» را هم بنویس.");
    if (out.p === 0 || out.p === 100) out.warn.push("احتمالِ " + fa(out.p) + "٪ یعنی هیچ راهی برای خلافش نمی‌بینی؛ دربارهٔ آینده چنین یقینی پشتوانه ندارد.");
    if (!String(c.unknown || "").trim()) out.warn.push("ننوشته‌ای چه چیزی را نمی‌دانی؛ بعداً همین نشان می‌دهد کدام خبر پیش از تصمیم پیدا بود و کدام نه.");
    if (c.fear === "بله") out.warn.push("عقب‌انداختن هم یک انتخاب است: «فعلاً تصمیم نگیرم» را مثلِ بقیه در گزینه‌ها بنویس تا با همان معیار سنجیده شود.");
    out.flaws = DJ_Q.filter(function (q) { return c[q[0]] === "بله"; }).map(function (q) { return q[2]; });
    out.judged = DJ_Q.every(function (q) { return c[q[0]] === "بله" || c[q[0]] === "نه"; });
    out.closed = !!c.locked && (c.outcome === "شد" || c.outcome === "نشد") && out.judged && out.p !== null;
    if (out.closed) { out.ok = c.outcome === "شد"; out.sound = !out.flaws.length; }
    return out;
  };
  A.djSum = function (list) {
    var r = (list || []).map(function (c) { return { c: c, k: A.djCalc(c) }; }).filter(function (x) { return x.k.closed && !x.c.sample; }), n = r.length, out = { n: n, k: 0, cells: { ss: 0, sf: 0, fs: 0, ff: 0 }, flaws: {}, groups: [] };
    var by = {}, sq = 0, sp = 0, dist = [1];
    r.forEach(function (x) {
      var p = x.k.p / 100, ok = x.k.ok ? 1 : 0; out.k += ok; sp += p; sq += (p - ok) * (p - ok);
      out.cells[(x.k.sound ? "s" : "f") + (ok ? "s" : "f")]++;
      x.k.flaws.forEach(function (f) { out.flaws[f] = (out.flaws[f] || 0) + 1; });
      var g = by[x.k.p] = by[x.k.p] || { p: x.k.p, n: 0, k: 0 }; g.n++; g.k += ok;
      var nx = dist.map(function (v) { return v * (1 - p); }).concat([0]); dist.forEach(function (v, i) { nx[i + 1] += v * p; }); dist = nx;
    });
    out.next = r1(100 * (out.k + 1) / (n + 2));
    if (!n) return out;
    out.mean = r1(100 * sp / n); out.rate = r1(100 * out.k / n); out.fail = r1(100 * (n - out.k) / n); out.brier = Math.round(1000 * sq / n) / 1000;
    out.low = out.k < sp; out.tail = r1(100 * Math.min(1, dist.reduce(function (t, v, i) { return t + ((out.low ? i <= out.k : i >= out.k) ? v : 0); }, 0)));
    out.groups = Object.keys(by).map(function (q) { return by[q]; }).sort(function (a, b) { return a.p - b.p; });
    return out;
  };
  A.djDue = function (c, t) { return !!(c.locked && c.check && c.check <= t && !A.djCalc(c).closed); };
  A.djVerdict = function (c) {
    var k = A.djCalc(c); if (!k.closed) return "";
    if (k.sound && !k.ok) return "روشِ آن روز ایرادی نداشت، ولی نتیجه نشد. احتمالِ نشدن را خودت " + fa(r1(100 - k.p)) + "٪ نوشته بودی؛ یک نتیجه برای عوض‌کردنِ روش کافی نیست." + (c.regNow === "بله" ? " پشیمانی از نتیجه است، نه از تصمیم." : "");
    if (!k.sound && k.ok) return "نتیجه خوب شد، ولی روش ایراد داشت: " + k.flaws.join("، ") + ". نتیجهٔ خوب این ایراد را درست نمی‌کند.";
    if (!k.sound) return "روش ایراد داشت: " + k.flaws.join("، ") + ". همین را برای تصمیمِ بعدی عوض کن." + (c.regNow === "بله" ? " این‌جا پشیمانی به کار می‌آید: جای درست‌کردن را نشان می‌دهد." : "");
    return "هم روش ایرادی نداشت و هم نتیجه شد. یک نتیجهٔ خوب هم به‌تنهایی درستیِ روش را ثابت نمی‌کند؛ جمع‌بندیِ چند تصمیم گویاتر است.";
  };
  A.V.djour = function (arg) {
    var root = h("div", { class: "page", dir: "rtl" });
    root.appendChild(A.head("تصمیم و بازبینی", "📓 دفترِ تصمیم: چرا این را انتخاب کردم، و بعد چه شد؟", "پیش از نتیجه بنویس چه می‌دانی، چرا این را انتخاب می‌کنی و چقدر احتمالِ موفقیت می‌دهی، و قفل کن. در تاریخِ بازبینی، روشِ تصمیم جدا از نتیجه‌اش داوری می‌شود."));
    var all = S.all("djour"), c = arg && S.get(arg);
    if (!c) {
      var list = all.slice().sort(function (a, b) { return String(b.created || "").localeCompare(String(a.created || "")); });
      var t = h("input", { type: "text", id: "djT", placeholder: "مثلاً «پیشنهادِ کارِ تازه را بپذیرم؟»، «خانه را عوض کنم؟»" });
      root.appendChild(h("section", { class: "card" }, h("h2", {}, "تصمیمِ تازه"), h("label", { for: "djT" }, "دربارهٔ چه تصمیم می‌گیری؟"), t,
        h("button", { class: "btn", type: "button", onclick: function () {
          if (!t.value.trim()) { A.toast("اول بنویس تصمیم دربارهٔ چیست.", "bad"); return; }
          var x = S.put({ id: A.uid("dj"), type: "djour", title: t.value.trim(), opts: ["", ""], chosen: "", whys: ["", ""], known: "", unknown: "", success: "", p: "", check: "" });
          A.go("djour", x.id);
        } }, "بازکردنِ صفحهٔ تصمیم")));
      var sm = A.djSum(all), fl = Object.keys(sm.flaws).sort(function (a, b) { return sm.flaws[b] - sm.flaws[a]; });
      root.appendChild(h("section", { class: "card dj-sum", "aria-live": "polite" }, h("h2", {}, "جمع‌بندیِ تصمیم‌های بازبینی‌شده"),
        sm.n ? h("div", {},
          h("p", { class: "dj-rate" }, fa(sm.n) + " تصمیم: " + fa(sm.k) + " بار شد و " + fa(sm.n - sm.k) + " بار نشد (نرخِ نشدن " + fa(sm.fail) + "٪). به‌طورِ میانگین " + fa(sm.mean) + "٪ احتمال داده بودی و " + fa(sm.rate) + "٪ شد."),
          h("p", { class: "dj-tail" }, "اگر احتمال‌هایت درست بودند و تصمیم‌ها از هم مستقل، شانسِ این‌که " + fa(sm.k) + " بار یا " + (sm.low ? "کمتر" : "بیشتر") + " بشود " + fa(sm.tail) + "٪ بود — هر چه کوچک‌تر، شاهدِ قوی‌تری که احتمال‌ها را " + (sm.low ? "زیاد" : "کم") + " می‌گویی."),
          h("p", {}, "Brier = " + fa(String(sm.brier).replace(".", "٫")) + " (کمتر بهتر؛ همیشه ۵۰٪ گفتن = ۰٫۲۵). برآوردِ شدنِ تصمیمِ بعدی فقط از همین شمارش: " + fa(sm.next) + "٪."),
          h("table", { class: "tbl dj-cells" }, h("thead", {}, h("tr", {}, h("th", {}, ""), h("th", {}, "نتیجه شد"), h("th", {}, "نتیجه نشد"))),
            h("tbody", {}, h("tr", {}, h("th", {}, "روش بی‌ایراد"), h("td", {}, fa(sm.cells.ss)), h("td", {}, fa(sm.cells.sf))), h("tr", {}, h("th", {}, "روش با ایراد"), h("td", {}, fa(sm.cells.fs)), h("td", {}, fa(sm.cells.ff))))),
          fl.length ? h("p", { class: "dj-flaws" }, "ایرادهای روش: " + fl.map(function (f) { return f + " (" + fa(sm.flaws[f]) + " بار)"; }).join("، ") + ".") : h("p", { class: "small muted" }, "در هیچ بازبینی ایرادی در روش ننوشته‌ای."),
          h("ul", { class: "dj-groups" }, sm.groups.map(function (g) { return h("li", {}, "وقتی گفتی " + fa(g.p) + "٪: " + fa(g.k) + " از " + fa(g.n) + " بار شد"); })))
          : h("p", { class: "small muted" }, "هنوز تصمیمِ بازبینی‌شده‌ای نیست. از یک نتیجه نمی‌شود روش را داوری کرد؛ با چند تصمیم، این‌جا می‌بینی احتمال‌هایت با واقعیت می‌خوانند یا نه و کدام ایراد تکرار می‌شود.")));
      root.appendChild(h("section", { class: "card" }, h("h2", {}, "همهٔ تصمیم‌ها (" + fa(list.length) + ")"), list.length ? h("ul", {}, list.map(function (x) { var k = A.djCalc(x); return h("li", {}, h("button", { class: "linkish", type: "button", onclick: function () { A.go("djour", x.id); } }, x.title), h("span", { class: "small muted" }, k.closed ? " — " + x.outcome + "؛ روش " + (k.sound ? "بی‌ایراد" : "با ایراد") : x.locked ? " — قفل شد؛ بازبینی " + A.fdate(x.check) : " — هنوز قفل نشده")); })) : h("p", { class: "small muted" }, "هنوز تصمیمی ننوشته‌ای.")));
      return root;
    }
    c.opts = c.opts || []; c.whys = c.whys || [];
    function save() { S.put(c); A.render(); }
    var k = A.djCalc(c), lk = !!c.locked, dis = lk ? true : null;
    function txt(id, label, key, ph, off) { return h("div", { class: "col" }, h("label", { for: id }, label), h("input", { type: "text", id: id, placeholder: ph || "", value: c[key] || "", disabled: off, onchange: function (e) { c[key] = e.target.value.trim(); save(); } })); }
    function sel(id, label, key, vals, off) { return h("div", { class: "col" }, h("label", { for: id }, label), h("select", { id: id, disabled: off, onchange: function (e) { c[key] = e.target.value; if (key === "outcome") c.outcomeAt = e.target.value ? A.nowISO() : ""; save(); } }, [h("option", { value: "" }, "— هنوز —")].concat(vals.map(function (v) { return h("option", { value: v, selected: c[key] === v ? true : null }, v); })))); }
    function lines(arr, lbl, ph, more) { return [arr.map(function (v, j) { return h("input", { type: "text", "aria-label": lbl + " " + fa(j + 1), placeholder: ph + " " + fa(j + 1), value: v || "", disabled: dis, onchange: function (e) { arr[j] = e.target.value.trim(); save(); } }); }), lk ? null : h("button", { class: "btn sm", type: "button", onclick: function () { arr.push(""); save(); } }, more)]; }
    root.appendChild(h("section", { class: "card" }, h("h2", {}, "«" + c.title + "» — ۱) گزینه‌ها و انتخاب"), lines(c.opts, "گزینهٔ", "گزینهٔ", "+ گزینه"), sel("dj_chosen", "کدام را انتخاب می‌کنی؟", "chosen", k.opts, dis)));
    root.appendChild(h("section", { class: "card" }, h("h2", {}, "۲) امروز چرا، و با چه دانسته‌ای؟"), lines(c.whys, "دلیلِ", "دلیلِ", "+ دلیل"),
      txt("dj_known", "چه چیزی را مطمئن می‌دانی؟", "known", "مثلاً «حقوقش را کتبی گرفته‌ام»", dis), txt("dj_unknown", "چه چیزِ مهمی را نمی‌دانی؟", "unknown", "مثلاً «مدیرِ مستقیم چطور آدمی است»", dis)));
    var others = S.all("dtree").concat(S.all("fresh"), S.all("pmort"), S.all("negot")), IC = { dtree: "🌳 ", fresh: "✂️ ", pmort: "🧯 ", negot: "🤝 " };
    root.appendChild(h("section", { class: "card" }, h("h2", {}, "۳) موفقیت یعنی چه، و چقدر احتمالش را می‌دهی؟"), txt("dj_success", "از کجا می‌فهمی خوب شد؟ (چیزی که دیگری هم بتواند ببیند)", "success", "مثلاً «شش ماهِ بعد هنوز آن‌جا کار می‌کنم و پس‌اندازم بیشتر شده»", dis),
      h("div", { class: "row gap wrap" },
        h("div", { class: "col" }, h("label", { for: "dj_p" }, "احتمالِ موفقیت (٪)"), h("input", { type: "number", id: "dj_p", min: "0", max: "100", step: "any", value: c.p === "" || c.p == null ? "" : String(c.p), disabled: dis, onchange: function (e) { var n = A.djP(e.target.value); c.p = n === null ? "" : n; save(); } })),
        h("div", { class: "col" }, h("label", { for: "dj_check" }, "تاریخِ بازبینی"), h("input", { type: "date", id: "dj_check", value: c.check || "", disabled: dis, onchange: function (e) { c.check = e.target.value; save(); } })),
        h("div", { class: "col" }, h("label", { for: "dj_link" }, "به کدام کاربرگ مربوط است؟ (اختیاری)"), h("select", { id: "dj_link", onchange: function (e) { c.link = e.target.value; save(); } }, [h("option", { value: "" }, "— هیچ —")].concat(others.map(function (d) { return h("option", { value: d.id, selected: c.link === d.id ? true : null }, IC[d.type] + d.title); })))))));
    root.appendChild(h("section", { class: "card" }, h("h2", {}, "۴) پشیمانیِ هر دو سو (اختیاری)"),
      h("p", { class: "small muted" }, "در پژوهشِ Gilovich و Medvec (۱۹۹۵) مردم در کوتاه‌مدت بیشتر از کارهای کرده و در بلندمدت بیشتر از کارهای نکرده پشیمان بودند. این دربارهٔ تو حکم نمی‌دهد؛ فقط یادآوری می‌کند هر دو سو را ببینی."),
      txt("dj_ract", "اگر انجامش دهم و بد شود، از چه پشیمان می‌شوم؟", "ract", "", dis), txt("dj_rnot", "اگر انجامش ندهم، چند سالِ بعد از چه پشیمان می‌شوم؟", "rnot", "", dis), sel("dj_fear", "ترس از پشیمانی باعث شده این تصمیم را عقب بیندازی؟", "fear", ["نه", "بله"], dis)));
    root.appendChild(h("section", { class: "card", "aria-live": "polite" }, h("h2", {}, "۵) قفل"),
      lk ? h("p", { class: "dj-locked" }, "در " + A.fdate(c.locked) + " قفل شد. آنچه بالا نوشته‌ای همان است که آن روز می‌دانستی؛ دیگر عوض نمی‌شود.")
        : h("div", {}, k.warn.map(function (w) { return h("p", { class: "warnline dj-warn" }, w); }), k.ready ? null : h("p", { class: "warnline dj-miss" }, "هنوز کامل نیست — مانده: " + k.miss.join("، ") + "."),
          h("p", { class: "small muted" }, "پیش از معلوم‌شدنِ نتیجه قفل کن؛ وگرنه حافظه دلیل‌ها را با نتیجه جور می‌کند."),
          h("button", { class: "btn", type: "button", id: "dj_lock", disabled: k.ready ? null : true, onclick: function () { c.locked = A.today(); save(); } }, "قفل کن"))));
    if (lk) root.appendChild(h("section", { class: "card", "aria-live": "polite" }, h("h2", {}, "۶) بازبینی: اول روش، بعد نتیجه"),
      h("p", { class: "small muted" }, "به هر پرسش با همان چیزی جواب بده که در " + A.fdate(c.locked) + " پیدا بود، نه با آنچه امروز می‌دانی."),
      DJ_Q.map(function (q) { return sel("dj_" + q[0], q[1], q[0], ["نه", "بله"], null); }),
      h("div", { class: "row gap wrap" }, sel("dj_out", "نشانهٔ موفقیت دیده شد؟ («" + c.success + "»)", "outcome", ["شد", "نشد"], null), sel("dj_reg", "امروز از این تصمیم پشیمانی؟", "regNow", ["نه", "بله"], null)),
      k.closed ? h("p", { class: "dj-res" }, A.djVerdict(c)) : null,
      txt("dj_rule", "کدام قاعدهٔ تصمیم‌گیری را از این به بعد عوض می‌کنی؟ (اگر هیچ، خالی بگذار)", "rule", "مثلاً «پیش از هر قرارداد با یک نفر که آن‌جا بوده حرف می‌زنم»", null)));
    root.appendChild(h("button", { class: "linkish", type: "button", onclick: function () { A.go("djour"); } }, "← همهٔ تصمیم‌ها"));
    return root;
  };

  /* ---------- 🪞 دو قاب (کمبودِ dc_framing، dc_prospect_loss و dc_financial_biases، ناظرِ عمومی ۲۰۲۶-۱۲-۳۰) ----------
     یک انتخاب، دو توصیفِ هم‌ارز، دو روزِ جدا. قضیهٔ حوزه (ناوردایی توصیف، A0): دو توصیف که به یک توزیعِ پیامدِ نهایی اشاره دارند نمی‌توانند دو ترجیحِ متضاد بگیرند.
     kind = "sg": نقطهٔ مرجع یک بار بدترین پیامد (همه چیز سود) و یک بار بهترین پیامد (همه چیز زیان) است؛ A.frFinals نشان می‌دهد پیامدِ نهاییِ هر دو یکی است (آزمون می‌سنجد).
     kind = "acct": همان خرج یک بار با برچسبِ پول و یک بار از مجموعِ پول (جانشین‌پذیریِ پول). استثنای خودِ قضیه — پولی که واقعاً فقط همین‌جا خرج‌شدنی است — پرسیده و شمرده نمی‌شود.
     جوابِ متفاوت فقط وقتی به قاب نسبت داده می‌شود که کاربر بگوید در خودِ وضع چیزی عوض نشده. گریز از خطر به‌تنهایی خطا خوانده نمی‌شود (فقط ناسازگاری). کدام قاب اول بیاید
     یک‌درمیان عوض می‌شود تا ترتیب با قاب یکی نشود. جهتِ برگشت‌ها با آزمونِ دقیقِ علامت سنجیده می‌شود، بی آستانهٔ قراردادی. */
  function fr6(x) { return Math.round(x * 1e6) / 1e6; }
  function frN(v) { if (v === "" || v == null) return null; v = Number(v); return isFinite(v) ? v : null; }
  function frM(v) { var s = String(fr6(Math.abs(v))).split("."); return fa((v < 0 ? "−" : "") + s[0].replace(/\B(?=(\d{3})+$)/g, "٬") + (s[1] ? "٫" + s[1] : "")); }
  A.frCalc = function (c) {
    var out = { miss: [], kind: c.kind === "acct" ? "acct" : "sg" }, need = function (ok, name) { if (!ok) out.miss.push(name); };
    if (out.kind === "sg") {
      var lo = out.lo = frN(c.lo), hi = out.hi = frN(c.hi), s = out.sure = frN(c.sure), p = out.p = A.djP(c.p);
      need(lo !== null, "بدترین پیامد"); need(hi !== null, "بهترین پیامد");
      if (lo !== null && hi !== null) need(hi > lo, "بهترین پیامدی که از بدترین بیشتر باشد");
      need(s !== null, "پیامدِ گزینهٔ قطعی");
      if (s !== null && lo !== null && hi !== null && hi > lo) need(s > lo && s < hi, "پیامدِ قطعی میانِ بدترین و بهترین (وگرنه یکی از دو گزینه در هر حالت بهتر است و قاب نقشی ندارد)");
      need(p !== null && p > 0 && p < 100, "احتمالی میانِ ۰ و ۱۰۰");
      if (!out.miss.length) out.ev = fr6(lo + p / 100 * (hi - lo));
    } else {
      var m = out.amt = frN(c.amt), t = out.total = frN(c.total);
      need(String(c.what || "").trim(), "چیزی که می‌خواهی برایش خرج کنی"); need(m !== null && m > 0, "مبلغ"); need(String(c.label || "").trim(), "برچسبِ پول");
      need(t !== null && (m === null || t >= m), "مجموعِ پولی که کمتر از مبلغ نباشد");
    }
    out.ready = !out.miss.length;
    var vals = out.kind === "sg" ? ["قطعی", "احتمالی"] : ["بله", "نه"];
    out.vals = vals; out.first = c.first === "b" ? "b" : "a"; out.last = out.first === "a" ? "b" : "a";
    out.a1 = vals.indexOf(c["r_" + out.first]) >= 0; out.a2 = vals.indexOf(c["r_" + out.last]) >= 0;
    out.closed = !!(c.started && out.ready && out.a1 && out.a2 && (c.changed === "بله" || c.changed === "نه") && (out.kind === "sg" || c.tied === "بله" || c.tied === "نه"));
    if (out.closed) { out.counts = c.changed === "نه" && !(out.kind === "acct" && c.tied === "بله"); out.flip = c.r_a !== c.r_b; out.typical = out.flip && c.r_a === vals[0]; }
    return out;
  };
  /* پیامدِ نهاییِ هر گزینه در هر قاب = نقطهٔ شروعِ قاب + تغییر: [احتمال، نهایی] — هم‌ارزی از همین‌جا وارسی می‌شود */
  A.frFinals = function (c, f) {
    var k = A.frCalc(c); if (!k.ready || k.kind !== "sg") return null; var ref = f === "a" ? k.lo : k.hi;
    return { ref: ref, sure: [[100, fr6(ref + (k.sure - ref))]], risky: [[k.p, fr6(ref + (k.hi - ref))], [fr6(100 - k.p), fr6(ref + (k.lo - ref))]] };
  };
  A.frText = function (c, f) {
    var k = A.frCalc(c), u = String(c.unit || "").trim(), q = function (v) { return frM(v) + (u ? " " + u : ""); }; if (!k.ready) return null;
    if (k.kind === "acct") return f === "a"
      ? { ask: q(k.amt) + " از «" + c.label.trim() + "» داری. با همین پول «" + c.what.trim() + "» را می‌خری؟", opts: [["بله", "بله، می‌خرم"], ["نه", "نه، نمی‌خرم"]] }
      : { ask: "همهٔ پولی که داری روی‌هم " + q(k.total) + " است. اگر «" + c.what.trim() + "» را بخری " + q(k.total - k.amt) + " می‌ماند. می‌خری؟", opts: [["بله", "بله، می‌خرم"], ["نه", "نه، نمی‌خرم"]] };
    var d = q(k.hi - k.lo), np = frM(100 - k.p), pp = frM(k.p);
    return f === "a"
      ? { ask: "فرض کن اکنون " + q(k.lo) + " داری و یکی از این دو را باید برگزینی:", opts: [["قطعی", q(k.sure - k.lo) + " قطعی به دست می‌آوری."], ["احتمالی", "با احتمالِ " + pp + "٪، " + d + " به دست می‌آوری؛ با احتمالِ " + np + "٪ هیچ به دست نمی‌آوری."]] }
      : { ask: "فرض کن اکنون " + q(k.hi) + " داری و یکی از این دو را باید برگزینی:", opts: [["قطعی", q(k.hi - k.sure) + " قطعی از دست می‌دهی."], ["احتمالی", "با احتمالِ " + pp + "٪ هیچ از دست نمی‌دهی؛ با احتمالِ " + np + "٪، " + d + " از دست می‌دهی."]] };
  };
  A.frVerdict = function (c) {
    var k = A.frCalc(c); if (!k.closed) return "";
    if (c.changed === "بله") return "میانِ دو جواب چیزی در خودِ وضع عوض شده بود؛ پس این بار دربارهٔ اثرِ قاب چیزی نمی‌گوید و در جمع‌بندی شمرده نمی‌شود.";
    if (k.kind === "acct" && c.tied === "بله") return "این پول واقعاً فقط همین‌جا خرج‌شدنی است؛ پس با بقیهٔ پول جانشین‌پذیر نیست و جوابِ متفاوت ناسازگاری نیست. در جمع‌بندی شمرده نمی‌شود.";
    if (!k.flip) return "هر دو بار یک جواب دادی: این‌جا توصیف انتخاب را عوض نکرد. چون می‌دانستی آزمون است، این ثابت نمی‌کند که قاب هیچ‌وقت رویت اثر ندارد.";
    if (k.kind === "acct") return k.typical ? "با برچسبِ «" + c.label.trim() + "» خریدی و از مجموعِ پول نخریدی، در حالی که در هر دو همان مبلغ می‌رود و همان مقدار می‌ماند. برچسب تصمیم گرفته بود، نه خودِ خرید."
      : "با برچسبِ «" + c.label.trim() + "» نخریدی و از مجموعِ پول خریدی، در حالی که در هر دو همان مبلغ می‌رود و همان مقدار می‌ماند. برچسب تصمیم گرفته بود، نه خودِ خرید.";
    return (k.typical ? "وقتی به زبانِ سود گفته شد قطعی را برداشتی و وقتی به زبانِ زیان گفته شد خطر کردی" : "وقتی به زبانِ سود گفته شد خطر کردی و وقتی به زبانِ زیان گفته شد قطعی را برداشتی") + "، در حالی که پیامدهای نهاییِ هر دو یکی است. این دو جواب با هم نمی‌خوانند: کلمه‌ها تصمیم گرفته بودند.";
  };
  A.frSum = function (list) {
    var o = { n: 0, k: 0, sg: [0, 0], acct: [0, 0] };
    (list || []).forEach(function (c) { var k = A.frCalc(c); if (c.sample || !k.closed || !k.counts) return; o.n++; if (k.flip) { o.k++; o[k.kind][k.typical ? 0 : 1]++; } });
    o.next = r1(100 * (o.k + 1) / (o.n + 2));
    var sign = function (x) { var n = x[0] + x[1], m = Math.max(x[0], x[1]), t = 0, b = 1; if (!n) return null; for (var i = 0; i <= n; i++) { if (i >= m) t += b; b = b * (n - i) / (i + 1); } return r1(100 * Math.min(1, 2 * t / Math.pow(2, n))); };
    o.signSg = sign(o.sg); o.signAcct = sign(o.acct); return o;
  };
  A.frDue = function (c, t) { var k = A.frCalc(c); return !!(c.started && k.a1 && !k.closed && c.second && c.second <= t); };
  A.V.frames = function (arg) {
    var root = h("div", { class: "page", dir: "rtl" });
    root.appendChild(A.head("تصمیم و برنامه‌ریزی", "🪞 دو قاب: اگر همین را طورِ دیگری بگویند، باز همین را برمی‌گزینم؟", "عددهای انتخاب را یک بار بنویس. صفحه آن را به دو زبانِ هم‌ارز می‌نویسد و در دو روزِ جدا می‌پرسد. اگر جوابت عوض شد و وضع عوض نشده بود، کلمه‌ها تصمیم گرفته‌اند."));
    var all = S.all("frame"), c = arg && S.get(arg);
    if (!c) {
      var list = all.slice().sort(function (a, b) { return String(b.created || "").localeCompare(String(a.created || "")); });
      var t = h("input", { type: "text", id: "fmT", placeholder: "مثلاً «فروشِ زمین یا صبر»، «خریدِ گوشی با عیدی»" });
      var kd = h("select", { id: "fmK" }, h("option", { value: "sg" }, "سود یا زیان: یک گزینهٔ قطعی و یک گزینهٔ احتمالی"), h("option", { value: "acct" }, "برچسبِ پول: خرج از یک پولِ مشخص یا از مجموعِ پول"));
      root.appendChild(h("section", { class: "card" }, h("h2", {}, "آزمونِ تازه"), h("label", { for: "fmT" }, "کدام انتخاب؟"), t, h("div", { class: "col" }, h("label", { for: "fmK" }, "چه چیزی را عوض کنیم؟"), kd),
        h("button", { class: "btn", type: "button", onclick: function () {
          if (!t.value.trim()) { A.toast("اول بنویس کدام انتخاب را می‌آزمایی.", "bad"); return; }
          var x = S.put({ id: A.uid("fm"), type: "frame", title: t.value.trim(), kind: kd.value, unit: "", lo: "", hi: "", sure: "", p: "", what: "", amt: "", label: "", total: "", second: "" });
          A.go("frames", x.id);
        } }, "نوشتنِ عددها")));
      var sm = A.frSum(all), dir = function (x, s, one, two) { return s === null ? null : h("p", { class: "fm-dir" }, one + ": " + fa(x[0]) + " بار؛ " + two + ": " + fa(x[1]) + " بار. اگر جهت شانسی بود، احتمالِ دستِ‌کم همین اندازه یک‌سویی " + fa(s) + "٪ بود."); };
      root.appendChild(h("section", { class: "card fm-sum", "aria-live": "polite" }, h("h2", {}, "جمع‌بندیِ آزمون‌ها"),
        sm.n ? h("div", {}, h("p", { class: "fm-rate" }, "در " + fa(sm.k) + " از " + fa(sm.n) + " آزمون، جوابت با عوض‌شدنِ توصیف عوض شد. برآورد برای آزمونِ بعدی فقط از همین شمارش: " + fa(sm.next) + "٪."),
          dir(sm.sg, sm.signSg, "در زبانِ سود قطعی و در زبانِ زیان احتمالی", "برعکس"), dir(sm.acct, sm.signAcct, "با برچسب خرید و از مجموعِ پول نخریدن", "برعکس"))
          : h("p", { class: "small muted" }, "هنوز آزمونِ تمام‌شده‌ای نیست. یک بار عوض‌شدنِ جواب می‌تواند اتفاقی باشد؛ با چند آزمون معلوم می‌شود الگو هست یا نه.")));
      root.appendChild(h("section", { class: "card" }, h("h2", {}, "همهٔ آزمون‌ها (" + fa(list.length) + ")"), list.length ? h("ul", {}, list.map(function (x) { var k = A.frCalc(x); return h("li", {}, h("button", { class: "linkish", type: "button", onclick: function () { A.go("frames", x.id); } }, x.title), h("span", { class: "small muted" }, k.closed ? (!k.counts ? " — تمام شد؛ شمرده نمی‌شود" : k.flip ? " — جواب عوض شد" : " — جواب یکی ماند") : k.a1 && x.started ? " — نوبتِ دوم " + A.fdate(x.second) : " — هنوز شروع نشده")); })) : h("p", { class: "small muted" }, "هنوز آزمونی ننوشته‌ای.")));
      return root;
    }
    function save() { S.put(c); A.render(); }
    var k = A.frCalc(c), st = !!c.started, dis = st ? true : null, today = A.today(), secondOk = !!c.second && c.second > today;
    function txt(id, label, key, ph) { return h("div", { class: "col" }, h("label", { for: id }, label), h("input", { type: "text", id: id, placeholder: ph || "", value: c[key] || "", disabled: dis, onchange: function (e) { c[key] = e.target.value.trim(); save(); } })); }
    function nm(id, label, key) { return h("div", { class: "col" }, h("label", { for: id }, label), h("input", { type: "number", id: id, step: "any", value: c[key] === "" || c[key] == null ? "" : String(c[key]), disabled: dis, onchange: function (e) { var n = frN(e.target.value); c[key] = n === null ? "" : n; save(); } })); }
    function sel(id, label, key, vals) { return h("div", { class: "col" }, h("label", { for: id }, label), h("select", { id: id, onchange: function (e) { c[key] = e.target.value; save(); } }, [h("option", { value: "" }, "— هنوز —")].concat(vals.map(function (v) { return h("option", { value: v, selected: c[key] === v ? true : null }, v); })))); }
    root.appendChild(h("section", { class: "card" }, h("h2", {}, "«" + c.title + "» — ۱) عددها"),
      k.kind === "sg" ? h("div", {}, h("p", { class: "small muted" }, "عددی بنویس که هر چه بیشتر باشد بهتر است (پولی که می‌ماند، ساعتی که آزاد می‌شود). یک گزینه نتیجهٔ قطعی دارد و دیگری یا بهترین پیامد را می‌دهد یا بدترین را."),
        h("div", { class: "row gap wrap" }, txt("fm_unit", "واحد", "unit", "مثلاً میلیون تومان"), nm("fm_sure", "گزینهٔ قطعی: در پایان چقدر داری؟", "sure"), nm("fm_hi", "گزینهٔ احتمالی: بهترین پیامد", "hi"), nm("fm_lo", "گزینهٔ احتمالی: بدترین پیامد", "lo"), nm("fm_p", "احتمالِ بهترین پیامد (٪)", "p")))
        : h("div", {}, h("p", { class: "small muted" }, "این‌جا توصیهٔ مالی نیست؛ فقط می‌سنجد که برچسبِ پول جواب را عوض می‌کند یا نه."),
          h("div", { class: "row gap wrap" }, txt("fm_what", "می‌خواهی چه بخری؟", "what", "مثلاً گوشیِ تازه"), nm("fm_amt", "مبلغ", "amt"), txt("fm_unit", "واحد", "unit", "مثلاً میلیون تومان"), txt("fm_label", "این پول از کجا آمده؟", "label", "مثلاً عیدی، پاداش، پس‌اندازِ سفر"), nm("fm_total", "همهٔ پولی که داری، روی‌هم", "total")))));
    var ask = function (f) { var x = A.frText(c, f); return h("div", { class: "fm-ask", "data-f": f }, h("p", {}, h("b", {}, x.ask)), h("div", { class: "row gap wrap" }, x.opts.map(function (o) { return h("button", { class: "btn", type: "button", "data-v": o[0], onclick: function () { c["r_" + f] = o[0]; if (f === k.first) { c.started = today; } else c.secondAt = today; save(); } }, o[1]); }))); };
    if (!st) root.appendChild(h("section", { class: "card", "aria-live": "polite" }, h("h2", {}, "۲) جوابِ اول"),
      k.ready ? null : h("p", { class: "warnline fm-miss" }, "هنوز کامل نیست — مانده: " + k.miss.join("، ") + "."),
      h("div", { class: "col" }, h("label", { for: "fm_second" }, "نوبتِ دوم چه روزی باشد؟"), h("input", { type: "date", id: "fm_second", value: c.second || "", onchange: function (e) { c.second = e.target.value; save(); } })),
      h("p", { class: "small muted" }, "روزی را بگذار که عددها و جوابِ امروز از یادت رفته باشد؛ همین روز در «امروز» یادت می‌آورم."),
      k.ready && !secondOk ? h("p", { class: "warnline fm-second" }, "نوبتِ دوم باید روزی پس از امروز باشد.") : null,
      k.ready && secondOk && !c.first ? h("button", { class: "btn", type: "button", id: "fm_start", onclick: function () { c.first = all.filter(function (x) { return x.first && x.kind === c.kind; }).length % 2 ? "b" : "a"; save(); } }, "پرسشِ اول را نشان بده") : null,
      k.ready && secondOk && c.first ? ask(k.first) : null));
    else if (!k.a2) root.appendChild(h("section", { class: "card", "aria-live": "polite" }, h("h2", {}, "۲) نوبتِ دوم"),
      c.second <= today ? ask(k.last) : h("p", { class: "fm-wait" }, "جوابِ اول ثبت شد و تا نوبتِ دوم پنهان است. پرسشِ دوم در " + A.fdate(c.second) + " می‌آید.")));
    else {
      var lab = function (f) { var x = A.frText(c, f); return [h("p", {}, x.ask), h("p", {}, "جوابت: ", h("b", {}, (x.opts.filter(function (o) { return o[0] === c["r_" + f]; })[0] || [])[1] || "—"))]; }, F = A.frFinals(c, "a");
      root.appendChild(h("section", { class: "card", "aria-live": "polite" }, h("h2", {}, "۳) دو جواب کنارِ هم"), h("div", { class: "fm-both" }, lab("a"), h("hr", {}), lab("b")),
        F ? h("p", { class: "fm-same" }, "پیامدِ نهایی در هر دو زبان: قطعی ⇒ " + frM(F.sure[0][1]) + "؛ احتمالی ⇒ با " + frM(F.risky[0][0]) + "٪ " + frM(F.risky[0][1]) + " و با " + frM(F.risky[1][0]) + "٪ " + frM(F.risky[1][1]) + ". میانگینِ گزینهٔ احتمالی " + frM(k.ev) + " است. برداشتنِ گزینهٔ قطعی حتی با میانگینِ کمتر به‌خودیِ‌خود خطا نیست؛ خطا فقط عوض‌کردنِ جواب با عوض‌شدنِ کلمه‌هاست.") : null,
        h("div", { class: "row gap wrap" }, sel("fm_changed", "میانِ دو جواب، چیزی در خودِ وضع عوض شد؟ (خبرِ تازه، پولِ بیشتر، نیازِ تازه)", "changed", ["نه", "بله"]), k.kind === "acct" ? sel("fm_tied", "این پول واقعاً فقط همین‌جا خرج‌شدنی است؟ (کارتِ هدیه، شرطِ قانونی)", "tied", ["نه", "بله"]) : null),
        k.closed ? h("p", { class: "fm-res" }, A.frVerdict(c)) : null,
        txt2("fm_final", "حالا که هر دو را کنارِ هم می‌بینی، کدام را برمی‌گزینی و چرا؟ (اختیاری)", "final")));
    }
    function txt2(id, label, key) { return h("div", { class: "col" }, h("label", { for: id }, label), h("input", { type: "text", id: id, value: c[key] || "", onchange: function (e) { c[key] = e.target.value.trim(); save(); } })); }
    var IC = { djour: "📓 ", dtree: "🌳 ", fresh: "✂️ " }, others = S.all("djour").concat(S.all("dtree"), S.all("fresh"));
    if (others.length) root.appendChild(h("section", { class: "card" }, h("label", { for: "fm_link" }, "به کدام کاربرگ مربوط است؟ (اختیاری)"), h("select", { id: "fm_link", onchange: function (e) { c.link = e.target.value; save(); } }, [h("option", { value: "" }, "— هیچ —")].concat(others.map(function (d) { return h("option", { value: d.id, selected: c.link === d.id ? true : null }, IC[d.type] + d.title); })))));
    root.appendChild(h("button", { class: "linkish", type: "button", onclick: function () { A.go("frames"); } }, "← همهٔ آزمون‌ها"));
    return root;
  };

  /* ---------- «امروز»: موعدِ زنجیره و پیش‌بینی ---------- */
  if (typeof A.dueList === "function" && !A.dueList._tools) {
    var raw = A.dueList;
    A.dueList = function () {
      var items = raw.apply(this, arguments) || [], t = A.today();
      /* دورِ ۱۹c: سطرِ زنجیره و پیش‌بینی از زمان‌بندِ واحد می‌آید (A.SCHED، با «عقب‌افتاده از …» و یادآور/لغوِ یادآور)؛ این مسیر فقط پشتیبانِ بی A.SCHED است */
      if (!(A.SCHED && A.SCHED.todayLines)) S.all("wchain", function (c) { return c.due && c.due <= t && !c.outcome; }).forEach(function (c) { items.push({ k: "p", txt: "⛓ نتیجهٔ واقعیِ «" + c.title + "» را ثبت کن", sub: "حسِ اولت " + (c.feel == null ? "—" : fa(c.feel) + "٪") + " بود", go: function () { A.go("chain", c.id); } }); });
      /* پیش‌بینیِ گامِ «مسئلهٔ حل‌نشدهٔ خودم» (x.live) در سطرِ خودِ همان مسئله می‌آید و همان‌جا نتیجه می‌گیرد — دو بار پرسیده نمی‌شود */
      var fc = A.SCHED && A.SCHED.todayLines ? [] : S.all("fcast", function (x) { return x.due && x.due <= t && !x.outcome && !x.live; });
      if (fc.length) items.push({ k: "p", txt: "🎯 " + fa(fc.length) + " پیش‌بینی به موعد رسیده — شد یا نشد؟", sub: fc.slice(0, 2).map(function (x) { return x.q; }).join(" · "), go: function () { A.go("fcast"); } });
      var lm = S.all("meaning").map(function (m) { return m.date; }).sort().pop();
      if ((S.all("value").length || lm) && (!lm || A.daysBetween(lm, t) >= 30)) items.push({ k: "p", txt: "🧭 وارسیِ ماهانهٔ معنا", sub: lm ? "آخرین بار " + A.fdate(lm) : "نخستین وارسی", go: function () { A.go("vals"); } });
      S.all("ifthen", function (x) { return A.itDue(x, t); }).forEach(function (x) { items.push({ k: "p", txt: "🔁 بازبینیِ اگر–آنگاهِ «" + x.title + "» — لحظه‌اش رسید؟ انجام دادی؟", sub: "از تاریخِ بازبینی هنوز ثبتی نیست", go: function () { A.go("ifthen", x.id); } }); });
      S.all("aforec", function (x) { return A.afDue(x, t); }).forEach(function (x) { items.push({ k: "p", txt: "💭 سنجشِ پیش‌بینیِ احساسِ «" + x.title + "» — واقعاً چه حالی داری؟", sub: "تاریخِ سنجش رسیده و حالِ واقعی هنوز ثبت نشده", go: function () { A.go("affect", x.id); } }); });
      S.all("ptime", function (x) { return A.ptDue(x, t); }).forEach(function (x) { items.push({ k: "p", txt: "⏱ «" + x.title + "» تمام شد؟ زمانِ واقعی را ثبت کن", sub: "برآوردت " + fa(x.est) + " " + (x.unit || "") + " بود", go: function () { A.go("ptime", x.id); } }); });
      S.all("djour", function (x) { return A.djDue(x, t); }).forEach(function (x) { items.push({ k: "p", txt: "📓 بازبینیِ تصمیمِ «" + x.title + "» — روش چطور بود و چه شد؟", sub: "احتمالِ موفقیت را " + fa(x.p) + "٪ نوشته بودی", go: function () { A.go("djour", x.id); } }); });
      S.all("frame", function (x) { return A.frDue(x, t); }).forEach(function (x) { items.push({ k: "p", txt: "🪞 نوبتِ دومِ «" + x.title + "» — همان انتخاب، با زبانی دیگر", sub: "جوابِ اولت تا جواب‌دادن پنهان است", go: function () { A.go("frames", x.id); } }); });
      S.all("pmort", function (x) { return x.rev && x.rev <= t && !x.happened; }).forEach(function (x) { items.push({ k: "p", txt: "🧯 بازبینیِ پیش‌مرگِ «" + x.title + "» — چه شد؟", sub: "کدام دلیلِ نوشته‌شده رخ داد، یا موفق شد؟", go: function () { A.go("pmort", x.id); } }); });
      return items;
    };
    A.dueList._tools = true;
  }
  A.VIEW_META = A.VIEW_META || {};
  A.VIEW_META.chain = { j: "untie", what: "زنجیرهٔ نگرانی: ترس را به حلقه‌ها بشکن، احتمالِ هر حلقه، سقف و حاصل‌ضربِ زنجیره بر پایهٔ اصول، حلقه‌های در دستِ تو، و نتیجهٔ واقعی در موعد.", why: "تا حسِ قطعیِ یک ترس را با منطقِ احتمال بسنجی و بدانی کجا کاری از دستت برمی‌آید." };
  A.VIEW_META.vals = { j: "judge", what: "ارزش‌ها و معنا: ارزش با اهمیت و ساعتِ واقعیِ هفته، کشمکش‌ها با قاعدهٔ ترجیح، و وارسیِ ماهانهٔ حضور/جست‌وجوی معنا.", why: "تا ببینی آنچه مهم می‌دانی با وقتت می‌خواند و کشمکش‌ها قاعده دارند — بی داوری دربارهٔ درستیِ ارزش‌ها." };
  A.VIEW_META.negot = { j: "judge", what: "کاربرگِ مذاکره: بهترین جایگزینِ تو (BATNA)، حدِ تو و هدف، برآوردِ جایگزین و حدِ طرفِ مقابل، محدودهٔ توافقِ ممکن (هم‌پوشانیِ دو حد — قضیه)، پیشنهادِ اول و لنگر، موضوع‌های دیگر و معاملهٔ بُرد‌بُرد، و نتیجهٔ واقعی.", why: "تا پیش از مذاکره بدانی بدتر از چه چیزی را نپذیری، توافق اصلاً ممکن است یا نه، و کجا می‌شود ارزش ساخت نه فقط تقسیم کرد." };
  A.VIEW_META.fresh = { j: "judge", what: "از صفر: هزینه‌های گذشته (برنگشتنی و برگشت‌پذیر) جدا از گزینه‌ها، سود و هزینهٔ آیندهٔ هر گزینه، بهترین در حسابِ آینده، آزمونِ «اگر امروز از صفر بودی» در برابرِ گرایشِ فعلی، پیامدهای آیندهٔ دیگر، و تصمیم و بازبینی.", why: "تا خرجی که در هیچ گزینه برنمی‌گردد تصمیمِ امروزت را نکشد — بی آن‌که پیامدهای واقعیِ ادامه‌دادن نادیده بماند." };
  A.VIEW_META.dtree = { j: "judge", what: "درختِ تصمیم: حالت‌های جهان با احتمال (جمعِ ۱۰۰٪ وارسی می‌شود)، پیامدِ هر گزینه در هر حالت، مطلوبیتِ مورد انتظار و بدترین پیامدِ هر گزینه، چیرگی (بی نیاز به احتمال)، ارزشِ اطلاعاتِ کامل، گرایشِ فعلی، و تصمیم و حالتی که رخ داد.", why: "تا گزینه‌ها را با همهٔ حالت‌هایشان یک‌جا ببینی، گزینهٔ زیرِ چیرگی را کنار بگذاری، و بدانی جمع‌کردنِ اطلاعاتِ بیشتر پیش از تصمیم تا چه اندازه می‌ارزد." };
  A.VIEW_META.pmort = { j: "judge", what: "پیش‌مرگ: فرض کن طرح شکست خورده؛ دلیل‌های شکست با احتمال، اقدامِ پیشگیرانه و احتمالِ پس از اقدام؛ صدای مخالف (تیمِ قرمز)؛ احتمالِ «دست‌کم یک دلیل» با فرضِ استقلال و کران‌هایش بی آن فرض؛ ناسازگاریِ حسِ کلی با دلیل‌ها؛ پیوند به جدولِ تصمیم، تاریخِ بازبینی و این‌که کدام دلیل رخ داد.", why: "تا خطرهایی که خوش‌بینی پنهان می‌کند پیش از اجرا دیده شوند و ببینی خطرهای کوچک روی‌هم چقدر می‌شوند — و بعداً بسنجی کدام را درست دیده بودی." };
  A.VIEW_META.ifthen = { j: "judge", what: "اگر–آنگاه (نیتِ اجرایی): هدف، نشانهٔ «کی + کجا» و کارِ دقیق در یک جمله؛ مانع‌های محتمل با پاسخِ آماده؛ مرورِ برنامه؛ ثبتِ هر بار که لحظه رسید (انجام دادم/ندادم) با برآوردِ نرخِ اجرای (k+1)/(n+2) برای هر برنامه؛ تاریخِ بازبینی در «امروز».", why: "تا هدف به جای «باید» به یک لحظهٔ دیدنی بسته شود، مانع‌ها از پیش جواب داشته باشند، و از ثبتِ خودت ببینی برنامه واقعاً اجرا می‌شود یا نشانه‌اش باید عوض شود." };
  A.VIEW_META.affect = { j: "judge", what: "پیش‌بینیِ احساس: حالِ امروز و حالِ پیش‌بینی‌شده در تاریخِ سنجش (−۵ تا +۵) و هفته‌های تا بازگشت به حالِ معمول؛ چیزهای دیگری که هم‌زمان ادامه دارند (هشدارِ تمرکزگرایی اگر خالی)؛ گزارشِ تجربه‌کنندگان؛ قفلِ پیش‌بینی پیش از رخداد؛ حالِ واقعی در تاریخِ سنجش با خطای اثر (|تغییرِ پیش‌بینی| − |تغییرِ واقعی|) و دوام؛ جمع‌بندیِ نرخِ بیش‌برآوردیِ تو با (k+1)/(n+2)؛ سنجشِ رسیده در «امروز».", why: "تا تصمیم‌هایی که روی «حالم بهتر/بدتر می‌شود» بنا شده‌اند با پیش‌بینیِ ثبت‌شده و سنجشِ بعدی‌اش روبه‌رو شوند و از دادهٔ خودت ببینی پیش‌بینی‌های احساسی‌ات چقدر درست‌اند." };
  A.VIEW_META.ptime = { j: "judge", what: "پیش‌بینیِ زمان: برآوردِ زمانِ یک کار با نوع و تاریخِ پایان؛ زمانِ واقعیِ کارهای مشابهِ قبلی (هشدار اگر خالی یا اگر برآورد از همه کوتاه‌تر است)؛ گام‌های مستقل و حاصل‌ضربشان؛ قفلِ برآورد پیش از شروع؛ ثبتِ زمانِ واقعی؛ کلاسِ مرجعِ شخصی برای هر نوع کار: ضریبِ تصحیح (میانهٔ واقعی ÷ برآورد)، کرانِ n/(n+1) و نرخِ به‌موقع (k+1)/(n+2)؛ کارِ به‌تاریخ‌رسیده در «امروز».", why: "تا زمانِ کارها را از سابقهٔ واقعیِ خودت برآورد کنی، نه از تصورِ خوش‌بینانهٔ همین‌بار، و برنامه‌هایت سرِ وقت برسند." };
  A.VIEW_META.djour = { j: "judge", what: "دفترِ تصمیم: گزینه‌ها و انتخاب، دلیل‌ها، دانسته‌ها و ندانسته‌ها، نشانهٔ موفقیت با احتمال و تاریخِ بازبینی، پشیمانیِ هر دو سو و تعویق از ترس؛ قفل پیش از نتیجه؛ بازبینی با سه پرسش دربارهٔ روشِ همان روز جدا از «شد/نشد»؛ جمع‌بندی: نرخِ نشدن، احتمالِ گفته‌شده در برابرِ واقعیت، Brier، جدولِ روش × نتیجه و ایرادهای تکراری؛ بازبینیِ رسیده در «امروز».", why: "تا تصمیم را با دانسته‌های همان روز داوری کنی نه با شانسِ نتیجه، پشیمانی را از ایرادِ واقعیِ روش جدا کنی، و از چند تصمیم ببینی کدام عادتِ تصمیم‌گیری باید عوض شود." };
  A.VIEW_META.frames = { j: "judge", what: "دو قاب: یک انتخاب با عددهایش یک بار نوشته می‌شود و صفحه آن را به دو توصیفِ هم‌ارز برمی‌گرداند — زبانِ سود و زبانِ زیان (گزینهٔ قطعی در برابرِ احتمالی)، یا خرج از پولِ برچسب‌دار در برابرِ مجموعِ پول؛ دو جواب در دو روزِ جدا، جوابِ اول تا نوبتِ دوم پنهان؛ نشان‌دادنِ یکی‌بودنِ پیامدهای نهایی؛ پرسشِ «وضع عوض شد؟»؛ جمع‌بندی: چند بار جواب با کلمه‌ها عوض شد، (k+1)/(n+2) و جهتِ برگشت‌ها؛ نوبتِ دوم در «امروز».", why: "تا ببینی انتخابت از خودِ پیامدها می‌آید یا از شیوهٔ گفتنشان، و کسی با عوض‌کردنِ کلمه‌ها تصمیمت را عوض نکند." };
  A.VIEW_META.fcast = { j: "judge", what: "دفترِ پیش‌بینی: پیش‌بینیِ زندگی با احتمال و موعد؛ نتیجه، Brier و کالیبراسیون.", why: "تا ببینی اطمینانت با واقعیت می‌خواند یا نه." };
})(APP);
/* منو: «🧠 کارنامهٔ ذهن» و «🗺 قلمروِ سامانه‌ها» ذیلِ «🗺 نقشه‌ها»؛ دو ابزار ذیلِ «🧰 ابزارهای ذهن» — در هر دو سامانه (افزودن، نه جابه‌جایی) */
(function (A) {
  function add(arr, items, group) {
    if (!Array.isArray(arr)) return;
    var gi = arr.findIndex(function (n) { return n && n.g === group; });
    var fresh = items.filter(function (it) { return !arr.some(function (n) { return Array.isArray(n) && n[0] === it[0]; }); });
    if (!fresh.length) return;
    if (gi < 0) { arr.push({ g: group }); fresh.forEach(function (it) { arr.push(it); }); return; }
    var end = gi + 1; while (end < arr.length && Array.isArray(arr[end])) end++;
    Array.prototype.splice.apply(arr, [end, 0].concat(fresh));
  }
  var maps = [["mind", "🧠 کارنامهٔ ذهن", "هفت بُعدِ ذهنت، نقطه‌های سیاه، روند، نقشهٔ کاملِ ذهن و شبکه"], ["sterr", "🗺 قلمروِ سامانه‌ها", "حوزه‌های هر سامانه، گام‌ها، ابزارها و کمبودها"]];
  var tools = [["chain", "⛓ زنجیرهٔ نگرانی", "ترس را به حلقه‌ها بشکن و با منطقِ احتمال بسنج"], ["fcast", "🎯 دفترِ پیش‌بینی", "پیش‌بینی با احتمال و موعد؛ Brier و کالیبراسیون"], ["vals", "🧭 ارزش‌ها و معنا", "اهمیت در برابرِ وقت، کشمکش‌ها و قاعدهٔ ترجیح، وارسیِ معنا"], ["negot", "🤝 کاربرگِ مذاکره", "جایگزین، حدها، محدودهٔ توافق، لنگر و معاملهٔ موضوع‌ها"], ["fresh", "✂️ از صفر", "هزینه‌ای که برنمی‌گردد را از تصمیم جدا کن؛ فقط آینده را بسنج"], ["dtree", "🌳 درختِ تصمیم", "گزینه × حالت: مطلوبیتِ مورد انتظار، چیرگی و ارزشِ اطلاعات"], ["pmort", "🧯 پیش‌مرگ", "اگر شکست خورده باشد چرا؟ دلیل‌ها، اقدام‌ها و جمعِ خطرها"], ["ifthen", "🔁 اگر–آنگاه", "هدف را به لحظه‌ای مشخص ببند؛ مانع‌ها، مرور و ثبتِ اجرا"], ["affect", "💭 پیش‌بینیِ احساس", "پیش از تصمیم بنویس چه حالی خواهی داشت؛ بعد بسنج"], ["ptime", "⏱ پیش‌بینیِ زمان", "برآوردِ زمانِ کار، زمانِ واقعی و ضریبِ تصحیحِ شخصی"], ["djour", "📓 دفترِ تصمیم", "دلیل و احتمال را پیش از نتیجه قفل کن؛ بعد روش و نتیجه را جدا بسنج"], ["frames", "🪞 دو قاب", "همان انتخاب به زبانِ سود و زیان؛ ببین کلمه‌ها جوابت را عوض می‌کنند یا نه"]];
  [A.NAV, A.EPI_NAV].forEach(function (arr) { add(arr, maps, "🗺 نقشه‌ها"); add(arr, tools, "🧰 ابزارهای ذهن"); });
})(APP);
