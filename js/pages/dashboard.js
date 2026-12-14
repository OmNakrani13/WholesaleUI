/* Dashboard: business totals, sales for the chosen period, monthly charts and the three recent-activity tabs. */
WD.page("dashboard", function () {
  var S = Store, $ = WD.$;
  var d = S.data();
  var thisMonth = S.today().slice(0, 7);
  var year = S.today().slice(0, 4);
  var hist = d.history; // monthly totals before the current month (the demo keeps individual sales only for recent months)
  var dates = WD.$$(".page-actions input[type=date]");
  var from = dates[0], to = dates[1];

  function monthSales(m) { // m = "2026-07"
    if (m < thisMonth) return hist.sales[Number(m.slice(5)) - 1] || 0;
    return S.sum(d.sales.filter(function (s) { return s.date.slice(0, 7) === m; }), function (s) { return S.totals(s).total; });
  }
  function monthPurchases(m) {
    if (m < thisMonth) return hist.purchases[Number(m.slice(5)) - 1] || 0;
    return S.sum(d.purchaseInvoices.filter(function (i) { return i.date.slice(0, 7) === m; }), function (i) { return S.totals(i).total; });
  }
  /** Sales between two dates. Whole past months use the monthly totals; everything else adds up the individual sales. */
  function salesBetween(a, b) {
    var total = 0;
    var m = a.slice(0, 7);
    while (m <= b.slice(0, 7)) {
      var first = m + "-01", last = S.addDays(S.addDays(first, 32).slice(0, 7) + "-01", -1);
      if (m < thisMonth && a <= first && b >= last) total += monthSales(m);
      else total += S.sum(d.sales.filter(function (s) { return s.date.slice(0, 7) === m && WD.inRange(s.date, a, b); }), function (s) { return S.totals(s).total; });
      m = S.addDays(first, 32).slice(0, 7);
    }
    return total;
  }

  // ---- totals
  WD.stat("Total Products", WD.num(d.products.length));
  WD.stat("Total Vendors", WD.num(d.vendors.length));
  WD.stat("Total Stores", WD.num(d.stores.length));
  WD.stat("Total Inventory Value", WD.money(S.sum(d.products, function (p) { return p.stock * p.cost; })));
  WD.stat("Pending Purchase Orders", WD.num(d.purchaseOrders.filter(function (p) { return p.status === S.ST.PENDING; }).length));
  WD.stat("Pending Store Orders", WD.num(d.storeOrders.filter(function (o) { return o.status === S.ST.PENDING; }).length));

  // ---- Total Sales for the period picked above (Today / This Week / This Month / This Year / Custom Range)
  function showSales() { if (from.value && to.value) WD.stat("Total Sales", WD.money(salesBetween(from.value, to.value))); }
  WD.$$('input[name="dash-range"]').forEach(function (r) {
    r.addEventListener("change", function () {
      var name = WD.text(r.parentNode);
      if (name !== "Custom Range") { var rg = WD.range(name); from.value = rg[0]; to.value = rg[1]; }
      showSales();
    });
  });
  dates.forEach(function (i) {
    i.addEventListener("change", function () {
      WD.$$('input[name="dash-range"]').forEach(function (r) { r.checked = WD.text(r.parentNode) === "Custom Range"; });
      showSales();
    });
  });
  var rg = WD.range("This Month");
  from.value = rg[0]; to.value = rg[1];
  showSales();

  // ---- charts
  function months(n) { // the last n months of this year, ending with the current month
    var out = [], m = Number(thisMonth.slice(5));
    for (var i = Math.max(1, m - n + 1); i <= m; i++) out.push(year + "-" + String(i).padStart(2, "0"));
    return out;
  }
  var charts = WD.$$(".vchart");
  var label = function (m) { return WD.months[Number(m.slice(5)) - 1]; };
  WD.vchart(charts[0], months(12).map(function (m) {
    var v = monthSales(m);
    return { label: label(m), tip: label(m) + " " + year + "\nSales " + WD.short(v), values: [v] };
  }), "Monthly sales for " + year + ".");
  WD.card("Monthly Sales Overview").querySelector(".card-subtitle").textContent = year + " · " + label(thisMonth) + " to date";
  WD.vchart(charts[1], months(6).map(function (m) {
    var s = monthSales(m), p = monthPurchases(m);
    return { label: label(m), tip: label(m) + " " + year + "\nSales " + WD.short(s) + "\nPurchases " + WD.short(p), values: [s, p] };
  }), "Purchases versus sales for the last 6 months.");

  // ---- tabs
  WD.rows(WD.tbody("PO Number"), d.purchaseOrders.slice(0, 5).map(function (po) {
    return [WD.td(WD.poLink(po.no)), WD.td(WD.esc(S.vendor(po.vendor).name)), WD.tdr(WD.money(S.totals(po).total)), WD.td(WD.badge(po.status))];
  }), "No purchase orders yet.");
  WD.rows(WD.tbody("Order Number"), d.storeOrders.slice(0, 5).map(function (o) {
    return [WD.td(WD.orderLink(o.no)), WD.td(WD.esc(S.store(o.store).name)), WD.tdr(WD.money(S.totals(o).total)), WD.td(WD.badge(o.status))];
  }), "No store orders yet.");
  var low = d.products.filter(function (p) { return p.status === S.ST.ACTIVE && S.stockStatus(p) !== "IN_STOCK"; })
    .sort(function (a, b) { return a.stock - b.stock; });
  WD.rows(WD.tbody("SKU"), low.map(function (p) {
    return [WD.td('<span class="mono">' + WD.esc(p.sku) + "</span>"), WD.td(WD.esc(p.name)), WD.tdr(WD.num(p.stock)), WD.tdr(WD.num(p.minStock)),
      WD.td(WD.badge(S.stockStatus(p)))];
  }), "No products are low on stock.");
});
