import { y as request } from "./auth.fe3b77d8.js";
function getCategory() {
  return request.get("home_service/category");
}
function getGoodsList(params) {
  return request.get(`home_service/goods`, params);
}
function getGoodsDetail(params) {
  return request.get(`home_service/goods/detail`, params);
}
function getReserveConfig() {
  return request.get("home_service/order/config");
}
function getNearbyTechs(data) {
  return request.get(`home_service/technician/nearbyTechs`, data);
}
function getCardList(data) {
  return request.get(`home_service/card`, data);
}
function getEvaluateList(data) {
  return request.get(`home_service/order/goodsevaluate`, data);
}
function addbrowseGoods(data) {
  return request.post(`home_service/goods/browse`, data);
}
function getCategoryConfig() {
  return request.get("home_service/category_config");
}
export {
  getGoodsList as a,
  getCategoryConfig as b,
  getGoodsDetail as c,
  addbrowseGoods as d,
  getNearbyTechs as e,
  getCardList as f,
  getCategory as g,
  getEvaluateList as h,
  getReserveConfig as i
};
