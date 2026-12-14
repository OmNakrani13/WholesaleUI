/* Sales invoice: the printable document for one sale. Print and Download PDF open the browser's print window
 * (choose "Save as PDF" there to get a PDF file). */
WD.page("sales-invoice-details", function () {
  var S = Store, $ = WD.$;
  var s = S.saleByInvoice(WD.param("id")) || S.data().sales[0];
  var st = S.store(s.store);
  var t = S.totals(s);
  var so = s.ref ? S.storeOrder(s.ref) : null;

  WD.setTitle("Sales Invoice " + s.invoice);
  WD.crumb(s.invoice);
  $(".doc-page").setAttribute("aria-label", "Sales invoice " + s.invoice);
  WD.docBrand();
  var meta = [["Sales Invoice No.", s.invoice], ["Sales Invoice Date", WD.date(s.date)]];
  meta.push(s.ref ? ["Reference Order", WD.esc(s.ref)] : ["Sales Type", "Direct Sale"]);
  meta.push(["Sale No.", s.no]);
  // IGST is charged when the store is in another state; otherwise the supply is within our own state.
  meta.push(["Place of Supply", S.stateName(t.taxType === "IGST" ? st.gst : S.data().business.gst) || "—"]);
  WD.docMeta(meta);
  var parties = WD.$$(".doc-party");
  parties[0].innerHTML = "<h4>Store / Buyer</h4><strong>" + WD.esc(st.name) + "</strong><p>" + WD.esc(st.billing) + "<br>Phone " + WD.esc(st.phone) +
    (st.gst ? "<br>GSTIN: " + WD.esc(st.gst) : "") + "</p>";
  parties[1].innerHTML = "<h4>Delivery Address</h4><strong>" + WD.esc(st.name) + "</strong><p>" + WD.esc(so ? S.deliveryAddress(so) : st.delivery) +
    "<br>Contact: " + WD.esc(st.owner) + " · " + WD.esc(st.phone) + "</p>";
  WD.rows($(".doc-table tbody"), s.lines.map(function (l, i) {
    var p = S.product(l.product);
    return ['<td class="text-center">' + (i + 1) + "</td>", WD.td(WD.esc(p.name)), WD.td(WD.esc(p.sku), "nowrap"), WD.tdr(WD.num(l.qty)),
      WD.tdr(WD.money(l.price)), WD.tdr(WD.disc(l.disc)), WD.tdr(S.lineRate(l) + "%"), WD.tdr(WD.money(S.lineNet(l)))];
  }));
  $(".doc-words p").textContent = WD.amountWords(t.total);
  WD.docTotals([["Subtotal", WD.money(t.sub)], ["Order Discount", WD.money(-t.discount)], ["Taxable Amount", WD.money(t.taxable)]]
    .concat(WD.taxRows(t), [["Grand Total", WD.money(t.total)], ["Total Benefit over MRP", WD.money(t.benefit)]]));
  WD.printButtons();
});
