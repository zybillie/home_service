import { P as request } from "./system.b0f38746.js";
function orderCalculate(params) {
  return request.post(`o2o/order/calculate`, params);
}
function orderCreate(params) {
  return request.post(`o2o/order/create`, params);
}
function getOrderList(params) {
  return request.get("o2o/order", params);
}
function getOrderDetail(orderId) {
  return request.get(`o2o/order/${orderId}`);
}
function getOrderStatus() {
  return request.get(`o2o/order/status`);
}
function cancelOrder(orderId) {
  return request.put(`o2o/order/cancel/${orderId}`, {}, { showErrorMessage: true, showSuccessMessage: true });
}
function deleteOrder(orderId) {
  return request.delete(`o2o/order/${orderId}`, { showErrorMessage: true, showSuccessMessage: true });
}
function refundApply(params) {
  return request.post(`o2o/refund/apply`, params, { showErrorMessage: true, showSuccessMessage: true });
}
function getRefundDetail(refundId) {
  return request.get(`o2o/refund/${refundId}`);
}
function cancelRefund(refundId) {
  return request.put(`o2o/refund/cancel/${refundId}`);
}
function getRefundReason() {
  return request.get(`o2o/refund/reason`);
}
function getRefundStatus() {
  return request.get(`o2o/refund/status`);
}
function getRefundList(params) {
  return request.get("o2o/refund/lists", params);
}
function getOrderRefundDetail(refundId) {
  return request.get(`o2o/refund/orderRefund/${refundId}`);
}
function getOrderNum() {
  return request.get(`o2o/order/num`);
}
export {
  getOrderDetail as a,
  getOrderStatus as b,
  cancelOrder as c,
  deleteOrder as d,
  getOrderList as e,
  orderCreate as f,
  getOrderRefundDetail as g,
  getRefundReason as h,
  getRefundDetail as i,
  cancelRefund as j,
  getRefundStatus as k,
  getRefundList as l,
  getOrderNum as m,
  orderCalculate as o,
  refundApply as r
};
