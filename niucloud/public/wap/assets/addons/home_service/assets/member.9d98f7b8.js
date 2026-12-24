import { y as request } from "./auth.fe3b77d8.js";
function getBrowseHistory(params) {
  return request.get(`home_service/goods/browse`, params);
}
function deleteBrowseHistory(params) {
  return request.delete(`home_service/goods/browse`, params);
}
function getTechnicianHelpData(params) {
  return request.get(`home_service/member/help`, params);
}
function getTechnicianHelpDetail(helpId) {
  return request.get(`home_service/member/help/info`, { help_id: helpId });
}
function submitFeedback(params) {
  return request.post(`home_service/member/feedback`, params, { showSuccessMessage: true });
}
export {
  getTechnicianHelpData as a,
  getBrowseHistory as b,
  deleteBrowseHistory as d,
  getTechnicianHelpDetail as g,
  submitFeedback as s
};
