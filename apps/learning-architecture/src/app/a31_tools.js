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
    root.appendChild(h("section", { class: "card" }, h("h2", {}, "پیش‌بینی‌ها (" + fa(all.length) + ")" + (br ? " · Brier = " + fa(br.brier) + " از " + fa(br.n) + " نتیجه" : "")),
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
      return items;
    };
    A.dueList._tools = true;
  }
  A.VIEW_META = A.VIEW_META || {};
  A.VIEW_META.chain = { j: "untie", what: "زنجیرهٔ نگرانی: ترس را به حلقه‌ها بشکن، احتمالِ هر حلقه، سقف و حاصل‌ضربِ زنجیره بر پایهٔ اصول، حلقه‌های در دستِ تو، و نتیجهٔ واقعی در موعد.", why: "تا حسِ قطعیِ یک ترس را با منطقِ احتمال بسنجی و بدانی کجا کاری از دستت برمی‌آید." };
  A.VIEW_META.vals = { j: "judge", what: "ارزش‌ها و معنا: ارزش با اهمیت و ساعتِ واقعیِ هفته، کشمکش‌ها با قاعدهٔ ترجیح، و وارسیِ ماهانهٔ حضور/جست‌وجوی معنا.", why: "تا ببینی آنچه مهم می‌دانی با وقتت می‌خواند و کشمکش‌ها قاعده دارند — بی داوری دربارهٔ درستیِ ارزش‌ها." };
  A.VIEW_META.negot = { j: "judge", what: "کاربرگِ مذاکره: بهترین جایگزینِ تو (BATNA)، حدِ تو و هدف، برآوردِ جایگزین و حدِ طرفِ مقابل، محدودهٔ توافقِ ممکن (هم‌پوشانیِ دو حد — قضیه)، پیشنهادِ اول و لنگر، موضوع‌های دیگر و معاملهٔ بُرد‌بُرد، و نتیجهٔ واقعی.", why: "تا پیش از مذاکره بدانی بدتر از چه چیزی را نپذیری، توافق اصلاً ممکن است یا نه، و کجا می‌شود ارزش ساخت نه فقط تقسیم کرد." };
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
  var tools = [["chain", "⛓ زنجیرهٔ نگرانی", "ترس را به حلقه‌ها بشکن و با منطقِ احتمال بسنج"], ["fcast", "🎯 دفترِ پیش‌بینی", "پیش‌بینی با احتمال و موعد؛ Brier و کالیبراسیون"], ["vals", "🧭 ارزش‌ها و معنا", "اهمیت در برابرِ وقت، کشمکش‌ها و قاعدهٔ ترجیح، وارسیِ معنا"], ["negot", "🤝 کاربرگِ مذاکره", "جایگزین، حدها، محدودهٔ توافق، لنگر و معاملهٔ موضوع‌ها"]];
  [A.NAV, A.EPI_NAV].forEach(function (arr) { add(arr, maps, "🗺 نقشه‌ها"); add(arr, tools, "🧰 ابزارهای ذهن"); });
})(APP);
