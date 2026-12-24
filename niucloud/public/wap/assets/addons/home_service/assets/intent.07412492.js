import { y as request } from "./auth.fe3b77d8.js";
function getIntentList(params) {
  return request.get(`home_service/technician/intent`, params);
}
function getIntentStatusList(params) {
  return request.get(`home_service/technician/intent/status`, params);
}
function addIntent(params) {
  return request.post(`home_service/technician/intent`, params, { showSuccessMessage: true });
}
function getIntentDetail(params) {
  return request.get(`home_service/technician/intent/${params}`);
}
function getMyIntentList(params) {
  return request.get(`home_service/technician/intent/my`, params);
}
function getMyIntentDetail(params) {
  return request.get(`home_service/technician/intent/my/${params}`);
}
function updateIntent(params) {
  return request.put(`home_service/technician/intent/modifyQuotation`, params, { showSuccessMessage: true });
}
function getGrapStatus(params) {
  return request.get(`home_service/technician/intent/grab_status`, params);
}
export {
  getIntentList as a,
  getMyIntentDetail as b,
  getIntentStatusList as c,
  getMyIntentList as d,
  addIntent as e,
  getIntentDetail as f,
  getGrapStatus as g,
  updateIntent as u
};
