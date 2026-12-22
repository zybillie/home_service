import s from "/admin/assets/shared/core-shared.js";
function t(o) {
  return s.get("o2o/goods", { params: o });
}
function r(o) {
  return s.get("o2o/goods/select", { params: o });
}
function u() {
  return s.get("o2o/goods/list");
}
function d(o) {
  return s.post("o2o/goods", o, { showErrorMessage: !0, showSuccessMessage: !0 });
}
function g(o) {
  return s.put(`o2o/goods/${o.goods_id}`, o, { showErrorMessage: !0, showSuccessMessage: !0 });
}
function n(o) {
  return s.get("o2o/goods/init", { params: o });
}
function c(o) {
  return s.put(`o2o/goods/status/${o.goods_id}`, o, {
    showErrorMessage: !0,
    showSuccessMessage: !0
  });
}
function i(o) {
  return s.put(`o2o/goods/sort/${o.goods_id}`, o, {
    showErrorMessage: !0,
    showSuccessMessage: !0
  });
}
function a(o) {
  return s.delete(`o2o/goods/${o}`, { showErrorMessage: !0, showSuccessMessage: !0 });
}
function f(o) {
  return s.put(`o2o/goods/copy/${o.goods_id}`, o, { showSuccessMessage: !0 });
}
function h(o) {
  return s.get("o2o/goods/sku", { params: o });
}
function M(o) {
  return s.put("o2o/goods/member_price", o, { showSuccessMessage: !0 });
}
export {
  n as a,
  d as b,
  i as c,
  t as d,
  g as e,
  f,
  r as g,
  a as h,
  c as i,
  M as j,
  h as k,
  u as l
};
