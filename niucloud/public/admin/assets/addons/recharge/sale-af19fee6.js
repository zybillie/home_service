import n from "/admin/assets/shared/core-shared.js";
function s() {
  return n.get("shop_fenxiao/sale_config");
}
function t(e) {
  return n.put("shop_fenxiao/sale_config", e, { showErrorMessage: !0, showSuccessMessage: !0 });
}
function a() {
  return n.get("shop_fenxiao/sale_period_type");
}
function r() {
  return n.get("shop_fenxiao/sale_send_type");
}
function i(e) {
  return n.get("shop_fenxiao/sale", { params: e });
}
function f(e) {
  return n.post(`shop_fenxiao/sale_send/${e}`);
}
function u(e) {
  return n.get(`shop_fenxiao/sale/${e}`);
}
function g(e) {
  return n.get("shop_fenxiao/sale_member", { params: e });
}
export {
  a,
  r as b,
  i as c,
  f as d,
  u as e,
  g as f,
  s as g,
  t as s
};
