import { ElInput as k, ElFormItem as h, ElRadio as I, ElRadioGroup as N, ElOption as O, ElSelect as R, ElInputNumber as B, ElForm as F, ElColorPicker as P, ElSlider as $ } from "element-plus/es";
import { defineComponent as j, ref as z, onMounted as A, openBlock as p, createElementBlock as f, Fragment as V, withDirectives as x, createElementVNode as u, createVNode as t, withCtx as a, unref as n, createTextVNode as r, createBlock as c, renderList as D, createCommentVNode as y, vShow as w, renderSlot as L } from "vue";
import { u as M } from "./diy-e153892d.js";
import { g as G } from "./pintuan-60ce4da0.js";
const q = { class: "content-wrap" }, H = { class: "edit-attr-item-wrap" }, J = /* @__PURE__ */ u("h3", { class: "mb-[10px]" }, "拼团活动模块", -1), K = { class: "style-wrap" }, Q = { class: "edit-attr-item-wrap" }, W = /* @__PURE__ */ u("h3", { class: "mb-[10px]" }, "配色设置", -1), X = /* @__PURE__ */ j({
  __name: "edit-homeService-pintuan",
  setup(Y, { expose: g }) {
    const e = M();
    e.editComponent.ignore = [];
    const _ = z([]);
    return A(async () => {
      var s;
      e.editComponent.source || (e.editComponent.source = "all"), e.editComponent.layout || (e.editComponent.layout = "row"), e.editComponent.showCount || (e.editComponent.showCount = 4), Array.isArray(e.editComponent.pintuanIds) || (e.editComponent.pintuanIds = []);
      try {
        const l = await G({ page: 1, limit: 50 });
        _.value = ((s = l == null ? void 0 : l.data) == null ? void 0 : s.data) || [];
      } catch {
        _.value = [];
      }
    }), g({}), (s, l) => {
      const i = k, d = h, m = I, C = N, v = O, E = R, U = B, b = F, T = P, S = $;
      return p(), f(V, null, [
        x(u("div", q, [
          u("div", H, [
            J,
            t(b, {
              "label-width": "95px",
              class: "px-[10px]"
            }, {
              default: a(() => [
                t(d, { label: "模块主标题" }, {
                  default: a(() => [
                    t(i, {
                      modelValue: n(e).editComponent.title,
                      "onUpdate:modelValue": l[0] || (l[0] = (o) => n(e).editComponent.title = o),
                      placeholder: "例如：限时拼团",
                      clearable: ""
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                }),
                t(d, { label: "副标题文案" }, {
                  default: a(() => [
                    t(i, {
                      modelValue: n(e).editComponent.subtitle,
                      "onUpdate:modelValue": l[1] || (l[1] = (o) => n(e).editComponent.subtitle = o),
                      placeholder: "例如：好友一起拼更省钱",
                      clearable: ""
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                }),
                t(d, { label: "更多文案" }, {
                  default: a(() => [
                    t(i, {
                      modelValue: n(e).editComponent.moreText,
                      "onUpdate:modelValue": l[2] || (l[2] = (o) => n(e).editComponent.moreText = o),
                      placeholder: "例如：更多拼团",
                      clearable: ""
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                }),
                t(d, { label: "数据来源" }, {
                  default: a(() => [
                    t(C, {
                      modelValue: n(e).editComponent.source,
                      "onUpdate:modelValue": l[3] || (l[3] = (o) => n(e).editComponent.source = o)
                    }, {
                      default: a(() => [
                        t(m, { label: "all" }, {
                          default: a(() => [
                            r("自动拉取进行中")
                          ]),
                          _: 1
                        }),
                        t(m, { label: "custom" }, {
                          default: a(() => [
                            r("手动指定活动")
                          ]),
                          _: 1
                        })
                      ]),
                      _: 1
                    }, 8, ["modelValue"])
                  ]),
                  _: 1
                }),
                n(e).editComponent.source === "custom" ? (p(), c(d, {
                  key: 0,
                  label: "选择拼团活动"
                }, {
                  default: a(() => [
                    t(E, {
                      modelValue: n(e).editComponent.pintuanIds,
                      "onUpdate:modelValue": l[4] || (l[4] = (o) => n(e).editComponent.pintuanIds = o),
                      multiple: "",
                      filterable: "",
                      "collapse-tags": "",
                      "collapse-tags-tooltip": "",
                      placeholder: "请选择要展示的拼团活动",
                      class: "w-full"
                    }, {
                      default: a(() => [
                        (p(!0), f(V, null, D(_.value, (o) => (p(), c(v, {
                          key: o.pintuan_id,
                          label: `${o.pintuan_name} (¥${o.pintuan_price})`,
                          value: o.pintuan_id
                        }, null, 8, ["label", "value"]))), 128))
                      ]),
                      _: 1
                    }, 8, ["modelValue"])
                  ]),
                  _: 1
                })) : y("", !0),
                n(e).editComponent.source !== "custom" ? (p(), c(d, {
                  key: 1,
                  label: "展示数量"
                }, {
                  default: a(() => [
                    t(U, {
                      modelValue: n(e).editComponent.showCount,
                      "onUpdate:modelValue": l[5] || (l[5] = (o) => n(e).editComponent.showCount = o),
                      min: 1,
                      max: 12
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                })) : y("", !0),
                t(d, { label: "排版方式" }, {
                  default: a(() => [
                    t(C, {
                      modelValue: n(e).editComponent.layout,
                      "onUpdate:modelValue": l[6] || (l[6] = (o) => n(e).editComponent.layout = o)
                    }, {
                      default: a(() => [
                        t(m, { label: "row" }, {
                          default: a(() => [
                            r("横向滑动")
                          ]),
                          _: 1
                        }),
                        t(m, { label: "grid" }, {
                          default: a(() => [
                            r("双列卡片")
                          ]),
                          _: 1
                        }),
                        t(m, { label: "list" }, {
                          default: a(() => [
                            r("单列列表")
                          ]),
                          _: 1
                        })
                      ]),
                      _: 1
                    }, 8, ["modelValue"])
                  ]),
                  _: 1
                }),
                t(d, { label: "角标文案" }, {
                  default: a(() => [
                    t(i, {
                      modelValue: n(e).editComponent.badgeText,
                      "onUpdate:modelValue": l[7] || (l[7] = (o) => n(e).editComponent.badgeText = o),
                      placeholder: "例如：2人团",
                      clearable: ""
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                }),
                t(d, { label: "按钮文案" }, {
                  default: a(() => [
                    t(i, {
                      modelValue: n(e).editComponent.btnText,
                      "onUpdate:modelValue": l[8] || (l[8] = (o) => n(e).editComponent.btnText = o),
                      placeholder: "例如：去拼团",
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
          [w, n(e).editTab == "content"]
        ]),
        x(u("div", K, [
          u("div", Q, [
            W,
            t(b, {
              "label-width": "95px",
              class: "px-[10px]"
            }, {
              default: a(() => [
                t(d, { label: "主题强调色" }, {
                  default: a(() => [
                    t(T, {
                      modelValue: n(e).editComponent.primaryColor,
                      "onUpdate:modelValue": l[9] || (l[9] = (o) => n(e).editComponent.primaryColor = o),
                      "show-alpha": ""
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                }),
                t(d, { label: "卡片圆角" }, {
                  default: a(() => [
                    t(S, {
                      modelValue: n(e).editComponent.cardRadius,
                      "onUpdate:modelValue": l[10] || (l[10] = (o) => n(e).editComponent.cardRadius = o),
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
          L(s.$slots, "style")
        ], 512), [
          [w, n(e).editTab == "style"]
        ])
      ], 64);
    };
  }
}), oe = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: X
}, Symbol.toStringTag, { value: "Module" }));
export {
  oe as _
};
