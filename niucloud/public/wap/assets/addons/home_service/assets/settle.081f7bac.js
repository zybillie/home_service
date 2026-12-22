import { y as request } from "./auth.11c2529f.js";
function getSettleCategoryList(params) {
  return request.get(`home_service/category/list`, params);
}
function getSettleStoreList(params) {
  return request.get(`home_service/technician/store/list`, params);
}
function applyTechnician(params) {
  return request.post(`home_service/technician/apply`, params, { showErrorMessage: true });
}
function applyStore(params) {
  return request.post(`home_service/member/store/application`, params, { showErrorMessage: true });
}
function reapplyStore(id, params) {
  return request.put(`home_service/member/store/application/${id}`, params, { showErrorMessage: true });
}
function getTechnicianApply() {
  return request.get(`home_service/technician/apply`);
}
function getStoreApply() {
  return request.get(`home_service/member/store/application`);
}
function getNationList() {
  return request.get(`home_service/technician/nation`);
}
function getEduList() {
  return request.get(`home_service/technician/edu`);
}
export {
  applyStore as a,
  getTechnicianApply as b,
  getSettleCategoryList as c,
  getNationList as d,
  getEduList as e,
  getSettleStoreList as f,
  getStoreApply as g,
  applyTechnician as h,
  reapplyStore as r
};
