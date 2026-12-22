import { y as request } from "./auth.11c2529f.js";
function getRefundReasonList() {
  return request.get("home_service/refund/reason");
}
function submitRefund(params) {
  return request.post("home_service/refund/apply", params, { showErrorMessage: true });
}
function getRefundDetail(refundId) {
  return request.get(`home_service/refund/${refundId}`);
}
function cancelRefund(refundId) {
  return request.put(`home_service/refund/cancel/${refundId}`, {}, { showSuccessMessage: true });
}
function getRefundStatus() {
  return request.get(`home_service/refund/status`);
}
function getRefundList(params) {
  return request.get("home_service/refund/lists", params);
}
export {
  getRefundDetail as a,
  getRefundStatus as b,
  cancelRefund as c,
  getRefundList as d,
  getRefundReasonList as g,
  submitRefund as s
};
