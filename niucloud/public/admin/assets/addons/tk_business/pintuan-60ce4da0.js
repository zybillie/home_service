import t from "/admin/assets/shared/core-shared.js";
function r(e) {
  return t.get("home_service/pintuan", { params: e });
}
function u(e) {
  return t.get(`home_service/pintuan/${e}`);
}
function a(e) {
  return t.post("home_service/pintuan", e, { showErrorMessage: !0, showSuccessMessage: !0 });
}
function o(e, s) {
  return t.put(`home_service/pintuan/${e}`, s, { showErrorMessage: !0, showSuccessMessage: !0 });
}
function i(e, s) {
  return t.put(`home_service/pintuan/${e}/status`, { status: s }, { showErrorMessage: !0, showSuccessMessage: !0 });
}
function c(e) {
  return t.delete(`home_service/pintuan/${e}`, { showErrorMessage: !0, showSuccessMessage: !0 });
}
function g(e, s = {}) {
  return t.get(`home_service/pintuan/${e}/groups`, { params: s });
}
function h(e) {
  return t.get("home_service/pintuan/orders", { params: e });
}
export {
  u as a,
  a as b,
  g as c,
  c as d,
  o as e,
  h as f,
  r as g,
  i as s
};
