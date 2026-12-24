import { y as request } from "./auth.fe3b77d8.js";
function getTechnicianHelpData(params) {
  return request.get(`home_service/technician/help`, params);
}
function getTechnicianHelpDetail(helpId) {
  return request.get(`home_service/technician/help/info`, { help_id: helpId });
}
function submitTechnicianFeedback(params) {
  return request.post(`home_service/technician/feedback`, params, { showSuccessMessage: true });
}
function getCashOutList(data) {
  return request.get(`home_service/technician/cash_out`, data);
}
function getCashOutDetail(id) {
  return request.get(`home_service/technician/cash_out/${id}`);
}
function getCashOutTransfer(data) {
  return request.post(`home_service/technician/cash_out/transfer_type/${data.id}`, data);
}
function memberCancel(params) {
  return request.put(`home_service/technician/cash_out/cancel/${params.id}`, params, { showSuccessMessage: true, showErrorMessage: true });
}
function getFareConfig(params) {
  return request.get(`home_service/technician/fare`);
}
function setFareConfig(params) {
  return request.post(`home_service/technician/fare`, params, { showSuccessMessage: true, showErrorMessage: true });
}
function getFareConfigShow(params) {
  return request.get(`home_service/fare/config`);
}
export {
  getCashOutDetail as a,
  getCashOutTransfer as b,
  getFareConfig as c,
  submitTechnicianFeedback as d,
  getTechnicianHelpDetail as e,
  getTechnicianHelpData as f,
  getCashOutList as g,
  getFareConfigShow as h,
  memberCancel as m,
  setFareConfig as s
};
