import { y as request } from "./auth.11c2529f.js";
function setCollect(data) {
  return request.post(`home_service/goods/collect`, data, { showSuccessMessage: true });
}
function cancelCollect(params) {
  return request.put(`home_service/goods/collect`, params, { showErrorMessage: true, showSuccessMessage: true });
}
function getCollectList(params) {
  return request.get(`home_service/goods/collect`, params);
}
function getTechnicianCollectList(params) {
  return request.get(`home_service/technician/collect`, params);
}
function cancelTechnicianCollect(params) {
  return request.put(`home_service/technician/collect`, params, { showErrorMessage: true, showSuccessMessage: true });
}
function collectTechnician(params) {
  return request.post(`home_service/technician/collect`, params, { showSuccessMessage: true });
}
export {
  cancelTechnicianCollect as a,
  cancelCollect as b,
  collectTechnician as c,
  getTechnicianCollectList as d,
  getCollectList as g,
  setCollect as s
};
