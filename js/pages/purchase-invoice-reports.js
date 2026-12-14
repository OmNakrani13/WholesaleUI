/* Purchase invoice report: filter by date, vendor and invoice number; totals update with the filters. */
WD.page("purchase-invoice-reports", function () {
  var S = Store, $ = WD.$;
  var filters = $(".report-filters");
  var from = WD.field("From Date", filters), to = WD.field("To Date", filters);
  var vendorSel = WD.field("Vendor", filters), search = $('input[type="search"]', filters);
  var range = WD.range("This Month");
  from.value = range[0]; to.value = range[1];
  WD.selectRecords(vendorSel, S.data().vendors, "", "All Vendors");

  function rows() {
    return S.data().purchaseInvoices.filter(function (x) {
      return WD.inRange(x.date, from.value, to.value) && (!vendorSel.value || x.vendor === vendorSel.value) && WD.matches(search.value, [x.no]);
    });
  }
  function apply() {
    var list = rows();
    var tot = list.map(S.totals);
    WD.stat("Total Purchase Invoices", WD.num(list.length));
    WD.stat("Total Purchase Amount", WD.money(S.sum(tot, function (t) { return t.total; })));
    WD.stat("Total Purchase Tax", WD.money(S.sum(tot, function (t) { return t.tax; })));
    WD.stat("Total Quantity Purchased", WD.num(S.sum(tot, function (t) { return t.qty; })));
    WD.rows(WD.tbody("Purchase Invoice Number"), list.map(function (x, i) {
      var t = tot[i];
      return [WD.td(WD.pinvLink(x.no)), WD.td(WD.date(x.date)), WD.td(WD.esc(S.vendor(x.vendor).name)), WD.td(WD.poLink(x.po)),
        WD.tdr(WD.num(t.qty)), WD.tdr(WD.money(t.sub)), WD.tdr(WD.money(t.discount)), WD.tdr(WD.money(t.tax)), WD.tdr('<span class="fw-600">' + WD.money(t.total) + "</span>"),
        WD.actions([WD.act("View Purchase Invoice", WD.url("purchase-invoice-details.html", x.no))])];
    }), "No purchase invoices for these filters.");
  }
  WD.reportButtons(filters, apply, function () {
    return [["Purchase Invoice Number", "Date", "Vendor", "Purchase Order", "Received Quantity", "Subtotal", "Discount", "Taxable Amount", "CGST", "SGST", "IGST", "Tax", "Grand Total"]].concat(rows().map(function (x) {
      var t = S.totals(x);
      return [x.no, x.date, S.vendor(x.vendor).name, x.po, t.qty, t.sub, t.discount, t.taxable, t.cgst, t.sgst, t.igst, t.tax, t.total];
    }));
  }, "purchase-invoices");
  [from, to, vendorSel].forEach(function (el) { el.addEventListener("change", apply); });
  search.addEventListener("input", apply);
  apply();
});
