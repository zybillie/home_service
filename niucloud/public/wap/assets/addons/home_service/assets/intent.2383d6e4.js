import { y as request } from "./auth.fe3b77d8.js";
function getIntentList(params) {
  return request.get(`home_service/intent`, params);
}
function getIntentStatusList(params) {
  return request.get(`home_service/intent/status`, params);
}
function addIntent(params) {
  return request.post(`home_service/intent`, params, { showSuccessMessage: true });
}
function getIntentDetail(params) {
  return request.get(`home_service/intent/${params}`, params);
}
function getIntentChildList(params) {
  return request.get(`home_service/intent/item/list`, params);
}
function updateIntent(params) {
  return request.put(`home_service/intent/${params.id}`, params, { showSuccessMessage: true, showErrorMessage: true });
}
function cancelIntent(params) {
  return request.post(`home_service/intent/cancel`, params, { showSuccessMessage: true });
}
function getIntentConfig(params) {
  return request.get(`home_service/intent/config`, params);
}
function getSpecialRequire(params) {
  return request.get(`home_service/special_require`, params);
}
function getTechnicianReservationTime(params) {
  return request.get(`home_service/technician/technician_reservation_time`, params);
}
function getTechnicianReservationTimeNew(params) {
  return request.get(`home_service/intent/reservationTime`, params);
}
export {
  getIntentChildList as a,
  getIntentStatusList as b,
  cancelIntent as c,
  getIntentList as d,
  addIntent as e,
  getIntentConfig as f,
  getIntentDetail as g,
  getSpecialRequire as h,
  getTechnicianReservationTimeNew as i,
  getTechnicianReservationTime as j,
  updateIntent as u
};
