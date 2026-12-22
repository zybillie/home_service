import t from "/admin/assets/shared/core-shared.js";
function i(e) {
  return t.put(`seckill/time/${e.id}`, e, { showSuccessMessage: !0 });
}
function c(e) {
  return t.post("seckill/time", e, { showErrorMessage: !0, showSuccessMessage: !0 });
}
function l(e) {
  return t.get("seckill/time", { params: e });
}
function u(e) {
  return t.post("seckill/time/delete", e, { showSuccessMessage: !0 });
}
function r(e) {
  return t.post("seckill/time/sort", e, { showSuccessMessage: !0 });
}
function n(e) {
  return t.get(`seckill/time/${e}`);
}
function o(e) {
  return t.post("seckill/time/status", e, { showSuccessMessage: !0 });
}
function a(e) {
  return t.get("seckill/time/select", { params: e });
}
export {
  a,
  n as b,
  c,
  r as d,
  i as e,
  u as f,
  l as g,
  o as h
};
