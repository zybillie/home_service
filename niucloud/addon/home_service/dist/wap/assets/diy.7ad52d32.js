import { y as request } from "./auth.11c2529f.js";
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
