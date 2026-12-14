/* Login: checks the email and password saved for this demo (see Register and Profile). */
WD.page("index", function () {
  var S = Store, $ = WD.$;
  var form = $(".auth-form");
  var inputs = WD.$$("input.form-control", form);
  inputs[0].name = "email";
  inputs[1].name = "password";
  var remember = $('input[type="checkbox"]', form);
  var u = S.data().user;
  if (u.password === S.DEMO_PASSWORD) {
    form.insertAdjacentHTML("afterbegin", WD.alert("info", "Demo login: <strong>" + WD.esc(u.email) + "</strong> / <strong>" + S.DEMO_PASSWORD + "</strong>"));
  }

  function login(e) {
    e.preventDefault();
    WD.guard(function () {
      S.checkLogin(inputs[0].value.trim(), inputs[1].value);
      WD.signIn(remember.checked);
      location.href = "pages/dashboard.html";
    }, form);
  }
  WD.click(WD.button("Login", form), login);
  // Enter in any field submits (the form has no submit button, so the browser would not do it).
  form.addEventListener("keydown", function (e) { if (e.key === "Enter" && e.target.tagName === "INPUT" && e.target.type !== "checkbox") login(e); });
  form.addEventListener("submit", login);
});
