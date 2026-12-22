import t from "/admin/assets/shared/core-shared.js";
function s(e) {
  return t.get("home_service/technician_level", { params: e });
}
function n(e) {
  return t.delete(`home_service/technician_level/${e}`, { showErrorMessage: !0, showSuccessMessage: !0 });
}
function i(e) {
  return t.get(`home_service/technician_level/${e}`);
}
function c() {
  return t.get("home_service/technician_level/level_num");
}
function o(e) {
  return t.post("home_service/technician_level", e, { showErrorMessage: !0, showSuccessMessage: !0 });
}
function u(e) {
  return t.put(`home_service/technician_level/${e.id}`, e, {
    showErrorMessage: !0,
    showSuccessMessage: !0
  });
}
function l() {
  return t.get("home_service/category/list");
}
export {
  l as a,
  i as b,
  c,
  n as d,
  u as e,
  o as f,
  s as g
};
