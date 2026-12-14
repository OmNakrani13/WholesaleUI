/* Vendor details: vendor information, the products this vendor supplies (with its purchase price), and its purchase orders. */
WD.page("vendor-details", function () {
  var S = Store, $ = WD.$;
  var v = S.vendor(WD.param("id")) || S.data().vendors[0];
  var current = null;

  function header() {
    WD.setTitle(WD.esc(v.name));
    WD.infoColumns($(".info-columns"), [
      ["Vendor Information", ['Vendor ID: <span class="mono">' + v.id + "</span>", '<span class="strong">' + WD.esc(v.name) + "</span>",
        "GST: " + (v.gst ? '<span class="mono">' + WD.esc(v.gst) + "</span>" : "—")]],
      ["Contact Details", [WD.esc(v.contact), WD.esc(v.phone), WD.esc(v.email)]],
      ["Address", [WD.esc(v.address)]],
      ["Total Products", ['<span class="strong">' + S.vendorProducts(v.id).length + "</span>"]]
    ]);
  }

  function inventory() {
    WD.rows(WD.tbody("Purchase Price"), S.vendorProducts(v.id).map(function (vp) {
      var p = S.product(vp.product);
      return [WD.td('<span class="mono">' + WD.esc(p.sku) + "</span>"), WD.td(WD.esc(p.name)), WD.tdr(WD.money(vp.price)),
        WD.td(WD.esc(p.unit)), WD.actions([WD.act("Edit", "#edit-vendor-product", "", p.id), WD.act("Remove", "#remove-vendor-product", "danger", p.id)])];
    }), "This vendor has no products yet. Use “Add Product to Vendor”.");
  }

  function orders() {
    var pos = S.data().purchaseOrders.filter(function (po) { return po.vendor === v.id; });
    WD.rows(WD.tbody("PO Number"), pos.map(function (po) {
      var t = S.totals(po);
      return [WD.td(WD.poLink(po.no)), WD.td(WD.date(po.date)), WD.tdr(po.lines.length), WD.tdr(WD.num(t.qty)), WD.tdr(WD.money(t.total)),
        WD.td(WD.badge(po.status)), WD.actions([WD.act("View", WD.url("purchase-order-details.html", po.no))])];
    }), "No purchase orders for this vendor yet.");
  }

  function refresh() { header(); inventory(); orders(); }
  refresh();

  // Add Product to Vendor: only products this vendor does not supply yet can be chosen.
  var addRoot = $("#add-vendor-product .modal-body");
  WD.$$('a[href="#add-vendor-product"]').forEach(function (a) {
    a.addEventListener("click", function () {
      var choices = S.data().products.filter(function (p) { return p.status === S.ST.ACTIVE && !S.vendorProduct(v.id, p.id); });
      WD.options(addRoot.querySelector('[name="product_id"]'), choices.map(function (p) { return { value: p.id, label: WD.productLabel(p) }; }), "",
        "Select a product from the master catalogue");
      WD.clearErrors(addRoot);
      WD.fill(addRoot, { purchase_price: "" });
    });
  });
  WD.click(WD.button("Add Product", $("#add-vendor-product")), function () {
    WD.guard(function () {
      var f = WD.values(addRoot);
      S.addVendorProduct(v.id, f.product_id, f.purchase_price);
      WD.close();
      refresh();
      WD.toast("<strong>" + WD.esc(S.product(f.product_id).name) + "</strong> added to " + WD.esc(v.name) + ".", "success");
    }, addRoot);
  });

  // Edit / Remove a product row.
  WD.tbody("Purchase Price").addEventListener("click", function (e) {
    var a = e.target.closest("[data-id]");
    if (!a) return;
    current = S.product(a.getAttribute("data-id"));
    var vp = S.vendorProduct(v.id, current.id);
    if (a.getAttribute("href") === "#edit-vendor-product") {
      var root = $("#edit-vendor-product .modal-body");
      WD.clearErrors(root);
      root.querySelector("input[readonly]").value = WD.productLabel(current);
      WD.fill(root, { purchase_price: vp.price.toFixed(2) });
    } else {
      $("#remove-vendor-product .modal-body p").innerHTML = "Remove <strong>" + WD.esc(current.name) + "</strong> from this vendor?";
    }
  });
  WD.click(WD.button("Save Changes", $("#edit-vendor-product")), function () {
    var root = $("#edit-vendor-product .modal-body");
    WD.guard(function () {
      var f = WD.values(root);
      S.updateVendorProduct(v.id, current.id, f.purchase_price);
      WD.close();
      refresh();
      WD.toast("<strong>" + WD.esc(current.name) + "</strong> updated.", "success");
    }, root);
  });
  WD.click(WD.button("Remove", $("#remove-vendor-product")), function () {
    S.removeVendorProduct(v.id, current.id);
    WD.close();
    refresh();
    WD.toast("<strong>" + WD.esc(current.name) + "</strong> removed from " + WD.esc(v.name) + ".", "success");
  });
});
