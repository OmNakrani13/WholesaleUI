/* Profile: the owner's and business details (used on invoices and in the sidebar) and the login password. */
WD.page("profile", function () {
  var S = Store, $ = WD.$;
  var info = WD.card("Profile Information"), pass = WD.card("Change Password");
  var u = S.data().user;
  WD.fill(info, { owner_name: u.name, business_name: u.business, email: u.email, phone: u.phone, gst_number: u.gst, address: u.address });

  WD.click(WD.button("Save Changes", info), function () {
    var body = $(".card-body", info);
    WD.guard(function () {
      var f = WD.values(info);
      S.updateUser({ name: f.owner_name, business: f.business_name, email: f.email, phone: f.phone, gst: f.gst_number, address: f.address });
      WD.refreshShell();
      WD.toast("Profile saved.", "success");
    }, body);
  });
  WD.click(WD.button("Update Password", pass), function () {
    var body = $(".card-body", pass);
    WD.guard(function () {
      var f = WD.values(pass);
      S.changePassword(f.current_password, f.new_password, f.confirm_password);
      WD.fill(pass, { current_password: "", new_password: "", confirm_password: "" });
      WD.toast("Password updated. Use the new password next time you log in.", "success");
    }, body);
  });
});
