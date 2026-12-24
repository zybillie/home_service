import { y as request } from "./auth.fe3b77d8.js";
function getCategoryList() {
  return request.get(`home_service/category/list`);
}
function getTechnicianList(params) {
  return request.get(`home_service/store/technician`, params);
}
function getTechnicianDetail(id) {
  return request.get(`home_service/store/technician/${id}`);
}
function getTechnicianStatus(id) {
  return request.get(`home_service/store/technician/status`);
}
function getTechnicianRestRecords(params) {
  return request.get(`home_service/store/technician/rest`, params);
}
function submitTechnicianRestRecord(params) {
  return request.post(`home_service/store/technician/rest`, params, { showSuccessMessage: true });
}
function cancelTechnicianRestRecord(params) {
  return request.post(`home_service/store/technician/cancelrest`, params, { showSuccessMessage: true });
}
function getTechnicianRestReasons() {
  return request.get(`home_service/store/technician/restreason`);
}
function setRate(params) {
  return request.post(`home_service/store/technician/rate`, params, { showSuccessMessage: true });
}
export {
  getTechnicianStatus as a,
  getTechnicianDetail as b,
  getTechnicianList as c,
  submitTechnicianRestRecord as d,
  cancelTechnicianRestRecord as e,
  getTechnicianRestReasons as f,
  getCategoryList as g,
  getTechnicianRestRecords as h,
  setRate as s
};
