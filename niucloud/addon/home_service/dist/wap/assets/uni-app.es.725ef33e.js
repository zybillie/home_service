import { isInSSRComponentSetup, injectHook, getCurrentInstance } from "/wap/assets/shared/vue.js";
import { a0 as isString, a1 as ON_SHOW, a2 as ON_HIDE, a3 as ON_LOAD, a4 as ON_UNLOAD, a5 as ON_PAGE_SCROLL, a6 as ON_REACH_BOTTOM } from "./auth.11c2529f.js";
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
  onReachBottom as a,
  onPageScroll as b,
  onShow as c,
  onUnload as d,
  onHide as e,
  onLoad as o,
  resolveEasycom as r
};
