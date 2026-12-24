import { y as request } from "./auth.fe3b77d8.js";
function getOrderList(params) {
  return request.get("home_service/store/order", params);
}
function getGrapOrderList(params) {
  return request.get("home_service/store/grab", params);
}
function getOrderDetail(orderId) {
  return request.get(`home_service/store/order/${orderId}`);
}
function getCategoryOrderList(params) {
  return request.get(`home_service/category`, params);
}
function getOrderStatus(params) {
  return request.get(`home_service/store/order/task_status`, params);
}
function grabOrder(id) {
  return request.put(`home_service/store/grab/${id}`);
}
function dispatchOrder(params) {
  return request.post(`home_service/store/order/dispatch`, params, { showSuccessMessage: true });
}
function transferOrder(params) {
  return request.post(`home_service/store/order/transfer`, params, { showSuccessMessage: true });
}
function reminderOrder(params) {
  return request.post(`home_service/store/order/reminder`, params, { showSuccessMessage: true });
}
function getGrapOrderDetail(id) {
  return request.get(`home_service/store/grab/${id}`);
}
function getTechnicianOrderList(params) {
  return request.post(`home_service/store/order/selecttechnician`, params);
}
export {
  getCategoryOrderList as a,
  getOrderList as b,
  getGrapOrderList as c,
  getOrderDetail as d,
  getGrapOrderDetail as e,
  getTechnicianOrderList as f,
  getOrderStatus as g,
  grabOrder as h,
  dispatchOrder as i,
  reminderOrder as r,
  transferOrder as t
};
