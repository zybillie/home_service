/* __addonChunkWindiInjected:tabbar_631fb4af */(function(i,c){if(typeof document==="undefined"||!c)return;const k="adw-"+i;if(document.getElementById(k))return;const s=document.createElement("style");s.id=k;s.textContent=c;document.head.appendChild(s)})("tabbar_631fb4af",".bg-white{\n  --tw-bg-opacity: 1;\n  background-color: rgba(255, 255, 255, var(--tw-bg-opacity));\n}.flex{\n  display: flex;\n}.py-\\[5rpx\\]{\n  padding-top: 0.15625rem;\n  padding-bottom: 0.15625rem;\n}");
/* __addonChunkCssInjected:3b466898 */(function(h,c){if(typeof document==="undefined")return;const k="adc-"+h;if(document.getElementById(k))return;const s=document.createElement("style");s.id=k;s.textContent=c;document.head.appendChild(s)})("3b466898",".addon-wrap-3b466898 .tab-bar-placeholder{padding-bottom:calc(constant(safe-area-inset-bottom) + 50px);padding-bottom:calc(env(safe-area-inset-bottom) + 50px)}.addon-wrap-3b466898 .safe-area{background:white;width:100%;padding-bottom:calc(constant(safe-area-inset-bottom) + 1px);padding-bottom:calc(env(safe-area-inset-bottom) + 1px)}.addon-wrap-3b466898 .custom-tabbar .u-tabbar-item__icon .u-icon__img{width:19px!important;height:19px!important}.addon-wrap-3b466898 .custom-tabbar .u-tabbar-item__text{font-size:.625rem!important}");
import { b as useConfigStore, aX as getActiveAddonPageRoute, aU as currShareRoute, aT as currRoute, R as createSelectorQuery, Y as setStorageSync, d as img, aY as cloneDeep, r as redirect, h as index$g } from "./auth.fe3b77d8.js";
import { _ as __easycom_0 } from "./u-tabbar-item.fb38038b.js";
import { defineComponent, reactive, watch, computed, getCurrentInstance, nextTick, resolveDynamicComponent, openBlock, createElementBlock, Fragment, createVNode, unref, withCtx, normalizeStyle, renderList, createBlock, createCommentVNode } from "/wap/assets/shared/vue.js";
import { r as resolveEasycom } from "./uni-app.es.f125ad9a.js";
import { _ as __easycom_6 } from "./u-tabbar.9bccd297.js";
import "./tabbar.vue_vue_type_style_index_1_scoped_3b466898_lang.36e79d8d.js";
import { _ as _export_sfc } from "./_plugin-vue_export-helper.cc2b3d55.js";
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "tabbar",
  props: {
    addon: {
      type: String,
      default: ""
    },
    color: {
      type: Object,
      default: () => {
        return {
          backgroundColor: "",
          // 背景色
          textColor: "",
          // 文字颜色
          textHoverColor: ""
          // 文字选中颜色
        };
      }
    },
    border: {
      type: Boolean,
      default: true
    }
  },
  setup(__props) {
    const props = __props;
    let addon = props.addon;
    const configStore = useConfigStore();
    if (!addon && configStore.addon) {
      addon = configStore.addon;
    }
    const tabbar = reactive({});
    const setTabbar = () => {
      let list = cloneDeep(useConfigStore().tabbarList);
      if (list.length == 1) {
        Object.assign(tabbar, list[0]);
      } else {
        let isExist = false;
        for (let i = 0; i < list.length; i++) {
          if (list[i].key == addon) {
            Object.assign(tabbar, list[i]);
            isExist = true;
            break;
          }
        }
        if (!isExist) {
          let count = 0;
          let singleTabbar = {};
          try {
            if (list) {
              list.forEach((item) => {
                if (item.info.type == "app") {
                  count++;
                  singleTabbar = item;
                }
              });
            }
            if (count == 1) {
              Object.assign(tabbar, singleTabbar);
            }
          } catch (e) {
          }
        }
      }
      if (props.color) {
        for (let key in props.color) {
          if (props.color[key] && tabbar.value[key]) {
            tabbar.value[key] = props.color[key];
          }
        }
      }
    };
    setTabbar();
    watch(
      () => useConfigStore().addon,
      (newAddon, oldAddon) => {
        if (!props.addon && newAddon !== oldAddon) {
          addon = newAddon;
          setTabbar();
        }
      },
      { immediate: true, deep: true }
      // 立即执行 + 深度监听
    );
    watch(
      () => props.addon,
      (newValue, oldValue) => {
        if (newValue && oldValue && newValue != oldValue) {
          setTabbar();
        }
      },
      { immediate: true }
    );
    watch(
      () => props.color,
      (newValue, oldValue) => {
        if (newValue && oldValue && newValue != oldValue) {
          setTabbar();
        }
      },
      { immediate: true, deep: true }
    );
    if (!props.addon) {
      watch(
        () => useConfigStore().tabbarList,
        (newValue, oldValue) => {
          if (newValue) {
            setTabbar();
          }
        },
        { deep: true, immediate: true }
      );
    }
    watch(
      () => useConfigStore().tabbarList,
      (newValue, oldValue) => {
        if (newValue && newValue.length) {
          setTabbar();
        }
      },
      { deep: true }
    );
    const value = computed(() => {
      const activeRoute = getActiveAddonPageRoute();
      if (activeRoute)
        return activeRoute;
      let query = currShareRoute().params;
      let str = [];
      for (let key in query) {
        str.push(key + "=" + query[key]);
      }
      return "/" + currRoute() + (str.length > 0 ? "?" + str.join("&") : "");
    });
    const normalizeRoute = (r) => {
      if (!r)
        return "";
      let s = r.split("?")[0];
      s = s.replace(/\/+/g, "/");
      if (s.startsWith("/"))
        s = s.slice(1);
      if (s.endsWith("/"))
        s = s.slice(0, -1);
      while (s.endsWith("/index"))
        s = s.slice(0, -"/index".length);
      return s;
    };
    const normalizedValue = computed(() => normalizeRoute(value.value));
    const itemBtn = (url) => {
      if (url.indexOf("http") != -1 || url.indexOf("http") != -1) {
        window.location.href = url;
      } else {
        let query = currShareRoute().params;
        let str = [];
        for (let key in query) {
          str.push(key + "=" + query[key]);
        }
        if (url == "/" + currRoute() && !str.length)
          return;
        redirect({ url, mode: "reLaunch" });
      }
    };
    const instance = getCurrentInstance();
    nextTick(() => {
      const query = createSelectorQuery().in(instance);
      query.select(".tab-bar-placeholder").boundingClientRect((data) => {
        let height = data ? data.height : 0;
        let tabbarInfo = {
          height
        };
        setStorageSync("tabbarInfo", tabbarInfo);
      }).exec();
    });
    return (_ctx, _cache) => {
      const _component_u_tabbar_item = resolveEasycom(resolveDynamicComponent("u-tabbar-item"), __easycom_0);
      const _component_v_uni_view = index$g;
      const _component_u_tabbar = resolveEasycom(resolveDynamicComponent("u-tabbar"), __easycom_6);
      return tabbar && Object.keys(tabbar).length ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
        createVNode(_component_u_tabbar, {
          value: unref(normalizedValue),
          zIndex: "9999",
          fixed: true,
          placeholder: true,
          safeAreaInsetBottom: false,
          "inactive-color": tabbar.value.textColor,
          "active-color": tabbar.value.textHoverColor,
          border: props.border,
          class: "custom-tabbar"
        }, {
          default: withCtx(() => [
            createVNode(_component_v_uni_view, {
              class: "safe-area flex bg-white",
              style: normalizeStyle({ "background-color": tabbar.value.backgroundColor })
            }, {
              default: withCtx(() => [
                (openBlock(true), createElementBlock(Fragment, null, renderList(tabbar.value.list, (item) => {
                  return openBlock(), createElementBlock(Fragment, null, [
                    tabbar.value.type == 1 ? (openBlock(), createBlock(_component_u_tabbar_item, {
                      key: 0,
                      class: "py-[5rpx]",
                      "custom-style": { "background-color": tabbar.value.backgroundColor },
                      text: item.text,
                      icon: unref(img)(unref(normalizedValue) == normalizeRoute(item.link.url) ? item.iconSelectPath : item.iconPath),
                      name: normalizeRoute(item.link.url),
                      onClick: ($event) => itemBtn(item.link.url)
                    }, null, 8, ["custom-style", "text", "icon", "name", "onClick"])) : createCommentVNode("", true),
                    tabbar.value.type == 2 ? (openBlock(), createBlock(_component_u_tabbar_item, {
                      key: 1,
                      class: "py-[5rpx]",
                      "custom-style": { "background-color": tabbar.value.backgroundColor },
                      icon: unref(img)(unref(normalizedValue) == normalizeRoute(item.link.url) ? item.iconSelectPath : item.iconPath),
                      name: normalizeRoute(item.link.url),
                      onClick: ($event) => itemBtn(item.link.url)
                    }, null, 8, ["custom-style", "icon", "name", "onClick"])) : createCommentVNode("", true),
                    tabbar.value.type == 3 ? (openBlock(), createBlock(_component_u_tabbar_item, {
                      key: 2,
                      class: "py-[5rpx]",
                      "custom-style": { "background-color": tabbar.value.backgroundColor },
                      text: item.text,
                      name: normalizeRoute(item.link.url),
                      onClick: ($event) => itemBtn(item.link.url)
                    }, null, 8, ["custom-style", "text", "name", "onClick"])) : createCommentVNode("", true)
                  ], 64);
                }), 256))
              ]),
              _: 1
            }, 8, ["style"])
          ]),
          _: 1
        }, 8, ["value", "inactive-color", "active-color", "border"]),
        createVNode(_component_v_uni_view, { class: "tab-bar-placeholder" })
      ], 64)) : createCommentVNode("", true);
    };
  }
});
const __easycom_2 = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-3b466898"]]);
export {
  __easycom_2 as _
};
