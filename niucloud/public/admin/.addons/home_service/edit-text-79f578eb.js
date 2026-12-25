import { ElIcon as F, ElFormItem as D, ElForm as P, ElInput as W, ElRadio as $, ElRadioGroup as j, ElSlider as B, ElColorPicker as I, ElSwitch as M, ElButton as R, ElDialog as O } from "element-plus/es";
import { _ as G } from "./index.vue_vue_type_style_index_0_lang-14d491a8.js";
import { defineComponent as L, ref as v, resolveComponent as q, openBlock as H, createElementBlock as J, Fragment as K, withDirectives as c, createElementVNode as d, toDisplayString as m, unref as e, createVNode as t, withCtx as i, createTextVNode as p, vShow as f, normalizeClass as S, renderSlot as Q } from "vue";
import X from "/admin/assets/shared/core-shared.js";
import Y from "/admin/assets/shared/core-shared.js";
import { t as a } from "/admin/assets/shared/admin-lang.js";
import { u as Z } from "./diy-e153892d.js";
const ee = { class: "content-wrap" }, le = { class: "edit-attr-item-wrap" }, te = { class: "mb-[10px]" }, oe = { class: "edit-attr-item-wrap" }, ne = { class: "mb-[10px]" }, ie = { class: "edit-attr-item-wrap" }, ae = { class: "mb-[10px]" }, de = { class: "edit-attr-item-wrap" }, se = { class: "mb-[10px]" }, me = { class: "flex flex-wrap" }, re = /* @__PURE__ */ d("img", {
  class: "max-w-[280px] max-h-[220px]",
  src: X
}, null, -1), pe = [
  re
], ue = /* @__PURE__ */ d("img", {
  class: "max-w-[280px] max-h-[220px]",
  src: Y
}, null, -1), _e = [
  ue
], ce = { class: "dialog-footer" }, fe = { class: "style-wrap" }, be = { class: "edit-attr-item-wrap" }, xe = { class: "mb-[10px]" }, Ce = /* @__PURE__ */ L({
  __name: "edit-text",
  setup(Ve, { expose: k }) {
    const l = Z();
    l.editComponent.ignore = [];
    const u = v(!1), V = () => {
      u.value = !0;
    }, r = v(l.editComponent.style), T = () => {
      switch (r.value) {
        case "style-1":
          l.editComponent.subTitle.control = !1, l.editComponent.more.control = !1, l.editComponent.styleName = "风格1";
          break;
        case "style-2":
          l.editComponent.subTitle.control = !0, l.editComponent.more.control = !0, l.editComponent.styleName = "风格2";
          break;
      }
      l.editComponent.style = r.value, u.value = !1;
    };
    return k({}), (U, o) => {
      const E = q("ArrowRight"), z = F, s = D, _ = P, x = W, w = G, b = $, y = j, h = B, C = I, A = M, g = R, N = O;
      return H(), J(K, null, [
        c(d("div", ee, [
          d("div", le, [
            d("h3", te, m(e(a)("styleSet")), 1),
            t(_, {
              "label-width": "80px",
              class: "px-[10px]"
            }, {
              default: i(() => [
                t(s, {
                  label: e(a)("selectStyle"),
                  class: "flex"
                }, {
                  default: i(() => [
                    d("span", {
                      class: "text-primary flex-1 cursor-pointer",
                      onClick: V
                    }, m(e(l).editComponent.styleName), 1),
                    t(z, {
                      onClick: V,
                      class: "cursor-pointer"
                    }, {
                      default: i(() => [
                        t(E)
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                }, 8, ["label"])
              ]),
              _: 1
            })
          ]),
          d("div", oe, [
            d("h3", ne, m(e(a)("titleContent")), 1),
            t(_, {
              "label-width": "80px",
              class: "px-[10px]"
            }, {
              default: i(() => [
                t(s, {
                  label: e(a)("title")
                }, {
                  default: i(() => [
                    t(x, {
                      modelValue: e(l).editComponent.text,
                      "onUpdate:modelValue": o[0] || (o[0] = (n) => e(l).editComponent.text = n),
                      modelModifiers: { trim: !0 },
                      placeholder: e(a)("titlePlaceholder"),
                      clearable: "",
                      maxlength: "15",
                      "show-word-limit": ""
                    }, null, 8, ["modelValue", "placeholder"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                t(s, {
                  label: e(a)("link")
                }, {
                  default: i(() => [
                    t(w, {
                      modelValue: e(l).editComponent.link,
                      "onUpdate:modelValue": o[1] || (o[1] = (n) => e(l).editComponent.link = n)
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                c(t(s, {
                  label: e(a)("textAlign")
                }, {
                  default: i(() => [
                    t(y, {
                      modelValue: e(l).editComponent.textAlign,
                      "onUpdate:modelValue": o[2] || (o[2] = (n) => e(l).editComponent.textAlign = n)
                    }, {
                      default: i(() => [
                        t(b, { label: "left" }, {
                          default: i(() => [
                            p(m(e(a)("textAlignLeft")), 1)
                          ]),
                          _: 1
                        }),
                        t(b, { label: "center" }, {
                          default: i(() => [
                            p(m(e(a)("textAlignCenter")), 1)
                          ]),
                          _: 1
                        })
                      ]),
                      _: 1
                    }, 8, ["modelValue"])
                  ]),
                  _: 1
                }, 8, ["label"]), [
                  [f, e(l).editComponent.style == "style-1"]
                ])
              ]),
              _: 1
            })
          ]),
          c(d("div", ie, [
            d("h3", ae, m(e(a)("subTitleContent")), 1),
            t(_, {
              "label-width": "80px",
              class: "px-[10px]"
            }, {
              default: i(() => [
                t(s, {
                  label: e(a)("subTitle")
                }, {
                  default: i(() => [
                    t(x, {
                      modelValue: e(l).editComponent.subTitle.text,
                      "onUpdate:modelValue": o[3] || (o[3] = (n) => e(l).editComponent.subTitle.text = n),
                      modelModifiers: { trim: !0 },
                      placeholder: e(a)("subTitlePlaceholder"),
                      clearable: "",
                      maxlength: "30",
                      "show-word-limit": ""
                    }, null, 8, ["modelValue", "placeholder"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                t(s, {
                  label: e(a)("textFontSize")
                }, {
                  default: i(() => [
                    t(h, {
                      modelValue: e(l).editComponent.subTitle.fontSize,
                      "onUpdate:modelValue": o[4] || (o[4] = (n) => e(l).editComponent.subTitle.fontSize = n),
                      "show-input": "",
                      size: "small",
                      class: "ml-[10px] diy-nav-slider",
                      min: 12,
                      max: 16
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                t(s, {
                  label: e(a)("textColor")
                }, {
                  default: i(() => [
                    t(C, {
                      modelValue: e(l).editComponent.subTitle.color,
                      "onUpdate:modelValue": o[5] || (o[5] = (n) => e(l).editComponent.subTitle.color = n)
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                }, 8, ["label"])
              ]),
              _: 1
            })
          ], 512), [
            [f, e(l).editComponent.subTitle.control]
          ]),
          c(d("div", de, [
            d("h3", se, m(e(a)("moreContent")), 1),
            t(_, {
              "label-width": "80px",
              class: "px-[10px]"
            }, {
              default: i(() => [
                t(s, {
                  label: e(a)("more")
                }, {
                  default: i(() => [
                    t(x, {
                      modelValue: e(l).editComponent.more.text,
                      "onUpdate:modelValue": o[6] || (o[6] = (n) => e(l).editComponent.more.text = n),
                      modelModifiers: { trim: !0 },
                      placeholder: e(a)("morePlaceholder"),
                      clearable: "",
                      maxlength: "8",
                      "show-word-limit": ""
                    }, null, 8, ["modelValue", "placeholder"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                t(s, {
                  label: e(a)("link")
                }, {
                  default: i(() => [
                    t(w, {
                      modelValue: e(l).editComponent.more.link,
                      "onUpdate:modelValue": o[7] || (o[7] = (n) => e(l).editComponent.more.link = n)
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                t(s, {
                  label: e(a)("moreIsShow")
                }, {
                  default: i(() => [
                    t(A, {
                      modelValue: e(l).editComponent.more.isShow,
                      "onUpdate:modelValue": o[8] || (o[8] = (n) => e(l).editComponent.more.isShow = n)
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                t(s, {
                  label: e(a)("textColor")
                }, {
                  default: i(() => [
                    t(C, {
                      modelValue: e(l).editComponent.more.color,
                      "onUpdate:modelValue": o[9] || (o[9] = (n) => e(l).editComponent.more.color = n)
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                }, 8, ["label"])
              ]),
              _: 1
            })
          ], 512), [
            [f, e(l).editComponent.more.control]
          ]),
          t(N, {
            modelValue: u.value,
            "onUpdate:modelValue": o[13] || (o[13] = (n) => u.value = n),
            title: e(a)("selectStyle"),
            width: "620px"
          }, {
            footer: i(() => [
              d("span", ce, [
                t(g, {
                  onClick: o[12] || (o[12] = (n) => u.value = !1)
                }, {
                  default: i(() => [
                    p(m(e(a)("cancel")), 1)
                  ]),
                  _: 1
                }),
                t(g, {
                  type: "primary",
                  onClick: T
                }, {
                  default: i(() => [
                    p(m(e(a)("confirm")), 1)
                  ]),
                  _: 1
                })
              ])
            ]),
            default: i(() => [
              d("div", me, [
                d("div", {
                  class: S(["flex items-center justify-center overflow-hidden w-[280px] h-[100px] mr-[12px] cursor-pointer border bg-gray-50", { "border-primary": r.value == "style-1" }]),
                  onClick: o[10] || (o[10] = (n) => r.value = "style-1")
                }, pe, 2),
                d("div", {
                  class: S(["flex items-center justify-center overflow-hidden w-[280px] h-[100px] cursor-pointer border bg-gray-50", { "border-primary": r.value == "style-2" }]),
                  onClick: o[11] || (o[11] = (n) => r.value = "style-2")
                }, _e, 2)
              ])
            ]),
            _: 1
          }, 8, ["modelValue", "title"])
        ], 512), [
          [f, e(l).editTab == "content"]
        ]),
        c(d("div", fe, [
          d("div", be, [
            d("h3", xe, m(e(a)("titleStyle")), 1),
            t(_, {
              "label-width": "80px",
              class: "px-[10px]"
            }, {
              default: i(() => [
                t(s, {
                  label: e(a)("textFontSize")
                }, {
                  default: i(() => [
                    t(h, {
                      modelValue: e(l).editComponent.fontSize,
                      "onUpdate:modelValue": o[14] || (o[14] = (n) => e(l).editComponent.fontSize = n),
                      "show-input": "",
                      size: "small",
                      class: "ml-[10px] diy-nav-slider",
                      min: 12,
                      max: 30
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                t(s, {
                  label: e(a)("textFontWeight")
                }, {
                  default: i(() => [
                    t(y, {
                      modelValue: e(l).editComponent.fontWeight,
                      "onUpdate:modelValue": o[15] || (o[15] = (n) => e(l).editComponent.fontWeight = n)
                    }, {
                      default: i(() => [
                        t(b, { label: "normal" }, {
                          default: i(() => [
                            p(m(e(a)("fontWeightNormal")), 1)
                          ]),
                          _: 1
                        }),
                        t(b, { label: "bold" }, {
                          default: i(() => [
                            p(m(e(a)("fontWeightBold")), 1)
                          ]),
                          _: 1
                        })
                      ]),
                      _: 1
                    }, 8, ["modelValue"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                t(s, {
                  label: e(a)("textColor")
                }, {
                  default: i(() => [
                    t(C, {
                      modelValue: e(l).editComponent.textColor,
                      "onUpdate:modelValue": o[16] || (o[16] = (n) => e(l).editComponent.textColor = n)
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                }, 8, ["label"])
              ]),
              _: 1
            })
          ]),
          Q(U.$slots, "style")
        ], 512), [
          [f, e(l).editTab == "style"]
        ])
      ], 64);
    };
  }
}), Te = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Ce
}, Symbol.toStringTag, { value: "Module" }));
export {
  Te as _
};
