/* __addonChunkCssInjected:58963a5e */(function(h,c){if(typeof document==="undefined")return;const k="adc-"+h;if(document.getElementById(k))return;const s=document.createElement("style");s.id=k;s.textContent=c;document.head.appendChild(s)})("58963a5e",".addon-wrap-58963a5e .u-status-bar,.addon-wrap-58963a5e .u-safe-bottom[data-v-66aaaf9c]{width:100%}");
import { h as index$g } from "./auth.11c2529f.js";
import { d as defProps, m as mpMixin, a as mixin } from "./mixin.940d721c.js";
import { a as addUnit, l as sys, d as deepMerge, b as addStyle } from "./route.66b2ad90.js";
import { openBlock, createBlock, normalizeStyle, withCtx, renderSlot } from "/wap/assets/shared/vue.js";
import "./u-status-bar.vue_vue_type_style_index_0_scoped_58963a5e_lang.81405d24.js";
import { _ as _export_sfc } from "./uni-app.es.725ef33e.js";
const props = {
  props: {
    bgColor: {
      type: String,
      default: () => defProps.statusBar.bgColor
    }
  }
};
const _sfc_main = {
  name: "u-status-bar",
  mixins: [mpMixin, mixin, props],
  data() {
    return {};
  },
  computed: {
    style() {
      const style = {};
      style.height = addUnit(sys().statusBarHeight, "px");
      style.backgroundColor = this.bgColor;
      return deepMerge(style, addStyle(this.customStyle));
    }
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_v_uni_view = index$g;
  return openBlock(), createBlock(_component_v_uni_view, {
    style: normalizeStyle([$options.style]),
    class: "u-status-bar"
  }, {
    default: withCtx(() => [
      renderSlot(_ctx.$slots, "default", {}, void 0, true)
    ]),
    _: 3
  }, 8, ["style"]);
}
const __easycom_1 = /* @__PURE__ */ _export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-58963a5e"]]);
export {
  __easycom_1 as _
};
