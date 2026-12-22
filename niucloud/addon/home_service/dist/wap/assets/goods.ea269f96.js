import { y as request } from "./auth.11c2529f.js";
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
export {
  getGoodsList as a,
  getGoodsDetail as b,
  addbrowseGoods as c,
  getNearbyTechs as d,
  getCardList as e,
  getEvaluateList as f,
  getCategory as g,
  getReserveConfig as h
};
