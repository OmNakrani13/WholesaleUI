/* Purchase invoice: created automatically each time products are received on a purchase order. */
WD.page("purchase-invoice-details", function () {
  var S = Store, $ = WD.$;
  var inv = S.purchaseInvoice(WD.param("id")) || S.data().purchaseInvoices[0];
  var v = S.vendor(inv.vendor);
  var b = S.data().business;
  var t = S.totals(inv);

  WD.setTitle("Purchase Invoice " + inv.no);
  WD.crumb(inv.no);
  $(".doc-page").setAttribute("aria-label", "Purchase invoice " + inv.no);
  WD.docBrand();
  WD.docMeta([["Purchase Invoice No.", inv.no], ["Purchase Invoice Date", WD.date(inv.date)], ["Purchase Order", inv.po]]);
  var parties = WD.$$(".doc-party");
  parties[0].innerHTML = "<h4>Vendor</h4><strong>" + WD.esc(v.name) + "</strong><p>" + WD.esc(v.address) + "<br>Phone " + WD.esc(v.phone) + " · " +
    WD.esc(v.email) + (v.gst ? "<br>GSTIN: " + WD.esc(v.gst) : "") + "</p>";
  parties[1].innerHTML = "<h4>Wholesaler</h4><strong>" + WD.esc(b.name) + "</strong><p>" + WD.address(b) + "<br>GSTIN: " + WD.esc(b.gst) + "</p>";
  WD.rows($(".doc-table tbody"), inv.lines.map(function (l, i) {
    var p = S.product(l.product);
    return ['<td class="text-center">' + (i + 1) + "</td>", WD.td(WD.esc(p.name)), WD.tdr(WD.num(l.qty)), WD.tdr(WD.money(l.price)),
      WD.tdr(S.lineRate(l) + "%"), WD.tdr(WD.money(l.qty * l.price))];
  }));
  WD.docTotals([["Subtotal", WD.money(t.sub)], ["Discount", WD.money(-t.discount)], ["Taxable Amount", WD.money(t.taxable)]]
    .concat(WD.taxRows(t), [["Grand Total", WD.money(t.total)]]));
  WD.printButtons();
});
