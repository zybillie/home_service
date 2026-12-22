import { y as request } from "./auth.11c2529f.js";
function getCategoryList(params) {
  return request.get(`home_service/category/list`, params);
}
function getTechnicianList(params) {
  return request.get(`home_service/technician`, params);
}
function getTechnicianQualifications(params) {
  return request.get(`home_service/technician/qualification`, params);
}
function getTechnicianFare(params) {
  return request.get(`home_service/technician/technician_fare`, params);
}
function getCaptcha(params) {
  return request.get(`home_service/captcha/create`, params);
}
function checkCaptcha(params) {
  return request.get(`home_service/captcha/check`, params, { showSuccessMessage: true, showErrorMessage: true });
}
function getTechnicianDetail(params) {
  return request.get(`home_service/technician/${params.id}`, params);
}
function getTechnicianEcaluate(params) {
  return request.get(`home_service/technician/info/evaluate`, params);
}
function getTechnicianAchievement(params) {
  return request.get(`home_service/technician/info/achievement`, params);
}
function getTechnicianGoods(params) {
  return request.get(`home_service/technician/info/goods`, params);
}
export {
  getCategoryList as a,
  getCaptcha as b,
  checkCaptcha as c,
  getTechnicianFare as d,
  getTechnicianQualifications as e,
  getTechnicianGoods as f,
  getTechnicianList as g,
  getTechnicianAchievement as h,
  getTechnicianEcaluate as i,
  getTechnicianDetail as j
};
