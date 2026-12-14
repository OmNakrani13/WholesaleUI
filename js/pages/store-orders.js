/* Store orders list: search, store / status / date filters, Deliver and Cancel. */
WD.page("store-orders", function () {
  var S = Store, $ = WD.$;
  var search = $('.toolbar input[type="search"]');
  var storeSel = $('.toolbar select[aria-label="Store"]');
  var statusSel = $('.toolbar select[aria-label="Status"]');
  var from = $('.toolbar input[aria-label="From date"]');
  var to = $('.toolbar input[aria-label="To date"]');
  var current = null;

  WD.selectRecords(storeSel, S.data().stores, "", "All Stores");
  WD.options(statusSel, ["PENDING", "PARTIALLY_DELIVERED", "DELIVERED", "PARTIALLY_CLOSED", "CANCELLED"].map(function (c) {
    return { value: c, label: WD.statusLabel(c) };
  }), WD.param("status") || "", "All Statuses");
  from.value = ""; to.value = ""; // show every date until a range is chosen

  var list = WD.list({
    tbody: WD.tbody("Order Number"), bar: $(".pagination-bar"), perPage: 10, noun: "orders", empty: "No store orders match these filters.",
    items: function () {
      return S.data().storeOrders.filter(function (o) {
        return WD.matches(search.value, [o.no, S.store(o.store).name]) && (!storeSel.value || o.store === storeSel.value) &&
          (!statusSel.value || o.status === statusSel.value) && WD.inRange(o.date, from.value, to.value);
      });
    },
    row: function (o) {
      var t = S.totals(o);
      var open = S.OPEN_ORDER.indexOf(o.status) >= 0;
      return [WD.td(WD.orderLink(o.no)), WD.td(WD.esc(S.store(o.store).name)), WD.td(WD.date(o.date)), WD.tdr(o.lines.length),
        WD.tdr(WD.num(t.qty)), WD.tdr(WD.num(S.sum(o.lines, function (l) { return l.delivered; }))), WD.tdr(WD.money(t.total)), WD.td(WD.badge(o.status)),
        WD.actions([WD.act("View", WD.orderUrl(o.no)), open && WD.act("Deliver", "#delivery-success", "success", o.no),
          open && WD.act("Cancel", "#cancel-order", "danger", o.no)])];
    }
  });
  [search, storeSel, statusSel, from, to].forEach(function (el) {
    el.addEventListener(el.tagName === "SELECT" || el.type === "date" ? "change" : "input", function () { list.render(true); });
  });
  list.render();

  WD.tbody("Order Number").addEventListener("click", function (e) {
    var a = e.target.closest("[data-id]");
    if (!a) return;
    current = S.storeOrder(a.getAttribute("data-id"));
    if (a.getAttribute("href") === "#delivery-success") {
      e.preventDefault(); // the success pop-up opens only after the delivery is done
      WD.deliverOrder(current.no, function (res, message) {
        list.render();
        var m = WD.modal("delivery-success");
        m.title.textContent = res.sale ? "Delivery Complete" : "Ordered from Vendor";
        WD.$("h3", m.body).textContent = !res.sale ? "Shortage ordered from vendor" :
          res.order.status === S.ST.DELIVERED ? "Order delivered successfully" : "Order partially delivered";
        WD.$("p", m.body).innerHTML = message;
        WD.open("delivery-success");
      });
    } else {
      var delivered = S.sum(current.lines, function (l) { return l.delivered; });
      $("#cancel-order .modal-body p").innerHTML = delivered
        ? "Cancel the remaining quantities on <strong>" + current.no + "</strong>? Delivered products are not changed and the status will change to <strong>Partially Closed</strong>."
        : "Cancel <strong>" + current.no + "</strong>? No products will be delivered and the status will change to <strong>Cancelled</strong>.";
    }
  });
  WD.click(WD.button("Cancel Order", $("#cancel-order")), function () {
    WD.guard(function () {
      S.cancelStoreOrder(current.no);
      WD.close();
      list.render();
      WD.toast(current.no + " is now " + WD.statusLabel(current.status) + ".", "success");
    });
  });
});
