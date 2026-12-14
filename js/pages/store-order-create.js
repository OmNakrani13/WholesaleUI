/* Create Store Order: choose the store, add products (a warning shows when a quantity is more than the stock), and save.
 * Selling prices come from the product master; you can give a discount % per product and a ₹ discount on the whole order.
 * GST is CGST + SGST or IGST depending on the store's GST number.
 * Saving does not touch stock; stock goes down only when the order is delivered. */
WD.page("store-order-create", function () {
  var S = Store, $ = WD.$;
  var main = $("main");
  var storeSel = $('[name="store_id"]');
  var d = S.data();

  $('[name="order_number"]').value = "SO-" + S.today().slice(0, 4) + "-" + String(d.counters.so).padStart(4, "0");
  $('[name="order_date"]').value = S.today();
  $('[name="notes"]').value = "";
  WD.selectRecords(storeSel, d.stores, WD.param("store") || "", "Select a store");
  WD.storeStrip(storeSel, $('[name="delivery_address"]'));

  var editor = WD.lineEditor({
    tbody: WD.tbody("Select Product"), addButton: WD.button("Add Product"), summary: WD.card("Order Summary"),
    choices: function () { return S.data().products.filter(function (p) { return p.status === S.ST.ACTIVE; }); },
    extraCell: function (p) { return WD.num(p.stock); },
    price: function (pid) { return S.product(pid).price; },
    discount: true,
    party: function () { return { store: storeSel.value }; },
    check: WD.stockCheck
  });
  storeSel.addEventListener("change", editor.refresh); // another store can mean another GST type

  WD.click(WD.button("Create Order"), function () {
    WD.guard(function () {
      var f = WD.values(main);
      var so = S.createStoreOrder({ store: f.store_id, date: f.order_date, address: f.delivery_address, notes: f.notes,
        lines: editor.lines(), discount: editor.discount() });
      WD.toastNext("Store order " + so.no + " created.");
      location.href = WD.orderUrl(so.no);
    }, main);
  });
});
