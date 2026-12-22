import { y as request } from "./auth.11c2529f.js";
const getDayBillStat = () => {
  return request.get("/home_service/store/statistics/dayBillStat");
};
function getDayBillPage(params) {
  return request.get("/home_service/store/statistics/dayBillPage", params);
}
const getAccountTypeList = () => {
  return request.get("/home_service/store/account/type");
};
const getAccountStatusList = () => {
  return request.get("/home_service/store/account/status");
};
function storeAccountList(params) {
  return request.get("/home_service/store/account/storeAccountList", params);
}
function getIncomeAndExpenseStatChart(params) {
  return request.get("/home_service/store/statistics/incomeAndExpenseStatChart", params);
}
function getIncomeAndExpenseStat(params) {
  return request.get("/home_service/store/statistics/incomeAndExpenseStat", params);
}
function getDayOrderStat(params) {
  return request.get("home_service/store/statistics/dayOrderStat", params);
}
function getMonthOrderStat(params) {
  return request.get("home_service/store/statistics/monthOrderStat", params);
}
function getMonthorderPage(params) {
  return request.get("home_service/store/statistics/orderPage", params);
}
function getCashOutAccountList(data) {
  return request.get(`home_service/store/cash_out_account`, data);
}
function addCashoutAccount(data) {
  return request.post("home_service/store/cash_out_account", data, { showSuccessMessage: true, showErrorMessage: true });
}
function editCashoutAccount(data) {
  return request.put(`home_service/store/cash_out_account/${data.account_id}`, data, {
    showSuccessMessage: true,
    showErrorMessage: true
  });
}
function deleteCashoutAccount(accountId) {
  return request.delete(`home_service/store/cash_out_account/${accountId}`, { showSuccessMessage: true, showErrorMessage: true });
}
function cashOutConfig() {
  return request.get("home_service/cash_out/config");
}
function getCashoutAccountInfo(data) {
  return request.get(`home_service/store/cash_out_account/${data.account_id}`, {});
}
function getFirstCashOutAccountInfo(data) {
  return request.get("home_service/store/cash_out_account/first_info", data);
}
function cashOutApply(data) {
  return request.post("home_service/store/cash_out/apply", data, { showSuccessMessage: false, showErrorMessage: true });
}
export {
  getAccountStatusList as a,
  getIncomeAndExpenseStatChart as b,
  getIncomeAndExpenseStat as c,
  getDayBillStat as d,
  getDayBillPage as e,
  getDayOrderStat as f,
  getAccountTypeList as g,
  getMonthOrderStat as h,
  getMonthorderPage as i,
  cashOutConfig as j,
  getFirstCashOutAccountInfo as k,
  getCashoutAccountInfo as l,
  cashOutApply as m,
  editCashoutAccount as n,
  addCashoutAccount as o,
  deleteCashoutAccount as p,
  getCashOutAccountList as q,
  storeAccountList as s
};
