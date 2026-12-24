import { defineComponent as c, computed as o, openBlock as s, createElementBlock as a, normalizeStyle as i, createElementVNode as p } from "vue";
import _ from "/admin/assets/shared/core-shared.js";
const u = /* @__PURE__ */ p("img", {
  src: _,
  class: "w-full h-full"
}, null, -1), d = [
  u
], m = /* @__PURE__ */ c({
  __name: "preview-headimg",
  props: {
    value: {
      type: Object,
      default: {}
    }
  },
  setup(l, { expose: r }) {
    const t = l;
    o(() => t.value);
    const n = o(() => {
      let e = "";
      return e += `width: ${t.value.width}px;`, t.value.shape == "circle" && (e += "border-radius: 50%; overflow: hidden;"), e;
    });
    return r({}), (e, f) => (s(), a("div", {
      class: "pointer-events-none max-w-[720px]",
      style: i(n.value)
    }, d, 4));
  }
}), y = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: m
}, Symbol.toStringTag, { value: "Module" }));
export {
  y as _
};
