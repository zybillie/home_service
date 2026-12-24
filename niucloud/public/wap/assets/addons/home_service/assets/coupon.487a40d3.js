import { y as request } from "./auth.fe3b77d8.js";
function getCouponList(params) {
  return request.get("home_service/coupon", params);
}
function receiveCoupon(params) {
  return request.post(`home_service/coupon`, params, { showSuccessMessage: true });
}
function getCouponType() {
  return request.get("home_service/coupon_type");
}
function getMyCouponType() {
  return request.get(`home_service/coupon_type`);
}
function getMyCouponStatusCount() {
  return request.get(`home_service/member/coupon/status_count`);
}
function getMyCouponList(params) {
  return request.get(`home_service/member/coupon`, params);
}
export {
  getCouponList as a,
  getMyCouponStatusCount as b,
  getMyCouponList as c,
  getMyCouponType as d,
  getCouponType as g,
  receiveCoupon as r
};
