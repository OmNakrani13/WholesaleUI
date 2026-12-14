/* Add Direct Sale: sell from stock without a store order. Saving lowers stock and creates the sale and its sales invoice.
 * Selling prices come from the product master; discounts and GST work as on a store order. */
WD.page("sale-create", function () {
  var S = Store, $ = WD.$;
  var main = $("main");
  var storeSel = $('[name="store_id"]');
  var d = S.data();

  $('[name="sale_number"]').value = "SL-" + S.today().slice(0, 4) + "-" + String(d.counters.sale).padStart(4, "0");
  $('[name="sale_date"]').value = S.today();
  WD.selectRecords(storeSel, d.stores, "", "Select a store");
  WD.storeStrip(storeSel);

  var editor = WD.lineEditor({
    tbody: WD.tbody("Select Product"), addButton: WD.button("Add Product"), summary: WD.card("Order Summary"),
    // Only products that are in stock can be sold directly.
    choices: function () { return S.data().products.filter(function (p) { return p.status === S.ST.ACTIVE && p.stock > 0; }); },
    extraCell: function (p) { return WD.num(p.stock); },
    price: function (pid) { return S.product(pid).price; },
    discount: true,
    party: function () { return { store: storeSel.value }; },
    check: function (p, qty) { return qty > p.stock ? { cls: "is-invalid", kind: "danger", hint: "Only " + WD.num(p.stock) + " in stock" } : null; }
  });
  storeSel.addEventListener("change", editor.refresh); // another store can mean another GST type

  WD.click(WD.button("Save Sale and Generate Invoice"), function () {
    WD.guard(function () {
      var f = WD.values(main);
      var s = S.createDirectSale({ store: f.store_id, date: f.sale_date, lines: editor.lines(), discount: editor.discount() });
      WD.toastNext("Sale " + s.no + " saved and sales invoice " + s.invoice + " generated.");
      var low = S.belowMin(s.lines.map(function (l) { return l.product; }));
      if (low.length) WD.noticeNext(WD.lowStockNote(low), "warning");
      location.href = WD.url("sale-details.html", s.no);
    }, main);
  });
});
