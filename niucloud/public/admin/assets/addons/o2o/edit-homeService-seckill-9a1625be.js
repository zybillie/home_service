import { ElInput as w, ElFormItem as y, ElInputNumber as h, ElRadio as E, ElRadioGroup as v, ElForm as S, ElColorPicker as T, ElSlider as U } from "element-plus/es";
import { defineComponent as g, onMounted as k, openBlock as N, createElementBlock as R, Fragment as F, withDirectives as s, createElementVNode as m, createVNode as o, withCtx as d, unref as l, createTextVNode as p, vShow as _, renderSlot as I } from "vue";
import { u as j } from "./diy-e153892d.js";
const z = { class: "content-wrap" }, B = { class: "edit-attr-item-wrap" }, D = /* @__PURE__ */ m("h3", { class: "mb-[10px]" }, "限时秒杀模块", -1), M = { class: "style-wrap" }, O = { class: "edit-attr-item-wrap" }, P = /* @__PURE__ */ m("h3", { class: "mb-[10px]" }, "配色设置", -1), G = /* @__PURE__ */ g({
  __name: "edit-homeService-seckill",
  setup($, { expose: b }) {
    const e = j();
    return e.editComponent.ignore = [], k(() => {
      e.editComponent.layout || (e.editComponent.layout = "row"), e.editComponent.showCount || (e.editComponent.showCount = 4);
    }), b({}), (c, t) => {
      const i = w, a = y, C = h, u = E, f = v, r = S, V = T, x = U;
      return N(), R(F, null, [
        s(m("div", z, [
          m("div", B, [
            D,
            o(r, {
              "label-width": "95px",
              class: "px-[10px]"
            }, {
              default: d(() => [
                o(a, { label: "模块主标题" }, {
                  default: d(() => [
                    o(i, {
                      modelValue: l(e).editComponent.title,
                      "onUpdate:modelValue": t[0] || (t[0] = (n) => l(e).editComponent.title = n),
                      placeholder: "例如：限时秒杀",
                      clearable: ""
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                }),
                o(a, { label: "副标题文案" }, {
                  default: d(() => [
                    o(i, {
                      modelValue: l(e).editComponent.subtitle,
                      "onUpdate:modelValue": t[1] || (t[1] = (n) => l(e).editComponent.subtitle = n),
                      placeholder: "例如：每日爆款限量抢",
                      clearable: ""
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                }),
                o(a, { label: "更多文案" }, {
                  default: d(() => [
                    o(i, {
                      modelValue: l(e).editComponent.moreText,
                      "onUpdate:modelValue": t[2] || (t[2] = (n) => l(e).editComponent.moreText = n),
                      placeholder: "例如：全部秒杀",
                      clearable: ""
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                }),
                o(a, { label: "展示数量" }, {
                  default: d(() => [
                    o(C, {
                      modelValue: l(e).editComponent.showCount,
                      "onUpdate:modelValue": t[3] || (t[3] = (n) => l(e).editComponent.showCount = n),
                      min: 1,
                      max: 12
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                }),
                o(a, { label: "排版方式" }, {
                  default: d(() => [
                    o(f, {
                      modelValue: l(e).editComponent.layout,
                      "onUpdate:modelValue": t[4] || (t[4] = (n) => l(e).editComponent.layout = n)
                    }, {
                      default: d(() => [
                        o(u, { label: "row" }, {
                          default: d(() => [
                            p("横向滑动")
                          ]),
                          _: 1
                        }),
                        o(u, { label: "grid" }, {
                          default: d(() => [
                            p("双列卡片")
                          ]),
                          _: 1
                        }),
                        o(u, { label: "list" }, {
                          default: d(() => [
                            p("单列列表")
                          ]),
                          _: 1
                        })
                      ]),
                      _: 1
                    }, 8, ["modelValue"])
                  ]),
                  _: 1
                }),
                o(a, { label: "按钮文案" }, {
                  default: d(() => [
                    o(i, {
                      modelValue: l(e).editComponent.btnText,
                      "onUpdate:modelValue": t[5] || (t[5] = (n) => l(e).editComponent.btnText = n),
                      placeholder: "例如：立即抢购",
                      clearable: ""
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                })
              ]),
              _: 1
            })
          ])
        ], 512), [
          [_, l(e).editTab == "content"]
        ]),
        s(m("div", M, [
          m("div", O, [
            P,
            o(r, {
              "label-width": "95px",
              class: "px-[10px]"
            }, {
              default: d(() => [
                o(a, { label: "主题强调色" }, {
                  default: d(() => [
                    o(V, {
                      modelValue: l(e).editComponent.primaryColor,
                      "onUpdate:modelValue": t[6] || (t[6] = (n) => l(e).editComponent.primaryColor = n),
                      "show-alpha": ""
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                }),
                o(a, { label: "卡片圆角" }, {
                  default: d(() => [
                    o(x, {
                      modelValue: l(e).editComponent.cardRadius,
                      "onUpdate:modelValue": t[7] || (t[7] = (n) => l(e).editComponent.cardRadius = n),
                      min: 0,
                      max: 32,
                      "show-input": "",
                      size: "small"
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                })
              ]),
              _: 1
            })
          ]),
          I(c.$slots, "style")
        ], 512), [
          [_, l(e).editTab == "style"]
        ])
      ], 64);
    };
  }
}), J = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: G
}, Symbol.toStringTag, { value: "Module" }));
export {
  J as _
};
