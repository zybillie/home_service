import s from "/admin/assets/shared/core-shared.js";
function r(e) {
  return s.get("home_service/goods", { params: e });
}
function t(e) {
  return s.get("home_service/goods/select", { params: e });
}
function u(e) {
  return s.get("home_service/card/select", { params: e });
}
function i(e) {
  return s.post("home_service/goods", e, { showErrorMessage: !0, showSuccessMessage: !0 });
}
function c(e) {
  return s.put(`home_service/goods/${e.goods_id}`, e, { showErrorMessage: !0, showSuccessMessage: !0 });
}
function n(e) {
  return s.get("home_service/goods/init", { params: e });
}
function g(e) {
  return s.put("home_service/goods/status", e, {
    showErrorMessage: !0,
    showSuccessMessage: !0
  });
}
function a(e) {
  return s.put(`home_service/goods/sort/${e.goods_id}`, e, {
    showErrorMessage: !0,
    showSuccessMessage: !0
  });
}
function d(e) {
  return s.delete("home_service/goods/delete", { params: e, showErrorMessage: !0, showSuccessMessage: !0 });
}
function h(e) {
  return s.put(`home_service/goods/copy/${e.goods_id}`, e, { showSuccessMessage: !0 });
}
function _(e) {
  return s.get("home_service/goods/sku", { params: e });
}
function f(e) {
  return s.put("home_service/goods/member_price", e, { showSuccessMessage: !0 });
}
function l() {
  return s.get("home_service/category/tree");
}
function m(e) {
  return s.get("home_service/goods/selectgoodssku", { params: e });
}
function p(e) {
  return s.get("home_service/card/selectcardsku", { params: e });
}
function v(e) {
  return s.get("home_service/category", { params: e });
}
function S() {
  return s.get("home_service/goods/coupon/type");
}
function w() {
  return s.get("home_service/goods/guarantee");
}
function M() {
  return s.get("home_service/special_require");
}
function G(e) {
  return s.post("home_service/special_require", e, { showErrorMessage: !0, showSuccessMessage: !0 });
}
function q(e) {
  return s.put(`home_service/special_require/${e.id}`, e, { showErrorMessage: !0, showSuccessMessage: !0 });
}
function E(e) {
  return s.delete(`home_service/special_require/${e.id}`, e, { showErrorMessage: !0, showSuccessMessage: !0 });
}
function L(e) {
  return s.get("home_service/special_require/list", { params: e });
}
function y(e) {
  return s.put("home_service/special_require/sort", e, { showErrorMessage: !0, showSuccessMessage: !0 });
}
export {
  t as a,
  m as b,
  w as c,
  v as d,
  S as e,
  u as f,
  l as g,
  p as h,
  L as i,
  f as j,
  _ as k,
  q as l,
  G as m,
  n,
  c as o,
  i as p,
  a as q,
  g as r,
  d as s,
  r as t,
  h as u,
  y as v,
  M as w,
  E as x
};
