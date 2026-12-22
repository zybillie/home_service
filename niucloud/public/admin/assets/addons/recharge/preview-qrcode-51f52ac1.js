import { defineComponent as c, computed as o, openBlock as s, createElementBlock as p, normalizeStyle as a, createElementVNode as u, unref as i } from "vue";
import { img as _ } from "/admin/assets/shared/core-shared.js";
const m = ["src"], d = /* @__PURE__ */ c({
  __name: "preview-qrcode",
  props: {
    value: {
      type: Object,
      default: {}
    }
  },
  setup(r, { expose: l }) {
    const t = r;
    o(() => t.value);
    const n = o(() => {
      let e = "";
      return e += `width: ${t.value.width}px;`, e;
    });
    return l({}), (e, f) => (s(), p("div", {
      class: "pointer-events-none max-w-[720px]",
      style: a(n.value)
    }, [
      u("img", {
        src: i(_)("static/resource/images/diy/qrcode.png"),
        class: "w-full h-full"
      }, null, 8, m)
    ], 4));
  }
}), g = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: d
}, Symbol.toStringTag, { value: "Module" }));
export {
  g as _
};
