/* Sales page: sales figures and the list of sales (store-order deliveries and direct sales). */
WD.page("sales", function () {
  var S = Store, $ = WD.$;
  var search = $('.toolbar input[type="search"]');
  var storeSel = $('.toolbar select[aria-label="Store"]');
  var typeSel = $('.toolbar select[aria-label="Sales type"]');
  var from = $('.toolbar input[aria-label="From date"]');
  var to = $('.toolbar input[aria-label="To date"]');
  var sales = S.data().sales;
  var total = function (list) { return S.sum(list, function (x) { return S.totals(x).total; }); };
  var month = S.today().slice(0, 7);

  WD.stat("Today's Sales", WD.money(total(sales.filter(function (x) { return x.date === S.today(); }))));
  WD.stat("Monthly Sales", WD.money(total(sales.filter(function (x) { return x.date.slice(0, 7) === month; }))));
  WD.stat("Total Sales Transactions", WD.num(sales.length));
  WD.stat("Total Products Sold", WD.num(S.sum(sales, function (x) { return S.totals(x).qty; })));

  WD.selectRecords(storeSel, S.data().stores, "", "All Stores");
  WD.options(typeSel, [{ value: "STORE_ORDER", label: "Store Order Sale" }, { value: "DIRECT", label: "Direct Sale" }], "", "All Sales Types");
  from.value = ""; to.value = "";

  var list = WD.list({
    tbody: WD.tbody("Sale Number"), bar: $(".pagination-bar"), perPage: 10, noun: "sales", empty: "No sales match these filters.",
    items: function () {
      return sales.filter(function (x) {
        return WD.matches(search.value, [x.no, x.invoice]) && (!storeSel.value || x.store === storeSel.value) &&
          (!typeSel.value || x.type === typeSel.value) && WD.inRange(x.date, from.value, to.value);
      });
    },
    row: function (x) {
      var t = S.totals(x);
      return [WD.td(WD.saleLink(x.no)), WD.td(WD.invoiceLink(x.invoice)), WD.td(WD.esc(S.store(x.store).name)), WD.td(WD.date(x.date)),
        WD.td(WD.typeBadge(x.type)), WD.tdr(WD.num(t.qty)), WD.tdr(WD.money(t.total)),
        WD.actions([WD.act("View Sale", WD.url("sale-details.html", x.no)), WD.act("View Sales Invoice", WD.url("sales-invoice-details.html", x.invoice))])];
    }
  });
  [search, storeSel, typeSel, from, to].forEach(function (el) {
    el.addEventListener(el.tagName === "SELECT" || el.type === "date" ? "change" : "input", function () { list.render(true); });
  });
  list.render();
});
