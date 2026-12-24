/* __addonChunkWindiInjected:index_db67df93 */(function(i,c){if(typeof document==="undefined"||!c)return;const k="adw-"+i;if(document.getElementById(k))return;const s=document.createElement("style");s.id=k;s.textContent=c;document.head.appendChild(s)})("index_db67df93",".flex{\n  display: flex;\n}.flex-col{\n  flex-direction: column;\n}.items-center{\n  align-items: center;\n}.justify-center{\n  justify-content: center;\n}.h-\\[28rpx\\]{\n  height: 0.875rem;\n}.text-\\[28rpx\\]{\n  font-size: 0.875rem;\n}.text-\\[24rpx\\]{\n  font-size: 0.75rem;\n}.text-\\[22rpx\\]{\n  font-size: 0.6875rem;\n}.text-\\[26rpx\\]{\n  font-size: 0.8125rem;\n}.mt-\\[20rpx\\]{\n  margin-top: 0.625rem;\n}.mr-\\[10rpx\\]{\n  margin-right: 0.3125rem;\n}.mt-\\[50rpx\\]{\n  margin-top: 1.5625rem;\n}.max-h-\\[60rpx\\]{\n  max-height: 1.875rem;\n}.p-\\[30rpx\\]{\n  padding: 0.9375rem;\n}.pt-\\[20rpx\\]{\n  padding-top: 0.625rem;\n}.absolute{\n  position: absolute;\n}.relative{\n  position: relative;\n}.text-\\[\\#fff\\]{\n  --tw-text-opacity: 1;\n  color: rgba(255, 255, 255, var(--tw-text-opacity));\n}.w-full{\n  width: 100%;\n}.w-\\[28rpx\\]{\n  width: 0.875rem;\n}");
/* __addonChunkCssInjected:8eebd269 */(function(h,c){if(typeof document==="undefined")return;const k="adc-"+h;if(document.getElementById(k))return;const s=document.createElement("style");s.id=k;s.textContent=c;document.head.appendChild(s)})("8eebd269",".addon-wrap-8eebd269 .style-1,.addon-wrap-8eebd269 .style-2,.addon-wrap-8eebd269 .style-3{display:none}.addon-wrap-8eebd269 .u-navbar{width:100%;transition:background .3s;left:0;right:0;top:0;z-index:991}.addon-wrap-8eebd269 .navbar-inner{display:flex;justify-content:space-between;position:relative;align-items:center}.addon-wrap-8eebd269 .back-wrap{padding-right:.3125rem;line-height:1;margin-left:-.5rem;font-size:.8125rem}.addon-wrap-8eebd269 .back-wrap .iconfont{font-size:1.25rem}.addon-wrap-8eebd269 .content-wrap{display:flex;align-items:center;justify-content:flex-start;flex:1;position:absolute;left:0;right:0;top:0;height:1.875rem;text-align:center;flex-shrink:0}.addon-wrap-8eebd269 .title-wrap{line-height:1;flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:1rem;color:#000}.addon-wrap-8eebd269 .ns-navbar-wrap.style-2 .content-wrap .title-wrap{display:flex;align-items:center;text-align:left}.addon-wrap-8eebd269 .ns-navbar-wrap.style-2 .content-wrap .title-wrap>uni-view{height:1.75rem;line-height:1.75rem;max-width:9.375rem;font-size:.875rem}.addon-wrap-8eebd269 .ns-navbar-wrap.style-2 .content-wrap .title-wrap>uni-view uni-image{width:100%;height:100%;margin-right:.625rem}.addon-wrap-8eebd269 .ns-navbar-wrap.style-2 .content-wrap .title-wrap>uni-view:last-child{max-width:9.375rem;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;flex:1}.addon-wrap-8eebd269 .ns-navbar-wrap.style-3 .content-wrap .title-wrap{height:1.4375rem;max-width:9.375rem;flex:initial;text-align:center;margin-right:.3125rem}.addon-wrap-8eebd269 .ns-navbar-wrap.style-3 .content-wrap .title-wrap uni-image{height:100%;width:100%}.addon-wrap-8eebd269 .ns-navbar-wrap.style-3 .content-wrap .search{flex:1;padding-right:.625rem;padding-left:1.9375rem;position:relative;background-color:#fff;text-align:left;border-radius:1.875rem;height:1.875rem;line-height:1.875rem;border:1px solid #eeeeee;color:#666;display:flex;align-items:center;margin-right:.3125rem;overflow:hidden;box-sizing:border-box}.addon-wrap-8eebd269 .ns-navbar-wrap.style-3 .content-wrap .search uni-text{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.addon-wrap-8eebd269 .ns-navbar-wrap.style-3 .content-wrap .search .iconfont{color:#909399;font-size:1rem;margin-right:.3125rem}.addon-wrap-8eebd269 .ns-navbar-wrap.style-4 .content-wrap{top:0;text-align:left;padding-left:.9375rem;padding-top:.3125rem;padding-bottom:.3125rem}.addon-wrap-8eebd269 .ns-navbar-wrap.style-4 .content-wrap .title-wrap{flex:none;margin:0 .3125rem;max-width:11.25rem;font-size:.84375rem;line-height:normal}.addon-wrap-8eebd269 .ns-navbar-wrap.style-4 .content-wrap .nearby-store-name{margin:0 .3125rem;background:rgba(0,0,0,.2);font-size:.6875rem;border-radius:1.25rem;padding:.3125rem .625rem;line-height:1}");
import { b7 as isObjectLike, b8 as baseGetTag, b9 as isObject, ba as isArrayLike, bb as isIndex, bc as eq, a_ as ensureAddonProdReady, bd as isAddonInstalled, be as ensureAddonStyles, b1 as loadAddonModule, u as useSystemStore, b4 as useDiyStore, d as img, r as redirect, h as index$g, c as getStorageSync, Y as setStorageSync, H as getCurrentPages$1, aT as currRoute, A as navigateBack, R as createSelectorQuery, j as index$q, k as index$i, W as removeStorageSync, g as getToken, f as useLogin, s as showToast, S as ScrollView, l as index$x } from "./auth.fe3b77d8.js";
import { defineComponent, h, getCurrentInstance, inject, ref, nextTick, onUnmounted, useAttrs, shallowRef, computed, onMounted, watch, unref, openBlock, createBlock, resolveDynamicComponent, mergeProps, createCommentVNode, withCtx, normalizeStyle, createTextVNode, createElementBlock, toDisplayString, createElementVNode, normalizeClass, createVNode, withModifiers, Fragment, renderList, withDirectives, vShow } from "/wap/assets/shared/vue.js";
import { r as resolveDiyMeta$1, e as ensureRuntimeDiyRegistry, S as Sortable } from "./index.vue_vue_type_style_index_0_scoped_f84d20b5_lang.c6f701af.js";
import { r as resolveEasycom, c as onShow, e as onHide, b as onPageScroll } from "./uni-app.es.f125ad9a.js";
import { _ as __easycom_2 } from "./tabbar.631fb4af.js";
import "./resize-sensor.8ba09891.js";
import "./text.99ce2b32.js";
import { u as useLocation } from "./useLocation.d53daf96.js";
import { _ as _export_sfc } from "./_plugin-vue_export-helper.cc2b3d55.js";
import "./scroll-view.29370e9b.js";
import "./button.fdf0e29d.js";
import { _ as __easycom_7 } from "./u-popup.2f487867.js";
import { c as getPopupCoupons, d as claimPopupCoupons } from "./marketing.149d6c36.js";
var symbolTag = "[object Symbol]";
function isSymbol(value) {
  return typeof value == "symbol" || isObjectLike(value) && baseGetTag(value) == symbolTag;
}
var reWhitespace = /\s/;
function trimmedEndIndex(string) {
  var index = string.length;
  while (index-- && reWhitespace.test(string.charAt(index))) {
  }
  return index;
}
var reTrimStart = /^\s+/;
function baseTrim(string) {
  return string ? string.slice(0, trimmedEndIndex(string) + 1).replace(reTrimStart, "") : string;
}
var NAN = 0 / 0;
var reIsBadHex = /^[-+]0x[0-9a-f]+$/i;
var reIsBinary = /^0b[01]+$/i;
var reIsOctal = /^0o[0-7]+$/i;
var freeParseInt = parseInt;
function toNumber(value) {
  if (typeof value == "number") {
    return value;
  }
  if (isSymbol(value)) {
    return NAN;
  }
  if (isObject(value)) {
    var other = typeof value.valueOf == "function" ? value.valueOf() : value;
    value = isObject(other) ? other + "" : other;
  }
  if (typeof value != "string") {
    return value === 0 ? value : +value;
  }
  value = baseTrim(value);
  var isBinary = reIsBinary.test(value);
  return isBinary || reIsOctal.test(value) ? freeParseInt(value.slice(2), isBinary ? 2 : 8) : reIsBadHex.test(value) ? NAN : +value;
}
var INFINITY = 1 / 0, MAX_INTEGER = 17976931348623157e292;
function toFinite(value) {
  if (!value) {
    return value === 0 ? value : 0;
  }
  value = toNumber(value);
  if (value === INFINITY || value === -INFINITY) {
    var sign = value < 0 ? -1 : 1;
    return sign * MAX_INTEGER;
  }
  return value === value ? value : 0;
}
function isIterateeCall(value, index, object) {
  if (!isObject(object)) {
    return false;
  }
  var type = typeof index;
  if (type == "number" ? isArrayLike(object) && isIndex(index, object.length) : type == "string" && index in object) {
    return eq(object[index], value);
  }
  return false;
}
var nativeCeil = Math.ceil, nativeMax = Math.max;
function baseRange(start, end, step, fromRight) {
  var index = -1, length = nativeMax(nativeCeil((end - start) / (step || 1)), 0), result = Array(length);
  while (length--) {
    result[fromRight ? length : ++index] = start;
    start += step;
  }
  return result;
}
function createRange(fromRight) {
  return function(start, end, step) {
    if (step && typeof step != "number" && isIterateeCall(start, end, step)) {
      end = step = void 0;
    }
    start = toFinite(start);
    if (end === void 0) {
      end = start;
      start = 0;
    } else {
      end = toFinite(end);
    }
    step = step === void 0 ? start < end ? 1 : -1 : toFinite(step);
    return baseRange(start, end, step, fromRight);
  };
}
var range = createRange();
const range$1 = range;
function resolveDiyMeta(componentName) {
  return resolveDiyMeta$1(componentName);
}
const appDiyLoaders = /* @__PURE__ */ Object.assign({ "../app/components/diy/active-cube/index.vue": () => import("./app-components-diy-active-cube-index.46f33ab9.js"), "../app/components/diy/carousel-search/index.vue": () => import("./app-components-diy-carousel-search-index.e9005392.js"), "../app/components/diy/float-btn/index.vue": () => import("./app-components-diy-float-btn-index.4e6fefb3.js"), "../app/components/diy/form-address/index.vue": () => import("./app-components-diy-form-address-index.65d2d5d8.js"), "../app/components/diy/form-checkbox/index.vue": () => import("./app-components-diy-form-checkbox-index.d2393b09.js"), "../app/components/diy/form-date-scope/index.vue": () => import("./app-components-diy-form-date-scope-index.d25d7e62.js"), "../app/components/diy/form-date/index.vue": () => import("./app-components-diy-form-date-index.f2dc817a.js"), "../app/components/diy/form-email/index.vue": () => import("./app-components-diy-form-email-index.e8996e83.js"), "../app/components/diy/form-file/index.vue": () => import("./app-components-diy-form-file-index.da2bad7a.js"), "../app/components/diy/form-identity-privacy/index.vue": () => import("./app-components-diy-form-identity-privacy-index.3da81fd2.js"), "../app/components/diy/form-identity/index.vue": () => import("./app-components-diy-form-identity-index.2a976f66.js"), "../app/components/diy/form-image/index.vue": () => import("./app-components-diy-form-image-index.181f64ef.js"), "../app/components/diy/form-input/index.vue": () => import("./app-components-diy-form-input-index.f866058b.js"), "../app/components/diy/form-location/index.vue": () => import("./app-components-diy-form-location-index.f7080af0.js"), "../app/components/diy/form-mobile/index.vue": () => import("./app-components-diy-form-mobile-index.afa65d3b.js"), "../app/components/diy/form-number/index.vue": () => import("./app-components-diy-form-number-index.43e19a45.js"), "../app/components/diy/form-privacy-pop/index.vue": () => import("./app-components-diy-form-privacy-pop-index.42320b70.js"), "../app/components/diy/form-privacy/index.vue": () => import("./app-components-diy-form-privacy-index.eb6be06f.js"), "../app/components/diy/form-radio/index.vue": () => import("./app-components-diy-form-radio-index.f81ac065.js"), "../app/components/diy/form-submit/index.vue": () => import("./app-components-diy-form-submit-index.137eb37e.js"), "../app/components/diy/form-table/index.vue": () => import("./app-components-diy-form-table-index.207afc87.js"), "../app/components/diy/form-textarea/index.vue": () => import("./app-components-diy-form-textarea-index.94317b03.js"), "../app/components/diy/form-time-scope/index.vue": () => import("./app-components-diy-form-time-scope-index.b11617e4.js"), "../app/components/diy/form-time/index.vue": () => import("./app-components-diy-form-time-index.9395d914.js"), "../app/components/diy/form-video/index.vue": () => import("./app-components-diy-form-video-index.0958e338.js"), "../app/components/diy/form-wechat-name/index.vue": () => import("./app-components-diy-form-wechat-name-index.6f1c20df.js"), "../app/components/diy/graphic-nav/index.vue": () => import("./app-components-diy-graphic-nav-index.bc442cf1.js"), "../app/components/diy/horz-blank/index.vue": () => import("./app-components-diy-horz-blank-index.0e60ef74.js"), "../app/components/diy/horz-line/index.vue": () => import("./app-components-diy-horz-line-index.d58a1980.js"), "../app/components/diy/hot-area/index.vue": () => import("./app-components-diy-hot-area-index.07879ac6.js"), "../app/components/diy/image-ads/index.vue": () => import("./app-components-diy-image-ads-index.13166c70.js"), "../app/components/diy/member-info/index.vue": () => import("./app-components-diy-member-info-index.b1a53cf8.js"), "../app/components/diy/member-level/index.vue": () => import("./app-components-diy-member-level-index.642d8894.js"), "../app/components/diy/notice/index.vue": () => import("./app-components-diy-notice-index.4f523125.js"), "../app/components/diy/picture-show/index.vue": () => import("./app-components-diy-picture-show-index.06787462.js"), "../app/components/diy/rich-text/index.vue": () => import("./app-components-diy-rich-text-index.3d054259.js"), "../app/components/diy/rubik-cube/index.vue": () => import("./app-components-diy-rubik-cube-index.9f63ce13.js"), "../app/components/diy/text/index.vue": () => import("./app-components-diy-text-index.094cb121.js") });
function appDiyGlobKey(folder) {
  return `../app/components/diy/${folder}/index.vue`;
}
function getAppDiyLoader(folder) {
  return appDiyLoaders[appDiyGlobKey(folder)];
}
const ADDON_PAGE_QUERY_KEY = Symbol("addonPageQuery");
const BRIDGE_ADDON_INSTANCE_KEY = Symbol("bridgeAddonInstance");
const WRAPPED = Symbol("addonLifecycleWrapped");
function addonWrapClass(scopeId) {
  if (!(scopeId == null ? void 0 : scopeId.startsWith("data-v-")))
    return "";
  return `addon-wrap-${scopeId.slice("data-v-".length)}`;
}
function runWithDeferredUniHooks(instance, fn) {
  const inst = instance;
  const savedPageInstance = inst.$pageInstance;
  inst.$pageInstance = instance;
  try {
    return fn();
  } finally {
    inst.$pageInstance = savedPageInstance;
  }
}
function invokeAddonPageHooks(instance, hook, args) {
  const hooks = instance[hook];
  if (!Array.isArray(hooks) || hooks.length === 0)
    return;
  for (const raw of hooks) {
    const fn = typeof raw === "function" ? raw : raw.__weh;
    if (typeof fn === "function")
      fn(args);
  }
}
function bindAddonInstance(bridgeRef, instance) {
  if (bridgeRef)
    bridgeRef.value = instance;
}
function unbindAddonInstance(bridgeRef, instance) {
  if (bridgeRef && bridgeRef.value === instance) {
    bridgeRef.value = null;
  }
}
function scheduleInitialPageHooks(instance, pageQuery, bridgeRef, includeLoad) {
  const run = () => {
    bindAddonInstance(bridgeRef, instance);
    if (includeLoad) {
      invokeAddonPageHooks(instance, "onLoad", pageQuery.value);
    }
    invokeAddonPageHooks(instance, "onShow");
  };
  queueMicrotask(() => {
    nextTick(run);
  });
}
function scheduleFragmentHooks(instance, bridgeRef) {
  queueMicrotask(() => {
    nextTick(() => {
      bindAddonInstance(bridgeRef, instance);
      invokeAddonPageHooks(instance, "onShow");
    });
  });
}
function patchSetupOnTarget(target, mode) {
  const originalSetup = target.setup;
  if (!originalSetup)
    return false;
  target.setup = (props, ctx) => {
    const instance = getCurrentInstance();
    const pageQuery = mode === "page" ? inject(ADDON_PAGE_QUERY_KEY, ref({})) : ref({});
    const bridgeRef = mode === "page" ? inject(BRIDGE_ADDON_INSTANCE_KEY, void 0) : void 0;
    const setupResult = runWithDeferredUniHooks(
      instance,
      () => originalSetup.call(target, props, ctx)
    );
    const finish = () => {
      if (mode === "page") {
        scheduleInitialPageHooks(instance, pageQuery, bridgeRef, true);
      } else {
        scheduleFragmentHooks(instance, bridgeRef);
      }
    };
    if (setupResult instanceof Promise) {
      setupResult.then(() => nextTick(finish));
    } else {
      finish();
    }
    onUnmounted(() => unbindAddonInstance(bridgeRef, instance));
    return setupResult;
  };
  return true;
}
function wrapAddonPageComponent(Comp, mode = "page") {
  if (!Comp || Comp[WRAPPED]) {
    return Comp;
  }
  const comp = Comp;
  const target = comp.__vccOpts || comp;
  if (!patchSetupOnTarget(target, mode))
    return Comp;
  Comp[WRAPPED] = true;
  const wrapClass = addonWrapClass(target.__scopeId || comp.__scopeId);
  if (!wrapClass)
    return Comp;
  const Inner = Comp;
  return defineComponent({
    name: mode === "page" ? "AddonPageShell" : "AddonFragmentShell",
    inheritAttrs: false,
    setup(_props, { attrs, slots }) {
      return () => h(
        "div",
        {
          class: wrapClass,
          style: mode === "page" ? { minHeight: "100%" } : void 0
        },
        [h(Inner, attrs, slots)]
      );
    }
  });
}
const emptyDiyLoad = (reason, addonKey, componentName) => {
  console.warn("[addon-loader]", reason, addonKey, componentName);
  return async () => ({ default: null });
};
function loadAddonDiyComponent(addonKey, componentName) {
  return async () => {
    await ensureAddonProdReady();
    if (!isAddonInstalled(addonKey)) {
      return emptyDiyLoad("diy skip, addon not installed", addonKey, componentName)();
    }
    ensureAddonStyles(addonKey);
    const mod = await loadAddonModule(addonKey);
    if (!mod) {
      return emptyDiyLoad("diy skip, addon module missing", addonKey, componentName)();
    }
    const diyMap = mod.diyComponents;
    const loader = diyMap == null ? void 0 : diyMap[componentName];
    if (!loader) {
      return emptyDiyLoad(
        "diy skip, component not in map",
        addonKey,
        componentName
      )();
    }
    try {
      const compMod = await loader();
      const comp = (compMod == null ? void 0 : compMod.default) || compMod;
      if (!comp || typeof comp !== "object" && typeof comp !== "function") {
        return emptyDiyLoad("diy skip, empty component export", addonKey, componentName)();
      }
      return { default: wrapAddonPageComponent(comp, "fragment") };
    } catch (err) {
      console.error("[addon-loader] diy chunk load failed:", addonKey, componentName, err);
      return { default: null };
    }
  };
}
async function loadDiyComponent$1(meta) {
  try {
    if (meta.scope === "app") {
      const loader = getAppDiyLoader(meta.folder);
      if (!loader) {
        console.warn("[diy-loader] app component missing:", meta.folder);
        return null;
      }
      const mod2 = await loader();
      return mod2.default ?? null;
    }
    await ensureAddonProdReady();
    const mod = await loadAddonDiyComponent(meta.addonKey, meta.folder)();
    if (!(mod == null ? void 0 : mod.default)) {
      console.warn(
        "[diy-loader] addon diy missing:",
        meta.addonKey,
        meta.folder,
        meta.vueComponentName
      );
      return null;
    }
    return mod.default;
  } catch (err) {
    console.error("[diy-loader] load failed:", meta.vueComponentName, err);
    return null;
  }
}
async function loadDiyComponent(meta) {
  return loadDiyComponent$1(meta);
}
const __default__ = {
  inheritAttrs: false
};
const _sfc_main$4 = /* @__PURE__ */ defineComponent({
  ...__default__,
  __name: "diy-dynamic-bridge",
  props: {
    componentName: null,
    component: null,
    global: null,
    index: null,
    scrollBool: null
  },
  setup(__props, { expose, emit }) {
    const props = __props;
    const attrs = useAttrs();
    const Comp = shallowRef(null);
    const innerRef = shallowRef(null);
    const retried = ref(false);
    const meta = computed(() => resolveDiyMeta(props.componentName || ""));
    function setInnerRef(el) {
      innerRef.value = el;
    }
    async function loadComp() {
      Comp.value = null;
      innerRef.value = null;
      const entry = meta.value;
      if (!entry) {
        if (props.componentName) {
          console.warn("[diy-dynamic-bridge] unknown componentName:", props.componentName);
        }
        if (!retried.value) {
          retried.value = true;
          void ensureRuntimeDiyRegistry().finally(loadComp);
        }
        return;
      }
      const loaded = await loadDiyComponent(entry);
      if (!loaded) {
        console.warn(
          "[diy-dynamic-bridge] load empty:",
          props.componentName,
          entry.addonKey,
          entry.folder
        );
      }
      Comp.value = loaded;
    }
    onMounted(loadComp);
    watch(() => props.componentName, loadComp);
    watch(meta, loadComp);
    expose({
      getInnerRef: () => innerRef.value
    });
    return (_ctx, _cache) => {
      return unref(Comp) ? (openBlock(), createBlock(resolveDynamicComponent(unref(Comp)), mergeProps({
        key: 0,
        ref: setInnerRef
      }, unref(attrs), {
        component: __props.component,
        global: __props.global,
        index: __props.index,
        scrollBool: __props.scrollBool,
        "onUpdate:componentIsShow": _cache[0] || (_cache[0] = ($event) => emit("update:componentIsShow", $event)),
        onLoadingFn: _cache[1] || (_cache[1] = ($event) => emit("loadingFn", $event))
      }), null, 16, ["component", "global", "index", "scrollBool"])) : createCommentVNode("", true);
    };
  }
});
const _sfc_main$3 = /* @__PURE__ */ defineComponent({
  __name: "copy-right",
  props: {
    textColor: {
      type: String,
      default: "#ccc"
    }
  },
  setup(__props) {
    const systemStore = useSystemStore();
    const diyStore = useDiyStore();
    return (_ctx, _cache) => {
      const _component_v_uni_view = index$g;
      return openBlock(), createBlock(_component_v_uni_view, null, {
        default: withCtx(() => [
          unref(diyStore).mode == "decorate" ? (openBlock(), createBlock(_component_v_uni_view, {
            key: 0,
            class: "flex flex-col justify-center items-center p-[30rpx] text-[22rpx]",
            style: normalizeStyle({ color: __props.textColor })
          }, {
            default: withCtx(() => [
              createTextVNode(" 示例版权信息 ")
            ]),
            _: 1
          }, 8, ["style"])) : (openBlock(), createBlock(_component_v_uni_view, {
            key: 1,
            class: "flex flex-col justify-center items-center p-[30rpx]",
            style: normalizeStyle({ color: __props.textColor })
          }, {
            default: withCtx(() => {
              var _a, _b, _c, _d;
              return [
                ((_a = unref(systemStore).copyright) == null ? void 0 : _a.logo) ? (openBlock(), createElementBlock("img", {
                  key: 0,
                  src: unref(img)(unref(systemStore).copyright.logo),
                  mode: "heightFix",
                  class: "max-h-[60rpx]"
                }, null, 8, ["src"])) : createCommentVNode("", true),
                ((_b = unref(systemStore).copyright) == null ? void 0 : _b.copyright_desc) ? (openBlock(), createBlock(_component_v_uni_view, {
                  key: 1,
                  class: "text-[22rpx] mt-[20rpx]",
                  onClick: _cache[0] || (_cache[0] = ($event) => {
                    var _a2;
                    return ((_a2 = unref(systemStore).copyright) == null ? void 0 : _a2.copyright_link) && unref(redirect)({ url: unref(systemStore).copyright.copyright_link });
                  })
                }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(unref(systemStore).copyright.copyright_desc), 1)
                  ]),
                  _: 1
                })) : createCommentVNode("", true),
                ((_c = unref(systemStore).copyright) == null ? void 0 : _c.icp) ? (openBlock(), createBlock(_component_v_uni_view, {
                  key: 2,
                  class: "text-[22rpx] mt-[20rpx]"
                }, {
                  default: withCtx(() => [
                    createTextVNode(" 备案号：" + toDisplayString(unref(systemStore).copyright.icp), 1)
                  ]),
                  _: 1
                })) : createCommentVNode("", true),
                ((_d = unref(systemStore).copyright) == null ? void 0 : _d.gov_record) ? (openBlock(), createBlock(_component_v_uni_view, {
                  key: 3,
                  class: "text-[22rpx] mt-[20rpx] flex items-center",
                  onClick: _cache[1] || (_cache[1] = ($event) => {
                    var _a2;
                    return ((_a2 = unref(systemStore).copyright) == null ? void 0 : _a2.gov_url) && unref(redirect)({ url: unref(systemStore).copyright.gov_url });
                  })
                }, {
                  default: withCtx(() => [
                    createElementVNode("img", {
                      src: unref(img)("static/resource/images/copy_right.png"),
                      mode: "heightFix",
                      class: "w-[28rpx] h-[28rpx] mr-[10rpx]"
                    }, null, 8, ["src"]),
                    createTextVNode(" " + toDisplayString(unref(systemStore).copyright.gov_record), 1)
                  ]),
                  _: 1
                })) : createCommentVNode("", true)
              ];
            }),
            _: 1
          }, 8, ["style"]))
        ]),
        _: 1
      });
    };
  }
});
const _sfc_main$2 = /* @__PURE__ */ defineComponent({
  __name: "top-tabbar",
  props: {
    data: {
      type: Object,
      default: {}
    },
    // 标题的颜色
    titleColor: {
      type: String,
      default: "#606266"
    },
    // 自定义返回逻辑
    customBack: {
      type: Function,
      default: null
    },
    scrollBool: {
      type: [String, Number],
      default: -1
    },
    // 是否显示导航栏左边返回图标和辅助文字
    isBack: {
      type: Boolean,
      default: true
    },
    isFill: {
      type: Boolean,
      default: true
    }
  },
  setup(__props, { expose }) {
    const props = __props;
    const systemStore = useSystemStore();
    systemStore.systemInfo.platform;
    const diyStore = useDiyStore();
    const isFill = computed(() => {
      let bool = true;
      if (diyStore.imageAdsSameScreen) {
        bool = false;
      } else {
        bool = props.isFill;
      }
      return bool;
    });
    const data = computed(() => {
      return props.data;
    });
    const topStatusBarData = computed(() => {
      if (props.data && props.data.topStatusBar)
        return props.data.topStatusBar;
    });
    const navbarInnerStyle = computed(() => {
      let style = "";
      if (isBackShow) {
        style += "padding-left: 30rpx;";
        if (topStatusBarData.value.style == "style-1")
          style += "padding-right:" + (40 + 30) + "rpx;";
      } else {
        if (topStatusBarData.value.style == "style-1")
          style += "padding-right: 30rpx;";
        style += "padding-left: 30rpx;";
      }
      return style;
    });
    const styleOneFontSize = computed(() => {
      let style = "";
      style += "font-size: 28rpx;";
      style += `color: ${titleTextColor.value};`;
      if (topStatusBarData.value.style == "style-1") {
        style += `text-align: ${topStatusBarData.value.textAlign};`;
      }
      return style;
    });
    const titleTextColor = computed(() => {
      let color = "";
      if (props.scrollBool == 1) {
        color = topStatusBarData.value.rollTextColor;
      } else {
        color = topStatusBarData.value.textColor;
      }
      return color;
    });
    const bgColor = computed(() => {
      let color = "";
      if (props.scrollBool == 1) {
        color = topStatusBarData.value.rollBgColor;
      } else {
        color = topStatusBarData.value.bgColor;
      }
      return color;
    });
    let componentsScrollVal = getStorageSync("componentsScrollValGroup");
    if (componentsScrollVal) {
      componentsScrollVal.TopTabbar = 0;
      setStorageSync("componentsScrollValGroup", componentsScrollVal);
    } else {
      let obj = {
        TopTabbar: 0
      };
      setStorageSync("componentsScrollValGroup", obj);
    }
    let pages = getCurrentPages$1();
    const isBackShow = computed(() => {
      let bool = false;
      if (props.isBack && pages.length > 1) {
        bool = true;
      } else if (currRoute() == "app/pages/auth/index" || currRoute() == "app/pages/auth/login") {
        bool = true;
      }
      return bool;
    });
    const goBack = () => {
      if (!isBackShow.value)
        return;
      if (typeof props.customBack === "function") {
        props.customBack();
      } else {
        if (getCurrentPages$1().length > 1) {
          navigateBack();
        } else {
          redirect({
            url: "/addon/shop/pages/index",
            mode: "reLaunch"
          });
        }
      }
    };
    const capsuleWidth = computed(() => {
      let width = "0px";
      return width;
    });
    const placeholderHeight = ref(0);
    const instance = getCurrentInstance();
    const navbarPlaceholderHeight = () => {
      nextTick(() => {
        const query = createSelectorQuery().in(instance);
        query.select(".ns-navbar-wrap .u-navbar .content-wrap").boundingClientRect((data2) => {
          placeholderHeight.value = data2 ? data2.height : 0;
          systemStore.setTopTabbar({ height: placeholderHeight.value });
          diyStore.$patch((state) => {
            state.topTabarHeight = placeholderHeight.value;
          });
        }).exec();
      });
    };
    let isOpenLocation = false;
    if (topStatusBarData.value && topStatusBarData.value.style == "style-4") {
      isOpenLocation = true;
    }
    const locationVal = useLocation(isOpenLocation);
    locationVal.onLoad();
    locationVal.init();
    onMounted(() => {
      navbarPlaceholderHeight();
      locationVal.refresh();
    });
    const refresh = () => {
      locationVal.refresh();
    };
    expose({
      refresh
    });
    return (_ctx, _cache) => {
      const _component_v_uni_view = index$g;
      const _component_v_uni_image = index$q;
      const _component_v_uni_text = index$i;
      return unref(diyStore).mode != "decorate" && unref(topStatusBarData) ? (openBlock(), createBlock(_component_v_uni_view, {
        key: 0,
        class: normalizeClass(["ns-navbar-wrap", unref(topStatusBarData).style])
      }, {
        default: withCtx(() => [
          createVNode(_component_v_uni_view, {
            class: normalizeClass(["u-navbar z-100", { "fixed": props.scrollBool != -1, "absolute": props.scrollBool == -1 }]),
            style: normalizeStyle({ backgroundColor: unref(bgColor) })
          }, {
            default: withCtx(() => [
              createVNode(_component_v_uni_view, {
                class: "navbar-inner",
                style: normalizeStyle({ width: "100%", height: placeholderHeight.value + "px" })
              }, {
                default: withCtx(() => [
                  unref(topStatusBarData).style == "style-1" ? (openBlock(), createBlock(_component_v_uni_view, {
                    key: 0,
                    class: normalizeClass(["content-wrap", [unref(topStatusBarData).textAlign]]),
                    style: normalizeStyle(unref(navbarInnerStyle))
                  }, {
                    default: withCtx(() => [
                      unref(isBackShow) ? (openBlock(), createBlock(_component_v_uni_view, {
                        key: 0,
                        class: normalizeClass(["back-wrap nc-iconfont nc-icon-zuoV6xx", { "!text-transparent": !unref(isBackShow) }]),
                        style: normalizeStyle({ color: unref(titleTextColor) }),
                        onClick: goBack
                      }, null, 8, ["class", "style"])) : createCommentVNode("", true),
                      createVNode(_component_v_uni_view, {
                        class: "title-wrap",
                        style: normalizeStyle(unref(styleOneFontSize))
                      }, {
                        default: withCtx(() => [
                          createTextVNode(toDisplayString(unref(data).title), 1)
                        ]),
                        _: 1
                      }, 8, ["style"])
                    ]),
                    _: 1
                  }, 8, ["class", "style"])) : createCommentVNode("", true),
                  unref(topStatusBarData).style == "style-2" ? (openBlock(), createBlock(_component_v_uni_view, {
                    key: 1,
                    class: "content-wrap",
                    style: normalizeStyle(unref(navbarInnerStyle)),
                    onClick: _cache[0] || (_cache[0] = ($event) => unref(diyStore).toRedirect(unref(topStatusBarData).link))
                  }, {
                    default: withCtx(() => [
                      createVNode(_component_v_uni_view, {
                        class: normalizeClass(["back-wrap nc-iconfont nc-icon-zuoV6xx", { "!text-transparent": !unref(isBackShow) }]),
                        style: normalizeStyle({ color: unref(titleTextColor) }),
                        onClick: goBack
                      }, null, 8, ["style", "class"]),
                      createVNode(_component_v_uni_view, {
                        class: "title-wrap",
                        style: normalizeStyle({ color: unref(topStatusBarData).textColor })
                      }, {
                        default: withCtx(() => [
                          createVNode(_component_v_uni_view, null, {
                            default: withCtx(() => [
                              createVNode(_component_v_uni_image, {
                                src: unref(img)(unref(topStatusBarData).imgUrl),
                                mode: "heightFix"
                              }, null, 8, ["src"])
                            ]),
                            _: 1
                          }),
                          createVNode(_component_v_uni_view, {
                            style: normalizeStyle({ color: unref(topStatusBarData).textColor })
                          }, {
                            default: withCtx(() => [
                              createTextVNode(toDisplayString(unref(data).title), 1)
                            ]),
                            _: 1
                          }, 8, ["style"])
                        ]),
                        _: 1
                      }, 8, ["style"])
                    ]),
                    _: 1
                  }, 8, ["style"])) : createCommentVNode("", true),
                  unref(topStatusBarData).style == "style-3" ? (openBlock(), createBlock(_component_v_uni_view, {
                    key: 2,
                    style: normalizeStyle(unref(navbarInnerStyle)),
                    class: "content-wrap"
                  }, {
                    default: withCtx(() => [
                      unref(isBackShow) ? (openBlock(), createBlock(_component_v_uni_view, {
                        key: 0,
                        class: normalizeClass(["back-wrap nc-iconfont nc-icon-zuoV6xx", { "!text-transparent": !unref(isBackShow) }]),
                        style: normalizeStyle({ color: unref(titleTextColor) }),
                        onClick: goBack
                      }, null, 8, ["style", "class"])) : createCommentVNode("", true),
                      createVNode(_component_v_uni_view, {
                        class: "title-wrap",
                        onClick: _cache[1] || (_cache[1] = ($event) => unref(diyStore).toRedirect(unref(topStatusBarData).link))
                      }, {
                        default: withCtx(() => [
                          createVNode(_component_v_uni_image, {
                            src: unref(img)(unref(topStatusBarData).imgUrl),
                            mode: "heightFix"
                          }, null, 8, ["src"])
                        ]),
                        _: 1
                      }),
                      createVNode(_component_v_uni_view, {
                        class: "search",
                        onClick: _cache[2] || (_cache[2] = ($event) => unref(diyStore).toRedirect(unref(topStatusBarData).link)),
                        style: normalizeStyle({ height: unref(systemStore).menuButtonInfo.height - 2 + "px", lineHeight: unref(systemStore).menuButtonInfo.height - 2 + "px" })
                      }, {
                        default: withCtx(() => [
                          createVNode(_component_v_uni_text, { class: "nc-iconfont nc-icon-sousuo-duanV6xx1 text-[24rpx] absolute left-[20rpx]" }),
                          createVNode(_component_v_uni_text, { class: "text-[24rpx]" }, {
                            default: withCtx(() => [
                              createTextVNode(toDisplayString(unref(topStatusBarData).inputPlaceholder), 1)
                            ]),
                            _: 1
                          })
                        ]),
                        _: 1
                      }, 8, ["style"]),
                      createVNode(_component_v_uni_view, {
                        style: normalizeStyle({ "width": unref(capsuleWidth) })
                      }, null, 8, ["style"])
                    ]),
                    _: 1
                  }, 8, ["style"])) : createCommentVNode("", true),
                  unref(topStatusBarData).style == "style-4" ? (openBlock(), createBlock(_component_v_uni_view, {
                    key: 3,
                    style: normalizeStyle(unref(navbarInnerStyle)),
                    class: "content-wrap"
                  }, {
                    default: withCtx(() => [
                      createVNode(_component_v_uni_view, {
                        class: normalizeClass(["back-wrap nc-iconfont nc-icon-zuoV6xx", { "!text-transparent": !unref(isBackShow) }]),
                        style: normalizeStyle({ color: unref(titleTextColor) }),
                        onClick: goBack
                      }, null, 8, ["style", "class"]),
                      createVNode(_component_v_uni_text, {
                        class: "nc-iconfont nc-icon-dizhiguanliV6xx text-[28rpx]",
                        style: normalizeStyle({ color: unref(topStatusBarData).textColor })
                      }, null, 8, ["style"]),
                      unref(systemStore).diyAddressInfo ? (openBlock(), createBlock(_component_v_uni_view, {
                        key: 0,
                        class: "title-wrap",
                        onClick: _cache[3] || (_cache[3] = withModifiers(($event) => unref(locationVal).reposition(), ["stop"])),
                        style: normalizeStyle({ color: unref(topStatusBarData).textColor })
                      }, {
                        default: withCtx(() => [
                          createTextVNode(toDisplayString(unref(systemStore).diyAddressInfo.community), 1)
                        ]),
                        _: 1
                      }, 8, ["style"])) : (openBlock(), createBlock(_component_v_uni_view, {
                        key: 1,
                        class: "title-wrap",
                        onClick: _cache[4] || (_cache[4] = withModifiers(($event) => unref(locationVal).reposition(), ["stop"])),
                        style: normalizeStyle({ color: unref(topStatusBarData).textColor })
                      }, {
                        default: withCtx(() => [
                          createTextVNode(toDisplayString(unref(systemStore).defaultPositionAddress), 1)
                        ]),
                        _: 1
                      }, 8, ["style"])),
                      createVNode(_component_v_uni_text, {
                        class: "nc-iconfont nc-icon-youV6xx text-[26rpx]",
                        onClick: _cache[5] || (_cache[5] = withModifiers(($event) => unref(locationVal).reposition(), ["stop"])),
                        style: normalizeStyle({ color: unref(topStatusBarData).textColor })
                      }, null, 8, ["style"])
                    ]),
                    _: 1
                  }, 8, ["style"])) : createCommentVNode("", true)
                ]),
                _: 1
              }, 8, ["style"])
            ]),
            _: 1
          }, 8, ["class", "style"]),
          unref(isFill) ? (openBlock(), createBlock(_component_v_uni_view, {
            key: 0,
            class: "u-navbar-placeholder",
            style: normalizeStyle({ width: "100%", paddingTop: placeholderHeight.value + "px" })
          }, null, 8, ["style"])) : createCommentVNode("", true)
        ]),
        _: 1
      }, 8, ["class"])) : createCommentVNode("", true);
    };
  }
});
const topTabbar = /* @__PURE__ */ _export_sfc(_sfc_main$2, [["__scopeId", "data-v-8eebd269"]]);
const _sfc_main$1 = /* @__PURE__ */ defineComponent({
  __name: "pop-ads",
  props: {
    data: {
      type: Object,
      default: () => ({})
    }
  },
  setup(__props) {
    const props = __props;
    const diyStore = useDiyStore();
    const data = computed(() => {
      var _a;
      return ((_a = props.data) == null ? void 0 : _a.popWindow) || {};
    });
    const isCouponType = computed(() => {
      var _a;
      return ((_a = data.value) == null ? void 0 : _a.type) === "coupon";
    });
    const adsPopShow = ref(false);
    const claiming = ref(false);
    const popupInfo = ref(null);
    const couponList = ref([]);
    const allReceived = ref(false);
    const posterImageUrl = computed(() => {
      var _a, _b, _c, _d, _e, _f;
      return ((_a = data.value) == null ? void 0 : _a.bgImage) || ((_b = data.value) == null ? void 0 : _b.imageUrl) || ((_c = data.value) == null ? void 0 : _c.bg_img) || ((_d = popupInfo.value) == null ? void 0 : _d.bgImage) || ((_e = popupInfo.value) == null ? void 0 : _e.imageUrl) || ((_f = popupInfo.value) == null ? void 0 : _f.bg_img) || "";
    });
    const displayTitle = computed(() => {
      var _a, _b;
      return ((_a = popupInfo.value) == null ? void 0 : _a.title) || ((_b = data.value) == null ? void 0 : _b.title) || "新人专享礼券包";
    });
    const displaySubtitle = computed(() => {
      var _a, _b;
      return ((_a = popupInfo.value) == null ? void 0 : _a.subtitle) || ((_b = data.value) == null ? void 0 : _b.subtitle) || "下单立减，一键领取到账";
    });
    const displayBtnText = computed(() => {
      var _a, _b;
      return ((_a = popupInfo.value) == null ? void 0 : _a.btn_text) || ((_b = data.value) == null ? void 0 : _b.btn_text) || "一键领取";
    });
    const formatMoney = (val) => {
      const n = Number(val || 0);
      return Number.isInteger(n) ? String(n) : n.toFixed(2).replace(/\.?0+$/, "");
    };
    const storageKey = () => `${data.value.id || "default"}_pop_window_count`;
    const loadPopupCouponsAndShow = async () => {
      if (diyStore.mode == "decorate" || !data.value.show)
        return;
      const popWindowCount = getStorageSync(storageKey());
      if (popWindowCount && popWindowCount !== "always")
        return;
      try {
        const ids = Array.isArray(data.value.coupon_ids) ? data.value.coupon_ids.join(",") : data.value.coupon_ids || "";
        const res = await getPopupCoupons(ids ? { coupon_ids: ids } : {});
        const info = (res == null ? void 0 : res.data) || {};
        popupInfo.value = info;
        couponList.value = Array.isArray(info.coupons) ? info.coupons : [];
        const canClaimCount = couponList.value.filter((c) => Number(c.can_receive) === 1).length;
        const everyReceived = couponList.value.length > 0 && couponList.value.every((c) => Number(c.is_received) === 1 || Number(c.can_receive) === 0);
        allReceived.value = Number(info.all_received) === 1 || canClaimCount === 0 || everyReceived;
        if (couponList.value.length > 0 && canClaimCount > 0 && !allReceived.value) {
          adsPopShow.value = true;
        }
      } catch (e) {
      }
    };
    onMounted(() => {
      nextTick(() => {
        if (data.value.count == "always") {
          removeStorageSync(storageKey());
        }
        if (isCouponType.value) {
          loadPopupCouponsAndShow();
          if (getStorageSync("isOnLoad")) {
            removeStorageSync("isOnLoad");
          }
          return;
        }
        if (getStorageSync("isOnLoad")) {
          adsPopupShow();
          removeStorageSync("isOnLoad");
        }
      });
    });
    const popWindowStyle = () => {
      const MAX_WIDTH = 290;
      const MAX_HEIGHT = 410;
      const REFER_WIDTH = 290;
      const REFER_HEIGHT = 290;
      const scale = data.value.imgHeight / data.value.imgWidth;
      let width, height;
      if (scale <= REFER_HEIGHT / REFER_WIDTH) {
        width = MAX_WIDTH;
        height = width * scale;
      } else {
        height = MAX_HEIGHT;
        width = height / scale;
      }
      return `height:${height * 2}rpx;width:${width * 2}rpx;`;
    };
    const adsPopupShow = () => {
      if (diyStore.mode == "decorate" || !data.value.show)
        return false;
      const popWindowCount = getStorageSync(storageKey());
      if (popWindowCount === "always" || popWindowCount == "") {
        adsPopShow.value = true;
      }
    };
    const adsPopupClose = () => {
      adsPopShow.value = false;
      setStorageSync(storageKey(), data.value.count || "once");
    };
    const handleCouponAction = async () => {
      var _a, _b;
      if (allReceived.value) {
        adsPopupClose();
        redirect({ url: "/addon/home_service/user/pages/goods/list" });
        return;
      }
      if (!getToken()) {
        adsPopShow.value = false;
        useLogin().setLoginBack({ url: "/addon/home_service/user/pages/index" });
        return;
      }
      if (claiming.value)
        return;
      claiming.value = true;
      try {
        const ids = couponList.value.filter((c) => c.can_receive == 1).map((c) => c.id);
        const res = await claimPopupCoupons(ids.length ? { coupon_ids: ids.join(",") } : {});
        const result = (res == null ? void 0 : res.data) || {};
        const claimedCount = Number(result.claimed_count || 0);
        const claimedSet = new Set((result.claimed_ids || []).map((x) => Number(x)));
        couponList.value = couponList.value.map((c) => {
          if (claimedSet.has(Number(c.id))) {
            return { ...c, is_received: 1, can_receive: 0 };
          }
          return c;
        });
        if (claimedCount > 0) {
          allReceived.value = true;
          setStorageSync(storageKey(), data.value.count || "once");
          showToast({ title: `成功领取 ${claimedCount} 张优惠券`, icon: "success" });
          adsPopShow.value = false;
        } else {
          const firstSkip = ((_b = (_a = result.skipped) == null ? void 0 : _a[0]) == null ? void 0 : _b.reason) || "暂无可领取优惠券";
          showToast({ title: firstSkip, icon: "none" });
          allReceived.value = couponList.value.every((c) => c.can_receive == 0 && c.is_received == 1);
          if (allReceived.value) {
            adsPopShow.value = false;
          }
        }
      } catch (e) {
        const msg = (e == null ? void 0 : e.msg) || (e == null ? void 0 : e.message) || "领取失败，请稍后重试";
        showToast({ title: msg, icon: "none" });
      } finally {
        claiming.value = false;
      }
    };
    return (_ctx, _cache) => {
      const _component_v_uni_image = index$q;
      const _component_v_uni_view = index$g;
      const _component_v_uni_text = index$i;
      const _component_v_uni_scroll_view = ScrollView;
      const _component_v_uni_button = index$x;
      const _component_u_popup = resolveEasycom(resolveDynamicComponent("u-popup"), __easycom_7);
      return openBlock(), createBlock(_component_v_uni_view, {
        onTouchmove: _cache[3] || (_cache[3] = withModifiers(() => {
        }, ["prevent", "stop"])),
        class: "share-popup"
      }, {
        default: withCtx(() => [
          createVNode(_component_u_popup, {
            show: adsPopShow.value,
            mode: "center",
            onClose: adsPopupClose,
            overlayOpacity: "0.55",
            bgColor: "transparent"
          }, {
            default: withCtx(() => [
              unref(isCouponType) ? (openBlock(), createBlock(_component_v_uni_view, {
                key: 0,
                onTouchmove: _cache[0] || (_cache[0] = withModifiers(() => {
                }, ["prevent", "stop"])),
                class: "flex flex-col items-center"
              }, {
                default: withCtx(() => [
                  unref(posterImageUrl) ? (openBlock(), createBlock(_component_v_uni_view, {
                    key: 0,
                    class: "coupon-poster-wrap",
                    onClick: handleCouponAction
                  }, {
                    default: withCtx(() => [
                      createVNode(_component_v_uni_image, {
                        src: unref(img)(unref(posterImageUrl)),
                        mode: "widthFix",
                        class: normalizeClass(["coupon-poster-img", { "is-claiming": claiming.value }])
                      }, null, 8, ["src", "class"])
                    ]),
                    _: 1
                  })) : (openBlock(), createBlock(_component_v_uni_view, {
                    key: 1,
                    class: "coupon-pop-card"
                  }, {
                    default: withCtx(() => [
                      createVNode(_component_v_uni_view, { class: "coupon-pop-header" }, {
                        default: withCtx(() => [
                          createVNode(_component_v_uni_view, { class: "coupon-pop-tag" }, {
                            default: withCtx(() => [
                              createTextVNode("限时福利")
                            ]),
                            _: 1
                          }),
                          createVNode(_component_v_uni_view, { class: "coupon-pop-title" }, {
                            default: withCtx(() => [
                              createTextVNode(toDisplayString(unref(displayTitle)), 1)
                            ]),
                            _: 1
                          }),
                          unref(displaySubtitle) ? (openBlock(), createBlock(_component_v_uni_view, {
                            key: 0,
                            class: "coupon-pop-subtitle"
                          }, {
                            default: withCtx(() => [
                              createTextVNode(toDisplayString(unref(displaySubtitle)), 1)
                            ]),
                            _: 1
                          })) : createCommentVNode("", true)
                        ]),
                        _: 1
                      }),
                      createVNode(_component_v_uni_scroll_view, {
                        "scroll-y": "",
                        class: "coupon-pop-list"
                      }, {
                        default: withCtx(() => [
                          (openBlock(true), createElementBlock(Fragment, null, renderList(couponList.value, (item) => {
                            return openBlock(), createBlock(_component_v_uni_view, {
                              key: item.id,
                              class: "coupon-ticket"
                            }, {
                              default: withCtx(() => [
                                createVNode(_component_v_uni_view, { class: "coupon-ticket-left" }, {
                                  default: withCtx(() => [
                                    createVNode(_component_v_uni_view, { class: "coupon-price-row" }, {
                                      default: withCtx(() => [
                                        createVNode(_component_v_uni_text, { class: "coupon-yuan" }, {
                                          default: withCtx(() => [
                                            createTextVNode("¥")
                                          ]),
                                          _: 1
                                        }),
                                        createVNode(_component_v_uni_text, { class: "coupon-amount" }, {
                                          default: withCtx(() => [
                                            createTextVNode(toDisplayString(formatMoney(item.price)), 1)
                                          ]),
                                          _: 2
                                        }, 1024)
                                      ]),
                                      _: 2
                                    }, 1024),
                                    createVNode(_component_v_uni_view, { class: "coupon-cond" }, {
                                      default: withCtx(() => [
                                        createTextVNode(toDisplayString(Number(item.min_condition_money) > 0 ? `满${formatMoney(item.min_condition_money)}元可用` : "无门槛"), 1)
                                      ]),
                                      _: 2
                                    }, 1024)
                                  ]),
                                  _: 2
                                }, 1024),
                                createVNode(_component_v_uni_view, { class: "coupon-ticket-divider" }),
                                createVNode(_component_v_uni_view, { class: "coupon-ticket-right" }, {
                                  default: withCtx(() => [
                                    createVNode(_component_v_uni_view, { class: "coupon-name" }, {
                                      default: withCtx(() => [
                                        createTextVNode(toDisplayString(item.title), 1)
                                      ]),
                                      _: 2
                                    }, 1024),
                                    createVNode(_component_v_uni_view, { class: "coupon-valid" }, {
                                      default: withCtx(() => [
                                        createTextVNode(toDisplayString(item.valid_time), 1)
                                      ]),
                                      _: 2
                                    }, 1024),
                                    createVNode(_component_v_uni_view, { class: "coupon-status-row" }, {
                                      default: withCtx(() => [
                                        item.is_received == 1 && item.can_receive == 0 ? (openBlock(), createBlock(_component_v_uni_text, {
                                          key: 0,
                                          class: "coupon-badge badge-done"
                                        }, {
                                          default: withCtx(() => [
                                            createTextVNode("已领取")
                                          ]),
                                          _: 1
                                        })) : item.is_available == 0 ? (openBlock(), createBlock(_component_v_uni_text, {
                                          key: 1,
                                          class: "coupon-badge badge-off"
                                        }, {
                                          default: withCtx(() => [
                                            createTextVNode(toDisplayString(item.unavailable_reason || "不可领"), 1)
                                          ]),
                                          _: 2
                                        }, 1024)) : (openBlock(), createBlock(_component_v_uni_text, {
                                          key: 2,
                                          class: "coupon-badge badge-ok"
                                        }, {
                                          default: withCtx(() => [
                                            createTextVNode("待领取")
                                          ]),
                                          _: 1
                                        }))
                                      ]),
                                      _: 2
                                    }, 1024)
                                  ]),
                                  _: 2
                                }, 1024)
                              ]),
                              _: 2
                            }, 1024);
                          }), 128))
                        ]),
                        _: 1
                      }),
                      createVNode(_component_v_uni_view, { class: "coupon-pop-footer" }, {
                        default: withCtx(() => [
                          createVNode(_component_v_uni_button, {
                            class: normalizeClass(["coupon-claim-btn", { "is-done": allReceived.value }]),
                            disabled: claiming.value,
                            onClick: handleCouponAction
                          }, {
                            default: withCtx(() => [
                              createTextVNode(toDisplayString(claiming.value ? "领取中..." : allReceived.value ? "已领取，去使用" : unref(displayBtnText)), 1)
                            ]),
                            _: 1
                          }, 8, ["class", "disabled"])
                        ]),
                        _: 1
                      })
                    ]),
                    _: 1
                  })),
                  createVNode(_component_v_uni_view, {
                    onClick: adsPopupClose,
                    class: "coupon-close-circle",
                    "aria-label": "关闭弹窗"
                  }, {
                    default: withCtx(() => [
                      createVNode(_component_v_uni_view, { class: "coupon-close-line line-1" }),
                      createVNode(_component_v_uni_view, { class: "coupon-close-line line-2" })
                    ]),
                    _: 1
                  })
                ]),
                _: 1
              })) : unref(data) && unref(data).imgUrl ? (openBlock(), createBlock(_component_v_uni_view, {
                key: 1,
                onTouchmove: _cache[2] || (_cache[2] = withModifiers(() => {
                }, ["prevent", "stop"])),
                class: "flex flex-col items-center"
              }, {
                default: withCtx(() => [
                  createVNode(_component_v_uni_image, {
                    src: unref(img)(unref(data).imgUrl),
                    style: normalizeStyle(popWindowStyle()),
                    onClick: _cache[1] || (_cache[1] = ($event) => unref(diyStore).toRedirect(unref(data).link))
                  }, null, 8, ["src", "style"]),
                  createVNode(_component_v_uni_text, {
                    onClick: adsPopupClose,
                    class: "mt-[50rpx] nc-iconfont nc-icon-cuohaoV6xx1 !text-[50rpx] text-[#fff]"
                  })
                ]),
                _: 1
              })) : createCommentVNode("", true)
            ]),
            _: 1
          }, 8, ["show"])
        ]),
        _: 1
      });
    };
  }
});
const popAds = /* @__PURE__ */ _export_sfc(_sfc_main$1, [["__scopeId", "data-v-c04dc4a0"]]);
function useDiyGroup(params = {}) {
  const showCopyright = ref(false);
  let scrollVal = "";
  const componentsScrollBool = ref({});
  const diyStore = useDiyStore();
  const positionFixed = ref(["fixed", "top_fixed", "right_fixed", "bottom_fixed", "left_fixed"]);
  const data = computed(() => {
    if (diyStore.mode == "decorate") {
      return diyStore;
    }
    return params.data;
  });
  watch(
    () => [diyStore.mode, diyStore.pageMode, diyStore.global, diyStore.value],
    () => {
      if (diyStore.mode !== "decorate" || !params.data)
        return;
      params.data.pageMode = diyStore.pageMode;
      params.data.global = diyStore.global;
      params.data.value = diyStore.value;
    },
    { deep: true, immediate: true }
  );
  const getComponentClass = (index, component) => {
    const obj = {
      relative: true,
      selected: diyStore.currentIndex == index,
      decorate: diyStore.mode == "decorate"
    };
    obj["top-fixed-" + diyStore.topFixedStatus] = true;
    if (component.position && positionFixed.value.indexOf(component.position) != -1) {
      obj["ignore-draggable-element"] = true;
    } else {
      obj["draggable-element"] = true;
    }
    if (component.componentName == "ImageAds") {
      obj["overflow-hidden"] = true;
    }
    return obj;
  };
  const isShowPlaceHolder = (index, component) => {
    if (diyStore.mode == "decorate") {
      const el = document.getElementById("componentList");
      if (el && el.children.length && el.children[index]) {
        const height = el.children[index].offsetHeight;
        let top = 0;
        if (component.margin.top < 0) {
          top = component.margin.top * 2 * -1;
          if (top > height) {
            return false;
          }
        }
      }
      return true;
    }
    return false;
  };
  const onMountedLifeCycle = () => {
    onMounted(() => {
      if (diyStore.mode == "decorate") {
        const el = document.getElementById("componentList");
        const sortable = Sortable.create(el, {
          draggable: ".draggable-element",
          animation: 200,
          onEnd: (event) => {
            const temp = diyStore.value[event.oldIndex];
            diyStore.value.splice(event.oldIndex, 1);
            diyStore.value.splice(event.newIndex, 0, temp);
            nextTick(() => {
              sortable.sort(range$1(diyStore.value.length).map((value) => {
                return value.toString();
              }));
              diyStore.postMessage(event.newIndex, diyStore.value[event.newIndex]);
            });
          }
        });
      }
      nextTick(() => {
        setTimeout(() => {
          scrollVal = getStorageSync("componentsScrollValGroup");
          if (scrollVal) {
            for (const key in scrollVal) {
              componentsScrollBool.value[key] = -1;
            }
          }
          showCopyright.value = true;
        }, 500);
      });
    });
  };
  const refresh = () => {
    nextTick(() => {
      let time = null;
      const fn = () => {
        var _a;
        diyStore.componentRefs = params.getFormRef().componentRefs;
        data.value.componentRefs = params.getFormRef().componentRefs;
        (_a = params.getFormRef().componentRefs.topTabbarRef) == null ? void 0 : _a.refresh();
        if (time)
          clearInterval(time);
      };
      const getPass = () => {
        let pass = false;
        try {
          params.getFormRef();
          pass = true;
        } catch (e) {
          pass = false;
        }
        if (pass) {
          fn();
        }
        return pass;
      };
      if (!getPass()) {
        time = setInterval(() => {
          getPass();
        }, 100);
      }
    });
  };
  const placeholderEvent = () => {
  };
  const isPagesHide = ref(false);
  onShow(() => {
    isPagesHide.value = false;
  });
  onHide(() => {
    isPagesHide.value = true;
    if (diyStore.global && diyStore.global.bottomTabBar) {
      diyStore.global.bottomTabBar.isShow = false;
    }
  });
  const scrollValStr = ref();
  const onPageScrollLifeCycle = () => {
    onPageScroll((e) => {
      if (scrollVal && !isPagesHide.value) {
        for (const key in scrollVal) {
          if (e.scrollTop <= 0) {
            componentsScrollBool.value[key] = -1;
          } else if (e.scrollTop > scrollVal[key]) {
            componentsScrollBool.value[key] = 1;
          } else {
            componentsScrollBool.value[key] = 2;
          }
        }
      }
    });
  };
  return {
    scrollV: scrollValStr,
    data,
    componentsScrollBool,
    showCopyright,
    placeholderEvent,
    refresh,
    isShowPlaceHolder,
    getComponentClass,
    onPageScroll: onPageScrollLifeCycle,
    onMounted: onMountedLifeCycle
  };
}
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "index",
  props: ["data"],
  setup(__props, { expose }) {
    const props = __props;
    const instance = getCurrentInstance();
    const getFormRef = () => {
      return {
        componentRefs: instance.refs
      };
    };
    const diyStore = useDiyStore();
    const diyGroup2 = useDiyGroup({
      ...props,
      getFormRef
    });
    const data = diyGroup2.data;
    function scrollBoolFor(name) {
      const box = diyGroup2.componentsScrollBool;
      const val = (box == null ? void 0 : box.value) ?? box;
      return val == null ? void 0 : val[name];
    }
    function getScrollBool(componentName) {
      const meta = resolveDiyMeta(componentName);
      if (!(meta == null ? void 0 : meta.scrollBool))
        return void 0;
      return scrollBoolFor(meta.vueComponentName);
    }
    function bindDiyRef(componentName, bridgeEl) {
      var _a;
      if (!(instance == null ? void 0 : instance.refs) || !bridgeEl)
        return;
      const key = `diy${componentName}Ref`;
      const inner = ((_a = bridgeEl.getInnerRef) == null ? void 0 : _a.call(bridgeEl)) ?? null;
      if (!inner)
        return;
      const refs = instance.refs;
      if (!refs[key]) {
        refs[key] = inner;
        return;
      }
      if (Array.isArray(refs[key])) {
        if (!refs[key].includes(inner))
          refs[key].push(inner);
        return;
      }
      refs[key] = [refs[key], inner];
    }
    diyGroup2.onMounted();
    diyGroup2.onPageScroll();
    ensureRuntimeDiyRegistry().catch(() => {
    });
    expose({
      refresh: diyGroup2.refresh,
      getFormRef
    });
    return (_ctx, _cache) => {
      const _component_v_uni_view = index$g;
      const _component_diy_dynamic_bridge = resolveEasycom(resolveDynamicComponent("diy-dynamic-bridge"), _sfc_main$4);
      const _component_copy_right = resolveEasycom(resolveDynamicComponent("copy-right"), _sfc_main$3);
      const _component_tabbar = resolveEasycom(resolveDynamicComponent("tabbar"), __easycom_2);
      return openBlock(), createBlock(_component_v_uni_view, {
        class: "diy-group",
        id: "componentList"
      }, {
        default: withCtx(() => {
          var _a, _b;
          return [
            unref(data).global && Object.keys(unref(data).global).length && unref(data).global.topStatusBar && unref(data).global.topStatusBar.isShow ? (openBlock(), createBlock(topTabbar, {
              key: 0,
              scrollBool: scrollBoolFor("TopTabbar"),
              ref: "topTabbarRef",
              data: unref(data).global
            }, null, 8, ["scrollBool", "data"])) : createCommentVNode("", true),
            unref(data).global && Object.keys(unref(data).global).length && unref(data).global.popWindow && unref(data).global.popWindow.show ? (openBlock(), createBlock(popAds, {
              key: 1,
              ref: "popAbsRef",
              data: unref(data).global
            }, null, 8, ["data"])) : createCommentVNode("", true),
            (openBlock(true), createElementBlock(Fragment, null, renderList(unref(data).value, (component, index) => {
              return withDirectives((openBlock(), createBlock(_component_v_uni_view, {
                key: component.id,
                onClick: ($event) => unref(diyStore).changeCurrentIndex(index, component),
                class: normalizeClass(unref(diyGroup2).getComponentClass(index, component)),
                style: normalizeStyle(component.pageStyle)
              }, {
                default: withCtx(() => [
                  createVNode(_component_v_uni_view, {
                    class: "relative",
                    style: normalizeStyle({ marginTop: component.margin.top < 0 ? component.margin.top * 2 + "rpx" : "0", marginBottom: component.margin.bottom < 0 ? component.margin.bottom * 2 + "rpx" : "0" })
                  }, {
                    default: withCtx(() => [
                      unref(diyGroup2).isShowPlaceHolder(index, component) ? (openBlock(), createBlock(_component_v_uni_view, {
                        key: 0,
                        class: "absolute w-full z-1",
                        style: normalizeStyle({ height: component.margin.top * 2 * -1 + "rpx" }),
                        onClick: withModifiers(unref(diyGroup2).placeholderEvent, ["stop"])
                      }, null, 8, ["style", "onClick"])) : createCommentVNode("", true),
                      component.componentName ? (openBlock(), createBlock(_component_diy_dynamic_bridge, {
                        key: 1,
                        ref_for: true,
                        ref: (el) => bindDiyRef(component.componentName, el),
                        componentName: component.componentName,
                        scrollBool: getScrollBool(component.componentName),
                        component,
                        global: unref(data).global,
                        index,
                        "onUpdate:componentIsShow": ($event) => component.componentIsShow = $event
                      }, null, 8, ["componentName", "scrollBool", "component", "global", "index", "onUpdate:componentIsShow"])) : createCommentVNode("", true)
                    ]),
                    _: 2
                  }, 1032, ["style"])
                ]),
                _: 2
              }, 1032, ["onClick", "class", "style"])), [
                [vShow, component.componentIsShow]
              ]);
            }), 128)),
            unref(data).global && ((_a = unref(diyGroup2).showCopyright) == null ? void 0 : _a.value) !== false && unref(data).global.copyright && unref(data).global.copyright.isShow ? (openBlock(), createBlock(_component_copy_right, {
              key: 2,
              textColor: unref(data).global.copyright.textColor
            }, null, 8, ["textColor"])) : createCommentVNode("", true),
            unref(diyStore).mode == "" && unref(data).global && unref(data).global.bottomTabBar && unref(data).global.bottomTabBar.isShow ? (openBlock(), createElementBlock(Fragment, { key: 3 }, [
              createVNode(_component_v_uni_view, { class: "pt-[20rpx]" }),
              createVNode(_component_tabbar, {
                addon: (_b = unref(data).global.bottomTabBar.designNav) == null ? void 0 : _b.key
              }, null, 8, ["addon"])
            ], 64)) : createCommentVNode("", true)
          ];
        }),
        _: 1
      });
    };
  }
});
const diyGroup = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-f84d20b5"]]);
export {
  ADDON_PAGE_QUERY_KEY as A,
  diyGroup as d
};
