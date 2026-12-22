import { y as request } from "./auth.11c2529f.js";
function getStoreInfo() {
  return request.get("home_service/store/info", {}, { showErrorMessage: false });
}
function updateStoreContact(params) {
  return request.put("home_service/store/editContact", params, { showSuccessMessage: true });
}
function getStoreTodayInfo() {
  return request.get("home_service/store/statistics/todayData");
}
function getStoreOrderdashboard() {
  return request.get("home_service/store/statistics/orderdashboard");
}
function getStoreList(params) {
  return request.get("home_service/store/lists", params);
}
function getStoreApply() {
  return request.get(`home_service/store/apply`);
}
function applyStore(params) {
  return request.post(`home_service/store/apply`, params, { showErrorMessage: true });
}
function reapplyStore(id, params) {
  return request.put(`home_service/store/apply/${id}`, params, { showSuccessMessage: true, showErrorMessage: true });
}
function storeSwitch(storeId) {
  return request.put(`home_service/store/storeSwitch?store_id=${storeId}`, { showSuccessMessage: true, showErrorMessage: true });
}
export {
  getStoreList as a,
  getStoreTodayInfo as b,
  getStoreOrderdashboard as c,
  applyStore as d,
  getStoreApply as e,
  getStoreInfo as g,
  reapplyStore as r,
  storeSwitch as s,
  updateStoreContact as u
};
