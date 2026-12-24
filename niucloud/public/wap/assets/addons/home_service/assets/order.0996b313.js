import { y as request } from "./auth.fe3b77d8.js";
function orderCalculate(params) {
  return request.post(`home_service/order/calculate`, params);
}
function orderCreate(params) {
  return request.post(`home_service/order/create`, params, { showSuccessMessage: true });
}
function getOrderList(params) {
  return request.get("home_service/order", params);
}
function getOrderDetail(orderId) {
  return request.get(`home_service/order/${orderId}`);
}
function getOrderStatus() {
  return request.get(`home_service/order/status`);
}
function cancelOrder(orderId) {
  return request.put(`home_service/order/cancel/${orderId}`, {}, { showErrorMessage: true, showSuccessMessage: true });
}
function deleteOrder(orderId) {
  return request.delete(`home_service/order/${orderId}`, { showErrorMessage: true, showSuccessMessage: true });
}
function orderCoupon(params) {
  return request.get("home_service/order/create/coupon", params);
}
function checkOrder(params) {
  return request.post("home_service/order/check", params, { showSuccessMessage: true });
}
function getRefundNo(orderId) {
  return request.get(`home_service/refund/latest/order/${orderId}`);
}
export {
  getRefundNo as a,
  cancelOrder as b,
  checkOrder as c,
  deleteOrder as d,
  getOrderStatus as e,
  getOrderList as f,
  getOrderDetail as g,
  orderCalculate as h,
  orderCreate as i,
  orderCoupon as o
};
