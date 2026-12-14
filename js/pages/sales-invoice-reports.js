/* Sales invoice report: filter by date, store and invoice number; totals update with the filters. */
WD.page("sales-invoice-reports", function () {
  var S = Store, $ = WD.$;
  var filters = $(".report-filters");
  var from = WD.field("From Date", filters), to = WD.field("To Date", filters);
  var storeSel = WD.field("Store", filters), search = $('input[type="search"]', filters);
  var range = WD.range("This Month");
  from.value = range[0]; to.value = range[1];
  WD.selectRecords(storeSel, S.data().stores, "", "All Stores");

  function rows() {
    return S.data().sales.filter(function (x) {
      return WD.inRange(x.date, from.value, to.value) && (!storeSel.value || x.store === storeSel.value) && WD.matches(search.value, [x.invoice]);
    });
  }
  function apply() {
    var list = rows();
    var tot = list.map(S.totals);
    WD.stat("Total Sales Invoices", WD.num(list.length));
    WD.stat("Total Sales Invoice Amount", WD.money(S.sum(tot, function (t) { return t.total; })));
    WD.stat("Total Tax", WD.money(S.sum(tot, function (t) { return t.tax; })));
    WD.stat("Total Discounts", WD.money(S.sum(tot, function (t) { return t.discounts; }))); // product + order discounts
    WD.rows(WD.tbody("Sales Invoice Number"), list.map(function (x, i) {
      var t = tot[i];
      return [WD.td(WD.invoiceLink(x.invoice)), WD.td(WD.date(x.date)), WD.td(WD.esc(S.store(x.store).name)), WD.td(WD.refLink(x)),
        WD.tdr(WD.money(t.sub)), WD.tdr(WD.money(t.discount)), WD.tdr(WD.money(t.tax)), WD.tdr('<span class="fw-600">' + WD.money(t.total) + "</span>"),
        WD.actions([WD.act("View Sales Invoice", WD.url("sales-invoice-details.html", x.invoice))])];
    }), "No sales invoices for these filters.");
  }
  WD.reportButtons(filters, apply, function () {
    return [["Sales Invoice Number", "Date", "Store", "Reference", "Subtotal", "Discount", "Taxable Amount", "CGST", "SGST", "IGST", "Tax", "Grand Total"]].concat(rows().map(function (x) {
      var t = S.totals(x);
      return [x.invoice, x.date, S.store(x.store).name, x.ref || x.no, t.sub, t.discount, t.taxable, t.cgst, t.sgst, t.igst, t.tax, t.total];
    }));
  }, "sales-invoices");
  [from, to, storeSel].forEach(function (el) { el.addEventListener("change", apply); });
  search.addEventListener("input", apply);
  apply();
});
