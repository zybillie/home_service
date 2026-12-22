import n from "/admin/assets/shared/core-shared.js";
function i() {
  return n.get("pintuan/config");
}
function u(t) {
  return n.post("pintuan/config", t, { showSuccessMessage: !0 });
}
function a() {
  return n.get("pintuan/share");
}
function r() {
  return n.get("pintuan/share_init");
}
export {
  i as a,
  a as b,
  r as g,
  u as s
};
