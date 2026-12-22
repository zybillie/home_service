import e from "/admin/assets/shared/core-shared.js";
function s(t) {
  return e.get("sow_community/category", { params: t });
}
function r() {
  return e.get("sow_community/category/list");
}
function u(t) {
  return e.get(`sow_community/category/${t}`);
}
function c(t) {
  return e.post("sow_community/category", t, { showErrorMessage: !0, showSuccessMessage: !0 });
}
function a(t) {
  return e.put(`sow_community/category/${t.category_id}`, t, {
    showErrorMessage: !0,
    showSuccessMessage: !0
  });
}
function n(t) {
  return e.delete(`sow_community/category/${t}`, {
    showErrorMessage: !0,
    showSuccessMessage: !0
  });
}
function g(t) {
  return e.put("sow_community/category/sort", t, { showSuccessMessage: !0 });
}
function y(t) {
  return e.put("sow_community/category/status", t, { showSuccessMessage: !0 });
}
export {
  c as a,
  s as b,
  y as c,
  n as d,
  a as e,
  r as f,
  u as g,
  g as m
};
