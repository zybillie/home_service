import { y as request } from "./auth.11c2529f.js";
const getDayBillStat = () => {
  return request.get("/home_service/technician/statistics/dayBillStat");
};
function getDayBillPage(params) {
  return request.get("/home_service/technician/statistics/dayBillPage", params);
}
const getAccountTypeList = () => {
  return request.get("/home_service/technician/account/type");
};
const getAccountStatusList = () => {
  return request.get("/home_service/technician/account/status");
};
function getTechnicianAccountList(params) {
  return request.get("/home_service/technician/account/technicianAccountList", params);
}
function getTechnicianincomeAndExpenseStatChartt(params) {
  return request.get("/home_service/technician/statistics/incomeAndExpenseStatChart", params);
}
function getTechnicIanincomeAndExpenseStat(params) {
  return request.get("/home_service/technician/statistics/incomeAndExpenseStat", params);
}
function getDayOrderStat(params) {
  return request.get("home_service/technician/statistics/dayOrderStat", params);
}
function getMonthOrderStat(params) {
  return request.get("home_service/technician/statistics/monthOrderStat", params);
}
function getMonthorderPage(params) {
  return request.get("home_service/technician/statistics/orderPage", params);
}
function getCashOutAccountList(data) {
  return request.get(`home_service/technician/cash_out_account`, data);
}
function addCashoutAccount(data) {
  return request.post("home_service/technician/cash_out_account", data, { showSuccessMessage: true, showErrorMessage: true });
}
function editCashoutAccount(data) {
  return request.put(`home_service/technician/cash_out_account/${data.account_id}`, data, {
    showSuccessMessage: true,
    showErrorMessage: true
  });
}
function deleteCashoutAccount(accountId) {
  return request.delete(`home_service/technician/cash_out_account/${accountId}`, { showSuccessMessage: true, showErrorMessage: true });
}
function getCashOutConfig() {
  return request.get("home_service/cash_out/config");
}
function getCashoutAccountInfo(data) {
  return request.get(`home_service/technician/cash_out_account/${data.account_id}`, {});
}
function getFirstCashOutAccountInfo(data) {
  return request.get("home_service/technician/cash_out_account/first_info", data);
}
function cashOutApply(data) {
  return request.post("home_service/technician/cash_out/apply", data, { showSuccessMessage: false, showErrorMessage: true });
}
export {
  getAccountStatusList as a,
  getTechnicianAccountList as b,
  getTechnicianincomeAndExpenseStatChartt as c,
  getTechnicIanincomeAndExpenseStat as d,
  getDayBillStat as e,
  getDayBillPage as f,
  getAccountTypeList as g,
  getCashOutConfig as h,
  cashOutApply as i,
  getFirstCashOutAccountInfo as j,
  getCashoutAccountInfo as k,
  editCashoutAccount as l,
  addCashoutAccount as m,
  deleteCashoutAccount as n,
  getCashOutAccountList as o,
  getDayOrderStat as p,
  getMonthOrderStat as q,
  getMonthorderPage as r
};
