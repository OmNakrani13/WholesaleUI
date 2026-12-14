/* Purchase Planning: which purchase orders the wholesaler should place so every open store order can be delivered
 * and every product keeps its min stock.
 *
 * For each product on open store orders (Pending / Partially Delivered) or below its min stock:
 *   Needed    = quantity still to deliver
 *   Min Stock = the stock to keep (set on the Products page)
 *   In Stock  = current stock
 *   Shortage  = Needed + Min Stock − In Stock
 *   On Order  = quantity still to arrive on open purchase orders (Pending / Partially Received)
 *   To Order  = Shortage − On Order   (never below 0)
 * Products to order are grouped by vendor (the one with the lowest purchase price), one suggested purchase order each.
 * "Create Purchase Order" opens the Create Purchase Order form already filled in. */
WD.page("purchase-planning", function () {
  var S = Store, $ = WD.$;
  var plan = S.planning();
  var holder = $(".plan-vendors");
  var template = $(".card", holder).cloneNode(true); // one vendor card as designed in the HTML

  WD.stat("Products Short", WD.num(plan.rows.length));
  WD.stat("Below Min Stock", WD.num(plan.rows.filter(function (r) { return r.low; }).length));
  WD.stat("Units to Order", WD.num(S.sum(plan.toBuy, function (g) { return g.qty; })));
  WD.stat("Already on Order", WD.num(S.sum(plan.rows, function (r) { return Math.min(r.onOrder, r.shortage); })));
  WD.stat("Estimated Purchase Cost", WD.money(S.sum(plan.toBuy, function (g) { return g.cost; })));

  // ---- one card per vendor: the purchase order to place
  holder.innerHTML = "";
  plan.toBuy.forEach(function (g) {
    var card = template.cloneNode(true);
    $(".card-title", card).textContent = g.vendor.name;
    $(".card-subtitle", card).innerHTML = "For " + WD.planReason(g.orders, g.restock, WD.orderLink);
    $(".card-actions .btn", card).href = "purchase-order-create.html?vendor=" + encodeURIComponent(g.vendor.id) + "&from=planning";
    WD.rows($("tbody", card), g.rows.map(function (r) {
      return [WD.td(WD.esc(r.product.name)), WD.td('<span class="mono">' + WD.esc(r.product.sku) + "</span>"), WD.tdr(WD.num(r.needed)),
        WD.tdr(WD.num(r.minStock)), WD.tdr(WD.num(r.stock)), WD.tdr(WD.num(r.onOrder)), WD.tdr('<span class="fw-600">' + WD.num(r.toOrder) + "</span>"),
        WD.tdr(WD.money(r.price)), WD.tdr(WD.money(r.toOrder * r.price))];
    }));
    var foot = card.querySelector("tfoot").rows[0].cells;
    foot[1].textContent = WD.num(g.qty);
    foot[3].textContent = WD.money(g.cost);
    holder.appendChild(card);
  });
  if (!plan.toBuy.length) {
    holder.innerHTML = WD.alert("success", "Nothing to order. Stock and the purchase orders already placed cover every open store order and every product's min stock.");
  }
  if (plan.noVendor.length) {
    holder.insertAdjacentHTML("afterbegin", WD.alert("warning", "No vendor supplies " + plan.noVendor.map(function (r) {
      return "<strong>" + WD.esc(r.product.name) + "</strong> (" + WD.num(r.toOrder) + " to order)";
    }).join(", ") + ". Add it to a vendor on the Vendors page to order it."));
  }

  // ---- every product that is short, including those already covered by purchase orders; below min stock is flagged
  WD.rows(WD.tbody("Shortage"), plan.rows.map(function (r) {
    return [WD.td(WD.esc(r.product.name) + (r.low ? " " + WD.badge(S.stockStatus(r.product)) : "")),
      WD.td(r.orders.length ? r.orders.map(WD.orderLink).join(", ") : "—"), WD.tdr(WD.num(r.needed)), WD.tdr(WD.num(r.minStock)),
      WD.tdr(WD.num(r.stock)), WD.tdr('<span class="stock-short">' + WD.num(r.shortage) + "</span>"),
      WD.td(r.pos.length ? WD.num(r.onOrder) + " · " + r.pos.map(WD.poLink).join(", ") : "—"),
      WD.tdr(r.toOrder ? '<span class="fw-600">' + WD.num(r.toOrder) + "</span>" : '<span class="badge badge-success">Covered</span>'),
      WD.td(r.vendor ? WD.a(WD.url("vendor-details.html", r.vendor.id), r.vendor.name) : '<span class="stock-short">No vendor</span>')];
  }), "No shortages. Stock covers every open store order and every product's min stock.");
});
