import { ElFormItem as d, ElForm as c } from "element-plus/es";
import { _ as u } from "./index-db456756.js";
import { defineComponent as f, watch as g, openBlock as v, createElementBlock as h, createElementVNode as C, createVNode as m, withCtx as r, unref as l, renderSlot as w } from "vue";
import { t as a } from "/admin/assets/shared/admin-lang.js";
import { img as b } from "/admin/assets/shared/core-shared.js";
import { u as V } from "./poster-669a7538.js";
const x = { class: "content-wrap" }, S = { class: "edit-attr-item-wrap" }, y = /* @__PURE__ */ f({
  __name: "edit-image",
  setup(E, { expose: i }) {
    const e = V();
    return e.editComponent.verify = (n) => {
      const o = { code: !0, message: "" };
      return e.value[n].value == "" && (o.code = !1, o.message = a("imageUrlTip")), o;
    }, g(
      () => e.editComponent.value,
      (n, o) => {
        const t = new Image();
        t.src = b(e.editComponent.value), t.onload = async () => {
          e.editComponent.imgWidth = t.width, e.editComponent.imgHeight = t.height;
        };
      }
    ), i({}), (n, o) => {
      const t = u, s = d, p = c;
      return v(), h("div", x, [
        C("div", S, [
          m(p, {
            "label-width": "80px",
            class: "px-[10px]"
          }, {
            default: r(() => [
              m(s, {
                label: l(a)("image")
              }, {
                default: r(() => [
                  m(t, {
                    modelValue: l(e).editComponent.value,
                    "onUpdate:modelValue": o[0] || (o[0] = (_) => l(e).editComponent.value = _),
                    limit: 1
                  }, null, 8, ["modelValue"])
                ]),
                _: 1
              }, 8, ["label"])
            ]),
            _: 1
          })
        ]),
        w(n.$slots, "common")
      ]);
    };
  }
}), O = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: y
}, Symbol.toStringTag, { value: "Module" }));
export {
  O as _
};
