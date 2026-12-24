import { y as request } from "./auth.fe3b77d8.js";
function getTechnicianOrderList(params) {
  return request.get(`home_service/technician/grab`, params);
}
function getCategoryOrderList(params) {
  return request.get(`home_service/technician/grabcategory`, params);
}
function getCategorygrabdistanceList(params) {
  return request.get(`home_service/technician/grabdistance`, params);
}
function getOrderStatus(params) {
  return request.get(`home_service/technician/order/task_status`, params);
}
function grabOrder(id) {
  return request.put(`home_service/technician/grab/${id}`);
}
function getAllTechnicianOrderList(params) {
  return request.get(`home_service/technician/order`, params);
}
function departOrder(params) {
  return request.post(`home_service/technician/order/depart`, params, { showSuccessMessage: true, showErrorMessage: true });
}
function photoTaken(params) {
  return request.post(`home_service/technician/order/phototaken`, params, { showSuccessMessage: true, showErrorMessage: true });
}
function startService(params) {
  return request.post(`home_service/technician/order/start`, params, { showSuccessMessage: true, showErrorMessage: true });
}
function saveCheck(params) {
  return request.post(`home_service/technician/order/savecheck`, params, { showSuccessMessage: true, showErrorMessage: true });
}
function grabOrderDetail(id) {
  return request.get(`home_service/technician/order/${id}`);
}
function grabAddOrderDetail(params) {
  return request.get(`home_service/technician/order/item`, params);
}
function grabgrapOrderDetail(id) {
  return request.get(`home_service/technician/grab/${id}`);
}
function getGoodsItem(params) {
  return request.get(`home_service/technician/order/goodsItem`, params);
}
function editGoodsItem(params) {
  return request.put(`home_service/technician/order/item`, params, { showSuccessMessage: true, showErrorMessage: true });
}
function addGoodsItem(params) {
  return request.post(`home_service/technician/order/item`, params, { showSuccessMessage: true, showErrorMessage: true });
}
function editServiceTime(params) {
  return request.put(`home_service/technician/order/editServiceTime/${params.order_id}`, params, { showSuccessMessage: true, showErrorMessage: true });
}
function cancelIntent(params) {
  return request.post(`home_service/technician/intent/cancelQuotation`, params, { showSuccessMessage: true });
}
export {
  getCategoryOrderList as a,
  getTechnicianOrderList as b,
  getGoodsItem as c,
  addGoodsItem as d,
  editGoodsItem as e,
  grabAddOrderDetail as f,
  getCategorygrabdistanceList as g,
  grabOrderDetail as h,
  cancelIntent as i,
  departOrder as j,
  saveCheck as k,
  editServiceTime as l,
  grabOrder as m,
  grabgrapOrderDetail as n,
  getOrderStatus as o,
  photoTaken as p,
  getAllTechnicianOrderList as q,
  startService as s
};
