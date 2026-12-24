import s from "/admin/assets/shared/core-shared.js";
function t(e) {
  return s.get("home_service/card", { params: e });
}
function o(e) {
  return s.post("home_service/card", e, { showErrorMessage: !0, showSuccessMessage: !0 });
}
function c(e) {
  return s.put(`home_service/card/${e.card_id}`, e, { showErrorMessage: !0, showSuccessMessage: !0 });
}
function u(e) {
  return s.get("home_service/card/init", { params: e });
}
function i(e) {
  return s.put(`home_service/card/status/${e.card_id}`, e, {
    showErrorMessage: !0,
    showSuccessMessage: !0
  });
}
function d(e) {
  return s.put(`home_service/card/sort/${e.card_id}`, e, {
    showErrorMessage: !0,
    showSuccessMessage: !0
  });
}
function a(e) {
  return s.delete(`home_service/card/${e}`, { showErrorMessage: !0, showSuccessMessage: !0 });
}
function n(e) {
  return s.get("home_service/card/sku", { params: e });
}
function h(e) {
  return s.put("home_service/card/member_price", e, { showSuccessMessage: !0 });
}
function g(e) {
  return s.get("home_service/card/valid_type", { params: e });
}
export {
  u as a,
  o as b,
  d as c,
  t as d,
  c as e,
  a as f,
  g,
  i as h,
  h as i,
  n as j
};
