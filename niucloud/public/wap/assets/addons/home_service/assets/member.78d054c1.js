import { y as request } from "./auth.fe3b77d8.js";
function getHelpData(params) {
  return request.get(`home_service/store/help`, params);
}
function getHelpDetail(helpId) {
  return request.get(`home_service/store/help/info`, { help_id: helpId });
}
function submitFeedback(params) {
  return request.post(`home_service/store/feedback`, params, { showSuccessMessage: true });
}
function getTechnicianDynamic(helpId) {
  return request.get(`home_service/store/statistics/technicianDynamic`, { help_id: helpId });
}
function getCashOutList(data) {
  return request.get(`home_service/store/cash_out`, data);
}
function getCashOutDetail(id) {
  return request.get(`home_service/store/cash_out/${id}`);
}
function getCashOutTransfer(data) {
  return request.post(`home_service/store/cash_out/transfer_type/${data.id}`, data);
}
function memberCancel(params) {
  return request.put(`home_service/store/cash_out/cancel/${params.id}`, params, { showSuccessMessage: true, showErrorMessage: true });
}
export {
  getCashOutDetail as a,
  getCashOutTransfer as b,
  getHelpDetail as c,
  getHelpData as d,
  getTechnicianDynamic as e,
  getCashOutList as g,
  memberCancel as m,
  submitFeedback as s
};
