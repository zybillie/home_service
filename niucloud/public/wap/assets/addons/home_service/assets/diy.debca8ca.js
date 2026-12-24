import { y as request } from "./auth.fe3b77d8.js";
function getDiyInfo(params) {
  return request.get("diy/diy", params);
}
function getShareInfo(params) {
  return request.get("diy/share", params);
}
export {
  getDiyInfo as a,
  getShareInfo as g
};
