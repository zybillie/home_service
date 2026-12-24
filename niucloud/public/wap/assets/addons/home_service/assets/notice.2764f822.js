import { y as request } from "./auth.fe3b77d8.js";
function getNoticeList(params) {
  return request.get(`home_service/technician/notice/list`, params);
}
function getNoticeStatus(params) {
  return request.get(`home_service/technician/notice/source`, params);
}
export {
  getNoticeList as a,
  getNoticeStatus as g
};
