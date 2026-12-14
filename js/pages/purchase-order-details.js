/* Purchase order details: receive products (stock goes up and a purchase invoice is created) or cancel what is left. */
WD.page("purchase-order-details", function () {
  var S = Store, $ = WD.$;
  var main = $("main");
  var po = S.purchaseOrder(WD.param("id")) || S.data().purchaseOrders[0];
  var btnInvoice = WD.button("View Purchase Invoice");
  var btnCancel = WD.button("Cancel Remaining Products");
  var btnReceive = WD.button("Receive Products");

  function render() {
    var v = S.vendor(po.vendor);
    var open = S.OPEN_PO.indexOf(po.status) >= 0;
    var invoices = S.data().purchaseInvoices.filter(function (i) { return i.po === po.no; });
    WD.setTitle(po.no + WD.badge(po.status, true));
    WD.crumb(po.no);

    var info = ['PO Number: <span class="mono">' + po.no + "</span>", "Order Date: " + WD.date(po.date)];
    if (po.expected) info.push("Expected Delivery: " + WD.date(po.expected));
    info.push("Status: " + WD.badge(po.status));
    if (invoices.length) info.push("Purchase Invoice: " + invoices.map(function (i) { return WD.pinvLink(i.no); }).join(", "));
    var cols = [["Purchase Order", info],
      ["Vendor Details", ['<span class="strong">' + WD.esc(v.name) + "</span>", WD.esc(v.contact), WD.esc(v.phone) + " · " + WD.esc(v.email)]],
      ["Vendor Address", [WD.esc(v.address)]]];
    // A purchase order raised for store-order shortages lists those orders, so you know who is waiting for it.
    if (po.storeOrders.length) cols.push(["For Store Orders", po.storeOrders.map(WD.orderLink)]);
    WD.infoColumns($(".info-columns"), cols);

    WD.rows(WD.tbody("Receiving Quantity"), po.lines.map(function (l) {
      var p = S.product(l.product);
      var rem = S.poRemaining(l);
      var input = open && rem > 0
        ? '<input type="number" class="form-control form-control-sm qty-input" value="' + rem + '" min="0" max="' + rem + '" step="1" data-id="' + p.id + '" aria-label="Receiving quantity for ' + WD.esc(p.name) + '">'
        : "—";
      return [WD.td(WD.esc(p.name)), WD.tdr(WD.num(l.qty)), WD.tdr(WD.num(l.received)),
        WD.tdr(WD.num(rem) + (l.cancelled ? '<span class="form-hint">' + WD.num(l.cancelled) + " cancelled</span>" : "")), WD.tdr(input), WD.tdr(WD.money(l.price))];
    }));

    WD.amountRows(WD.card("Order Summary"), S.totals(po));

    btnInvoice.hidden = !invoices.length;
    if (invoices.length) btnInvoice.href = WD.url("purchase-invoice-details.html", invoices[0].no);
    btnCancel.hidden = !open;
    btnReceive.hidden = !open;
    var hint = $(":scope > .alert-info", main);
    if (hint) hint.hidden = !open;
  }
  render();

  WD.click(btnReceive, function () {
    var qtys = {};
    WD.$$("input[data-id]", WD.tbody("Receiving Quantity")).forEach(function (i) { qtys[i.getAttribute("data-id")] = i.value === "" ? 0 : Number(i.value); });
    var res = WD.guard(function () { return S.receivePurchaseOrder(po.no, qtys); }, main);
    if (!res) return;
    render();
    var units = S.sum(res.invoice.lines, function (l) { return l.qty; });
    var msg = "Received " + WD.num(units) + " units. Stock updated and purchase invoice " + WD.pinvLink(res.invoice.no) + " created.";
    if (res.ready.length) msg += " <strong>Ready to deliver now:</strong> " + res.ready.map(WD.orderLink).join(", ") + ".";
    WD.notice(msg, "success");
  });

  WD.$$('a[href="#cancel-remaining"]').forEach(function (a) {
    a.addEventListener("click", function () {
      var rem = S.sum(po.lines, S.poRemaining);
      $("#cancel-remaining .modal-body p").innerHTML = "Cancel the remaining <strong>" + WD.num(rem) + " units</strong> on " + po.no + "? Received products stay in inventory.";
    });
  });
  WD.click(WD.button("Cancel Remaining Products", $("#cancel-remaining")), function () {
    WD.guard(function () {
      S.cancelPurchaseOrder(po.no);
      WD.close();
      render();
      WD.toast("Remaining products on " + po.no + " cancelled.", "success");
    });
  });
});
