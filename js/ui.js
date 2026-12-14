/* WholesaleDesk — shared page helpers.
 *
 * Every page loads: data.js (starting data) -> store.js (data + business rules) -> ui.js (this file)
 * -> js/pages/<page>.js (the code for that one page, registered with WD.page()).
 *
 * This file holds what all pages share: number/date formatting, status badges, pop-ups (modals),
 * notices (toasts), form errors, pagination, the product-line editor used by the create forms,
 * and the start-up code (login check, sidebar user, "Reset demo data").
 */
(function () {
  "use strict";

  var S = window.Store;
  var WD = (window.WD = {});
  var pages = {};

  // ================================================================== formatting
  var MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

  /** 1234567 -> "12,34,567" (Indian digit grouping). */
  function group(digits) {
    if (digits.length <= 3) return digits;
    var last3 = digits.slice(-3);
    var rest = digits.slice(0, -3).replace(/\B(?=(\d{2})+(?!\d))/g, ",");
    return rest + "," + last3;
  }

  WD.money = function (x) {
    x = S.r2(Number(x) || 0);
    var parts = Math.abs(x).toFixed(2).split(".");
    return (x < 0 ? "−" : "") + "₹" + group(parts[0]) + "." + parts[1];
  };
  WD.num = function (x) {
    x = Math.round(Number(x) || 0);
    return (x < 0 ? "−" : "") + group(String(Math.abs(x)));
  };
  /** "2026-12-13" -> "13 Dec 2026". */
  WD.date = function (iso) {
    if (!iso) return "—";
    var p = iso.split("-");
    return p[2] + " " + MONTHS[Number(p[1]) - 1] + " " + p[0];
  };
  WD.months = MONTHS;
  WD.esc = function (s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  };

  var STATUS = {
    PENDING: ["Pending", "warning"], PARTIALLY_RECEIVED: ["Partially Received", "orange"], RECEIVED: ["Received", "success"],
    PARTIALLY_CLOSED: ["Partially Closed", "orange"], CANCELLED: ["Cancelled", "danger"], DELIVERED: ["Delivered", "success"],
    PARTIALLY_DELIVERED: ["Partially Delivered", "orange"], IN_STOCK: ["In Stock", "success"], LOW_STOCK: ["Low Stock", "warning"],
    OUT_OF_STOCK: ["Out of Stock", "danger"], ACTIVE: ["Active", "success"], INACTIVE: ["Inactive", "neutral"]
  };
  WD.statusLabel = function (code) { return (STATUS[code] || [code])[0]; };
  WD.badge = function (code, large) {
    var s = STATUS[code] || [code, "neutral"];
    return '<span class="badge badge-' + s[1] + (large ? " badge-lg" : "") + '">' + s[0] + "</span>";
  };
  WD.typeBadge = function (type) {
    return type === "DIRECT" ? '<span class="badge badge-neutral">Direct Sale</span>' : '<span class="badge badge-info">Store Order Sale</span>';
  };
  WD.typeLabel = function (type) { return type === "DIRECT" ? "Direct Sale" : "Store Order Sale"; };

  // ================================================================== links between pages
  WD.param = function (name) { return new URLSearchParams(location.search).get(name); };
  WD.url = function (page, id) { return page + (id ? "?id=" + encodeURIComponent(id) : ""); };
  /** Pending orders open on the details page; delivered or partly delivered ones on the delivery page. */
  WD.orderUrl = function (no) {
    var so = S.storeOrder(no);
    return WD.url(so && so.status === S.ST.PENDING ? "store-order-details.html" : "store-order-partial.html", no);
  };
  WD.a = function (href, text, cls) { return '<a class="' + (cls || "text-link") + '" href="' + href + '">' + WD.esc(text) + "</a>"; };
  WD.orderLink = function (no) { return WD.a(WD.orderUrl(no), no); };
  WD.poLink = function (no) { return WD.a(WD.url("purchase-order-details.html", no), no); };
  WD.saleLink = function (no) { return WD.a(WD.url("sale-details.html", no), no); };
  WD.invoiceLink = function (no) { return WD.a(WD.url("sales-invoice-details.html", no), no); };
  WD.pinvLink = function (no) { return WD.a(WD.url("purchase-invoice-details.html", no), no); };
  /** A sale's reference: the store order it delivered, or the sale itself for a direct sale. */
  WD.refLink = function (s) { return s.ref ? WD.orderLink(s.ref) : WD.saleLink(s.no); };

  // ================================================================== finding things on the page
  WD.$ = function (sel, root) { return (root || document).querySelector(sel); };
  WD.$$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };
  function text(el) { return (el.textContent || "").replace(/\s+/g, " ").trim(); }
  WD.text = text;

  /** The table whose header row contains a column with this exact title. */
  WD.table = function (headerText, root) {
    return WD.$$("table", root).filter(function (t) {
      return WD.$$("thead th", t).some(function (th) { return text(th) === headerText; });
    })[0] || null;
  };
  WD.tbody = function (headerText, root) { var t = WD.table(headerText, root); return t ? t.tBodies[0] : null; };
  /** The card (section.card) whose title is this text. */
  WD.card = function (title, root) {
    var h = WD.$$(".card-title", root).filter(function (x) { return text(x) === title; })[0];
    return h ? h.closest(".card") : null;
  };
  /** A link-styled button (a.btn / button) by its visible text. */
  WD.button = function (label, root) {
    return WD.$$("a.btn, button.btn", root).filter(function (b) { return text(b) === label; })[0] || null;
  };
  /** Set the number on a stat card found by its label. */
  WD.stat = function (label, value, root) {
    var l = WD.$$(".stat-label", root).filter(function (x) { return text(x) === label; })[0];
    if (l) l.closest(".stat-card").querySelector(".stat-value").textContent = value;
  };
  /** Set a summary-list value found by its label ("Subtotal", "Grand Total", ...). show = false hides the row. Rows holding an input keep it. */
  WD.summary = function (root, label, value, show) {
    var row = WD.$$(".summary-row", root).filter(function (r) { return text(r.querySelector(".label")).indexOf(label) === 0; })[0];
    if (!row) return;
    if (show !== undefined) row.hidden = !show;
    if (!row.querySelector("input")) row.querySelector(".value").textContent = value;
  };
  /**
   * Fill the money rows of a summary list from Store.totals(): Total Quantity, Subtotal, (Order) Discount, Taxable Amount,
   * CGST + SGST (same state) or IGST (another state; the unused rows hide), Grand Total, Total Benefit over MRP.
   * Rows not on the page are skipped.
   */
  WD.amountRows = function (root, t) {
    var igst = t.taxType === "IGST";
    WD.summary(root, "Total Quantity", WD.num(t.qty));
    WD.summary(root, "Subtotal", WD.money(t.sub));
    WD.summary(root, "Discount", WD.money(t.discount));
    WD.summary(root, "Order Discount", WD.money(t.discount));
    WD.summary(root, "Taxable Amount", WD.money(t.taxable));
    WD.summary(root, "CGST", WD.money(t.cgst), !igst);
    WD.summary(root, "SGST", WD.money(t.sgst), !igst);
    WD.summary(root, "IGST", WD.money(t.igst), igst);
    WD.summary(root, "Grand Total", WD.money(t.total));
    WD.summary(root, "Total Benefit over MRP", WD.money(t.benefit));
  };
  /** The GST rows of an invoice: [["CGST", ₹], ["SGST", ₹]] in the same state, [["IGST", ₹]] for another state. */
  WD.taxRows = function (t) {
    return t.taxType === "IGST" ? [["IGST", WD.money(t.igst)]] : [["CGST", WD.money(t.cgst)], ["SGST", WD.money(t.sgst)]];
  };
  /** A product discount % for tables: "5%", or "—" when there is none. */
  WD.disc = function (d) { return d ? S.r2(d) + "%" : "—"; };
  /** Replace a section's info columns (the grey-headed boxes at the top of detail pages). */
  WD.infoColumns = function (el, columns) {
    el.innerHTML = columns.map(function (c) {
      return '<div><p class="info-heading">' + c[0] + "</p>" + c[1].map(function (p) { return "<p>" + p + "</p>"; }).join("") + "</div>";
    }).join("");
  };
  WD.setTitle = function (titleHtml) {
    var h = WD.$(".page-title");
    if (h) h.innerHTML = titleHtml;
    var t = h ? text(h).replace(/\s*(Pending|Partially.*|Delivered|Received|Cancelled)$/, "") : "";
    if (t) document.title = t + " · WholesaleDesk";
  };
  WD.crumb = function (label) {
    var c = WD.$(".breadcrumb [aria-current]") || WD.$(".breadcrumb li:last-child");
    if (c) c.textContent = label;
  };

  WD.rows = function (tbody, rows, emptyText) {
    if (!tbody) return;
    if (!rows.length) {
      var cols = tbody.closest("table").querySelectorAll("thead th").length;
      tbody.innerHTML = '<tr class="empty-row"><td colspan="' + cols + '">' + (emptyText || "Nothing to show.") + "</td></tr>";
      return;
    }
    tbody.innerHTML = rows.map(function (cells) {
      if (typeof cells === "string") return cells;
      return "<tr>" + cells.join("") + "</tr>";
    }).join("");
  };
  WD.td = function (html, cls) { return "<td" + (cls ? ' class="' + cls + '"' : "") + ">" + html + "</td>"; };
  WD.tdr = function (html) { return WD.td(html, "text-right"); };
  WD.actions = function (links) {
    return '<td class="col-actions"><div class="row-actions">' + links.filter(Boolean).join("") + "</div></td>";
  };
  /** A row action link; href "#modal-id" opens that pop-up, data-id tells the page which record. */
  WD.act = function (label, href, kind, id) {
    return '<a class="link-btn' + (kind ? " " + kind : "") + '" href="' + href + '"' + (id != null ? ' data-id="' + WD.esc(id) + '"' : "") + ">" + label + "</a>";
  };

  WD.options = function (select, items, selected, placeholder) {
    select.innerHTML = (placeholder ? '<option value="">' + placeholder + "</option>" : "") + items.map(function (i) {
      return '<option value="' + WD.esc(i.value) + '"' + (String(i.value) === String(selected) ? " selected" : "") + ">" + WD.esc(i.label) + "</option>";
    }).join("");
  };
  WD.productLabel = function (p) { return p.name + " — " + p.sku; };

  // ================================================================== pop-ups (modals)
  // The CSS shows a .modal when the URL ends in #its-id. location.replace() opens it without adding browser history.
  WD.open = function (id) { location.replace("#" + id); };
  WD.close = function () { location.replace("#close"); };
  WD.modal = function (id) {
    var el = document.getElementById(id);
    return el ? { el: el, title: WD.$(".modal-title", el), body: WD.$(".modal-body", el), footer: WD.$(".modal-footer", el) } : null;
  };
  /** Create a pop-up if this page does not have one with this id yet. */
  WD.ensureModal = function (id, title, size) {
    if (!document.getElementById(id)) {
      var div = document.createElement("div");
      div.className = "modal";
      div.id = id;
      div.setAttribute("role", "dialog");
      div.setAttribute("aria-modal", "true");
      div.innerHTML = '<a href="#close" class="modal-overlay" aria-label="Close dialog" tabindex="-1"></a>' +
        '<div class="modal-dialog ' + (size || "") + '"><div class="modal-header"><div class="modal-header-text"><h2 class="modal-title">' + WD.esc(title) +
        '</h2></div><a href="#close" class="modal-close" aria-label="Close">' + WD.icon("x") + "</a></div>" +
        '<div class="modal-body"></div><div class="modal-footer"></div></div>';
      document.body.appendChild(div);
    }
    var m = WD.modal(id);
    m.title.textContent = title;
    return m;
  };
  /** A yes/no pop-up: confirm(id, title, messageHtml, buttonLabel, kind, onYes). */
  WD.confirm = function (id, title, message, label, kind, onYes) {
    var m = WD.ensureModal(id, title, "modal-sm");
    m.body.innerHTML = '<p class="fs-13">' + message + "</p>";
    m.footer.innerHTML = '<a class="btn btn-secondary" href="#close">Go Back</a><a class="btn btn-' + (kind || "primary") + '" href="#" data-confirm>' + label + "</a>";
    m.footer.querySelector("[data-confirm]").onclick = function (e) {
      e.preventDefault();
      WD.guard(function () { onYes(); }, m.body);
    };
    WD.open(id);
  };

  // ================================================================== notices and errors
  WD.toast = function (message, kind) {
    var box = WD.$(".toast-stack");
    if (!box) {
      box = document.createElement("div");
      box.className = "toast-stack";
      box.setAttribute("role", "status");
      document.body.appendChild(box);
    }
    var t = document.createElement("div");
    t.className = "toast" + (kind ? " toast-" + kind : "");
    t.innerHTML = message;
    box.appendChild(t);
    setTimeout(function () { t.classList.add("toast-hide"); }, 5200);
    setTimeout(function () { t.remove(); }, 5600);
  };
  /** Show a toast on the next page (used just before navigating away). */
  WD.toastNext = function (message) { try { sessionStorage.setItem("wd_toast", message); } catch (e) { /* ignore */ } };

  WD.clearErrors = function (root) {
    WD.$$(".is-invalid", root).forEach(function (el) { el.classList.remove("is-invalid"); });
    WD.$$(".form-error, .field-error", root).forEach(function (el) { el.remove(); });
  };
  /** Mark the field named in the error (if any) and show the message above the form. */
  WD.showError = function (root, err) {
    WD.clearErrors(root);
    var field = err.field && root ? root.querySelector('[name="' + err.field + '"]') : null;
    if (field) {
      field.classList.add("is-invalid");
      var hint = document.createElement("span");
      hint.className = "form-hint danger field-error";
      hint.textContent = err.message;
      (field.closest(".input-group") || field).insertAdjacentElement("afterend", hint);
      field.focus();
    } else if (root) {
      WD.notice(WD.esc(err.message), "danger", root).classList.add("form-error");
    } else {
      WD.toast(WD.esc(err.message), "error");
    }
  };
  /**
   * Show a message box at the top of root (a pop-up body, or the page: just under the page title).
   * kind: info | success | warning | danger. A page keeps one notice; a new one replaces it.
   */
  WD.notice = function (html, kind, root) {
    root = root || WD.$("main");
    var old = WD.$(":scope > .page-notice", root);
    if (old) old.remove();
    var box = document.createElement("div");
    box.className = "alert alert-" + kind + " alert-compact page-notice";
    box.setAttribute("role", kind === "danger" ? "alert" : "status");
    box.innerHTML = WD.icon(kind === "info" ? "info" : kind === "success" ? "check" : "alert") + '<div class="alert-body"><p>' + html + "</p></div>";
    var head = WD.$(":scope > .page-header", root);
    if (head) head.insertAdjacentElement("afterend", box);
    else root.insertBefore(box, root.firstChild);
    box.scrollIntoView({ block: "nearest" });
    return box;
  };
  /** Show a page notice on the next page (used just before navigating away). */
  WD.noticeNext = function (html, kind) { try { sessionStorage.setItem("wd_notice", JSON.stringify([html, kind])); } catch (e) { /* ignore */ } };

  /** Run an action; a validation error from store.js is shown in `root` instead of breaking the page. */
  WD.guard = function (fn, root) {
    try {
      if (root) WD.clearErrors(root);
      return fn();
    } catch (e) {
      if (e && e.message && !(e instanceof TypeError) && !(e instanceof ReferenceError)) { WD.showError(root, e); return null; }
      throw e;
    }
  };

  // ================================================================== forms
  /** Values of every named field inside root: {name: value}. */
  WD.values = function (root) {
    var out = {};
    WD.$$("[name]", root).forEach(function (el) {
      if (el.type === "checkbox") out[el.name] = el.checked;
      else if (el.type === "radio") { if (el.checked) out[el.name] = el.value; }
      else out[el.name] = (el.value || "").trim();
    });
    return out;
  };
  WD.fill = function (root, values) {
    Object.keys(values).forEach(function (k) {
      var el = root.querySelector('[name="' + k + '"]');
      if (!el) return;
      if (el.tagName === "SELECT") {
        var v = values[k] == null ? "" : String(values[k]);
        var opt = WD.$$("option", el).filter(function (o) { return o.value === v || o.textContent === v; })[0];
        el.selectedIndex = opt ? opt.index : 0;
      } else el.value = values[k] == null ? "" : values[k];
    });
  };
  /** The input or select of the form group whose label is this text (for fields that have no name). */
  WD.field = function (label, root) {
    var g = WD.$$(".form-group", root).filter(function (x) { var l = x.querySelector(".form-label"); return l && text(l) === label; })[0];
    return g ? g.querySelector("input, select, textarea") : null;
  };
  /** Report pages: Generate Report applies the filters; Export CSV downloads the rows; Export PDF and Print open the print window. */
  WD.reportButtons = function (root, apply, csvRows, filename) {
    WD.click(WD.button("Generate Report", root), apply);
    WD.click(WD.button("Export CSV", root), function () { WD.download(filename + ".csv", WD.csv(csvRows())); });
    WD.click(WD.button("Export PDF", root), function () {
      WD.toast('In the print window, choose <strong>Save as PDF</strong> as the destination.', "info");
      setTimeout(function () { window.print(); }, 50);
    });
    WD.click(WD.button("Print", root), function () { window.print(); });
  };
  /** Run fn when el is clicked (the link's own href is not followed). */
  WD.click = function (el, fn) {
    if (!el) return;
    el.addEventListener("click", function (e) { e.preventDefault(); fn(e); });
  };
  /** Selected text of a <select> (old static selects have no values, only text). */
  WD.selText = function (sel) { return sel && sel.selectedIndex >= 0 ? sel.options[sel.selectedIndex].text : ""; };
  /** Fill a <select> of stores/vendors whose options are plain names; returns the chosen id. */
  WD.selectRecords = function (select, list, selectedId, placeholder) {
    WD.options(select, list.map(function (r) { return { value: r.id, label: r.name }; }), selectedId, placeholder);
  };

  // ================================================================== lists: filters and pagination
  WD.inRange = function (iso, from, to) { return (!from || iso >= from) && (!to || iso <= to); };
  WD.matches = function (q, fields) {
    q = (q || "").toLowerCase();
    return !q || fields.some(function (f) { return String(f || "").toLowerCase().indexOf(q) >= 0; });
  };

  /**
   * A filtered, paginated table. opts:
   *   tbody, bar (the .pagination-bar), perPage, noun ("orders"),
   *   items(): array after filters, row(item): array of <td> strings (or a full <tr> string), empty: text
   * Returns { render(resetPage) }.
   */
  WD.list = function (opts) {
    var page = 1;
    function render(resetPage) {
      if (resetPage) page = 1;
      var items = opts.items();
      var per = opts.perPage || 10;
      var pagesCount = Math.max(1, Math.ceil(items.length / per));
      if (page > pagesCount) page = pagesCount;
      var shown = items.slice((page - 1) * per, page * per);
      WD.rows(opts.tbody, shown.map(opts.row), opts.empty);
      if (opts.bar) pager(opts.bar, items.length, page, per, opts.noun, function (p) { page = p; render(); });
    }
    return { render: render };
  };

  function pager(bar, total, page, per, noun, go) {
    var pagesCount = Math.max(1, Math.ceil(total / per));
    var from = total ? (page - 1) * per + 1 : 0;
    var to = Math.min(total, page * per);
    var links = [];
    function link(p, label, extra) {
      var dis = p < 1 || p > pagesCount;
      links.push('<a class="page-link' + (p === page && !extra ? " active" : "") + (dis ? " disabled" : "") + '" href="#" data-page="' + p + '"' +
        (extra ? ' aria-label="' + extra + '"' : "") + (p === page && !extra ? ' aria-current="page"' : "") + ">" + label + "</a>");
    }
    link(page - 1, "‹", "Previous page");
    for (var p = 1; p <= pagesCount; p++) {
      if (p === 1 || p === pagesCount || Math.abs(p - page) <= 1) link(p, String(p));
      else if (links[links.length - 1].indexOf("page-gap") < 0) links.push('<span class="page-gap">…</span>');
    }
    link(page + 1, "›", "Next page");
    bar.innerHTML = "<span>Showing <strong>" + from + "–" + to + "</strong> of <strong>" + WD.num(total) + "</strong> " + noun + "</span>" +
      '<nav class="pagination" aria-label="Pagination">' + links.join("") + "</nav>";
    WD.$$("[data-page]", bar).forEach(function (a) {
      a.onclick = function (e) {
        e.preventDefault();
        var p = Number(a.getAttribute("data-page"));
        if (p >= 1 && p <= pagesCount && p !== page) go(p);
      };
    });
  }

  /** Date-range presets used by the dashboard and reports. Returns [from, to] as ISO dates. */
  WD.range = function (name) {
    var t = new Date(S.today() + "T00:00:00");
    function iso(d) { return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); }
    function add(d, n) { var x = new Date(d); x.setDate(x.getDate() + n); return x; }
    var y = t.getFullYear(), m = t.getMonth();
    switch (name) {
      case "Today": return [iso(t), iso(t)];
      case "Yesterday": return [iso(add(t, -1)), iso(add(t, -1))];
      case "This Week": return [iso(add(t, -((t.getDay() + 6) % 7))), iso(t)];
      case "Last Month": return [iso(new Date(y, m - 1, 1)), iso(new Date(y, m, 0))];
      case "This Quarter": return [iso(new Date(y, Math.floor(m / 3) * 3, 1)), iso(t)];
      case "This Year": return [iso(new Date(y, 0, 1)), iso(t)];
      default: return [iso(new Date(y, m, 1)), iso(t)]; // This Month
    }
  };

  /** Save text as a file the browser downloads (used by "Export CSV"). */
  WD.download = function (filename, content, type) {
    var blob = new Blob([content], { type: type || "text/csv;charset=utf-8" });
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  };
  WD.csv = function (rows) {
    return "﻿" + rows.map(function (r) {
      return r.map(function (c) { c = String(c == null ? "" : c); return /[",\n]/.test(c) ? '"' + c.replace(/"/g, '""') + '"' : c; }).join(",");
    }).join("\r\n");
  };

  // ================================================================== product lines editor (create / edit forms)
  /**
   * Makes a products table editable: choose a product and type the quantity (and on purchase orders the price);
   * line totals, discounts and GST update as you type.
   * opts:
   *   tbody, addButton, summary (element holding the summary rows and the ₹ discount input),
   *   choices(): products that may be picked, extraCell(product): text for the stock column (leave out when there is none),
   *   price(productId): the price a newly picked product gets,
   *   priceEditable: true when the price can be typed (purchase orders); otherwise it shows as text (selling prices),
   *   discount: true for the product Discount (%) column (store orders and sales),
   *   party(): {store: id} or {vendor: id}, whose GST number decides CGST + SGST or IGST,
   *   check(product, qty): {cls, kind, hint} warning for a quantity, lines: starting lines [{product, qty, price, disc}]
   * Returns { lines(), discount(), set(lines), refresh() }.
   */
  WD.lineEditor = function (opts) {
    function copy(l) { return { product: l.product, qty: l.qty, price: l.price, disc: l.disc || 0 }; }
    function blank() { return { product: "", qty: 1, price: 0, disc: 0 }; }
    var state = (opts.lines || []).map(copy);
    if (!state.length) state.push(blank());
    var discountInput = opts.summary ? opts.summary.querySelector('[name="discount"]') : null;

    function num(v) { return Number(v) || 0; }
    function net(l) { return S.lineNet({ qty: num(l.qty), price: num(l.price), disc: num(l.disc) }); }

    function rowHtml(l, i) {
      var p = l.product ? S.product(l.product) : null;
      var opts2 = opts.choices().map(function (c) {
        return '<option value="' + c.id + '"' + (p && c.id === p.id ? " selected" : "") + ">" + WD.esc(WD.productLabel(c)) + "</option>";
      }).join("");
      var chk = p && opts.check ? opts.check(p, l.qty) : null;
      var price = opts.priceEditable
        ? '<td class="text-right"><span class="input-group price-input"><span class="input-addon">₹</span><input type="text" class="form-control form-control-sm" value="' +
          Number(l.price || 0).toFixed(2) + '" inputmode="decimal" aria-label="Price"></span></td>'
        : '<td class="text-right">' + (p ? WD.money(l.price) : "—") + "</td>";
      return '<tr data-i="' + i + '">' +
        '<td><select class="form-control form-control-sm product-select" aria-label="Product"><option value="">Select a product…</option>' + opts2 + "</select></td>" +
        (opts.extraCell ? '<td class="text-right" data-cell="extra">' + (p ? opts.extraCell(p) : "—") + "</td>" : "") +
        '<td class="text-right"><input type="number" class="form-control form-control-sm qty-input' + (chk ? " " + chk.cls : "") + '" value="' + l.qty + '" min="1" step="1" aria-label="Quantity">' +
        '<span class="form-hint nowrap' + (chk ? " " + chk.kind : "") + '" data-cell="hint">' + (chk ? chk.hint : "") + "</span></td>" +
        price +
        (opts.discount ? '<td class="text-right"><input type="number" class="form-control form-control-sm disc-input" value="' + l.disc +
          '" min="0" max="100" step="0.01" aria-label="Discount %"></td>' : "") +
        '<td class="text-right" data-cell="total">' + WD.money(net(l)) + "</td>" +
        '<td class="col-actions"><a class="icon-btn" href="#" title="Remove item" aria-label="Remove item" data-remove>' + WD.icon("trash") + "</a></td></tr>";
    }

    function draw() { opts.tbody.innerHTML = state.map(rowHtml).join(""); totals(); }

    function filled() { return state.filter(function (l) { return l.product; }); }

    function totals() {
      if (!opts.summary) return;
      var doc = opts.party ? opts.party() : {};
      doc.lines = filled().map(function (l) { return { product: l.product, qty: num(l.qty), price: num(l.price), disc: num(l.disc) }; });
      doc.discount = discountInput ? num(discountInput.value) : 0;
      WD.amountRows(opts.summary, S.totals(doc));
    }

    function updateRow(tr) {
      var l = state[Number(tr.getAttribute("data-i"))];
      var p = l.product ? S.product(l.product) : null;
      tr.querySelector('[data-cell="total"]').textContent = WD.money(net(l));
      var chk = p && opts.check ? opts.check(p, Number(l.qty) || 0) : null;
      var q = tr.querySelector(".qty-input");
      q.classList.remove("is-warning", "is-invalid");
      if (chk) q.classList.add(chk.cls);
      var h = tr.querySelector('[data-cell="hint"]');
      h.className = "form-hint nowrap" + (chk ? " " + chk.kind : "");
      h.textContent = chk ? chk.hint : "";
      totals();
    }

    opts.tbody.addEventListener("change", function (e) {
      if (!e.target.classList.contains("product-select")) return;
      var tr = e.target.closest("tr");
      var l = state[Number(tr.getAttribute("data-i"))];
      l.product = e.target.value ? Number(e.target.value) : "";
      l.price = l.product ? opts.price(l.product) : 0;
      draw();
    });
    opts.tbody.addEventListener("input", function (e) {
      var tr = e.target.closest("tr");
      if (!tr) return;
      var l = state[Number(tr.getAttribute("data-i"))];
      if (e.target.classList.contains("qty-input")) l.qty = e.target.value === "" ? "" : Number(e.target.value);
      else if (e.target.classList.contains("disc-input")) l.disc = e.target.value === "" ? "" : Number(e.target.value);
      else if (opts.priceEditable && e.target.closest(".price-input")) l.price = Number(e.target.value) || 0;
      else return;
      updateRow(tr);
    });
    opts.tbody.addEventListener("click", function (e) {
      var rm = e.target.closest("[data-remove]");
      if (!rm) return;
      e.preventDefault();
      state.splice(Number(rm.closest("tr").getAttribute("data-i")), 1);
      if (!state.length) state.push(blank());
      draw();
    });
    if (opts.addButton) {
      opts.addButton.addEventListener("click", function (e) {
        e.preventDefault();
        state.push(blank());
        draw();
        var sels = opts.tbody.querySelectorAll(".product-select");
        sels[sels.length - 1].focus();
      });
    }
    if (discountInput) discountInput.addEventListener("input", totals);

    draw();
    return {
      lines: function () { return filled().map(copy); },
      discount: function () { return discountInput ? discountInput.value : 0; },
      set: function (lines) { state = lines.length ? lines.map(copy) : [blank()]; draw(); },
      refresh: draw
    };
  };

  /** Keep the store details strip (Owner, Phone, ...) and the delivery address in step with the chosen store. */
  WD.storeStrip = function (select, addressBox) {
    function show() {
      var s = S.store(select.value);
      var values = { Owner: s ? WD.esc(s.owner) : "—", Phone: s ? WD.esc(s.phone) : "—", Email: s ? WD.esc(s.email) : "—",
        GST: s && s.gst ? '<span class="mono">' + WD.esc(s.gst) + "</span>" : "—", "Billing Address": s ? WD.esc(s.billing) : "—" };
      WD.$$(".store-strip-item").forEach(function (item) {
        var label = text(item.querySelector("span"));
        if (label in values) item.querySelector("strong").innerHTML = values[label];
      });
      if (addressBox) addressBox.value = s ? s.delivery : "";
    }
    select.addEventListener("change", show);
    show();
  };

  /** Line check for store orders: warn (without blocking) when the quantity is more than the stock on hand. */
  WD.stockCheck = function (p, qty) {
    return qty > p.stock ? { cls: "is-warning", kind: "warning", hint: "Exceeds available stock" } : null;
  };

  // ================================================================== delivering a store order (used by 3 pages)
  /**
   * Deliver a store order.
   *  - Everything in stock: deliver straight away.
   *  - Something short: show the Insufficient Stock pop-up first. It lists what is delivered now and what is
   *    ordered from which vendor; "Confirm Delivery" (or "Order from Vendor" when nothing is in stock) does both.
   * done(result, messageHtml) runs after the delivery so the page can show the result its own way.
   */
  WD.deliverOrder = function (no, done) {
    var plan = S.deliveryPlan(no);
    if (plan.full) { finish(); return; }
    if (!plan.deliver && !plan.toOrder) {
      var missing = plan.lines.filter(function (x) { return x.noVendor; }).map(function (x) { return x.product.name; });
      if (missing.length) WD.toast("No vendor supplies " + WD.esc(missing.join(", ")) + ". Add it to a vendor first, then deliver again.", "error");
      else WD.toast("Nothing can be delivered yet: no remaining product is in stock, and the shortage is already on order (" + poList(plan.lines) + ").", "info");
      return;
    }
    var m = WD.ensureModal(document.getElementById("no-stock") ? "no-stock" : "insufficient-stock", "Insufficient Stock", "modal-xl");
    var first = plan.order.status === S.ST.PENDING;
    var covered = poList(plan.lines.filter(function (x) { return x.covered || (x.toOrder && x.toOrder < x.short); }));
    var noVendor = plan.lines.filter(function (x) { return x.noVendor; }).map(function (x) { return WD.esc(x.product.name); });
    var after = WD.statusLabel(plan.deliver ? S.ST.PARTIALLY_DELIVERED : plan.order.status);
    var msg = plan.deliver
      ? "Some products have insufficient stock. Available quantities will be delivered now"
      : "No remaining product in this order is in stock, so nothing is delivered now";
    if (plan.toOrder) msg += " and the shortage will be ordered from the vendor (" + plan.vendors.length + " purchase order" + (plan.vendors.length > 1 ? "s" : "") + ")";
    msg += ".";
    if (covered) msg += " Already on order: " + covered + ".";
    if (noVendor.length) msg += " No vendor supplies " + noVendor.join(", ") + ", so it is not ordered.";
    msg += " Status " + (plan.deliver && first ? "changes to" : "stays") + " <strong>" + after + "</strong>.";

    m.body.innerHTML = WD.alert("warning", msg) +
      '<div class="table-wrap bordered"><table class="table table-compact"><thead><tr><th>Product Name</th><th class="text-right">' +
      (first ? "Ordered" : "Remaining") + ' Quantity</th><th class="text-right">Available Quantity</th><th class="text-right">Deliverable Quantity</th>' +
      '<th class="text-right">Shortage Quantity</th><th>Order From Vendor</th></tr></thead><tbody>' +
      plan.lines.map(function (x) {
        var vendorCell = "—";
        if (x.noVendor) vendorCell = '<span class="stock-short">No vendor</span>';
        else if (x.toOrder && x.toOrder < x.short) vendorCell = WD.esc(x.vendor.name) + " (" + WD.num(x.toOrder) + ")";
        else if (x.toOrder) vendorCell = WD.esc(x.vendor.name);
        else if (x.covered) vendorCell = "On order: " + x.pos.map(WD.poLink).join(", ");
        var short = function (n, bad) { return bad ? '<span class="stock-short">' + WD.num(n) + "</span>" : WD.num(n); };
        return "<tr><td>" + WD.esc(x.product.name) + '</td><td class="text-right">' + WD.num(x.remaining) + '</td><td class="text-right">' +
          short(x.available, x.available < x.remaining) + '</td><td class="text-right">' + WD.num(x.deliver) + '</td><td class="text-right">' +
          short(x.short, x.short > 0) + "</td><td>" + vendorCell + "</td></tr>";
      }).join("") + "</tbody></table></div>" +
      '<div><p class="section-label">Delivery Summary</p><div class="summary-tiles">' +
      tile("Total " + (first ? "Ordered" : "Remaining") + " Quantity", WD.num(plan.remaining)) + tile("Deliverable Quantity", WD.num(plan.deliver)) +
      tile("Vendor Order Quantity", WD.num(plan.toOrder)) + tile("Deliverable Amount", WD.money(plan.amount)) + "</div></div>";
    m.footer.innerHTML = '<a class="btn btn-secondary" href="#close">Go Back</a><a class="btn btn-primary" href="#" data-confirm>' +
      (plan.deliver ? "Confirm Delivery" : "Order from Vendor") + "</a>";
    WD.click(m.footer.querySelector("[data-confirm]"), finish);
    WD.open(m.el.id);

    function finish() {
      var res = WD.guard(function () { return S.deliverStoreOrder(no); }, m ? m.body : null);
      if (!res) return;
      if (m) WD.close();
      done(res, WD.deliveryMessage(res));
    }
  };
  function tile(label, value) { return '<div class="summary-tile"><span>' + label + "</span><strong>" + value + "</strong></div>"; }
  function poList(lines) {
    var pos = [];
    lines.forEach(function (x) { x.pos.forEach(function (p) { if (pos.indexOf(p) < 0) pos.push(p); }); });
    return pos.map(WD.poLink).join(", ");
  }
  /** One sentence per thing a delivery did: units delivered + invoice, purchase orders raised, new status. */
  WD.deliveryMessage = function (res) {
    var parts = [];
    if (res.sale) {
      parts.push("Delivered " + WD.num(S.sum(res.sale.lines, function (l) { return l.qty; })) + " units of " + res.order.no +
        " and deducted them from inventory. Sales invoice " + WD.invoiceLink(res.sale.invoice) + " created.");
    }
    if (res.purchaseOrders.length) {
      parts.push("Shortage ordered from vendors: " + res.purchaseOrders.map(function (po) {
        return WD.poLink(po.no) + " (" + WD.esc(S.vendor(po.vendor).name) + ")";
      }).join(", ") + ".");
    }
    parts.push("Order status: <strong>" + WD.statusLabel(res.order.status) + "</strong>.");
    var low = res.sale ? S.belowMin(res.sale.lines.map(function (l) { return l.product; })) : [];
    if (low.length) parts.push(WD.lowStockNote(low));
    return parts.join(" ");
  };
  /** Warning after stock went down: "Below min stock: Turmeric Powder (8 in stock, min 50). See Purchase Planning." */
  WD.lowStockNote = function (products) {
    return "Below min stock: " + products.map(function (p) {
      return "<strong>" + WD.esc(p.name) + "</strong> (" + WD.num(p.stock) + " in stock, min " + WD.num(p.minStock) + ")";
    }).join(", ") + ". See " + WD.a("purchase-planning.html", "Purchase Planning") + ".";
  };
  /** What a planned purchase order is for: "store orders SO-1, SO-2", "min stock", or both. */
  WD.planReason = function (orders, restock, format) {
    var parts = [];
    if (orders.length) parts.push("store orders " + orders.map(format || String).join(", "));
    if (restock) parts.push("min stock");
    return parts.join(" and ");
  };

  // ================================================================== charts (bar charts drawn with the page's own CSS)
  /** Short rupee label for chart axes and tips: ₹12.5 L, ₹40K, ₹900. */
  WD.short = function (x) {
    if (x >= 1e5) return "₹" + S.r2(x / 1e5) + " L";
    if (x >= 1e3) return "₹" + Math.round(x / 100) / 10 + "K";
    return "₹" + Math.round(x);
  };
  function niceMax(v) {
    if (!(v > 0)) return 4;
    var step = v / 4;
    var p = Math.pow(10, Math.floor(Math.log(step) / Math.LN10));
    var nice = [1, 2, 2.5, 5, 10].map(function (m) { return m * p; }).filter(function (s) { return s >= step; })[0];
    return nice * 4;
  }
  /**
   * Fill a .vchart. cols: [{label, tip, values: [n] or [n, n2]}] — two values draw grouped bars (second uses .s2).
   */
  WD.vchart = function (el, cols, ariaLabel) {
    var max = niceMax(Math.max.apply(null, cols.map(function (c) { return Math.max.apply(null, c.values); }).concat([0])));
    var y = [0, 1, 2, 3, 4].map(function (i) { return '<span style="bottom:' + i * 25 + '%">' + (i ? WD.short(max * i / 4) : "₹0") + "</span>"; }).join("");
    var plot = cols.map(function (c, i) {
      var edge = i === 0 ? " edge-left" : i === cols.length - 1 ? " edge-right" : "";
      return '<div class="vchart-col' + (c.values.length > 1 ? " grouped" : "") + edge + '" data-tip="' + WD.esc(c.tip) + '" tabindex="0">' +
        c.values.map(function (v, k) { return '<span class="vbar' + (k ? " s2" : "") + '" style="height:' + (v / max * 100).toFixed(1) + '%"></span>'; }).join("") + "</div>";
    }).join("");
    el.innerHTML = '<div class="vchart-y" aria-hidden="true">' + y + '</div><div class="vchart-main"><div class="vchart-plot">' + plot +
      '</div><div class="vchart-x" aria-hidden="true">' + cols.map(function (c) { return "<span>" + c.label + "</span>"; }).join("") + "</div></div>";
    if (ariaLabel) el.setAttribute("aria-label", ariaLabel);
  };
  /** Fill a .hbar-list. items: [{label, value, display}] largest first. */
  WD.hbars = function (el, items, emptyText) {
    if (!items.length) { el.innerHTML = '<p class="text-subtle fs-13">' + (emptyText || "No sales in this period.") + "</p>"; return; }
    var max = items[0].value || 1;
    el.innerHTML = items.map(function (i) {
      return '<div class="hbar-item"><span class="hbar-label">' + WD.esc(i.label) + '</span><div class="hbar-track"><div class="hbar-fill" style="width:' +
        (i.value / max * 100).toFixed(1) + '%"></div></div><span class="hbar-value">' + i.display + "</span></div>";
    }).join("");
  };

  // ================================================================== invoice documents
  /** The wholesaler's name and address at the top of an invoice. */
  WD.docBrand = function () {
    var b = S.data().business;
    WD.$(".doc-brand h2").textContent = b.name;
    WD.$(".doc-brand p").innerHTML = WD.address(b) + "<br>Phone " + WD.esc(b.phone) + " · " + WD.esc(b.email) +
      "<br>GSTIN: <strong>" + WD.esc(b.gst) + "</strong>";
  };
  WD.address = function (b) { return [b.address1, b.address2].filter(Boolean).map(WD.esc).join("<br>"); };
  WD.docMeta = function (rows) {
    WD.$(".doc-meta").innerHTML = rows.map(function (r) { return "<tr><td>" + r[0] + "</td><td>" + r[1] + "</td></tr>"; }).join("");
  };
  WD.docTotals = function (rows) {
    WD.$(".doc-totals").innerHTML = rows.map(function (r) {
      return "<tr" + (r[0] === "Grand Total" ? ' class="grand"' : "") + "><td>" + r[0] + "</td><td>" + r[1] + "</td></tr>";
    }).join("");
  };
  /** Print opens the print window; Download PDF does the same (pick "Save as PDF" as the printer). */
  WD.printButtons = function () {
    WD.$$(".page-actions .btn").forEach(function (b) {
      WD.click(b, function () {
        if (/PDF/.test(text(b))) WD.toast('In the print window, choose <strong>Save as PDF</strong> as the destination.', "info");
        setTimeout(function () { window.print(); }, 50);
      });
    });
  };

  // ================================================================== amount in words (Indian system)
  var ONES = ["", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten", "Eleven", "Twelve", "Thirteen",
    "Fourteen", "Fifteen", "Sixteen", "Seventeen", "Eighteen", "Nineteen"];
  var TENS = ["", "", "Twenty", "Thirty", "Forty", "Fifty", "Sixty", "Seventy", "Eighty", "Ninety"];
  function two(n) { return n < 20 ? ONES[n] : TENS[Math.floor(n / 10)] + (n % 10 ? "-" + ONES[n % 10] : ""); }
  function three(n) {
    var h = Math.floor(n / 100), r = n % 100;
    return (h ? ONES[h] + " Hundred" + (r ? " " : "") : "") + (r ? two(r) : "");
  }
  function words(n) {
    if (!n) return "Zero";
    var parts = [];
    var crore = Math.floor(n / 1e7); n %= 1e7;
    var lakh = Math.floor(n / 1e5); n %= 1e5;
    var thousand = Math.floor(n / 1000); n %= 1000;
    if (crore) parts.push(words(crore) + " Crore");
    if (lakh) parts.push(two(lakh) + " Lakh");
    if (thousand) parts.push(two(thousand) + " Thousand");
    if (n) parts.push(three(n));
    return parts.join(" ");
  }
  WD.amountWords = function (x) {
    x = S.r2(x);
    var rupees = Math.floor(x), paise = Math.round((x - rupees) * 100);
    return "Indian Rupees " + words(rupees) + (paise ? " and " + two(paise) + " Paise" : "") + " Only";
  };

  // ================================================================== icons used in HTML built by JS
  var ICONS = {
    x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
    trash: '<path d="M3 6h18"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>',
    alert: '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
    info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',
    check: '<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><path d="m9 11 3 3L22 4"/>',
    plus: '<path d="M12 5v14"/><path d="M5 12h14"/>',
    reset: '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>'
  };
  WD.icon = function (name) {
    return '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + ICONS[name] + "</svg>";
  };
  WD.alert = function (kind, html) {
    return '<div class="alert alert-' + kind + ' alert-compact" role="note">' + WD.icon(kind === "info" ? "info" : kind === "success" ? "check" : "alert") +
      '<div class="alert-body"><p>' + html + "</p></div></div>";
  };

  // ================================================================== login session
  var SESSION = "wd_session";
  WD.signIn = function (remember) {
    try {
      (remember ? localStorage : sessionStorage).setItem(SESSION, "1");
    } catch (e) { /* ignore */ }
  };
  WD.signOut = function () {
    try { localStorage.removeItem(SESSION); sessionStorage.removeItem(SESSION); } catch (e) { /* ignore */ }
  };
  WD.signedIn = function () {
    try { return localStorage.getItem(SESSION) === "1" || sessionStorage.getItem(SESSION) === "1"; } catch (e) { return true; }
  };

  // ================================================================== start-up
  /** Register the code for one page: WD.page("products", function () { ... }). */
  WD.page = function (name, fn) { pages[name] = fn; };

  WD.refreshShell = function () { shell(); };

  function shell() {
    var d = S.data();
    // Sidebar: the signed-in user and business.
    var card = WD.$(".user-card");
    if (card) {
      var initials = d.user.name.split(/\s+/).map(function (w) { return w[0]; }).join("").slice(0, 2).toUpperCase();
      WD.$(".avatar", card).textContent = initials;
      WD.$(".user-meta strong", card).textContent = d.user.name;
      WD.$(".user-meta span", card).textContent = d.user.business;
    }
    WD.$$(".brand-tag").forEach(function (el) { el.textContent = d.user.business; });
    // Logout ends the session.
    WD.$$(".sidebar-logout").forEach(function (a) {
      a.addEventListener("click", function () { WD.signOut(); });
    });
    // "Reset demo data" puts every product, order and invoice back to the starting state.
    var footer = WD.$(".sidebar-footer");
    if (footer && !WD.$("[data-reset]", footer)) {
      var r = document.createElement("a");
      r.className = "sidebar-logout sidebar-reset";
      r.href = "#";
      r.setAttribute("data-reset", "");
      r.innerHTML = WD.icon("reset") + "Reset demo data";
      footer.appendChild(r);
      r.addEventListener("click", function (e) {
        e.preventDefault();
        WD.confirm("reset-demo", "Reset Demo Data", "Put all products, orders, invoices and stock back to the starting demo data? Your changes will be lost.",
          "Reset Data", "danger", function () { S.reset(); WD.toastNext("Demo data reset."); location.replace(location.pathname + location.search); });
      });
    }
  }

  function boot() {
    S.load();
    var name = (location.pathname.split("/").pop() || "index.html").replace(/\.html$/, "") || "index";
    var publicPage = name === "index" || name === "register";
    if (!publicPage && !WD.signedIn()) {
      location.replace((location.pathname.indexOf("/pages/") >= 0 ? "../" : "") + "index.html");
      return;
    }
    // Links to pop-ups (#id) and "#close" replace the URL instead of adding history entries.
    document.addEventListener("click", function (e) {
      var a = e.target.closest('a[href^="#"]');
      if (!a || e.defaultPrevented) return;
      var id = a.getAttribute("href").slice(1);
      if (id === "close" || (id && document.getElementById(id) && document.getElementById(id).classList.contains("modal"))) {
        e.preventDefault();
        location.replace("#" + id);
      }
    });
    // Placeholder options ("Select category", "All Stores") mean "nothing chosen".
    WD.$$("select option:first-child").forEach(function (o) {
      if (!o.hasAttribute("value") && /^(Select|All) /.test(o.textContent.trim())) o.value = "";
    });
    if (!publicPage) shell();
    if (location.hash && location.hash !== "#close") location.replace("#close"); // never reopen a pop-up on load
    if (pages[name]) pages[name]();
    try {
      var msg = sessionStorage.getItem("wd_toast");
      if (msg) { sessionStorage.removeItem("wd_toast"); WD.toast(msg, "success"); }
      var note = sessionStorage.getItem("wd_notice");
      if (note) { sessionStorage.removeItem("wd_notice"); note = JSON.parse(note); WD.notice(note[0], note[1]); }
    } catch (e) { /* ignore */ }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
