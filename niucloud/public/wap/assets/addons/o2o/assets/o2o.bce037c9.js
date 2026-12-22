import { P as request } from "./system.d66345bd.js";
function getTechnicianStatus() {
  return request.get(`o2o/technician/order/status`);
}
function getTechnicianOrder(params) {
  return request.get(`o2o/technician/order`, params);
}
function getTechnicianOrderDetail(orderId) {
  return request.get(`o2o/technician/order/${orderId}`);
}
function TransferOrder(params) {
  return request.post(`o2o/technician/order/transfer`, params, { showErrorMessage: true });
}
function beginService(params) {
  return request.post(`o2o/technician/order/service`, params, { showErrorMessage: true });
}
function finishService(params) {
  return request.post(`o2o/technician/order/finish`, params, { showErrorMessage: true });
}
function addService(params) {
  return request.post(`o2o/technician/order/item`, params);
}
function editService(params) {
  return request.put(`o2o/technician/order/item`, params);
}
function deleteService(id) {
  return request.delete(`o2o/technician/order/item/${id}`);
}
function getStat() {
  return request.get(`o2o/technician/order/stat`);
}
export {
  TransferOrder as T,
  addService as a,
  getTechnicianOrderDetail as b,
  beginService as c,
  deleteService as d,
  editService as e,
  finishService as f,
  getStat as g,
  getTechnicianStatus as h,
  getTechnicianOrder as i
};
