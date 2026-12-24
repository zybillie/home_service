import { y as request } from "./auth.fe3b77d8.js";
function getPopupCoupons(params = {}) {
  return request.get("home_service/popup_coupons", params);
}
function claimPopupCoupons(data = {}) {
  return request.post("home_service/popup_coupons/claim", data);
}
function getPintuanList(params = {}) {
  return request.get("home_service/pintuan", params);
}
function getPintuanDetail(id) {
  return request.get(`home_service/pintuan/${id}`);
}
function getMyPintuan(params = {}) {
  return request.get("home_service/pintuan/my", params);
}
function calculatePintuanOrder(data) {
  return request.post("home_service/pintuan/order/calculate", data);
}
function createPintuanOrder(data) {
  return request.post("home_service/pintuan/order/create", data);
}
function getLotteryList() {
  return request.get("home_service/lottery");
}
function getLotteryDetail(id) {
  return request.get(`home_service/lottery/${id}`);
}
function drawLottery(id) {
  return request.post(`home_service/lottery/${id}/draw`);
}
function getLotteryRecords(params = {}) {
  return request.get("home_service/lottery/records", params);
}
function getSeckillList(params = {}) {
  return request.get("home_service/seckill", params);
}
function getSeckillDetail(id) {
  return request.get(`home_service/seckill/${id}`);
}
function getMySeckill(params = {}) {
  return request.get("home_service/seckill/my", params);
}
function calculateSeckillOrder(data) {
  return request.post("home_service/seckill/order/calculate", data);
}
function createSeckillOrder(data) {
  return request.post("home_service/seckill/order/create", data);
}
function redeemGiftcard(data) {
  return request.post("home_service/giftcard/redeem", data);
}
function getMyGiftcardRecords(params = {}) {
  return request.get("home_service/giftcard/my", params);
}
function getInsuranceInfo() {
  return request.get("home_service/insurance/info");
}
function getOrderInsurance(orderId) {
  return request.get(`home_service/insurance/order/${orderId}`);
}
export {
  getPintuanList as a,
  getInsuranceInfo as b,
  getPopupCoupons as c,
  claimPopupCoupons as d,
  getMyGiftcardRecords as e,
  getLotteryList as f,
  getSeckillList as g,
  drawLottery as h,
  getLotteryRecords as i,
  getLotteryDetail as j,
  getPintuanDetail as k,
  createPintuanOrder as l,
  calculatePintuanOrder as m,
  getMyPintuan as n,
  getSeckillDetail as o,
  calculateSeckillOrder as p,
  createSeckillOrder as q,
  redeemGiftcard as r,
  getMySeckill as s,
  getOrderInsurance as t
};
