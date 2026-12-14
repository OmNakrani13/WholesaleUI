/* Vendors page: vendor list with search, and the Add Vendor / Edit Vendor pop-ups. */
WD.page("vendors", function () {
  var S = Store, $ = WD.$;
  var search = $('.toolbar input[type="search"]');
  var current = null;

  var list = WD.list({
    tbody: WD.tbody("Vendor ID"), bar: $(".pagination-bar"), perPage: 10, noun: "vendors", empty: "No vendors match your search.",
    items: function () {
      return S.data().vendors.filter(function (v) { return WD.matches(search.value, [v.id, v.name, v.contact, v.phone, v.email]); });
    },
    row: function (v) {
      return [WD.td('<span class="mono">' + v.id + "</span>"), WD.td(WD.esc(v.name)), WD.td(WD.esc(v.contact)), WD.td(WD.esc(v.phone)),
        WD.td(WD.esc(v.email)), WD.tdr(WD.num(S.vendorProducts(v.id).length)),
        WD.actions([WD.act("View Details", WD.url("vendor-details.html", v.id)), WD.act("Edit", "#edit-vendor", "", v.id)])];
    }
  });
  search.addEventListener("input", function () { list.render(true); });
  list.render();

  function formValues(root) {
    var v = WD.values(root);
    return { name: v.vendor_name, contact: v.contact_person, phone: v.phone, email: v.email, gst: v.gst_number, address: v.address };
  }

  WD.tbody("Vendor ID").addEventListener("click", function (e) {
    var a = e.target.closest('[href="#edit-vendor"]');
    if (!a) return;
    current = S.vendor(a.getAttribute("data-id"));
    var root = $("#edit-vendor .modal-body");
    WD.clearErrors(root);
    WD.fill(root, { vendor_name: current.name, contact_person: current.contact, phone: current.phone, email: current.email, gst_number: current.gst, address: current.address });
  });
  WD.$$('a[href="#add-vendor"]').forEach(function (a) {
    a.addEventListener("click", function () {
      var root = $("#add-vendor .modal-body");
      WD.clearErrors(root);
      WD.fill(root, { vendor_name: "", contact_person: "", phone: "", email: "", gst_number: "", address: "" });
    });
  });
  WD.click(WD.button("Save Vendor", $("#add-vendor")), function () {
    var root = $("#add-vendor .modal-body");
    WD.guard(function () {
      var v = S.addVendor(formValues(root));
      WD.close();
      search.value = "";
      list.render(true);
      WD.toast("Vendor <strong>" + WD.esc(v.name) + "</strong> added. Open it to add the products it supplies.", "success");
    }, root);
  });
  WD.click(WD.button("Save Changes", $("#edit-vendor")), function () {
    var root = $("#edit-vendor .modal-body");
    WD.guard(function () {
      S.updateVendor(current.id, formValues(root));
      WD.close();
      list.render();
      WD.toast("Vendor <strong>" + WD.esc(current.name) + "</strong> updated.", "success");
    }, root);
  });
});
