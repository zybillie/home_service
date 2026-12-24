import r from "/admin/assets/shared/core-shared.js";
function o(e) {
  return r.get("home_service/category/list", { params: e });
}
function s() {
  return r.get("home_service/category/tree");
}
function g(e) {
  return r.get(`home_service/category/${e}`);
}
function c(e) {
  return r.post("home_service/category", e, { showErrorMessage: !0, showSuccessMessage: !0 });
}
function a(e) {
  return r.put(`home_service/category/${e.category_id}`, e, {
    showErrorMessage: !0,
    showSuccessMessage: !0
  });
}
function u(e) {
  return r.delete(`home_service/category/${e}`, { showErrorMessage: !0, showSuccessMessage: !0 });
}
function n(e) {
  return r.put("home_service/category/sort", e, { showErrorMessage: !0, showSuccessMessage: !0 });
}
function i() {
  return r.get("home_service/category_config");
}
function h(e) {
  return r.put("home_service/category_config", e, { showErrorMessage: !0, showSuccessMessage: !0 });
}
export {
  a,
  c as b,
  o as c,
  u as d,
  n as e,
  g as f,
  s as g,
  i as h,
  h as s
};
