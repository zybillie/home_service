import { y as request } from "./auth.fe3b77d8.js";
function getDiyInfo(params) {
  return request.get("diy/diy", params);
}
function getGoodsComponents(params) {
  return request.get(`home_service/goods/components`, params);
}
function getFirstCard(orderId) {
  return request.get(`home_service/member/firstCard`);
}
function getGoodsCategoryList(params) {
  return request.get(`home_service/goods/category/list`, params);
}
function getCardComponents(params) {
  return request.get(`home_service/card/components`, params);
}
function getCouponCard(orderId) {
  return request.get(`home_service/member/memberDiscountCount`);
}
function getTechnicianApply() {
  return request.get(`home_service/technician/apply`);
}
function getStoreApply() {
  return request.get(`home_service/member/store/application`);
}
function getTechnicianList(params) {
  return request.get(`home_service/technician`, params);
}
function getOrdertaskstatus(params) {
  return request.get(`home_service/order/taskstatus`, params);
}
export {
  getFirstCard as a,
  getCardComponents as b,
  getDiyInfo as c,
  getGoodsCategoryList as d,
  getCouponCard as e,
  getOrdertaskstatus as f,
  getGoodsComponents as g,
  getTechnicianApply as h,
  getStoreApply as i,
  getTechnicianList as j
};
