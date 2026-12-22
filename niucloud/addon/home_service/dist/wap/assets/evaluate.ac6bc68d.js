import { y as request } from "./auth.11c2529f.js";
function submitEvaluate(params) {
  return request.post(`home_service/order/evaluate`, params, { showErrorMessage: true, showSuccessMessage: true });
}
function getEvaluateList(params) {
  return request.get("home_service/order/evaluate", params);
}
export {
  getEvaluateList as g,
  submitEvaluate as s
};
