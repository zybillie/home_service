/* __addonChunkWindiInjected:addon-home_service-components-diy-homeService-search-index_77057881 */(function(i,c){if(typeof document==="undefined"||!c)return;const k="adw-"+i;if(document.getElementById(k))return;const s=document.createElement("style");s.id=k;s.textContent=c;document.head.appendChild(s)})("addon-home_service-components-diy-homeService-search-index_77057881",".flex{\n  display: flex;\n}.items-center{\n  align-items: center;\n}.justify-between{\n  justify-content: space-between;\n}.flex-1{\n  flex: 1 1 0%;\n}.text-\\[28rpx\\]{\n  font-size: 0.875rem;\n}.text-\\[24rpx\\]{\n  font-size: 0.75rem;\n}.mr-\\[13rpx\\]{\n  margin-right: 0.40625rem;\n}.ml-\\[60rpx\\]{\n  margin-left: 1.875rem;\n}.overflow-hidden{\n  overflow: hidden;\n}.px-\\[30rpx\\]{\n  padding-left: 0.9375rem;\n  padding-right: 0.9375rem;\n}.py-\\[12rpx\\]{\n  padding-top: 0.375rem;\n  padding-bottom: 0.375rem;\n}.relative{\n  position: relative;\n}");
/* __addonChunkCssInjected:5a3d6ddc */(function(h,c){if(typeof document==="undefined")return;const k="adc-"+h;if(document.getElementById(k))return;const s=document.createElement("style");s.id=k;s.textContent=c;document.head.appendChild(s)})("5a3d6ddc",".addon-wrap-5a3d6ddc .input-placeholder{line-height:1.125rem!important;height:1.125rem!important;top:.125rem!important}.addon-wrap-5a3d6ddc .u-input{line-height:1.125rem!important}.addon-wrap-5a3d6ddc .normal{line-height:normal}");
import { b4 as useDiyStore, d as img, R as createSelectorQuery, r as redirect, h as index$g, k as index$i } from "./auth.fe3b77d8.js";
import { _ as __easycom_1 } from "./u-input.c5e9c115.js";
import { defineComponent, ref, computed, onMounted, watch, getCurrentInstance, nextTick, resolveDynamicComponent, openBlock, createBlock, normalizeStyle, unref, withCtx, createVNode, createCommentVNode, createTextVNode } from "/wap/assets/shared/vue.js";
import { r as resolveEasycom } from "./uni-app.es.f125ad9a.js";
import "./text.99ce2b32.js";
import { _ as _export_sfc } from "./_plugin-vue_export-helper.cc2b3d55.js";
import "/wap/assets/shared/pinia.js";
import "/wap/assets/shared/vue-i18n.js";
import "./entry.c5347709.js";
import "./u-icon.c203c00f.js";
import "./resize-sensor.8ba09891.js";
import "./mixin.fded1780.js";
import "./route.12003476.js";
import "./u-icon.vue_vue_type_style_index_0_scoped_2d10e721_lang.9f4381bd.js";
import "./input.18765527.js";
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "index",
  props: ["component", "index"],
  setup(__props) {
    const props = __props;
    const diyStore = useDiyStore();
    const searchName = ref("");
    const diyComponent = computed(() => {
      if (diyStore.mode == "decorate") {
        return diyStore.value[props.index];
      } else {
        return props.component;
      }
    });
    const warpCss = computed(() => {
      var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j, _k, _l, _m, _n, _o, _p, _q;
      let style = "";
      style += "position:relative;";
      if ((_a = diyComponent.value) == null ? void 0 : _a.componentStartBgColor) {
        if (((_b = diyComponent.value) == null ? void 0 : _b.componentStartBgColor) && ((_c = diyComponent.value) == null ? void 0 : _c.componentEndBgColor))
          style += `background:linear-gradient(${(_d = diyComponent.value) == null ? void 0 : _d.componentGradientAngle},${(_e = diyComponent.value) == null ? void 0 : _e.componentStartBgColor},${(_f = diyComponent.value) == null ? void 0 : _f.componentEndBgColor});`;
        else
          style += "background-color:" + ((_g = diyComponent.value) == null ? void 0 : _g.componentStartBgColor) + ";";
      }
      if ((_h = diyComponent.value) == null ? void 0 : _h.componentBgUrl) {
        style += `background-image:url('${img((_i = diyComponent.value) == null ? void 0 : _i.componentBgUrl)}');`;
        style += "background-size: cover;background-repeat: no-repeat;";
      }
      if ((_j = diyComponent.value) == null ? void 0 : _j.topRounded)
        style += "border-top-left-radius:" + ((_k = diyComponent.value) == null ? void 0 : _k.topRounded) * 2 + "rpx;";
      if ((_l = diyComponent.value) == null ? void 0 : _l.topRounded)
        style += "border-top-right-radius:" + ((_m = diyComponent.value) == null ? void 0 : _m.topRounded) * 2 + "rpx;";
      if ((_n = diyComponent.value) == null ? void 0 : _n.bottomRounded)
        style += "border-bottom-left-radius:" + ((_o = diyComponent.value) == null ? void 0 : _o.bottomRounded) * 2 + "rpx;";
      if ((_p = diyComponent.value) == null ? void 0 : _p.bottomRounded)
        style += "border-bottom-right-radius:" + ((_q = diyComponent.value) == null ? void 0 : _q.bottomRounded) * 2 + "rpx;";
      return style;
    });
    const maskLayer = computed(() => {
      var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j;
      let style = "";
      if ((_a = diyComponent.value) == null ? void 0 : _a.componentBgUrl) {
        style += "position:absolute;top:0;width:100%;";
        style += `background: rgba(0,0,0,${((_b = diyComponent.value) == null ? void 0 : _b.componentBgAlpha) / 10});`;
        style += `height:${height.value}px;`;
        if ((_c = diyComponent.value) == null ? void 0 : _c.topRounded)
          style += "border-top-left-radius:" + ((_d = diyComponent.value) == null ? void 0 : _d.topRounded) * 2 + "rpx;";
        if ((_e = diyComponent.value) == null ? void 0 : _e.topRounded)
          style += "border-top-right-radius:" + ((_f = diyComponent.value) == null ? void 0 : _f.topRounded) * 2 + "rpx;";
        if ((_g = diyComponent.value) == null ? void 0 : _g.bottomRounded)
          style += "border-bottom-left-radius:" + ((_h = diyComponent.value) == null ? void 0 : _h.bottomRounded) * 2 + "rpx;";
        if ((_i = diyComponent.value) == null ? void 0 : _i.bottomRounded)
          style += "border-bottom-right-radius:" + ((_j = diyComponent.value) == null ? void 0 : _j.bottomRounded) * 2 + "rpx;";
      }
      return style;
    });
    onMounted(() => {
      refresh();
      if (diyStore.mode == "decorate") {
        watch(
          () => diyComponent.value,
          (newValue, oldValue) => {
            if (newValue && newValue.componentName == "O2oSearch") {
              refresh();
            }
          }
        );
      }
    });
    const instance = getCurrentInstance();
    const height = ref(0);
    const refresh = () => {
      nextTick(() => {
        const query = createSelectorQuery().in(instance);
        query.select(".diy-o2o-search").boundingClientRect((data) => {
          height.value = data.height;
        }).exec();
      });
    };
    const toLink = () => {
      if (diyStore.mode == "decorate")
        return false;
      redirect({ url: "/addon/home_service/pages/goods/list", param: { goods_name: searchName.value } });
    };
    return (_ctx, _cache) => {
      const _component_v_uni_view = index$g;
      const _component_up_input = resolveEasycom(resolveDynamicComponent("up-input"), __easycom_1);
      const _component_v_uni_text = index$i;
      return openBlock(), createBlock(_component_v_uni_view, {
        style: normalizeStyle(unref(warpCss))
      }, {
        default: withCtx(() => [
          createVNode(_component_v_uni_view, {
            style: normalizeStyle(unref(maskLayer))
          }, null, 8, ["style"]),
          createVNode(_component_v_uni_view, { class: "diy-o2o-search relative overflow-hidden flex items-center" }, {
            default: withCtx(() => [
              unref(diyComponent).style == "style1" ? (openBlock(), createBlock(_component_v_uni_view, {
                key: 0,
                class: "flex-1 flex items-center py-[12rpx] px-[30rpx] justify-between input-class",
                style: normalizeStyle({
                  borderRadius: unref(diyComponent).border_radius == "square" ? "0rpx" : "84rpx",
                  backgroundColor: unref(diyComponent).bg_color,
                  color: unref(diyComponent).text_color
                })
              }, {
                default: withCtx(() => [
                  createVNode(_component_up_input, {
                    modelValue: searchName.value,
                    "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => searchName.value = $event),
                    border: "none",
                    placeholder: unref(diyComponent).search_text,
                    color: unref(diyComponent).text_color,
                    placeholderStyle: { color: unref(diyComponent).text_color },
                    fontSize: "24rpx"
                  }, null, 8, ["modelValue", "placeholder", "color", "placeholderStyle"]),
                  createVNode(_component_v_uni_text, {
                    class: "nc-iconfont nc-icon-sousuo-duanV6xx1",
                    onClick: toLink
                  })
                ]),
                _: 1
              }, 8, ["style"])) : createCommentVNode("", true),
              unref(diyComponent).style == "style2" ? (openBlock(), createBlock(_component_v_uni_view, {
                key: 1,
                class: "flex-1 flex items-center py-[12rpx] px-[30rpx] justify-between",
                style: normalizeStyle({
                  borderRadius: unref(diyComponent).border_radius == "square" ? "0rpx" : "84rpx",
                  backgroundColor: unref(diyComponent).bg_color,
                  color: unref(diyComponent).text_color
                })
              }, {
                default: withCtx(() => [
                  createVNode(_component_v_uni_text, { class: "nc-iconfont nc-icon-sousuo-duanV6xx1 mr-[13rpx] text-[28rpx]" }),
                  createVNode(_component_up_input, {
                    modelValue: searchName.value,
                    "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => searchName.value = $event),
                    border: "none",
                    placeholder: unref(diyComponent).search_text,
                    placeholderStyle: { color: unref(diyComponent).text_color },
                    color: unref(diyComponent).text_color,
                    fontSize: "24rpx"
                  }, null, 8, ["modelValue", "placeholder", "placeholderStyle", "color"]),
                  createVNode(_component_v_uni_text, {
                    class: "text-[24rpx] normal ml-[60rpx]",
                    onClick: toLink
                  }, {
                    default: withCtx(() => [
                      createTextVNode("搜索")
                    ]),
                    _: 1
                  })
                ]),
                _: 1
              }, 8, ["style"])) : createCommentVNode("", true)
            ]),
            _: 1
          })
        ]),
        _: 1
      }, 8, ["style"]);
    };
  }
});
const index_vue_vue_type_style_index_0_scoped_5a3d6ddc_lang = "";
const index = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-5a3d6ddc"]]);
export {
  index as default
};
