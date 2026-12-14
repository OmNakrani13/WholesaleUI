/* Products page: list with search and category filter, and Add / View / Edit / Deactivate / Activate pop-ups.
 * GST: every product has a GST rate. Each category has its own rate (Category GST Rates pop-up); choosing a category
 * in Add / Edit Product fills in that rate, and a product that needs a different rate can be given its own.
 * Min Stock: the stock to keep. Below it the product shows as Low Stock and Purchase Planning orders it back up. */
WD.page("products", function () {
  var S = Store, $ = WD.$;
  var search = $('.toolbar input[type="search"]');
  var category = $('.toolbar select[aria-label="Category"]');
  var current = null; // the product an action link was clicked for
  var rates = S.GST_RATES.map(function (r) { return { value: r, label: r + "%" }; });

  var list = WD.list({
    tbody: WD.tbody("Product ID"), bar: $(".pagination-bar"), perPage: 15, noun: "products",
    empty: "No products match your search.",
    items: function () {
      return S.data().products.filter(function (p) {
        return (!category.value || p.category === category.value) && WD.matches(search.value, [p.name, p.sku, "PRD-" + p.id]);
      });
    },
    row: function (p) {
      var active = p.status === S.ST.ACTIVE;
      return [
        WD.td('<span class="mono">PRD-' + p.id + "</span>"), WD.td('<span class="mono">' + WD.esc(p.sku) + "</span>"),
        WD.td(WD.esc(p.name)), WD.td(WD.esc(p.category)), WD.td(WD.esc(p.unit)),
        WD.tdr(WD.money(p.price)), WD.tdr(WD.money(p.mrp)), WD.tdr(p.gst + "%"), WD.td(WD.badge(p.status)),
        WD.actions([
          WD.act("View", "#view-product", "", p.id), WD.act("Edit", "#edit-product", "", p.id),
          active ? WD.act("Deactivate", "#deactivate-product", "danger", p.id) : WD.act("Activate", "#activate-product", "", p.id)
        ])
      ];
    }
  });

  // Category lists come from the categories in the data (with any other category a product uses).
  var cats = S.categories().map(function (c) { return c.name; });
  S.data().products.forEach(function (p) { if (cats.indexOf(p.category) < 0) cats.push(p.category); });
  var catOptions = cats.map(function (c) { return { value: c, label: c }; });
  WD.options(category, catOptions, "", "All Categories");
  search.addEventListener("input", function () { list.render(true); });
  category.addEventListener("change", function () { list.render(true); });

  // Add / Edit Product: choosing a category fills in that category's GST rate.
  ["#add-product", "#edit-product"].forEach(function (id) {
    var root = $(id + " .modal-body");
    var catSel = $('[name="category"]', root), rateSel = $('[name="gst_rate"]', root);
    WD.options(catSel, catOptions, "", "Select category");
    WD.options(rateSel, rates, "", "Select GST rate");
    catSel.addEventListener("change", function () {
      var r = S.categoryGst(catSel.value);
      if (r !== null) rateSel.value = String(r);
    });
  });

  // Clicking View / Edit / Deactivate / Activate first fills that pop-up with the row's product.
  list.render();
  WD.tbody("Product ID").addEventListener("click", function (e) {
    var a = e.target.closest("[data-id]");
    if (!a) return;
    current = S.product(a.getAttribute("data-id"));
    var id = a.getAttribute("href").slice(1);
    if (id === "view-product") showProduct(current);
    if (id === "edit-product") editForm(current);
    if (id === "deactivate-product" || id === "activate-product") {
      $("#" + id + " .modal-body p").innerHTML = (id === "activate-product" ? "Activate" : "Deactivate") +
        " <strong>" + WD.esc(current.name) + "</strong> (" + WD.esc(current.sku) + ")?";
    }
  });

  function formValues(root) {
    var v = WD.values(root);
    return { name: v.name, sku: v.sku, category: v.category, unit: v.unit, price: v.selling_price, mrp: v.mrp, gst: v.gst_rate,
      minStock: v.min_stock, description: v.description };
  }

  function showProduct(p) {
    var items = [["Product ID", "PRD-" + p.id], ["SKU", '<span class="mono">' + WD.esc(p.sku) + "</span>"], ["Product Name", WD.esc(p.name)],
      ["Category", WD.esc(p.category)], ["Unit", WD.esc(p.unit)], ["Selling Price", WD.money(p.price)], ["MRP", WD.money(p.mrp)],
      ["GST Rate", p.gst + "%"], ["Min Stock", WD.num(p.minStock)], ["Status", WD.badge(p.status)], ["Description", WD.esc(p.description || "—")]];
    $("#view-product dl").innerHTML = items.map(function (i) { return '<div class="detail-item"><dt>' + i[0] + "</dt><dd>" + i[1] + "</dd></div>"; }).join("");
  }

  function editForm(p) {
    var root = $("#edit-product .modal-body");
    WD.clearErrors(root);
    WD.fill(root, { name: p.name, sku: p.sku, category: p.category, unit: p.unit, selling_price: p.price.toFixed(2), mrp: p.mrp.toFixed(2),
      gst_rate: String(p.gst), min_stock: String(p.minStock), description: p.description });
  }

  // Add Product: the form starts empty each time it opens.
  WD.$$('a[href="#add-product"]').forEach(function (a) {
    a.addEventListener("click", function () {
      var root = $("#add-product .modal-body");
      WD.clearErrors(root);
      WD.fill(root, { name: "", sku: "", category: "", unit: "", selling_price: "", mrp: "", gst_rate: "", min_stock: "", description: "" });
    });
  });

  // Category GST Rates: one GST rate per category. Saving moves the products that use a category's old rate to its new rate;
  // a product with a different rate of its own keeps it.
  var catModal = $("#category-gst");
  WD.$$('a[href="#category-gst"]').forEach(function (a) {
    a.addEventListener("click", function () {
      WD.clearErrors($(".modal-body", catModal));
      WD.rows($("tbody", catModal), S.categories().map(function (c) {
        return [WD.td(WD.esc(c.name)), WD.td('<select class="form-control form-control-sm gst-select" data-category="' + WD.esc(c.name) +
          '" aria-label="GST rate for ' + WD.esc(c.name) + '"></select>')];
      }));
      WD.$$("select[data-category]", catModal).forEach(function (sel) {
        WD.options(sel, rates, String(S.categoryGst(sel.getAttribute("data-category"))));
      });
    });
  });
  WD.click(WD.button("Save Changes", catModal), function () {
    WD.guard(function () {
      var input = {};
      WD.$$("select[data-category]", catModal).forEach(function (sel) { input[sel.getAttribute("data-category")] = sel.value; });
      var changed = S.setCategoryGst(input);
      WD.close();
      list.render();
      WD.toast(changed.length ? "GST rates saved. " + changed.map(function (c) {
        return WD.esc(c.category) + ": " + c.from + "% → " + c.to + "% (" + c.products + " product" + (c.products === 1 ? "" : "s") + ")";
      }).join("; ") + "." : "No GST rate was changed.", changed.length ? "success" : "info");
    }, $(".modal-body", catModal));
  });
  WD.click(WD.button("Save Product", $("#add-product")), function () {
    var root = $("#add-product .modal-body");
    WD.guard(function () {
      var p = S.addProduct(formValues(root));
      WD.close();
      search.value = ""; category.value = "";
      list.render(true);
      WD.toast("Product <strong>" + WD.esc(p.name) + "</strong> added.", "success");
    }, root);
  });
  WD.click(WD.button("Save Changes", $("#edit-product")), function () {
    var root = $("#edit-product .modal-body");
    WD.guard(function () {
      S.updateProduct(current.id, formValues(root));
      WD.close();
      list.render();
      WD.toast("Product <strong>" + WD.esc(current.name) + "</strong> updated.", "success");
    }, root);
  });
  WD.click(WD.button("Deactivate", $("#deactivate-product")), function () {
    S.setProductStatus(current.id, S.ST.INACTIVE);
    WD.close();
    list.render();
    WD.toast(WD.esc(current.name) + " deactivated.", "success");
  });
  WD.click(WD.button("Activate", $("#activate-product")), function () {
    S.setProductStatus(current.id, S.ST.ACTIVE);
    WD.close();
    list.render();
    WD.toast(WD.esc(current.name) + " activated.", "success");
  });
});
