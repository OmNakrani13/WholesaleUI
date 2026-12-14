/* Stores page: store list with search, and the Add Store / Edit Store pop-ups. */
WD.page("stores", function () {
  var S = Store, $ = WD.$;
  var search = $('.toolbar input[type="search"]');
  var current = null;

  var list = WD.list({
    tbody: WD.tbody("Store ID"), bar: $(".pagination-bar"), perPage: 10, noun: "stores", empty: "No stores match your search.",
    items: function () {
      return S.data().stores.filter(function (s) { return WD.matches(search.value, [s.id, s.name, s.owner, s.phone, s.email]); });
    },
    row: function (s) {
      var orders = S.data().storeOrders.filter(function (o) { return o.store === s.id; }).length;
      var sales = S.sum(S.data().sales.filter(function (x) { return x.store === s.id; }), function (x) { return S.totals(x).total; });
      return [WD.td('<span class="mono">' + s.id + "</span>"), WD.td(WD.esc(s.name)), WD.td(WD.esc(s.owner)), WD.td(WD.esc(s.phone)),
        WD.td(WD.esc(s.email)), WD.tdr(WD.num(orders)), WD.tdr(WD.money(sales)),
        WD.actions([WD.act("View Details", WD.url("store-details.html", s.id)), WD.act("Edit", "#edit-store", "", s.id)])];
    }
  });
  search.addEventListener("input", function () { list.render(true); });
  list.render();

  function formValues(root) {
    var v = WD.values(root);
    return { name: v.store_name, owner: v.owner_name, phone: v.phone, email: v.email, billing: v.billing_address, delivery: v.delivery_address, gst: v.gst_number };
  }

  WD.tbody("Store ID").addEventListener("click", function (e) {
    var a = e.target.closest('[href="#edit-store"]');
    if (!a) return;
    current = S.store(a.getAttribute("data-id"));
    var root = $("#edit-store .modal-body");
    WD.clearErrors(root);
    WD.fill(root, { store_name: current.name, owner_name: current.owner, phone: current.phone, email: current.email,
      billing_address: current.billing, delivery_address: current.delivery, gst_number: current.gst });
  });
  WD.$$('a[href="#add-store"]').forEach(function (a) {
    a.addEventListener("click", function () {
      var root = $("#add-store .modal-body");
      WD.clearErrors(root);
      WD.fill(root, { store_name: "", owner_name: "", phone: "", email: "", billing_address: "", delivery_address: "", gst_number: "" });
    });
  });
  WD.click(WD.button("Save Store", $("#add-store")), function () {
    var root = $("#add-store .modal-body");
    WD.guard(function () {
      var s = S.addStore(formValues(root));
      WD.close();
      search.value = "";
      list.render(true);
      WD.toast("Store <strong>" + WD.esc(s.name) + "</strong> added.", "success");
    }, root);
  });
  WD.click(WD.button("Save Changes", $("#edit-store")), function () {
    var root = $("#edit-store .modal-body");
    WD.guard(function () {
      S.updateStore(current.id, formValues(root));
      WD.close();
      list.render();
      WD.toast("Store <strong>" + WD.esc(current.name) + "</strong> updated.", "success");
    }, root);
  });
});
