import e from "/admin/assets/shared/core-shared.js";
function u(r) {
  return e.get("erp/purchase/order/list", r);
}
function a(r) {
  return e.get(`erp/purchase/order/detail/${r}`);
}
function c(r) {
  return e.put(`erp/purchase/order/approve/${r}`);
}
function p(r) {
  return e.put(`erp/purchase/order/cancel/${r}`);
}
function s(r) {
  return e.post("erp/purchase/order/instock", r);
}
export {
  c as a,
  u as b,
  p as c,
  a as g,
  s as p
};
