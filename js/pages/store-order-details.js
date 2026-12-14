/* Store order pages. One script serves both:
 *   store-order-details.html  a Pending order: Edit Order, Cancel Order, Deliver Order
 *   store-order-partial.html  an order with deliveries: View Sales Invoice, Cancel Remaining, Deliver Remaining
 * An order opened on the wrong page is sent to the right one (a Pending order becomes Partially Delivered when delivered). */
(function () {
  var S = Store, $ = WD.$;

  function orderFromUrl() { return S.storeOrder(WD.param("id")); }

  /** Information columns, the products table and the Order Summary: the same on both pages. */
  function renderCommon(so) {
    var st = S.store(so.store);
    WD.setTitle(so.no + WD.badge(so.status, true));
    WD.crumb(so.no);
    var delivery = [WD.esc(S.deliveryAddress(so)), so.deliveredOn ? "Delivered on " + WD.date(so.deliveredOn) : "Not delivered yet"];
    if (so.purchaseOrders.length) {
      delivery.push((S.OPEN_ORDER.indexOf(so.status) >= 0 ? "Remaining ordered from vendor: " : "Ordered from vendor: ") +
        so.purchaseOrders.map(function (no) { return WD.a(WD.url("purchase-order-details.html", no), no, "nowrap"); }).join(", "));
    }
    WD.infoColumns($(".info-columns"), [
      ["Store Information", ['<span class="strong">' + WD.esc(st.name) + "</span>", "Owner: " + WD.esc(st.owner), WD.esc(st.phone), WD.esc(st.email)]],
      ["Order", ['Order Number: <span class="mono">' + so.no + "</span>", "Order Date: " + WD.date(so.date), "Status: " + WD.badge(so.status)]],
      ["Delivery Details", delivery]
    ]);
    WD.rows(WD.tbody("Delivered Quantity"), so.lines.map(function (l) {
      var p = S.product(l.product);
      var rem = S.remaining(l);
      var stock = rem > p.stock ? '<span class="stock-short">' + WD.num(p.stock) + "</span>" : WD.num(p.stock);
      return [WD.td(WD.esc(p.name)), WD.tdr(WD.num(l.qty)), WD.tdr(WD.num(l.delivered)), WD.tdr(stock), WD.tdr(WD.num(rem)),
        WD.tdr(WD.num(l.cancelled)), WD.tdr(WD.money(l.price)), WD.tdr(WD.disc(l.disc)), WD.tdr(WD.money(S.lineNet(l)))];
    }));
    var sum = WD.card("Order Summary");
    if (sum) WD.amountRows(sum, S.totals(so));
  }

  // ------------------------------------------------------------ Pending order
  WD.page("store-order-details", function () {
    var so = orderFromUrl() || S.data().storeOrders.filter(function (o) { return o.status === S.ST.PENDING; })[0];
    if (!so) { location.replace("store-orders.html"); return; }
    if (so.status !== S.ST.PENDING) { location.replace(WD.orderUrl(so.no)); return; }
    var main = $("main");
    renderCommon(so);

    // Deliver Order: everything in stock is delivered at once; a shortage opens the Insufficient Stock pop-up first.
    WD.click(WD.button("Deliver Order"), function () {
      WD.deliverOrder(so.no, function (res, message) {
        WD.noticeNext(message, "success");
        location.replace(WD.orderUrl(so.no));
      });
    });

    WD.click(WD.button("Cancel Order", $("#cancel-order")), function () {
      WD.guard(function () {
        S.cancelStoreOrder(so.no);
        WD.noticeNext(so.no + " cancelled. No products were delivered.", "success");
        location.replace(WD.orderUrl(so.no));
      }, $("#cancel-order .modal-body"));
    });

    // Edit Order pop-up: the same product-line editor as the Create Store Order page.
    // Products already on the order keep their price; a newly added product takes the product-master price.
    var modal = $("#edit-order");
    var body = $(".modal-body", modal);
    var storeSel = $('[name="store_id"]', body);
    var editor = WD.lineEditor({
      tbody: WD.tbody("Product", modal), addButton: WD.button("Add Product", modal), summary: $(".summary-list", modal),
      choices: function () { return S.data().products.filter(function (p) { return p.status === S.ST.ACTIVE; }); },
      extraCell: function (p) { return WD.num(p.stock); },
      price: function (pid) { return S.orderPrice(so, S.product(pid)); },
      discount: true,
      party: function () { return { store: storeSel.value }; },
      check: WD.stockCheck, lines: so.lines
    });
    WD.$$('a[href="#edit-order"]', main).forEach(function (a) {
      a.addEventListener("click", function () {
        WD.clearErrors(body);
        WD.$(".modal-title", modal).textContent = "Edit Store Order · " + so.no;
        WD.selectRecords(storeSel, S.data().stores, so.store);
        WD.fill(body, { order_number: so.no, order_date: so.date, delivery_address: S.deliveryAddress(so), notes: so.notes,
          discount: so.discount.toFixed(2) });
        editor.set(so.lines);
      });
    });
    storeSel.addEventListener("change", function () {
      var st = S.store(storeSel.value);
      if (st) $('[name="delivery_address"]', body).value = st.delivery;
      editor.refresh(); // another store can mean another GST type
    });
    WD.click(WD.button("Save Changes", modal), function () {
      WD.guard(function () {
        var f = WD.values(body);
        S.updateStoreOrder(so.no, { store: f.store_id, date: f.order_date, address: f.delivery_address, notes: f.notes,
          lines: editor.lines(), discount: editor.discount() });
        WD.close();
        renderCommon(so);
        WD.toast(so.no + " updated.", "success");
      }, body);
    });
  });

  // ------------------------------------------------------------ Order with deliveries (or closed)
  WD.page("store-order-partial", function () {
    var so = orderFromUrl() || S.data().storeOrders.filter(function (o) { return o.status === S.ST.PARTIALLY_DELIVERED; })[0];
    if (!so) { location.replace("store-orders.html"); return; }
    if (so.status === S.ST.PENDING) { location.replace(WD.orderUrl(so.no)); return; }
    var btnInvoice = WD.button("View Sales Invoice");
    var btnCancel = WD.button("Cancel Remaining");
    var btnDeliver = WD.button("Deliver Remaining");

    function render() {
      renderCommon(so);
      var open = S.OPEN_ORDER.indexOf(so.status) >= 0;
      var sales = S.data().sales.filter(function (x) { return x.ref === so.no; });
      btnInvoice.hidden = !sales.length;
      if (sales.length) btnInvoice.href = WD.url("sales-invoice-details.html", sales[0].invoice);
      btnCancel.hidden = !open;
      btnDeliver.hidden = !open;
    }
    render();

    // Deliver Remaining: when all of it is in stock, the page's own confirm pop-up opens; otherwise the Insufficient Stock pop-up.
    btnDeliver.addEventListener("click", function (e) {
      if (S.deliveryPlan(so.no).full) return;
      e.preventDefault();
      WD.deliverOrder(so.no, done);
    });
    WD.click(WD.button("Confirm Delivery", $("#deliver-remaining")), function () {
      WD.close();
      WD.deliverOrder(so.no, done);
    });
    function done(res, message) {
      render();
      WD.notice(message, "success");
    }

    WD.click(WD.button("Cancel Remaining", $("#cancel-remaining")), function () {
      WD.guard(function () {
        S.cancelStoreOrder(so.no);
        WD.close();
        render();
        WD.notice("Remaining quantities on " + so.no + " cancelled. Order status: <strong>" + WD.statusLabel(so.status) + "</strong>.", "success");
      }, $("#cancel-remaining .modal-body"));
    });
  });

})();
