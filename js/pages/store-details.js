/* Store details: store information, its store orders and its sales invoices. */
WD.page("store-details", function () {
  var S = Store, $ = WD.$;
  var s = S.store(WD.param("id")) || S.data().stores[0];

  WD.setTitle(WD.esc(s.name));
  WD.infoColumns($(".info-columns"), [
    ["Store Information", ['Store ID: <span class="mono">' + s.id + "</span>", '<span class="strong">' + WD.esc(s.name) + "</span>",
      "Owner: " + WD.esc(s.owner), WD.esc(s.phone), WD.esc(s.email), "GST: " + (s.gst ? '<span class="mono">' + WD.esc(s.gst) + "</span>" : "—")]],
    ["Billing Address", [WD.esc(s.billing)]],
    ["Delivery Address", [WD.esc(s.delivery)]]
  ]);

  var orders = S.data().storeOrders.filter(function (o) { return o.store === s.id; });
  WD.rows(WD.tbody("Ordered Qty"), orders.map(function (o) {
    var t = S.totals(o);
    var delivered = S.sum(o.lines, function (l) { return l.delivered; });
    return [WD.td(WD.orderLink(o.no)), WD.td(WD.date(o.date)), WD.tdr(o.lines.length), WD.tdr(WD.num(t.qty)), WD.tdr(WD.num(delivered)),
      WD.tdr(WD.money(t.total)), WD.td(WD.badge(o.status)), WD.actions([WD.act("View", WD.orderUrl(o.no))])];
  }), "No store orders yet.");

  var sales = S.data().sales.filter(function (x) { return x.store === s.id; });
  WD.rows(WD.tbody("Sales Invoice Number"), sales.map(function (x) {
    return [WD.td(WD.invoiceLink(x.invoice)), WD.td(WD.date(x.date)), WD.td(WD.refLink(x)), WD.tdr(WD.money(S.totals(x).total)),
      WD.actions([WD.act("View Sales Invoice", WD.url("sales-invoice-details.html", x.invoice))])];
  }), "No sales invoices yet.");
});
