/* __addonChunkWindiInjected:addon-home_service-components-diy-homeService-subguarantee-index_8dc77579 */(function(i,c){if(typeof document==="undefined"||!c)return;const k="adw-"+i;if(document.getElementById(k))return;const s=document.createElement("style");s.id=k;s.textContent=c;document.head.appendChild(s)})("addon-home_service-components-diy-homeService-subguarantee-index_8dc77579",".bg-\\[\\#fff\\]{\n  --tw-bg-opacity: 1;\n  background-color: rgba(255, 255, 255, var(--tw-bg-opacity));\n}.rounded-lg{\n  border-radius: 0.5rem;\n}.block{\n  display: block;\n}.flex{\n  display: flex;\n}.items-center{\n  align-items: center;\n}.justify-between{\n  justify-content: space-between;\n}.flex-1{\n  flex: 1 1 0%;\n}.h-\\[110rpx\\]{\n  height: 3.4375rem;\n}.text-\\[26rpx\\]{\n  font-size: 0.8125rem;\n}.ml-\\[130rpx\\]{\n  margin-left: 4.0625rem;\n}.p-\\[15rpx\\]{\n  padding: 0.46875rem;\n}.absolute{\n  position: absolute;\n}.left-0{\n  left: 0px;\n}.bottom-0{\n  bottom: 0px;\n}.w-\\[110rpx\\]{\n  width: 3.4375rem;\n}");
import "./resize-sensor.8ba09891.js";
import { b4 as useDiyStore, d as img, j as index$q, h as index$g } from "./auth.fe3b77d8.js";
import { defineComponent, computed, onMounted, watch, openBlock, createBlock, normalizeStyle, unref, withCtx, createVNode, createTextVNode, toDisplayString } from "/wap/assets/shared/vue.js";
import "/wap/assets/shared/pinia.js";
import "/wap/assets/shared/vue-i18n.js";
import "./entry.c5347709.js";
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "index",
  props: ["component", "index"],
  setup(__props) {
    const props = __props;
    const diyStore = useDiyStore();
    const diyComponent = computed(() => {
      if (diyStore.mode == "decorate") {
        return diyStore.value[props.index];
      } else {
        return props.component;
      }
    });
    onMounted(() => {
      refresh();
    });
    watch(() => diyComponent.value, (newValue, oldValue) => {
      refresh();
    }, { deep: true });
    const refresh = () => {
      if (diyStore.mode == "decorate")
        ;
    };
    const warpCss = computed(() => {
      var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j, _k, _l, _m, _n, _o;
      let style = "";
      if ((_a = diyComponent.value) == null ? void 0 : _a.componentStartBgColor) {
        if (((_b = diyComponent.value) == null ? void 0 : _b.componentStartBgColor) && ((_c = diyComponent.value) == null ? void 0 : _c.componentEndBgColor))
          style += `background:linear-gradient(${(_d = diyComponent.value) == null ? void 0 : _d.componentGradientAngle},${(_e = diyComponent.value) == null ? void 0 : _e.componentStartBgColor},${(_f = diyComponent.value) == null ? void 0 : _f.componentEndBgColor});`;
        else
          style += "background-color:" + ((_g = diyComponent.value) == null ? void 0 : _g.componentStartBgColor) + ";";
      }
      if ((_h = diyComponent.value) == null ? void 0 : _h.topRounded)
        style += "border-top-left-radius:" + ((_i = diyComponent.value) == null ? void 0 : _i.topRounded) * 2 + "rpx;";
      if ((_j = diyComponent.value) == null ? void 0 : _j.topRounded)
        style += "border-top-right-radius:" + ((_k = diyComponent.value) == null ? void 0 : _k.topRounded) * 2 + "rpx;";
      if ((_l = diyComponent.value) == null ? void 0 : _l.bottomRounded)
        style += "border-bottom-left-radius:" + ((_m = diyComponent.value) == null ? void 0 : _m.bottomRounded) * 2 + "rpx;";
      if ((_n = diyComponent.value) == null ? void 0 : _n.bottomRounded)
        style += "border-bottom-right-radius:" + ((_o = diyComponent.value) == null ? void 0 : _o.bottomRounded) * 2 + "rpx;";
      return style;
    });
    return (_ctx, _cache) => {
      const _component_v_uni_image = index$q;
      const _component_v_uni_view = index$g;
      return openBlock(), createBlock(_component_v_uni_view, {
        style: normalizeStyle(unref(warpCss)),
        class: "p-[15rpx] bg-[#fff]"
      }, {
        default: withCtx(() => [
          createVNode(_component_v_uni_view, { class: "flex justify-between items-center" }, {
            default: withCtx(() => [
              createVNode(_component_v_uni_view, { class: "absolute left-0 bottom-0" }, {
                default: withCtx(() => [
                  createVNode(_component_v_uni_image, {
                    class: "w-[110rpx] h-[110rpx] block",
                    src: unref(img)(unref(diyComponent).bgUrl)
                  }, null, 8, ["src"])
                ]),
                _: 1
              }),
              createVNode(_component_v_uni_view, {
                class: "flex-1 ml-[130rpx] text-[26rpx]",
                style: normalizeStyle({ color: unref(diyComponent).textColor })
              }, {
                default: withCtx(() => [
                  createTextVNode(toDisplayString(unref(diyComponent).desc), 1)
                ]),
                _: 1
              }, 8, ["style"]),
              createVNode(_component_v_uni_view, {
                class: "text-[26rpx] rounded-lg p-[15rpx]",
                style: normalizeStyle({ color: unref(diyComponent).titleTextColor, background: unref(diyComponent).titleBgColor })
              }, {
                default: withCtx(() => [
                  createTextVNode(toDisplayString(unref(diyComponent).title), 1)
                ]),
                _: 1
              }, 8, ["style"])
            ]),
            _: 1
          })
        ]),
        _: 1
      }, 8, ["style"]);
    };
  }
});
export {
  _sfc_main as default
};
