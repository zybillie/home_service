import { isInSSRComponentSetup, injectHook, getCurrentInstance } from "/wap/assets/shared/vue.js";
import { a0 as isString, a1 as ON_SHOW, a2 as ON_HIDE, a3 as ON_LOAD, a4 as ON_UNLOAD, a5 as ON_PAGE_SCROLL, a6 as ON_REACH_BOTTOM, a7 as ON_PULL_DOWN_REFRESH } from "./auth.fe3b77d8.js";
function resolveEasycom(component, easycom) {
  return isString(component) ? easycom : component;
}
const createHook = (lifecycle) => (hook, target = getCurrentInstance()) => {
  !isInSSRComponentSetup && injectHook(lifecycle, hook, target);
};
const onShow = /* @__PURE__ */ createHook(ON_SHOW);
const onHide = /* @__PURE__ */ createHook(ON_HIDE);
const onLoad = /* @__PURE__ */ createHook(ON_LOAD);
const onUnload = /* @__PURE__ */ createHook(ON_UNLOAD);
const onPageScroll = /* @__PURE__ */ createHook(ON_PAGE_SCROLL);
const onReachBottom = /* @__PURE__ */ createHook(ON_REACH_BOTTOM);
const onPullDownRefresh = /* @__PURE__ */ createHook(ON_PULL_DOWN_REFRESH);
export {
  onReachBottom as a,
  onPageScroll as b,
  onShow as c,
  onUnload as d,
  onHide as e,
  onPullDownRefresh as f,
  onLoad as o,
  resolveEasycom as r
};
