import r from "/admin/assets/shared/core-shared.js";
function t(e) {
  return r.get("shop_replace_buy/calculate", { params: e });
}
function c(e) {
  return r.post("shop_replace_buy/create", e);
}
function o(e) {
  return r.get("shop_replace_buy/store", { params: e });
}
function s(e) {
  return r.get("shop_replace_buy/coupon", { params: e });
}
function u(e) {
  return r.get("shop_replace_buy/check", { params: e });
}
function p(e) {
  return r.post("pay", e, {
    showErrorMessage: !1,
    showSuccessMessage: !1
  });
}
export {
  o as a,
  t as b,
  c,
  s as g,
  p,
  u as r
};
