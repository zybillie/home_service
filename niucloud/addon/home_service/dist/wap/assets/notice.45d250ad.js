import { y as request } from "./auth.11c2529f.js";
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
