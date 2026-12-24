/* __addonChunkWindiInjected:addon-o2o-components-diy-o2o-search-index_81002b55 */(function(i,c){if(typeof document==="undefined"||!c)return;const k="adw-"+i;if(document.getElementById(k))return;const s=document.createElement("style");s.id=k;s.textContent=c;document.head.appendChild(s)})("addon-o2o-components-diy-o2o-search-index_81002b55",".flex{\n  display: flex;\n}.items-center{\n  align-items: center;\n}.justify-between{\n  justify-content: space-between;\n}.flex-1{\n  flex: 1 1 0%;\n}.text-\\[28rpx\\]{\n  font-size: 0.875rem;\n}.text-\\[24rpx\\]{\n  font-size: 0.75rem;\n}.mr-\\[13rpx\\]{\n  margin-right: 0.40625rem;\n}.ml-\\[60rpx\\]{\n  margin-left: 1.875rem;\n}.overflow-hidden{\n  overflow: hidden;\n}.py-\\[12rpx\\]{\n  padding-top: 0.375rem;\n  padding-bottom: 0.375rem;\n}.px-\\[30rpx\\]{\n  padding-left: 0.9375rem;\n  padding-right: 0.9375rem;\n}.relative{\n  position: relative;\n}");
/* __addonChunkCssInjected:c269658f */(function(h,c){if(typeof document==="undefined")return;const k="adc-"+h;if(document.getElementById(k))return;const s=document.createElement("style");s.id=k;s.textContent=c;document.head.appendChild(s)})("c269658f",".addon-wrap-c269658f .input-placeholder{line-height:1.125rem!important;height:1.125rem!important;top:.125rem!important}.addon-wrap-c269658f .u-input{line-height:1.125rem!important}.addon-wrap-c269658f .normal{line-height:normal}");
import { K as useDiyStore, n as img, a8 as createSelectorQuery, r as redirect, i as index$g, f as index$i } from "./system.b0f38746.js";
import { _ as __easycom_0 } from "./u-input.abb232b3.js";
import { defineComponent, ref, computed, onMounted, watch, getCurrentInstance, nextTick, resolveDynamicComponent, openBlock, createBlock, normalizeStyle, unref, withCtx, createVNode, createCommentVNode, createTextVNode } from "/wap/assets/shared/vue.js";
import { r as resolveEasycom, _ as _export_sfc } from "./uni-app.es.019dcf5f.js";
import "./text.99ce2b32.js";
import "/wap/assets/shared/pinia.js";
import "/wap/assets/shared/vue-i18n.js";
import "./entry.4c7512a8.js";
import "./u-icon.192b524c.js";
import "./mixin.bbcd246a.js";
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
      let style = "";
      style += "position:relative;";
      if (diyComponent.value.componentStartBgColor) {
        if (diyComponent.value.componentStartBgColor && diyComponent.value.componentEndBgColor)
          style += `background:linear-gradient(${diyComponent.value.componentGradientAngle},${diyComponent.value.componentStartBgColor},${diyComponent.value.componentEndBgColor});`;
        else
          style += "background-color:" + diyComponent.value.componentStartBgColor + ";";
      }
      if (diyComponent.value.componentBgUrl) {
        style += `background-image:url('${img(diyComponent.value.componentBgUrl)}');`;
        style += "background-size: cover;background-repeat: no-repeat;";
      }
      if (diyComponent.value.topRounded)
        style += "border-top-left-radius:" + diyComponent.value.topRounded * 2 + "rpx;";
      if (diyComponent.value.topRounded)
        style += "border-top-right-radius:" + diyComponent.value.topRounded * 2 + "rpx;";
      if (diyComponent.value.bottomRounded)
        style += "border-bottom-left-radius:" + diyComponent.value.bottomRounded * 2 + "rpx;";
      if (diyComponent.value.bottomRounded)
        style += "border-bottom-right-radius:" + diyComponent.value.bottomRounded * 2 + "rpx;";
      return style;
    });
    const maskLayer = computed(() => {
      let style = "";
      if (diyComponent.value.componentBgUrl) {
        style += "position:absolute;top:0;width:100%;";
        style += `background: rgba(0,0,0,${diyComponent.value.componentBgAlpha / 10});`;
        style += `height:${height.value}px;`;
        if (diyComponent.value.topRounded)
          style += "border-top-left-radius:" + diyComponent.value.topRounded * 2 + "rpx;";
        if (diyComponent.value.topRounded)
          style += "border-top-right-radius:" + diyComponent.value.topRounded * 2 + "rpx;";
        if (diyComponent.value.bottomRounded)
          style += "border-bottom-left-radius:" + diyComponent.value.bottomRounded * 2 + "rpx;";
        if (diyComponent.value.bottomRounded)
          style += "border-bottom-right-radius:" + diyComponent.value.bottomRounded * 2 + "rpx;";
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
      redirect({ url: "/addon/o2o/pages/goods/list", param: { goods_name: searchName.value } });
    };
    return (_ctx, _cache) => {
      const _component_v_uni_view = index$g;
      const _component_up_input = resolveEasycom(resolveDynamicComponent("up-input"), __easycom_0);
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
const index_vue_vue_type_style_index_0_scoped_c269658f_lang = "";
const index = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-c269658f"]]);
export {
  index as default
};
