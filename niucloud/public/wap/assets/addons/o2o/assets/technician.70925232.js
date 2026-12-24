import { P as request } from "./system.b0f38746.js";
function getTechnicianList(params) {
  return request.get(`o2o/technician`, params);
}
function getTechnicianGoods(id) {
  return request.get(`o2o/technician/goods/${id}`);
}
function getTechnicianDetail(id) {
  return request.get(`o2o/technician/${id}`);
}
function checkTechnician() {
  return request.get(`o2o/checktechnician`);
}
export {
  getTechnicianGoods as a,
  getTechnicianList as b,
  checkTechnician as c,
  getTechnicianDetail as g
};
