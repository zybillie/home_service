import { isInSSRComponentSetup, injectHook, getCurrentInstance } from "/wap/assets/shared/vue.js";
import { at as isString, au as ON_SHOW, av as ON_HIDE, aw as ON_LOAD, ax as ON_UNLOAD, ay as ON_PAGE_SCROLL, az as ON_REACH_BOTTOM } from "./system.d66345bd.js";
const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};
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
export {
  _export_sfc as _,
  onShow as a,
  onReachBottom as b,
  onPageScroll as c,
  onUnload as d,
  onHide as e,
  onLoad as o,
  resolveEasycom as r
};
