/* Sale details: one sale (a store-order delivery or a direct sale) with its products and amount. */
WD.page("sale-details", function () {
  var S = Store, $ = WD.$;
  var s = S.sale(WD.param("id")) || S.data().sales[0];
  var st = S.store(s.store);
  var t = S.totals(s);

  WD.setTitle(s.no);
  WD.crumb(s.no);
  WD.button("View Sales Invoice").href = WD.url("sales-invoice-details.html", s.invoice);
  var refs = ["Invoice: " + WD.invoiceLink(s.invoice)];
  if (s.ref) refs.unshift("Order: " + WD.orderLink(s.ref));
  WD.infoColumns($(".info-columns"), [
    ["Sale", ['Sale Number: <span class="mono">' + s.no + "</span>", "Sale Date: " + WD.date(s.date), "Sales Type: " + WD.typeBadge(s.type)]],
    ["Store", ['<span class="strong">' + WD.esc(st.name) + "</span>", WD.esc(st.phone)]],
    ["References", refs]
  ]);
  WD.rows(WD.tbody("SKU"), s.lines.map(function (l) {
    var p = S.product(l.product);
    return [WD.td(WD.esc(p.name)), WD.td('<span class="mono">' + WD.esc(p.sku) + "</span>"), WD.tdr(WD.num(l.qty)), WD.tdr(WD.money(l.price)),
      WD.tdr(WD.disc(l.disc)), WD.tdr(WD.money(S.lineNet(l)))];
  }));
  var foot = WD.table("SKU").tFoot.rows[0].cells;
  foot[1].textContent = WD.num(t.qty);
  foot[foot.length - 1].textContent = WD.money(t.sub);
  WD.amountRows(WD.card("Amount"), t);
});
