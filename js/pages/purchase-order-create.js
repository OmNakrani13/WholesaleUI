/* Create Purchase Order: choose a vendor, add the products it supplies, and save.
 * Opened from Purchase Planning (?vendor=V-xxx&from=planning) the form arrives filled with the suggested products. */
WD.page("purchase-order-create", function () {
  var S = Store, $ = WD.$;
  var main = $("main");
  var vendorSel = $('[name="vendor_id"]');
  var subtitle = WD.card("Products").querySelector(".card-subtitle");
  var plan = WD.param("from") === "planning" ? S.planFor(WD.param("vendor")) : null;
  var storeOrders = plan ? plan.storeOrders : [];

  var d = S.data();
  $('[name="po_number"]').value = "PO-" + S.today().slice(0, 4) + "-" + String(d.counters.po).padStart(4, "0");
  $('[name="order_date"]').value = S.today();
  $('[name="expected_date"]').value = S.addDays(S.today(), 7);
  $('[name="notes"]').value = plan ? "For " + WD.planReason(plan.storeOrders, plan.restock) : "";
  WD.selectRecords(vendorSel, d.vendors, WD.param("vendor") || "", "Select a vendor");

  var editor = WD.lineEditor({
    tbody: WD.tbody("Select Product"),
    addButton: WD.button("Add Product"),
    summary: WD.card("Order Summary"),
    choices: function () {
      return S.vendorProducts(vendorSel.value).map(function (vp) { return S.product(vp.product); })
        .filter(function (p) { return p.status === S.ST.ACTIVE; });
    },
    price: function (pid) { var vp = S.vendorProduct(vendorSel.value, pid); return vp ? vp.price : 0; },
    priceEditable: true,
    party: function () { return { vendor: vendorSel.value }; }, // the vendor's GSTIN decides CGST + SGST or IGST
    lines: plan ? plan.lines : []
  });

  function vendorChanged() {
    var v = S.vendor(vendorSel.value);
    subtitle.textContent = v ? "Products supplied by " + v.name : "Select a vendor to see the products it supplies.";
  }
  vendorSel.addEventListener("change", function () {
    storeOrders = []; // a different vendor is no longer the planned order
    editor.set([]);
    vendorChanged();
  });
  vendorChanged();

  if (plan) {
    WD.notice("Filled in from <strong>Purchase Planning</strong>: what " + WD.esc(S.vendor(plan.vendor).name) +
      " should supply for " + WD.planReason(plan.storeOrders, plan.restock, WD.orderLink) + ".", "info");
  }

  WD.click(WD.button("Create Purchase Order"), function () {
    WD.guard(function () {
      var f = WD.values(main);
      var po = S.createPurchaseOrder({
        vendor: f.vendor_id, date: f.order_date, expected: f.expected_date, notes: f.notes,
        lines: editor.lines(), discount: editor.discount(), storeOrders: storeOrders
      });
      WD.toastNext("Purchase order " + po.no + " created.");
      location.href = WD.url("purchase-order-details.html", po.no);
    }, main);
  });
});
