import e from "/admin/assets/shared/core-shared.js";
function o() {
  return e.get("tk_business/platform/list");
}
function r(t) {
  return e.get(`tk_business/platform/config/${t}`);
}
function n(t) {
  return e.put(`tk_business/platform/config/${t.type}`, t, { showSuccessMessage: !0 });
}
export {
  o as a,
  n as e,
  r as g
};
