/* Inventory page: stock figures, current stock per product (with inline stock adjustment) and the stock movement history. */
WD.page("inventory", function () {
  var S = Store, $ = WD.$;

  function stats() {
    var ps = S.data().products;
    WD.stat("Total Products", WD.num(ps.length));
    WD.stat("Total Stock Units", WD.num(S.sum(ps, function (p) { return p.stock; })));
    WD.stat("Low Stock Products", WD.num(ps.filter(function (p) { return S.stockStatus(p) === "LOW_STOCK"; }).length));
    WD.stat("Out of Stock Products", WD.num(ps.filter(function (p) { return S.stockStatus(p) === "OUT_OF_STOCK"; }).length));
    WD.stat("Total Inventory Value", WD.money(S.sum(ps, function (p) { return p.stock * p.cost; })));
  }

  var stock = WD.list({
    tbody: WD.tbody("Available Stock"), bar: $("#current-inventory .pagination-bar"), perPage: 15, noun: "products",
    items: function () { return S.data().products; },
    row: function (p) {
      var sid = "stock-adjust-" + p.id;
      return [
        WD.td('<span class="mono">' + WD.esc(p.sku) + "</span>"), WD.td(WD.esc(p.name)), WD.td(WD.esc(p.category)),
        WD.tdr(WD.num(p.stock)), WD.tdr(WD.num(p.minStock)), WD.tdr(WD.money(p.cost)), WD.tdr(WD.money(p.price)), WD.tdr(WD.money(p.stock * p.cost)),
        WD.td(WD.badge(S.stockStatus(p))),
        '<td class="col-actions"><div class="row-actions"><details class="stock-adjustment"><summary class="link-btn">Adjust</summary>' +
        '<div class="stock-adjustment-inline"><label class="stock-adjustment-label" for="' + sid + '">Current Stock</label>' +
        '<input id="' + sid + '" type="number" class="form-control" value="' + p.stock + '" min="0" step="1" inputmode="numeric" data-id="' + p.id +
        '" aria-label="Current stock for ' + WD.esc(p.name) + '"></div></details></div></td>'
      ];
    }
  });

  var TYPES = { IN: ["mv-in", "IN"], OUT: ["mv-out", "OUT"], ADJ: ["mv-adj", "ADJUST"] };
  var moves = WD.list({
    tbody: WD.tbody("Movement Type"), bar: WD.$$(".pagination-bar")[1], perPage: 10, noun: "movements",
    items: function () { return S.data().movements; },
    row: function (m) {
      var p = S.product(m.product);
      var t = TYPES[m.type];
      var ref = /^SL-/.test(m.ref) ? WD.saleLink(m.ref) : /^PINV-/.test(m.ref) ? WD.pinvLink(m.ref) : /^SO-/.test(m.ref) ? WD.orderLink(m.ref) : WD.esc(m.ref);
      return [WD.td(WD.date(m.date)), WD.td(WD.esc(p.name)), WD.td('<span class="mv ' + t[0] + '">' + t[1] + "</span>"),
        WD.tdr((m.type === "ADJ" && m.qty > 0 ? "+" : "") + WD.num(m.qty)), WD.td(ref), WD.tdr(WD.num(m.balance))];
    }
  });

  // Typing a new count and pressing Enter (or leaving the box) saves it as a stock adjustment.
  WD.tbody("Available Stock").addEventListener("change", function (e) {
    var input = e.target.closest("input[data-id]");
    if (!input) return;
    var p = S.product(input.getAttribute("data-id"));
    var before = p.stock;
    var ok = WD.guard(function () { S.adjustStock(p.id, input.value === "" ? NaN : Number(input.value)); return true; });
    if (!ok) { input.value = before; return; }
    if (p.stock !== before) {
      var low = p.stock < before && S.isLow(p);
      WD.toast("Stock of <strong>" + WD.esc(p.name) + "</strong> changed from " + WD.num(before) + " to " + WD.num(p.stock) + "." +
        (low ? " It is below its min stock of " + WD.num(p.minStock) + "." : ""), low ? "warning" : "success");
    }
    refresh();
  });

  function refresh() { stats(); stock.render(); moves.render(); }
  refresh();
});
