/* __addonChunkWindiInjected:addon-home_service-components-diy-homeService-banner-index_e9723132 */(function(i,c){if(typeof document==="undefined"||!c)return;const k="adw-"+i;if(document.getElementById(k))return;const s=document.createElement("style");s.id=k;s.textContent=c;document.head.appendChild(s)})("addon-home_service-components-diy-homeService-banner-index_e9723132",".block{\n  display: block;\n}");
import "./resize-sensor.8ba09891.js";
import { b4 as useDiyStore, r as redirect, d as img, j as index$q, h as index$g } from "./auth.fe3b77d8.js";
import { defineComponent, computed, onMounted, watch, openBlock, createBlock, normalizeStyle, unref, withCtx, createVNode } from "/wap/assets/shared/vue.js";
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
    };
    const warpCss = computed(() => {
      var _a, _b, _c, _d, _e, _f, _g, _h;
      let style = "";
      style += "position:relative;";
      if ((_a = diyComponent.value) == null ? void 0 : _a.topRounded)
        style += "border-top-left-radius:" + ((_b = diyComponent.value) == null ? void 0 : _b.topRounded) * 2 + "rpx;";
      if ((_c = diyComponent.value) == null ? void 0 : _c.topRounded)
        style += "border-top-right-radius:" + ((_d = diyComponent.value) == null ? void 0 : _d.topRounded) * 2 + "rpx;";
      if ((_e = diyComponent.value) == null ? void 0 : _e.bottomRounded)
        style += "border-bottom-left-radius:" + ((_f = diyComponent.value) == null ? void 0 : _f.bottomRounded) * 2 + "rpx;";
      if ((_g = diyComponent.value) == null ? void 0 : _g.bottomRounded)
        style += "border-bottom-right-radius:" + ((_h = diyComponent.value) == null ? void 0 : _h.bottomRounded) * 2 + "rpx;";
      return style;
    });
    return (_ctx, _cache) => {
      const _component_v_uni_image = index$q;
      const _component_v_uni_view = index$g;
      return openBlock(), createBlock(_component_v_uni_view, {
        style: normalizeStyle(unref(warpCss)),
        onClick: _cache[0] || (_cache[0] = ($event) => unref(redirect)({ url: "/addon/home_service/user/pages/coupon/coupon" }))
      }, {
        default: withCtx(() => [
          createVNode(_component_v_uni_view, { class: "w-[100%]" }, {
            default: withCtx(() => [
              createVNode(_component_v_uni_image, {
                src: unref(img)(unref(diyComponent).bgUrl ? unref(diyComponent).bgUrl : ""),
                mode: "widthFix",
                class: "w-[100%] block"
              }, null, 8, ["src"])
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
