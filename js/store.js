/* WholesaleDesk — data store and business rules.
 *
 * All data lives in one object (db) that is saved to the browser's localStorage, so every page sees
 * the same products, orders and stock. The first visit copies the starting data from data.js.
 *
 * The main flows:
 *   Purchase order  : create  -> receive products (stock goes UP, a purchase invoice is created)
 *   Store order     : create  -> deliver (stock goes DOWN, a sale + sales invoice is created)
 *   Short of stock  : deliver what is available, and raise purchase orders to vendors for the rest
 *   Purchase plan   : for every product the open store orders need, or that is below its min stock,
 *                     how much to buy and from whom
 *
 * Stock levels: every product has a Min Stock (Products page). Stock below it is Low Stock (0 is Out of Stock);
 * Purchase Planning orders enough to fill the open store orders and still keep the min stock.
 *
 * Money on every order, sale and invoice (see totals()):
 *   Selling prices come from the product master and cannot be changed on a store order or sale.
 *   Discounts: a % on each product line, then a ₹ discount on the whole order.
 *   GST rate: every product has one (Products page). Each category has its own rate, which a new product
 *   in that category starts with; a product can have a different rate when it needs one.
 *   GST is decided by GST numbers: when the store's / vendor's GSTIN starts with the same two-digit state code
 *   as ours it is CGST + SGST (half the rate each); a different state means IGST (the full rate).
 *
 * Nothing here touches the page; ui.js and the files in js/pages/ do that.
 */
