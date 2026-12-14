/* Sales & Invoices: a dashboard (figures and charts) and a report (every sale with its invoice), each with its own filters.
 * With a product chosen, amounts count only that product's share of each sale. */
WD.page("sales-reports", function () {
  var S = Store, $ = WD.$;
  var panels = WD.$$(".tab-panel");

  /** One filter card: date chips, From/To, Store, Sales Type, Product (and on the report, a number search). */
  function filters(panel, onChange) {
    var card = $(".report-filters", panel);
    var f = {
      from: WD.field("From Date", card), to: WD.field("To Date", card), store: WD.field("Store", card),
      type: WD.field("Sales Type", card), product: WD.field("Product", card), search: $('input[type="search"]', card),
      chips: WD.$$('.chip input[type="radio"]', card)
    };
    WD.selectRecords(f.store, S.data().stores, "", "All Stores");
    WD.options(f.type, [{ value: "STORE_ORDER", label: "Store Order Sale" }, { value: "DIRECT", label: "Direct Sale" }], "", "All Sales Types");
    WD.options(f.product, S.data().products.map(function (p) { return { value: p.id, label: p.name }; }), "", "All Products");
    function chip(name) {
      f.chips.forEach(function (c) { c.checked = WD.text(c.parentNode) === name; });
      if (name !== "Custom Date Range") { var r = WD.range(name); f.from.value = r[0]; f.to.value = r[1]; }
    }
    f.chips.forEach(function (c) { c.addEventListener("change", function () { chip(WD.text(c.parentNode)); onChange(); }); });
    [f.from, f.to].forEach(function (i) { i.addEventListener("change", function () { chip("Custom Date Range"); onChange(); }); });
    [f.store, f.type, f.product].forEach(function (i) { i.addEventListener("change", onChange); });
    if (f.search) f.search.addEventListener("input", onChange);
    WD.click(WD.button("Reset Filters", card), function () {
      chip("This Month");
      f.store.value = ""; f.type.value = ""; f.product.value = "";
      if (f.search) f.search.value = "";
      onChange();
    });
    chip("This Month");
    f.card = card;
    return f;
  }

  /** Sales matching the filters, each with the figures that count (only the chosen product's lines when one is chosen). */
  function matching(f) {
    var pid = f.product.value ? Number(f.product.value) : null;
    return S.data().sales.filter(function (x) {
      return WD.inRange(x.date, f.from.value, f.to.value) && (!f.store.value || x.store === f.store.value) && (!f.type.value || x.type === f.type.value) &&
        (!pid || x.lines.some(function (l) { return l.product === pid; })) && (!f.search || WD.matches(f.search.value, [x.no, x.invoice]));
    }).sort(function (a, b) { return a.date < b.date ? -1 : a.date > b.date ? 1 : a.no < b.no ? -1 : 1; }).map(function (x) {
      var t = S.totals(x);
      if (!pid) return { sale: x, t: t, lines: x.lines };
      // Only the chosen product's lines, with its share of the sale's order discount and the sale's GST type.
      var lines = x.lines.filter(function (l) { return l.product === pid; });
      var partSub = S.sum(lines, S.lineNet);
      return { sale: x, lines: lines, t: S.totals({ lines: lines, discount: t.sub ? S.r2(t.discount * partSub / t.sub) : 0, taxType: t.taxType }) };
    });
  }
  function add(list, key) { return S.sum(list, function (r) { return r.t[key]; }); }

  // ------------------------------------------------------------ Sales Dashboard tab
  var dash = filters(panels[0], showDashboard);
  var trendCard = $(".vchart", panels[0]).closest(".card");
  WD.click(WD.button("Apply Dashboard Filters", dash.card), showDashboard);
  function showDashboard() {
    var list = matching(dash);
    var revenue = add(list, "total");
    WD.stat("Total Sales Revenue", WD.money(revenue), panels[0]);
    WD.stat("Sales / Invoice Count", WD.num(list.length), panels[0]);
    WD.stat("Total Units Sold", WD.num(add(list, "qty")), panels[0]);
    WD.stat("Average Sale Value", WD.money(list.length ? revenue / list.length : 0), panels[0]);
    WD.stat("Total Tax", WD.money(add(list, "tax")), panels[0]);
    WD.stat("Total Discounts", WD.money(add(list, "discounts")), panels[0]); // product + order discounts

    // Daily bars for up to 31 days, monthly bars for longer periods.
    var a = dash.from.value, b = dash.to.value, cols = [];
    var days = a && b ? Math.round((new Date(b) - new Date(a)) / 864e5) + 1 : 0;
    var daily = days > 0 && days <= 31;
    trendCard.querySelector(".card-title").textContent = daily ? "Daily Sales Trend" : "Monthly Sales Trend";
    if (daily) {
      for (var i = 0; i < days; i++) {
        var day = S.addDays(a, i);
        var v = add(list.filter(function (r) { return r.sale.date === day; }), "total");
        cols.push({ label: String(Number(day.slice(8))), tip: WD.date(day) + "\n" + WD.money(v), values: [v] });
      }
    } else if (days > 0) {
      for (var m = a.slice(0, 7); m <= b.slice(0, 7); m = S.addDays(m + "-01", 32).slice(0, 7)) {
        var mv = add(list.filter(function (r) { return r.sale.date.slice(0, 7) === m; }), "total");
        var name = WD.months[Number(m.slice(5)) - 1];
        cols.push({ label: name, tip: name + " " + m.slice(0, 4) + "\n" + WD.money(mv), values: [mv] });
      }
    }
    WD.vchart($(".vchart", trendCard), cols, "Sales from " + WD.date(a) + " to " + WD.date(b) + ".");

    var byProduct = {}, byStore = {};
    list.forEach(function (r) {
      r.lines.forEach(function (l) { byProduct[l.product] = (byProduct[l.product] || 0) + l.qty; });
      byStore[r.sale.store] = (byStore[r.sale.store] || 0) + r.t.total;
    });
    WD.hbars($(".hbar-list", WD.card("Top-Selling Products", panels[0])), Object.keys(byProduct).map(function (id) {
      return { label: S.product(id).name, value: byProduct[id], display: WD.num(byProduct[id]) + " units" };
    }).sort(function (x, y) { return y.value - x.value; }).slice(0, 7));
    WD.hbars($(".hbar-list", WD.card("Sales by Store", panels[0])), Object.keys(byStore).map(function (id) {
      return { label: S.store(id).name, value: byStore[id], display: WD.money(byStore[id]).replace(/\.\d\d$/, "") };
    }).sort(function (x, y) { return y.value - x.value; }).slice(0, 10));
  }
  showDashboard();

  // ------------------------------------------------------------ Sales Report tab
  var rep = filters(panels[1], showReport);
  function showReport() {
    var list = matching(rep);
    WD.rows(WD.tbody("Sale Number", panels[1]), list.map(function (r) {
      var x = r.sale;
      return [WD.td(WD.date(x.date)), WD.td(WD.saleLink(x.no)), WD.td(WD.esc(S.store(x.store).name)), WD.td(WD.invoiceLink(x.invoice)), WD.td(WD.refLink(x)),
        WD.tdr(WD.num(r.t.qty)), WD.tdr(WD.money(r.t.sub)), WD.tdr(WD.money(r.t.discount)), WD.tdr(WD.money(r.t.tax)),
        WD.tdr('<span class="fw-600">' + WD.money(r.t.total) + "</span>"), WD.actions([WD.act("View Sales Invoice", WD.url("sales-invoice-details.html", x.invoice))])];
    }), "No sales for these filters.");
    var foot = WD.table("Sale Number", panels[1]).tFoot.rows[0].cells;
    foot[1].textContent = WD.num(add(list, "qty"));
    foot[2].textContent = WD.money(add(list, "sub"));
    foot[3].textContent = WD.money(add(list, "discount"));
    foot[4].textContent = WD.money(add(list, "tax"));
    foot[5].textContent = WD.money(add(list, "total"));
  }
  WD.reportButtons(rep.card, showReport, function () {
    return [["Date", "Sale Number", "Store", "Sales Invoice Number", "Reference", "Quantity", "Subtotal", "Discount", "Taxable Amount", "CGST", "SGST", "IGST", "Tax", "Grand Total"]].concat(matching(rep).map(function (r) {
      var x = r.sale;
      return [x.date, x.no, S.store(x.store).name, x.invoice, x.ref || x.no, r.t.qty, r.t.sub, r.t.discount, r.t.taxable, r.t.cgst, r.t.sgst, r.t.igst, r.t.tax, r.t.total];
    }));
  }, "sales-report");
  showReport();
});
