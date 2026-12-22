import s from "/admin/assets/shared/core-shared.js";
function o(e) {
  return s.get("shop_fenxiao/task", { params: e });
}
function a(e) {
  return s.post("shop_fenxiao/task", e, { showErrorMessage: !0, showSuccessMessage: !0 });
}
function r(e) {
  return s.put(`shop_fenxiao/task/${e.id}`, e, { showErrorMessage: !0, showSuccessMessage: !0 });
}
function n(e) {
  return s.delete(`shop_fenxiao/task/${e.id}`, { showErrorMessage: !0, showSuccessMessage: !0 });
}
function u(e) {
  return s.get(`shop_fenxiao/task/${e.id}`, { params: e });
}
function i(e) {
  return s.put(`shop_fenxiao/task_finish/${e.id}`, e, {
    showErrorMessage: !0,
    showSuccessMessage: !0
  });
}
function f() {
  return s.get("shop_fenxiao/task_config");
}
function g(e) {
  return s.put("shop_fenxiao/task_config", e, { showErrorMessage: !0, showSuccessMessage: !0 });
}
function c() {
  return s.get("shop_fenxiao/task_status");
}
function h(e) {
  return s.get("shop_fenxiao/task_member", { params: e });
}
function k(e) {
  return s.get(`shop_fenxiao/task_member/${e.id}`, { params: e });
}
export {
  f as a,
  a as b,
  o as c,
  c as d,
  r as e,
  n as f,
  u as g,
  k as h,
  h as i,
  g as s,
  i as t
};
