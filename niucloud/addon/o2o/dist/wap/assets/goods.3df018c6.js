import { P as request } from "./system.d66345bd.js";
function getCategory() {
  return request.get("o2o/category");
}
function getGoodsList(params) {
  return request.get(`o2o/goods`, params);
}
function getGoodsDetail(params) {
  return request.get(`o2o/goods/detail`, params);
}
function getGoodsComponents(params) {
  return request.get(`o2o/goods/components`, params);
}
function getReserveConfig() {
  return request.get("o2o/config/reserve");
}
export {
  getGoodsList as a,
  getGoodsDetail as b,
  getReserveConfig as c,
  getGoodsComponents as d,
  getCategory as g
};
