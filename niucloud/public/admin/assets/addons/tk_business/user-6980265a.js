import e from "/admin/assets/shared/core-shared.js";
function t(s) {
  return e.get("tk_business/user", { params: s });
}
function u(s) {
  return e.get(`tk_business/user/${s}`);
}
function n(s) {
  return e.post("tk_business/user", s, { showErrorMessage: !0, showSuccessMessage: !0 });
}
function o(s) {
  return e.put(`tk_business/user/${s.uid}`, s, { showErrorMessage: !0, showSuccessMessage: !0 });
}
export {
  n as a,
  u as b,
  o as e,
  t as g
};
