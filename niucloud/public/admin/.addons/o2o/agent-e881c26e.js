import t from "/admin/assets/shared/core-shared.js";
function n(e) {
  return t.get("tk_business/agent", { params: e });
}
function r(e) {
  return t.get(`tk_business/agent/${e}`);
}
function u(e) {
  return t.post("tk_business/agent", e, { showErrorMessage: !0, showSuccessMessage: !0 });
}
function g(e) {
  return t.put(`tk_business/agent/${e.site_id}`, e, { showErrorMessage: !0, showSuccessMessage: !0 });
}
function o(e) {
  return t.delete(`tk_business/agent/${e}`, { showErrorMessage: !0, showSuccessMessage: !0 });
}
function a(e) {
  return t.get("tk_business/agent_level_all", { params: e });
}
export {
  a,
  u as b,
  r as c,
  o as d,
  g as e,
  n as g
};
