import { y as request } from "./auth.fe3b77d8.js";
function getCardList(params) {
  return request.get(`home_service/card`, params);
}
function getMyCardList(params) {
  return request.get(`home_service/member/card`, params);
}
function getMyCardStatus(params) {
  return request.get(`home_service/member/card/status`, params);
}
function getCardDetail(params) {
  return request.get(`home_service/card/${params.card_id}`, params);
}
function orderCreate(params) {
  return request.post(`home_service/card_order/create`, params);
}
function getCardItem(params) {
  return request.get(`home_service/member/card/item`, params);
}
function getCardUseList(params) {
  return request.get(`home_service/member/card/records`, params);
}
function gettabStatus() {
  return request.get(`home_service/card/dict`);
}
export {
  gettabStatus as a,
  getCardList as b,
  getMyCardList as c,
  getMyCardStatus as d,
  getCardItem as e,
  getCardUseList as f,
  getCardDetail as g,
  orderCreate as o
};
