/* Register: creates the account for this demo (replaces the demo owner's details) and logs in. */
WD.page("register", function () {
  var S = Store, $ = WD.$;
  var form = $(".auth-form");
  var names = ["business", "name", "email", "phone", "gstin", "password", "confirm"];
  WD.$$("input.form-control", form).forEach(function (input, i) { input.name = names[i]; });

  function register(e) {
    e.preventDefault();
    WD.guard(function () {
      var f = WD.values(form);
      S.register({ business: f.business, name: f.name, email: f.email, phone: f.phone, gst: f.gstin, password: f.password, confirm: f.confirm });
      WD.signIn(false);
      WD.toastNext("Welcome, " + WD.esc(f.name) + ". Your account is ready.");
      location.href = "dashboard.html";
    }, form);
  }
  WD.click(WD.button("Register", form), register);
  // Enter in any field submits (the form has no submit button, so the browser would not do it).
  form.addEventListener("keydown", function (e) { if (e.key === "Enter" && e.target.tagName === "INPUT" && e.target.type !== "checkbox") register(e); });
  form.addEventListener("submit", register);
});