(function (global) {
  "use strict";

  var KEY = "wd_data_v1";
  var db = null;

  // ------------------------------------------------------------------ status codes
  var ST = {
    PENDING: "PENDING",
    PARTIALLY_DELIVERED: "PARTIALLY_DELIVERED",
    DELIVERED: "DELIVERED",
    PARTIALLY_CLOSED: "PARTIALLY_CLOSED",
    CANCELLED: "CANCELLED",
    PARTIALLY_RECEIVED: "PARTIALLY_RECEIVED",
    RECEIVED: "RECEIVED",
    ACTIVE: "ACTIVE",
    INACTIVE: "INACTIVE"
  };

  // A store order still needs products while it is Pending or Partially Delivered.
  var OPEN_ORDER = [ST.PENDING, ST.PARTIALLY_DELIVERED];
  // A purchase order can still bring stock while it is Pending or Partially Received.
  var OPEN_PO = [ST.PENDING, ST.PARTIALLY_RECEIVED];

  // ------------------------------------------------------------------ load / save
  function clone(o) { return JSON.parse(JSON.stringify(o)); }

  function load() {
    try {
      var raw = global.localStorage && global.localStorage.getItem(KEY);
      if (raw) {
        var saved = JSON.parse(raw);
        if (saved && saved.version === global.WD_SEED.version) { db = saved; return db; }
      }
    } catch (e) { /* storage blocked or corrupt: start from the seed */ }
    db = clone(global.WD_SEED);
    save();
    return db;
  }

  function save() {
    try { if (global.localStorage) global.localStorage.setItem(KEY, JSON.stringify(db)); } catch (e) { /* ignore */ }
  }

  function reset() { db = clone(global.WD_SEED); save(); }

  function data() { return db || load(); }

  // ------------------------------------------------------------------ small helpers
  function r2(x) { return Math.round((x + Number.EPSILON) * 100) / 100; }
  function sum(list, fn) { return list.reduce(function (a, x) { return a + fn(x); }, 0); }
  function today() { return data().today; }
  /** "2026-12-13" plus n days, as "YYYY-MM-DD" (worked out in UTC so the time zone cannot shift the day). */
  function addDays(iso, n) {
    var d = new Date(iso + "T00:00:00Z");
    d.setUTCDate(d.getUTCDate() + n);
    return d.toISOString().slice(0, 10);
  }

  function fail(message, field) {
    var e = new Error(message);
    e.field = field || null;
    throw e;
  }

  // ------------------------------------------------------------------ GST numbers and the GST type
  // The first two digits of a GSTIN are the state code.
  var STATES = {
    "01": "Jammu and Kashmir", "02": "Himachal Pradesh", "03": "Punjab", "04": "Chandigarh", "05": "Uttarakhand",
    "06": "Haryana", "07": "Delhi", "08": "Rajasthan", "09": "Uttar Pradesh", "10": "Bihar", "11": "Sikkim",
    "12": "Arunachal Pradesh", "13": "Nagaland", "14": "Manipur", "15": "Mizoram", "16": "Tripura", "17": "Meghalaya",
    "18": "Assam", "19": "West Bengal", "20": "Jharkhand", "21": "Odisha", "22": "Chhattisgarh", "23": "Madhya Pradesh",
    "24": "Gujarat", "25": "Daman and Diu", "26": "Dadra and Nagar Haveli and Daman and Diu", "27": "Maharashtra",
    "28": "Andhra Pradesh", "29": "Karnataka", "30": "Goa", "31": "Lakshadweep", "32": "Kerala", "33": "Tamil Nadu",
    "34": "Puducherry", "35": "Andaman and Nicobar Islands", "36": "Telangana", "37": "Andhra Pradesh", "38": "Ladakh",
    "97": "Other Territory"
  };
  var GSTIN = /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/;

  function stateCode(gstin) { return gstin ? String(gstin).slice(0, 2) : ""; }
  /** "Gujarat (24)" for a GSTIN, or "" when there is none. */
  function stateName(gstin) { var c = stateCode(gstin); return STATES[c] ? STATES[c] + " (" + c + ")" : ""; }

  /** A GST number is optional, but when given it must be a real 15-character GSTIN. */
  function checkGstin(value, field) {
    if (!value) return;
    var v = String(value).toUpperCase();
    if (v.length !== 15) fail("GST number must be 15 characters.", field);
    if (!GSTIN.test(v) || !STATES[v.slice(0, 2)]) fail("Enter a valid GST number, for example 24AAKFA4321R1ZK.", field);
  }

  /**
   * GST type for a bill with a store or vendor, from the two GST numbers:
   *   same state code as our GSTIN -> "CGST_SGST" (half the GST rate as CGST, half as SGST)
   *   another state code           -> "IGST" (the full GST rate)
   * A store or vendor without a GSTIN is billed as being in our state.
   */
  function taxTypeFor(gstin) {
    var ours = stateCode(data().business.gst);
    var theirs = stateCode(gstin);
    return ours && theirs && ours !== theirs ? "IGST" : "CGST_SGST";
  }

  // ------------------------------------------------------------------ GST rates of products and categories
  // The GST rates a product or category can have.
  var GST_RATES = [0, 5, 18, 40];

  /** A GST rate from a form: one of GST_RATES. */
  function checkRate(value, field) {
    var r = value === "" || value == null ? NaN : Number(value);
    if (GST_RATES.indexOf(r) < 0) fail("Select the GST rate.", field);
    return r;
  }

  function categories() { return data().categories; }
  /** The GST rate of a category, or null for an unknown category. */
  function categoryGst(name) { var c = byId(data().categories, "name", name); return c ? c.gst : null; }

  /**
   * Save category GST rates ({category name: rate}).
   * Products that use their category's old rate move to the new rate; a product with a different rate of its own keeps it.
   * Returns [{category, from, to, products}] for the categories whose rate changed.
   */
  function setCategoryGst(rates) {
    var checked = {};
    Object.keys(rates).forEach(function (name) { checked[name] = checkRate(rates[name]); }); // check all before changing any
    var changed = [];
    Object.keys(checked).forEach(function (name) {
      var c = byId(data().categories, "name", name);
      if (!c || c.gst === checked[name]) return;
      var moved = data().products.filter(function (p) { return p.category === name && p.gst === c.gst; });
      moved.forEach(function (p) { p.gst = checked[name]; });
      changed.push({ category: name, from: c.gst, to: checked[name], products: moved.length });
      c.gst = checked[name];
    });
    save();
    return changed;
  }

  /** GST rate of a line: an invoice line keeps the rate of the day it was made; an order line uses the product's current rate. */
  function lineRate(l) {
    if (l.gst != null) return l.gst;
    var p = product(l.product);
    return p ? p.gst : 0;
  }

  /** MRP of a line: a sales invoice line keeps the MRP of the day it was made; an order line uses the product's current MRP. */
  function lineMrp(l) {
    if (l.mrp != null) return l.mrp;
    var p = product(l.product);
    return p ? p.mrp : 0;
  }

  /** Invoices (sales, purchase invoices) keep the GST type they were made with; orders follow the party's current GSTIN. */
  function docTaxType(doc) {
    if (doc.taxType) return doc.taxType;
    var party = doc.vendor ? vendor(doc.vendor) : doc.store ? store(doc.store) : null;
    return taxTypeFor(party ? party.gst : "");
  }

  /** Next document number, e.g. next("po", "PO") -> "PO-2026-0092". */
  function next(counter, prefix) {
    var d = data();
    var n = d.counters[counter]++;
    return prefix + "-" + today().slice(0, 4) + "-" + String(n).padStart(4, "0");
  }

  function byId(list, key, value) {
    for (var i = 0; i < list.length; i++) if (list[i][key] === value) return list[i];
    return null;
  }

  function product(id) { return byId(data().products, "id", Number(id)); }
  function vendor(id) { return byId(data().vendors, "id", id); }
  function store(id) { return byId(data().stores, "id", id); }
  function purchaseOrder(no) { return byId(data().purchaseOrders, "no", no); }
  function storeOrder(no) { return byId(data().storeOrders, "no", no); }
  function sale(no) { return byId(data().sales, "no", no); }
  function saleByInvoice(no) { return byId(data().sales, "invoice", no); }
  function purchaseInvoice(no) { return byId(data().purchaseInvoices, "no", no); }

  /** A line's amount after its product discount: quantity x price - disc %. */
  function lineNet(l) { return r2(l.qty * l.price * (1 - (l.disc || 0) / 100)); }

  /**
   * Money totals of any order, sale or invoice ({lines: [{product, qty, price, disc}], discount, store or vendor}):
   *   sub      = sum of line amounts (after product discounts)
   *   taxable  = sub - discount (the ₹ discount on the whole order)
   *   GST      = each line's GST rate (see lineRate) on its share of the taxable amount,
   *              split into CGST + SGST (same state) or charged as IGST (another state)
   *   total    = taxable + GST
   *   benefit  = total benefit over MRP: the MRP value of the lines (quantity x MRP; MRP already includes GST) - total
   */
  function totals(doc) {
    var lines = doc.lines;
    var gross = r2(sum(lines, function (l) { return l.qty * l.price; }));
    var sub = r2(sum(lines, lineNet));
    var discount = r2(doc.discount || 0);
    var taxable = r2(sub - discount);
    var share = sub ? taxable / sub : 0;
    var gst = sum(lines, function (l) { return lineNet(l) * share * lineRate(l) / 100; });
    var type = docTaxType(doc);
    var t = {
      qty: sum(lines, function (l) { return l.qty; }), gross: gross, lineDiscount: r2(gross - sub), sub: sub, discount: discount,
      taxable: taxable, taxType: type,
      cgst: type === "IGST" ? 0 : r2(gst / 2), sgst: type === "IGST" ? 0 : r2(gst / 2), igst: type === "IGST" ? r2(gst) : 0
    };
    t.discounts = r2(t.lineDiscount + discount); // product discounts + order discount
    t.tax = r2(t.cgst + t.sgst + t.igst);
    t.total = r2(taxable + t.tax);
    t.mrpValue = r2(sum(lines, function (l) { return l.qty * lineMrp(l); }));
    t.benefit = r2(t.mrpValue - t.total);
    return t;
  }

  function remaining(line) { return line.qty - line.delivered - line.cancelled; }
  function poRemaining(line) { return line.qty - line.received - line.cancelled; }

  function addMovement(date, productId, type, qty, ref) {
    var p = product(productId);
    data().movements.unshift({ date: date, product: p.id, type: type, qty: qty, ref: ref, balance: p.stock });
  }

  // ------------------------------------------------------------------ validation of item lines
  /**
   * Check the product lines of a form.
   * priceOf(product): the price to use; sales pass the product-master price, so a typed price is ignored.
   * withDisc: keep the product discount % (store orders and sales).
   */
  function cleanLines(lines, priceField, priceOf, withDisc) {
    var out = [];
    (lines || []).forEach(function (l) {
      if (!l.product) return;
      var p = product(l.product);
      var qty = Number(l.qty);
      var price = priceOf ? priceOf(p) : Number(l.price);
      var disc = withDisc ? Number(l.disc || 0) : 0;
      if (!(qty > 0) || Math.floor(qty) !== qty) fail("Enter a whole quantity above 0 for " + p.name + ".");
      if (!(price >= 0)) fail("Enter a valid " + priceField + " for " + p.name + ".");
      if (!(disc >= 0 && disc <= 100)) fail("Discount for " + p.name + " must be from 0 to 100%.");
      var line = { product: p.id, qty: qty, price: r2(price) };
      if (withDisc) line.disc = r2(disc);
      out.push(line);
    });
    if (!out.length) fail("Add at least one product.");
    return out;
  }

  /** The ₹ discount on a whole order: 0 or more, and not more than the subtotal. */
  function cleanDiscount(value, lines) {
    var d = value === "" || value == null ? 0 : Number(value);
    if (!(d >= 0)) fail("Enter a valid discount amount.", "discount");
    if (r2(d) > r2(sum(lines, lineNet))) fail("Discount cannot be more than the subtotal.", "discount");
    return r2(d);
  }

  // ================================================================== products
  /** Min stock: a whole number of units, 0 or more (0 = no minimum). */
  function checkMinStock(value, field) {
    var n = value === "" || value == null ? NaN : Number(value);
    if (!(n >= 0) || Math.floor(n) !== n) fail("Enter the min stock: a whole number, 0 or more.", field);
    return n;
  }

  function addProduct(f) {
    var d = data();
    if (!f.name) fail("Enter the product name.", "name");
    if (!f.sku) fail("Enter the SKU.", "sku");
    if (d.products.some(function (p) { return p.sku.toLowerCase() === f.sku.toLowerCase(); })) fail("SKU " + f.sku + " already exists.", "sku");
    if (!f.category) fail("Select a category.", "category");
    if (!f.unit) fail("Select a unit.", "unit");
    if (!(Number(f.price) > 0)) fail("Enter the selling price.", "selling_price");
    // The form starts with the category's GST rate; a product that needs a different rate can be given its own.
    var gst = checkRate(f.gst, "gst_rate");
    var minStock = checkMinStock(f.minStock, "min_stock");
    var p = {
      id: d.counters.product++, sku: f.sku.toUpperCase(), name: f.name, category: f.category, unit: f.unit,
      cost: 0, price: r2(Number(f.price)), mrp: r2(Number(f.mrp) || Number(f.price)), gst: gst,
      stock: 0, minStock: minStock, status: ST.ACTIVE, description: f.description || ""
    };
    d.products.push(p);
    save();
    return p;
  }

  function updateProduct(id, f) {
    var p = product(id);
    if (!f.name) fail("Enter the product name.", "name");
    if (!f.sku) fail("Enter the SKU.", "sku");
    if (data().products.some(function (x) { return x.id !== p.id && x.sku.toLowerCase() === f.sku.toLowerCase(); })) fail("SKU " + f.sku + " already exists.", "sku");
    if (!(Number(f.price) > 0)) fail("Enter the selling price.", "selling_price");
    // A new rate applies to open orders and future invoices; invoices already made keep their rate.
    var gst = checkRate(f.gst, "gst_rate");
    var minStock = checkMinStock(f.minStock, "min_stock");
    p.name = f.name; p.sku = f.sku.toUpperCase(); p.category = f.category || p.category; p.unit = f.unit || p.unit;
    p.price = r2(Number(f.price)); p.mrp = r2(Number(f.mrp) || p.price); p.description = f.description || ""; p.gst = gst;
    p.minStock = minStock;
    save();
    return p;
  }

  function setProductStatus(id, status) { product(id).status = status; save(); }

  /** Inventory: set a product's counted stock; the difference is logged as an adjustment. */
  function adjustStock(id, newStock) {
    var p = product(id);
    var n = Number(newStock);
    if (!(n >= 0) || Math.floor(n) !== n) fail("Stock must be a whole number, 0 or more.");
    var diff = n - p.stock;
    if (!diff) return p;
    p.stock = n;
    addMovement(today(), p.id, "ADJ", diff, "Stock adjustment");
    save();
    return p;
  }

  /** Out of Stock at 0; Low Stock below the product's min stock; otherwise In Stock (exactly the min stock is enough). */
  function stockStatus(p) {
    if (p.stock <= 0) return "OUT_OF_STOCK";
    if (p.stock < p.minStock) return "LOW_STOCK";
    return "IN_STOCK";
  }

  /** Active products below their min stock (out of stock included). An inactive product is not restocked. */
  function isLow(p) { return p.status === ST.ACTIVE && p.stock < p.minStock; }

  /** Of these product ids, the ones now below their min stock, for a warning after stock goes down. */
  function belowMin(ids) {
    var seen = {};
    return ids.map(function (id) { return product(id); }).filter(function (p) {
      if (!p || seen[p.id] || !isLow(p)) return false;
      seen[p.id] = true;
      return true;
    });
  }

  // ================================================================== vendors and their product catalogue
  function checkContact(f, nameField, nameLabel) {
    if (!f.name) fail("Enter the " + nameLabel + ".", nameField);
    if (!f.phone) fail("Enter the phone number.", "phone");
    if (!f.email || f.email.indexOf("@") < 1) fail("Enter a valid email.", "email");
    checkGstin(f.gst, "gst_number");
  }

  function addVendor(f) {
    checkContact(f, "vendor_name", "vendor name");
    if (!f.contact) fail("Enter the contact person.", "contact_person");
    if (!f.address) fail("Enter the address.", "address");
    var d = data();
    var v = { id: "V-" + d.counters.vendor++, name: f.name, contact: f.contact, phone: f.phone, email: f.email, gst: (f.gst || "").toUpperCase(), address: f.address };
    d.vendors.push(v);
    save();
    return v;
  }

  function updateVendor(id, f) {
    checkContact(f, "vendor_name", "vendor name");
    if (!f.contact) fail("Enter the contact person.", "contact_person");
    if (!f.address) fail("Enter the address.", "address");
    var v = vendor(id);
    v.name = f.name; v.contact = f.contact; v.phone = f.phone; v.email = f.email; v.gst = (f.gst || "").toUpperCase(); v.address = f.address;
    save();
    return v;
  }

  function vendorProducts(vendorId) {
    return data().vendorProducts.filter(function (vp) { return vp.vendor === vendorId; });
  }

  function vendorProduct(vendorId, productId) {
    return data().vendorProducts.filter(function (vp) { return vp.vendor === vendorId && vp.product === Number(productId); })[0] || null;
  }

  function addVendorProduct(vendorId, productId, price) {
    if (!productId) fail("Select a product.", "product_id");
    if (vendorProduct(vendorId, productId)) fail("This vendor already supplies that product.", "product_id");
    if (!(Number(price) > 0)) fail("Enter the purchase price.", "purchase_price");
    var vp = { vendor: vendorId, product: Number(productId), price: r2(Number(price)) };
    data().vendorProducts.push(vp);
    save();
    return vp;
  }

  function updateVendorProduct(vendorId, productId, price) {
    if (!(Number(price) > 0)) fail("Enter the purchase price.", "purchase_price");
    vendorProduct(vendorId, productId).price = r2(Number(price));
    save();
  }

  function removeVendorProduct(vendorId, productId) {
    var d = data();
    d.vendorProducts = d.vendorProducts.filter(function (vp) { return !(vp.vendor === vendorId && vp.product === Number(productId)); });
    save();
  }

  /** The vendor to buy a product from: the cheapest one that supplies it (same price: the lower vendor ID). */
  function preferredVendor(productId) {
    var offers = data().vendorProducts.filter(function (vp) { return vp.product === Number(productId); });
    offers.sort(function (a, b) { return a.price - b.price || (a.vendor < b.vendor ? -1 : a.vendor > b.vendor ? 1 : 0); });
    return offers[0] || null;
  }

  // ================================================================== stores
  function addStore(f) {
    checkContact(f, "store_name", "store name");
    if (!f.owner) fail("Enter the owner name.", "owner_name");
    if (!f.billing) fail("Enter the billing address.", "billing_address");
    if (!f.delivery) fail("Enter the delivery address.", "delivery_address");
    var d = data();
    var s = { id: "ST-" + d.counters.store++, name: f.name, owner: f.owner, phone: f.phone, email: f.email, gst: (f.gst || "").toUpperCase(), billing: f.billing, delivery: f.delivery };
    d.stores.push(s);
    save();
    return s;
  }

  function updateStore(id, f) {
    checkContact(f, "store_name", "store name");
    if (!f.owner) fail("Enter the owner name.", "owner_name");
    if (!f.billing) fail("Enter the billing address.", "billing_address");
    if (!f.delivery) fail("Enter the delivery address.", "delivery_address");
    var s = store(id);
    s.name = f.name; s.owner = f.owner; s.phone = f.phone; s.email = f.email; s.gst = (f.gst || "").toUpperCase(); s.billing = f.billing; s.delivery = f.delivery;
    save();
    return s;
  }

  // ================================================================== purchase orders
  function createPurchaseOrder(f) {
    if (!f.vendor) fail("Select a vendor.", "vendor_id");
    if (!f.date) fail("Select the order date.", "order_date");
    var lines = cleanLines(f.lines, "purchase price");
    var discount = cleanDiscount(f.discount, lines);
    var po = {
      no: next("po", "PO"), vendor: f.vendor, date: f.date, expected: f.expected || "", status: ST.PENDING,
      lines: lines.map(function (l) { return { product: l.product, qty: l.qty, received: 0, cancelled: 0, price: l.price }; }),
      discount: discount, notes: f.notes || "", storeOrders: f.storeOrders || []
    };
    data().purchaseOrders.unshift(po);
    // Let each store order know which purchase order brings its missing stock.
    po.storeOrders.forEach(function (no) {
      var so = storeOrder(no);
      if (so && so.purchaseOrders.indexOf(po.no) < 0) so.purchaseOrders.push(po.no);
    });
    save();
    return po;
  }

  function poStatus(po) {
    var rec = sum(po.lines, function (l) { return l.received; });
    var open = sum(po.lines, poRemaining);
    if (open > 0) return rec > 0 ? ST.PARTIALLY_RECEIVED : ST.PENDING;
    var canc = sum(po.lines, function (l) { return l.cancelled; });
    if (!canc) return ST.RECEIVED;
    return rec > 0 ? ST.PARTIALLY_CLOSED : ST.CANCELLED;
  }

  /**
   * Receive products on a purchase order. qtys: {productId: quantity}.
   * Stock goes up, a purchase invoice is created, and the result lists store orders that this receipt made deliverable in full.
   */
  function receivePurchaseOrder(no, qtys, date) {
    var po = purchaseOrder(no);
    if (OPEN_PO.indexOf(po.status) < 0) fail("This purchase order is " + po.status.toLowerCase().replace(/_/g, " ") + ".");
    var got = [];
    po.lines.forEach(function (l) {
      var q = Number(qtys[l.product] || 0);
      if (!(q >= 0) || Math.floor(q) !== q) fail("Receiving quantity must be a whole number.");
      if (q > poRemaining(l)) fail("You can receive at most " + poRemaining(l) + " of " + product(l.product).name + ".");
      if (q) got.push({ line: l, qty: q });
    });
    if (!got.length) fail("Enter a receiving quantity for at least one product.");
    var readyBefore = deliverableOrders();
    var when = date || today();
    // The invoice keeps the GST type of the day it is made (from the vendor's GSTIN).
    var inv = { no: next("purchaseInvoice", "PINV"), date: when, po: po.no, vendor: po.vendor, lines: [], discount: 0, taxType: docTaxType(po) };
    got.forEach(function (g) {
      var p = product(g.line.product);
      g.line.received += g.qty;
      p.stock += g.qty;
      p.cost = g.line.price; // latest purchase price
      inv.lines.push({ product: p.id, qty: g.qty, price: g.line.price, gst: p.gst }); // the GST rate of the day
      addMovement(when, p.id, "IN", g.qty, inv.no);
    });
    // The purchase order's discount is shared out in proportion to what this receipt is worth.
    var poSub = sum(po.lines, lineNet);
    inv.discount = poSub ? r2(po.discount * sum(inv.lines, lineNet) / poSub) : 0;
    data().purchaseInvoices.unshift(inv);
    po.status = poStatus(po);
    save();
    // Store orders this receipt made fully deliverable.
    var ready = deliverableOrders().filter(function (no) { return readyBefore.indexOf(no) < 0; });
    return { invoice: inv, ready: ready };
  }

  function cancelPurchaseOrder(no) {
    var po = purchaseOrder(no);
    if (OPEN_PO.indexOf(po.status) < 0) fail("Only open purchase orders can be cancelled.");
    po.lines.forEach(function (l) { l.cancelled += poRemaining(l); });
    po.status = poStatus(po);
    save();
    return po;
  }

  // ================================================================== store orders
  function createStoreOrder(f) {
    if (!f.store) fail("Select a store.", "store_id");
    if (!f.date) fail("Select the order date.", "order_date");
    if (!f.address) fail("Enter the delivery address.", "delivery_address");
    // Selling prices always come from the product master.
    var lines = cleanLines(f.lines, "selling price", function (p) { return p.price; }, true);
    var discount = cleanDiscount(f.discount, lines);
    var so = {
      no: next("so", "SO"), store: f.store, date: f.date, status: ST.PENDING,
      lines: lines.map(function (l) { return { product: l.product, qty: l.qty, delivered: 0, cancelled: 0, price: l.price, disc: l.disc }; }),
      discount: discount, address: f.address, notes: f.notes || "", purchaseOrders: [], deliveredOn: null
    };
    data().storeOrders.unshift(so);
    save();
    return so;
  }

  function updateStoreOrder(no, f) {
    var so = storeOrder(no);
    if (so.status !== ST.PENDING) fail("Only Pending store orders can be edited.");
    if (!f.store) fail("Select a store.", "store_id");
    if (!f.address) fail("Enter the delivery address.", "delivery_address");
    // Products already on the order keep their price; a newly added product takes the product-master price.
    var lines = cleanLines(f.lines, "selling price", function (p) { return orderPrice(so, p); }, true);
    var discount = cleanDiscount(f.discount, lines);
    so.store = f.store; so.date = f.date || so.date; so.address = f.address; so.notes = f.notes || "";
    so.lines = lines.map(function (l) { return { product: l.product, qty: l.qty, delivered: 0, cancelled: 0, price: l.price, disc: l.disc }; });
    so.discount = discount;
    save();
    return so;
  }

  /** The selling price of a product on an order: its price on the order, or the product-master price when it is new. */
  function orderPrice(so, p) {
    var line = so ? so.lines.filter(function (l) { return l.product === p.id; })[0] : null;
    return line ? line.price : p.price;
  }

  function soStatus(so) {
    var del = sum(so.lines, function (l) { return l.delivered; });
    var open = sum(so.lines, remaining);
    if (open > 0) return del > 0 ? ST.PARTIALLY_DELIVERED : ST.PENDING;
    var canc = sum(so.lines, function (l) { return l.cancelled; });
    if (!canc) return ST.DELIVERED;
    return del > 0 ? ST.PARTIALLY_CLOSED : ST.CANCELLED;
  }

  /** Cancel whatever has not been delivered yet (the whole order when nothing was delivered). */
  function cancelStoreOrder(no) {
    var so = storeOrder(no);
    if (OPEN_ORDER.indexOf(so.status) < 0) fail("This order is already closed.");
    so.lines.forEach(function (l) { l.cancelled += remaining(l); });
    so.status = soStatus(so);
    save();
    return so;
  }

  function deliveryAddress(so) { return so.address || (store(so.store) || {}).delivery || ""; }

  // ================================================================== purchase planning
  /**
   * For each product the open store orders still need, or that is below its min stock:
   *   needed     = remaining quantity on Pending / Partially Delivered store orders
   *   minStock   = the stock to keep once those orders are filled (an inactive product is not restocked: 0)
   *   shortage   = needed + minStock - stock   (products without a shortage are not listed)
   *   onOrder    = quantity still to arrive on Pending / Partially Received purchase orders
   *   toOrder    = shortage - onOrder (never below 0)  -> what to buy now
   *   orderShort = needed - stock - onOrder (never below 0): the part the store orders need on their own,
   *                which is what the Insufficient Stock flow orders (see deliveryPlan)
   * Rows are grouped by the vendor to buy from (the cheapest one that supplies the product); a group is
   * marked restock when part of it is for the min stock.
   * Each row's forOrders lists the store orders whose quantity is still not covered (see uncoveredOrders).
   */
  function planning() {
    var d = data();
    var need = {};
    d.storeOrders.forEach(function (so) {
      if (OPEN_ORDER.indexOf(so.status) < 0) return;
      so.lines.forEach(function (l) {
        var r = remaining(l);
        if (!r) return;
        var n = need[l.product] || (need[l.product] = { needed: 0, orders: [] });
        n.needed += r;
        if (n.orders.indexOf(so.no) < 0) n.orders.push(so.no);
      });
    });
    var onOrder = {};
    d.purchaseOrders.forEach(function (po) {
      if (OPEN_PO.indexOf(po.status) < 0) return;
      po.lines.forEach(function (l) {
        var r = poRemaining(l);
        if (!r) return;
        var o = onOrder[l.product] || (onOrder[l.product] = { qty: 0, pos: [] });
        o.qty += r;
        if (o.pos.indexOf(po.no) < 0) o.pos.push(po.no);
      });
    });
    var uncovered = uncoveredOrders();
    var rows = [];
    d.products.forEach(function (p) {
      var n = need[p.id] || { needed: 0, orders: [] };
      var min = p.status === ST.ACTIVE ? p.minStock || 0 : 0;
      var shortage = n.needed + min - p.stock;
      if (shortage <= 0) return; // stock covers the open orders and the min stock
      var o = onOrder[p.id] || { qty: 0, pos: [] };
      var offer = preferredVendor(p.id);
      rows.push({
        product: p, needed: n.needed, minStock: min, stock: p.stock, shortage: shortage, onOrder: o.qty, pos: o.pos,
        toOrder: Math.max(0, shortage - o.qty), orderShort: Math.max(0, n.needed - p.stock - o.qty), low: isLow(p),
        orders: n.orders, forOrders: uncovered[p.id] || [],
        vendor: offer ? vendor(offer.vendor) : null, price: offer ? offer.price : 0
      });
    });
    rows.sort(function (a, b) { return b.toOrder - a.toOrder || a.product.name.localeCompare(b.product.name); });
    var groups = {};
    rows.forEach(function (r) {
      if (!r.toOrder || !r.vendor) return;
      var g = groups[r.vendor.id] || (groups[r.vendor.id] = { vendor: r.vendor, rows: [], qty: 0, cost: 0, orders: [], restock: false });
      g.rows.push(r);
      g.qty += r.toOrder;
      g.cost = r2(g.cost + r.toOrder * r.price);
      if (r.toOrder > r.orderShort) g.restock = true;
      r.forOrders.forEach(function (no) { if (g.orders.indexOf(no) < 0) g.orders.push(no); });
    });
    return {
      rows: rows,
      toBuy: Object.keys(groups).map(function (k) { return groups[k]; }),
      covered: rows.filter(function (r) { return !r.toOrder; }),
      noVendor: rows.filter(function (r) { return r.toOrder && !r.vendor; })
    };
  }

  /**
   * For each product, the open store orders that stock and open purchase orders do not cover yet.
   * A purchase order raised for particular store orders is kept for those orders first; stock and all
   * other incoming quantities go to the oldest store orders first.
   */
  function uncoveredOrders() {
    var d = data();
    var open = d.storeOrders.filter(function (so) { return OPEN_ORDER.indexOf(so.status) >= 0; })
      .sort(function (a, b) { return a.date < b.date ? -1 : a.date > b.date ? 1 : a.no < b.no ? -1 : 1; });
    var left = {}; // left[orderNo][productId] = quantity still to deliver
    open.forEach(function (so) {
      var m = left[so.no] = {};
      so.lines.forEach(function (l) { m[l.product] = (m[l.product] || 0) + remaining(l); });
    });
    var pool = {}; // product -> quantity available to any order
    d.products.forEach(function (p) { pool[p.id] = p.stock; });
    d.purchaseOrders.forEach(function (po) {
      if (OPEN_PO.indexOf(po.status) < 0) return;
      po.lines.forEach(function (l) {
        var q = poRemaining(l);
        po.storeOrders.forEach(function (no) {
          var m = left[no];
          if (!m || !m[l.product] || !q) return;
          var take = Math.min(q, m[l.product]);
          m[l.product] -= take;
          q -= take;
        });
        pool[l.product] = (pool[l.product] || 0) + q;
      });
    });
    var out = {};
    open.forEach(function (so) {
      Object.keys(left[so.no]).forEach(function (pid) {
        var want = left[so.no][pid];
        var take = Math.min(want, pool[pid] || 0);
        pool[pid] = (pool[pid] || 0) - take;
        if (want > take) (out[pid] = out[pid] || []).push(so.no);
      });
    });
    return out;
  }

  /** Lines a vendor's new purchase order should contain, from the plan. */
  function planFor(vendorId) {
    var g = planning().toBuy.filter(function (x) { return x.vendor.id === vendorId; })[0];
    if (!g) return null;
    return {
      vendor: vendorId, storeOrders: g.orders, restock: g.restock,
      lines: g.rows.map(function (r) { return { product: r.product.id, qty: r.toOrder, price: r.price }; })
    };
  }

  /**
   * What delivering a store order would do right now, line by line:
   * deliver = min(remaining, stock); short = the rest; toOrder = the part of the shortage not already on order.
   */
  function deliveryPlan(no) {
    var so = storeOrder(no);
    var plan = planning();
    var budget = {}; // how much of each product the open store orders still need bought (min stock is left to Purchase Planning)
    plan.rows.forEach(function (r) { budget[r.product.id] = r.orderShort; });
    var lines = so.lines.filter(function (l) { return remaining(l) > 0; }).map(function (l) {
      var p = product(l.product);
      var rem = remaining(l);
      var deliver = Math.min(rem, p.stock);
      var short = rem - deliver;
      var toOrder = Math.min(short, budget[p.id] || 0);
      budget[p.id] = (budget[p.id] || 0) - toOrder;
      var offer = toOrder ? preferredVendor(p.id) : null;
      var row = plan.rows.filter(function (r) { return r.product.id === p.id; })[0];
      return {
        line: l, product: p, remaining: rem, available: p.stock, deliver: deliver, short: short, toOrder: offer ? toOrder : 0,
        vendor: offer ? vendor(offer.vendor) : null, price: offer ? offer.price : 0, noVendor: toOrder > 0 && !offer,
        covered: short > 0 && toOrder === 0, pos: row ? row.pos : []
      };
    });
    var vendors = [];
    lines.forEach(function (x) { if (x.toOrder && vendors.indexOf(x.vendor.id) < 0) vendors.push(x.vendor.id); });
    return {
      order: so, lines: lines,
      remaining: sum(lines, function (x) { return x.remaining; }),
      deliver: sum(lines, function (x) { return x.deliver; }),
      short: sum(lines, function (x) { return x.short; }),
      toOrder: sum(lines, function (x) { return x.toOrder; }),
      amount: r2(sum(lines, function (x) { return lineNet({ qty: x.deliver, price: x.line.price, disc: x.line.disc }); })),
      vendors: vendors,
      full: lines.every(function (x) { return x.short === 0; })
    };
  }

  /**
   * Deliver a store order: hand over everything in stock now, and order the shortage from vendors.
   * Returns { sale, purchaseOrders, order }.
   */
  function deliverStoreOrder(no, date) {
    var so = storeOrder(no);
    if (OPEN_ORDER.indexOf(so.status) < 0) fail("This order is already closed.");
    var plan = deliveryPlan(no);
    var when = date || today();
    var result = { sale: null, purchaseOrders: [], order: so };

    // 1. Deliver what is in stock: stock goes down, and a sale with its sales invoice is created.
    var sold = plan.lines.filter(function (x) { return x.deliver > 0; });
    if (sold.length) {
      // The sales invoice keeps the GST type of the day it is made (from the store's GSTIN).
      var s = { no: next("sale", "SL"), invoice: next("salesInvoice", "SINV"), date: when, store: so.store, type: "STORE_ORDER", ref: so.no, lines: [], discount: 0, taxType: docTaxType(so) };
      sold.forEach(function (x) {
        x.line.delivered += x.deliver;
        x.product.stock -= x.deliver;
        s.lines.push({ product: x.product.id, qty: x.deliver, price: x.line.price, disc: x.line.disc || 0, gst: x.product.gst, mrp: x.product.mrp }); // GST rate and MRP of the day
        addMovement(when, x.product.id, "OUT", x.deliver, s.no);
      });
      // The order's discount is shared out in proportion to what this delivery is worth.
      var orderSub = sum(so.lines, lineNet);
      s.discount = orderSub ? r2(so.discount * sum(s.lines, lineNet) / orderSub) : 0;
      data().sales.unshift(s);
      so.deliveredOn = when;
      result.sale = s;
    }

    // 2. Order the shortage: one purchase order per vendor.
    plan.vendors.forEach(function (vid) {
      var lines = plan.lines.filter(function (x) { return x.toOrder && x.vendor.id === vid; })
        .map(function (x) { return { product: x.product.id, qty: x.toOrder, price: x.price }; });
      result.purchaseOrders.push(createPurchaseOrder({
        vendor: vid, date: when, expected: addDays(when, 7), lines: lines,
        notes: "Shortage for store order " + so.no, storeOrders: [so.no]
      }));
    });

    so.status = soStatus(so);
    save();
    return result;
  }

  /** Open store orders whose remaining quantities are all in stock now. */
  function deliverableOrders() {
    return data().storeOrders.filter(function (so) {
      if (OPEN_ORDER.indexOf(so.status) < 0) return false;
      var need = {};
      so.lines.forEach(function (l) { need[l.product] = (need[l.product] || 0) + remaining(l); });
      return Object.keys(need).every(function (pid) { return need[pid] <= product(pid).stock; });
    }).map(function (so) { return so.no; });
  }

  // ================================================================== direct sales
  function createDirectSale(f) {
    if (!f.store) fail("Select a store.", "store_id");
    if (!f.date) fail("Select the sale date.", "sale_date");
    // Selling prices always come from the product master.
    var lines = cleanLines(f.lines, "selling price", function (p) { return p.price; }, true);
    var need = {};
    lines.forEach(function (l) { need[l.product] = (need[l.product] || 0) + l.qty; });
    Object.keys(need).forEach(function (pid) {
      var p = product(pid);
      if (need[pid] > p.stock) fail("Only " + p.stock + " of " + p.name + " in stock.");
    });
    var discount = cleanDiscount(f.discount, lines);
    lines.forEach(function (l) { var p = product(l.product); l.gst = p.gst; l.mrp = p.mrp; }); // GST rate and MRP of the day
    var s = { no: next("sale", "SL"), invoice: next("salesInvoice", "SINV"), date: f.date, store: f.store, type: "DIRECT", ref: null, lines: lines,
      discount: discount, taxType: taxTypeFor(store(f.store).gst) };
    lines.forEach(function (l) {
      product(l.product).stock -= l.qty;
      addMovement(f.date, l.product, "OUT", l.qty, s.no);
    });
    data().sales.unshift(s);
    save();
    return s;
  }

  // ================================================================== account
  function updateUser(f) {
    if (!f.name) fail("Enter the owner name.", "owner_name");
    if (!f.business) fail("Enter the business name.", "business_name");
    if (!f.email || f.email.indexOf("@") < 1) fail("Enter a valid email.", "email");
    if (!f.phone) fail("Enter the phone number.", "phone");
    checkGstin(f.gst, "gst_number");
    if (!f.address) fail("Enter the business address.", "address");
    var u = data().user;
    var b = data().business;
    if (f.address !== u.address) { b.address1 = f.address; b.address2 = ""; } // invoices print the new address
    u.name = f.name; u.business = f.business; u.email = f.email; u.phone = f.phone; u.gst = (f.gst || "").toUpperCase(); u.address = f.address;
    b.name = f.business; b.gst = u.gst;
    save();
    return u;
  }

  function changePassword(current, next1, next2) {
    var u = data().user;
    if (current !== u.password) fail("Current password is wrong.", "current_password");
    if (!next1 || next1.length < 6) fail("New password must have at least 6 characters.", "new_password");
    if (next1 !== next2) fail("New passwords do not match.", "confirm_password");
    u.password = next1;
    save();
  }

  function register(f) {
    if (!f.business) fail("Enter the business name.", "business");
    if (!f.name) fail("Enter the owner name.", "name");
    if (!f.email || f.email.indexOf("@") < 1) fail("Enter a valid email.", "email");
    if (!f.phone) fail("Enter the phone number.", "phone");
    if (!f.gst) fail("Enter the GSTIN.", "gstin");
    checkGstin(f.gst, "gstin");
    if (!f.password || f.password.length < 6) fail("Password must have at least 6 characters.", "password");
    if (f.password !== f.confirm) fail("Passwords do not match.", "confirm");
    var d = data();
    d.user = { name: f.name, business: f.business, email: f.email, phone: f.phone, gst: f.gst.toUpperCase(), address: d.user.address, password: f.password };
    d.business.name = f.business; d.business.gst = f.gst.toUpperCase();
    save();
    return d.user;
  }

  function checkLogin(email, password) {
    var u = data().user;
    if (!email) fail("Enter your email address.", "email");
    if (!password) fail("Enter your password.", "password");
    if (email.toLowerCase() !== u.email.toLowerCase() || password !== u.password) fail("Email or password is wrong.", "password");
    return u;
  }

  global.Store = {
    ST: ST, OPEN_ORDER: OPEN_ORDER, OPEN_PO: OPEN_PO, DEMO_PASSWORD: "demo1234",
    load: load, save: save, reset: reset, data: data, today: today, addDays: addDays, r2: r2, sum: sum,
    product: product, vendor: vendor, store: store, purchaseOrder: purchaseOrder, storeOrder: storeOrder,
    sale: sale, saleByInvoice: saleByInvoice, purchaseInvoice: purchaseInvoice,
    totals: totals, lineNet: lineNet, lineRate: lineRate, lineMrp: lineMrp, taxTypeFor: taxTypeFor, stateName: stateName, orderPrice: orderPrice,
    GST_RATES: GST_RATES, categories: categories, categoryGst: categoryGst, setCategoryGst: setCategoryGst,
    remaining: remaining, poRemaining: poRemaining, stockStatus: stockStatus, isLow: isLow, belowMin: belowMin,
    addProduct: addProduct, updateProduct: updateProduct, setProductStatus: setProductStatus, adjustStock: adjustStock,
    addVendor: addVendor, updateVendor: updateVendor, vendorProducts: vendorProducts, vendorProduct: vendorProduct,
    addVendorProduct: addVendorProduct, updateVendorProduct: updateVendorProduct, removeVendorProduct: removeVendorProduct,
    preferredVendor: preferredVendor,
    addStore: addStore, updateStore: updateStore,
    createPurchaseOrder: createPurchaseOrder, receivePurchaseOrder: receivePurchaseOrder, cancelPurchaseOrder: cancelPurchaseOrder,
    createStoreOrder: createStoreOrder, updateStoreOrder: updateStoreOrder, cancelStoreOrder: cancelStoreOrder,
    deliveryAddress: deliveryAddress, deliveryPlan: deliveryPlan, deliverStoreOrder: deliverStoreOrder, deliverableOrders: deliverableOrders,
    planning: planning, planFor: planFor,
    createDirectSale: createDirectSale,
    updateUser: updateUser, changePassword: changePassword, register: register, checkLogin: checkLogin
  };
})(typeof window !== "undefined" ? window : globalThis);
