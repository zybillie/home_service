import { y as request } from "./auth.fe3b77d8.js";
function setTechnicianStatus(params) {
  return request.put(`home_service/technician/modify/status`, params);
}
function getTechnicianRank(params) {
  return request.get(`home_service/technician/rank`, params);
}
function getTechnicianInfo(params) {
  return request.get(`home_service/technician/info`, params, { showErrorMessage: false });
}
function getTechnicianTotadyInfo(params) {
  return request.get(`home_service/technician/statistics/todayData`, params);
}
function getTechnicianRestRecords(params) {
  return request.get(`home_service/technician/rest`, params);
}
function submitTechnicianRestRecord(params) {
  return request.post(`home_service/technician/rest`, params, { showSuccessMessage: true });
}
function cancelTechnicianRestRecord(params) {
  return request.post(`home_service/technician/cancelrest`, params, { showSuccessMessage: true });
}
function getTechnicianRestReasons() {
  return request.get(`home_service/technician/restreason`);
}
function editTechnicianInfo(params) {
  return request.put(`home_service/technician/edit`, params, { showSuccessMessage: true });
}
export {
  getTechnicianTotadyInfo as a,
  getTechnicianRank as b,
  submitTechnicianRestRecord as c,
  getTechnicianRestReasons as d,
  editTechnicianInfo as e,
  cancelTechnicianRestRecord as f,
  getTechnicianInfo as g,
  getTechnicianRestRecords as h,
  setTechnicianStatus as s
};
