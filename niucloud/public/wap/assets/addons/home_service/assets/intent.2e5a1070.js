import { y as request } from "./auth.11c2529f.js";
function getIntentList(params) {
  return request.get(`home_service/store/intent`, params);
}
function getIntentStatusList(params) {
  return request.get(`home_service/store/intent/status`, params);
}
function addIntent(params) {
  return request.post(`home_service/store/intent`, params, { showSuccessMessage: true });
}
function getMyIntentList(params) {
  return request.get(`home_service/store/intent/my`, params);
}
function getMyIntentDetail(params) {
  return request.get(`home_service/store/intent/my/${params}`);
}
function getIntentDetail(params) {
  return request.get(`home_service/store/intent/${params}`);
}
function updateIntent(params) {
  return request.put(`home_service/store/intent/modifyQuotation`, params, { showSuccessMessage: true });
}
function cancelIntent(params) {
  return request.post(`home_service/store/intent/cancelQuotation`, params, { showSuccessMessage: true });
}
export {
  getMyIntentDetail as a,
  getIntentStatusList as b,
  getMyIntentList as c,
  cancelIntent as d,
  addIntent as e,
  getIntentDetail as f,
  getIntentList as g,
  updateIntent as u
};
