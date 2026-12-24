import { ElFormItem as C, ElForm as V, ElInput as w, ElColorPicker as g } from "element-plus/es";
import { _ as h } from "./index-a2cf87cf.js";
import { defineComponent as v, openBlock as U, createElementBlock as y, Fragment as S, withDirectives as u, createElementVNode as p, toDisplayString as _, unref as e, createVNode as l, withCtx as n, vShow as c, renderSlot as B } from "vue";
import { t as d } from "/admin/assets/shared/admin-lang.js";
import { u as E } from "./diy-e153892d.js";
const k = { class: "content-wrap" }, T = { class: "edit-attr-item-wrap" }, D = { class: "mb-[10px]" }, F = { class: "style-wrap" }, M = { class: "edit-attr-item-wrap" }, j = { class: "mb-[10px]" }, I = /* @__PURE__ */ v({
  __name: "edit-homeServicemember-subguarantee",
  setup(N, { expose: b }) {
    const t = E();
    return t.editComponent.ignore = ["componentBgUrl"], b({}), (x, o) => {
      const f = h, i = C, m = V, s = w, r = g;
      return U(), y(S, null, [
        u(p("div", k, [
          p("div", T, [
            p("h3", D, _(e(d)("activeCubeBlockContent")), 1),
            l(m, {
              "label-width": "80px",
              class: "px-[10px]"
            }, {
              default: n(() => [
                l(i, {
                  label: e(d)("左侧图片")
                }, {
                  default: n(() => [
                    l(f, {
                      modelValue: e(t).editComponent.bgUrl,
                      "onUpdate:modelValue": o[0] || (o[0] = (a) => e(t).editComponent.bgUrl = a),
                      limit: 1
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                }, 8, ["label"])
              ]),
              _: 1
            }),
            l(m, {
              "label-width": "80px",
              class: "px-[10px]"
            }, {
              default: n(() => [
                l(i, {
                  label: e(d)("文字简介")
                }, {
                  default: n(() => [
                    l(s, {
                      modelValue: e(t).editComponent.desc,
                      "onUpdate:modelValue": o[1] || (o[1] = (a) => e(t).editComponent.desc = a),
                      modelModifiers: { trim: !0 },
                      placeholder: e(d)("请输入文字"),
                      clearable: "",
                      maxlength: "14",
                      "show-word-limit": ""
                    }, null, 8, ["modelValue", "placeholder"])
                  ]),
                  _: 1
                }, 8, ["label"])
              ]),
              _: 1
            }),
            l(m, {
              "label-width": "80px",
              class: "px-[10px]"
            }, {
              default: n(() => [
                l(i, {
                  label: e(d)("右侧标题")
                }, {
                  default: n(() => [
                    l(s, {
                      modelValue: e(t).editComponent.title,
                      "onUpdate:modelValue": o[2] || (o[2] = (a) => e(t).editComponent.title = a),
                      modelModifiers: { trim: !0 },
                      placeholder: e(d)("请输入文字"),
                      clearable: "",
                      maxlength: "4",
                      "show-word-limit": ""
                    }, null, 8, ["modelValue", "placeholder"])
                  ]),
                  _: 1
                }, 8, ["label"])
              ]),
              _: 1
            })
          ])
        ], 512), [
          [c, e(t).editTab == "content"]
        ]),
        u(p("div", F, [
          p("div", M, [
            p("h3", j, _(e(d)("组件样式")), 1),
            l(m, {
              "label-width": "100px",
              class: "px-[10px]"
            }, {
              default: n(() => [
                l(i, {
                  label: e(d)("textColor")
                }, {
                  default: n(() => [
                    l(r, {
                      modelValue: e(t).editComponent.textColor,
                      "onUpdate:modelValue": o[3] || (o[3] = (a) => e(t).editComponent.textColor = a)
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                }, 8, ["label"])
              ]),
              _: 1
            }),
            l(m, {
              "label-width": "100px",
              class: "px-[10px]"
            }, {
              default: n(() => [
                l(i, {
                  label: e(d)("标题颜色")
                }, {
                  default: n(() => [
                    l(r, {
                      modelValue: e(t).editComponent.titleTextColor,
                      "onUpdate:modelValue": o[4] || (o[4] = (a) => e(t).editComponent.titleTextColor = a)
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                }, 8, ["label"])
              ]),
              _: 1
            }),
            l(m, {
              "label-width": "100px",
              class: "px-[10px]"
            }, {
              default: n(() => [
                l(i, {
                  label: e(d)("标题背景色")
                }, {
                  default: n(() => [
                    l(r, {
                      modelValue: e(t).editComponent.titleBgColor,
                      "onUpdate:modelValue": o[5] || (o[5] = (a) => e(t).editComponent.titleBgColor = a)
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                }, 8, ["label"])
              ]),
              _: 1
            })
          ]),
          B(x.$slots, "style")
        ], 512), [
          [c, e(t).editTab == "style"]
        ])
      ], 64);
    };
  }
}), A = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: I
}, Symbol.toStringTag, { value: "Module" }));
export {
  A as _
};
