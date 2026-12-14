/* Purchase orders list: search, vendor / status / date filters, and Cancel. */
WD.page("purchase-orders", function () {
  var S = Store, $ = WD.$;
  var search = $('.toolbar input[type="search"]');
  var vendorSel = $('.toolbar select[aria-label="Vendor"]');
  var statusSel = $('.toolbar select[aria-label="Status"]');
  var from = $('.toolbar input[aria-label="From date"]');
  var to = $('.toolbar input[aria-label="To date"]');
  var current = null;

  WD.selectRecords(vendorSel, S.data().vendors, "", "All Vendors");
  WD.options(statusSel, ["PENDING", "PARTIALLY_RECEIVED", "RECEIVED", "PARTIALLY_CLOSED", "CANCELLED"].map(function (c) {
    return { value: c, label: WD.statusLabel(c) };
  }), WD.param("status") || "", "All Statuses");
  from.value = ""; to.value = ""; // show every date until a range is chosen

  var list = WD.list({
    tbody: WD.tbody("Purchase Order Number"), bar: $(".pagination-bar"), perPage: 10, noun: "purchase orders",
    empty: "No purchase orders match these filters.",
    items: function () {
      return S.data().purchaseOrders.filter(function (po) {
        return WD.matches(search.value, [po.no]) && (!vendorSel.value || po.vendor === vendorSel.value) &&
          (!statusSel.value || po.status === statusSel.value) && WD.inRange(po.date, from.value, to.value);
      });
    },
    row: function (po) {
      var t = S.totals(po);
      var open = S.OPEN_PO.indexOf(po.status) >= 0;
      var url = WD.url("purchase-order-details.html", po.no);
      return [WD.td(WD.poLink(po.no)), WD.td(WD.esc(S.vendor(po.vendor).name)), WD.td(WD.date(po.date)), WD.tdr(po.lines.length),
        WD.tdr(WD.num(t.qty)), WD.tdr(WD.money(t.total)), WD.td(WD.badge(po.status)),
        WD.actions([WD.act("View", url), open && WD.act("Receive", url, "success"), open && WD.act("Cancel", "#cancel-po", "danger", po.no)])];
    }
  });
  [search, vendorSel, statusSel, from, to].forEach(function (el) {
    el.addEventListener(el.tagName === "SELECT" || el.type === "date" ? "change" : "input", function () { list.render(true); });
  });
  list.render();

  WD.tbody("Purchase Order Number").addEventListener("click", function (e) {
    var a = e.target.closest('[href="#cancel-po"]');
    if (!a) return;
    current = S.purchaseOrder(a.getAttribute("data-id"));
    $("#cancel-po .modal-body p").innerHTML = "Cancel <strong>" + current.no + "</strong>? Products not yet received will not be received, and the status will change to <strong>" +
      (S.sum(current.lines, function (l) { return l.received; }) ? "Partially Closed" : "Cancelled") + "</strong>.";
  });
  WD.click(WD.button("Cancel Purchase Order", $("#cancel-po")), function () {
    WD.guard(function () {
      S.cancelPurchaseOrder(current.no);
      WD.close();
      list.render();
      WD.toast(current.no + " cancelled.", "success");
    });
  });
});
