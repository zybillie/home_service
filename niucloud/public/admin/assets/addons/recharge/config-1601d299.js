import e from "/admin/assets/shared/core-shared.js";
function s() {
  return e.get("shop_fenxiao/config/fenxiao");
}
function t(o) {
  return e.put("shop_fenxiao/config/fenxiao", o, { showErrorMessage: !0, showSuccessMessage: !0 });
}
function r() {
  return e.get("shop_fenxiao/config/fenxiao_poster");
}
function i(o) {
  return e.put("shop_fenxiao/config/fenxiao_poster", o, {
    showErrorMessage: !0,
    showSuccessMessage: !0
  });
}
export {
  r as a,
  i as b,
  s as g,
  t as s
};
