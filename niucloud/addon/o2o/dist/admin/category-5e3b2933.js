import r from "/admin/assets/shared/core-shared.js";
function s(e) {
  return r.get("home_service/category/list", { params: e });
}
function o() {
  return r.get("home_service/category/tree");
}
function c(e) {
  return r.get(`home_service/category/${e}`);
}
function a(e) {
  return r.post("home_service/category", e, { showErrorMessage: !0, showSuccessMessage: !0 });
}
function g(e) {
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
export {
  g as a,
  a as b,
  s as c,
  u as d,
  n as e,
  c as f,
  o as g
};
