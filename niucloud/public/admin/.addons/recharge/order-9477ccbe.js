import t from "/admin/assets/shared/core-shared.js";
function s(e) {
  return t.get("tk_business/order", { params: e });
}
function n(e) {
  return t.get(`tk_business/order/${e}`);
}
function i(e) {
  return t.get("tk_business/member_all", { params: e });
}
export {
  s as a,
  n as b,
  i as g
};
