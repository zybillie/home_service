import { ElImage as s } from "element-plus/es";
import { defineComponent as _, computed as u, openBlock as t, createElementBlock as a, Fragment as d, renderList as p, createBlock as f, unref as g, normalizeClass as v } from "vue";
import { img as n } from "/admin/assets/shared/core-shared.js";
const h = /* @__PURE__ */ _({
  __name: "detail-form-image",
  props: {
    data: {
      type: Object,
      default: () => ({})
    }
  },
  setup(o) {
    const e = o, i = u(() => e.data.handle_field_value.map((l) => n(l)));
    return (l, x) => {
      const c = s;
      return t(), a("div", null, [
        (t(!0), a(d, null, p(e.data.handle_field_value, (m, r) => (t(), f(c, {
          src: g(n)(m),
          class: v(["w-[70px] h-[70px]", { "mr-[5px]": r + 1 < e.data.handle_field_value.length }]),
          fit: "contain",
          "preview-src-list": i.value,
          "zoom-rate": 1.2,
          "max-scale": 7,
          "min-scale": 0.2,
          "initial-index": r,
          "hide-on-click-modal": !0
        }, null, 8, ["src", "class", "preview-src-list", "initial-index"]))), 256))
      ]);
    };
  }
}), w = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: h
}, Symbol.toStringTag, { value: "Module" }));
export {
  w as _
};
