import { ElRadio as S, ElRadioGroup as M, ElFormItem as B, ElSwitch as L, ElInput as j, ElForm as A, ElButton as D, ElColorPicker as N } from "element-plus/es";
import { _ as F } from "./index-677a7bbf.js";
import { _ as $ } from "./index.vue_vue_type_style_index_0_lang-7c0a7123.js";
import { defineComponent as q, openBlock as p, createElementBlock as r, Fragment as f, withDirectives as g, createElementVNode as i, createVNode as e, withCtx as t, unref as n, createTextVNode as s, createCommentVNode as z, renderList as I, toDisplayString as O, vShow as U, renderSlot as P } from "vue";
import { u as R } from "./diy-e153892d.js";
const G = { class: "content-wrap" }, H = { class: "edit-attr-item-wrap" }, J = /* @__PURE__ */ i("h3", { class: "mb-[10px]" }, "排布风格与立式券卡（1:1 原版）", -1), K = { class: "edit-attr-item-wrap" }, Q = { class: "flex items-center justify-between mb-[10px]" }, W = /* @__PURE__ */ i("h3", null, "横滑商品小卡", -1), X = { class: "flex items-center justify-between mb-[8px]" }, Y = { class: "text-[13px] font-medium text-[#303133]" }, Z = { class: "style-wrap" }, ee = { class: "edit-attr-item-wrap" }, le = /* @__PURE__ */ i("h3", { class: "mb-[10px]" }, "强调配色", -1), oe = /* @__PURE__ */ q({
  __name: "edit-homeService-promo-banner",
  setup(te, { expose: w }) {
    const o = R();
    o.editComponent.ignore = ["componentBgUrl"], typeof o.editComponent.showCoupon > "u" && (o.editComponent.showCoupon = !0), Array.isArray(o.editComponent.cards) || (o.editComponent.cards = []);
    const y = () => {
      o.editComponent.cards.push({
        id: "pc_" + Date.now(),
        title: "油烟机全拆洗",
        subTitle: "会员价",
        subtitle: "会员价",
        price: "125",
        badge: "会员专享",
        tag: "会员专享",
        btnText: "立即抢购",
        imageUrl: "",
        link: { name: "" }
      });
    }, k = (_) => {
      o.editComponent.cards.splice(_, 1);
    };
    return w({}), (_, a) => {
      const V = S, v = M, d = B, T = L, u = j, C = $, b = A, x = D, E = F, h = N;
      return p(), r(f, null, [
        g(i("div", G, [
          i("div", H, [
            J,
            e(b, {
              "label-width": "90px",
              class: "px-[10px]"
            }, {
              default: t(() => [
                e(d, { label: "排布模式" }, {
                  default: t(() => [
                    e(v, {
                      modelValue: n(o).editComponent.style,
                      "onUpdate:modelValue": a[0] || (a[0] = (l) => n(o).editComponent.style = l)
                    }, {
                      default: t(() => [
                        e(V, { label: "wanshifu" }, {
                          default: t(() => [
                            s("万师傅（左券+右横滑）")
                          ]),
                          _: 1
                        }),
                        e(V, { label: "qingxi" }, {
                          default: t(() => [
                            s("轻喜（纯横滑热门卡）")
                          ]),
                          _: 1
                        })
                      ]),
                      _: 1
                    }, 8, ["modelValue"])
                  ]),
                  _: 1
                }),
                n(o).editComponent.style !== "qingxi" ? (p(), r(f, { key: 0 }, [
                  e(d, { label: "显示立式券卡" }, {
                    default: t(() => [
                      e(T, {
                        modelValue: n(o).editComponent.showCoupon,
                        "onUpdate:modelValue": a[1] || (a[1] = (l) => n(o).editComponent.showCoupon = l)
                      }, null, 8, ["modelValue"])
                    ]),
                    _: 1
                  }),
                  e(d, { label: "券卡顶部标" }, {
                    default: t(() => [
                      e(u, {
                        modelValue: n(o).editComponent.headerTitle,
                        "onUpdate:modelValue": a[2] || (a[2] = (l) => n(o).editComponent.headerTitle = l),
                        modelModifiers: { trim: !0 },
                        placeholder: "如：新人专享",
                        clearable: "",
                        maxlength: "12"
                      }, null, 8, ["modelValue"])
                    ]),
                    _: 1
                  }),
                  e(d, { label: "礼券金额" }, {
                    default: t(() => [
                      e(u, {
                        modelValue: n(o).editComponent.couponAmount,
                        "onUpdate:modelValue": a[3] || (a[3] = (l) => n(o).editComponent.couponAmount = l),
                        modelModifiers: { trim: !0 },
                        placeholder: "如：25",
                        clearable: "",
                        maxlength: "12"
                      }, null, 8, ["modelValue"])
                    ]),
                    _: 1
                  }),
                  e(d, { label: "礼券说明" }, {
                    default: t(() => [
                      e(u, {
                        modelValue: n(o).editComponent.couponLabel,
                        "onUpdate:modelValue": a[4] || (a[4] = (l) => n(o).editComponent.couponLabel = l),
                        modelModifiers: { trim: !0 },
                        placeholder: "如：无门槛券",
                        clearable: "",
                        maxlength: "16"
                      }, null, 8, ["modelValue"])
                    ]),
                    _: 1
                  }),
                  e(d, { label: "领取按钮" }, {
                    default: t(() => [
                      e(u, {
                        modelValue: n(o).editComponent.couponBtnText,
                        "onUpdate:modelValue": a[5] || (a[5] = (l) => n(o).editComponent.couponBtnText = l),
                        modelModifiers: { trim: !0 },
                        placeholder: "如：立即领取",
                        clearable: "",
                        maxlength: "8"
                      }, null, 8, ["modelValue"])
                    ]),
                    _: 1
                  }),
                  e(d, { label: "券卡链接" }, {
                    default: t(() => [
                      e(C, {
                        modelValue: n(o).editComponent.couponLink,
                        "onUpdate:modelValue": a[6] || (a[6] = (l) => n(o).editComponent.couponLink = l)
                      }, null, 8, ["modelValue"])
                    ]),
                    _: 1
                  })
                ], 64)) : z("", !0)
              ]),
              _: 1
            })
          ]),
          i("div", K, [
            i("div", Q, [
              W,
              e(x, {
                type: "primary",
                link: "",
                onClick: y
              }, {
                default: t(() => [
                  s("+ 添加卡片")
                ]),
                _: 1
              })
            ]),
            (p(!0), r(f, null, I(n(o).editComponent.cards, (l, c) => (p(), r("div", {
              key: l.id || c,
              class: "p-[10px] mb-[12px] border border-solid border-[#ebeef5] rounded-[6px]"
            }, [
              i("div", X, [
                i("span", Y, "卡片 " + O(c + 1), 1),
                e(x, {
                  type: "danger",
                  link: "",
                  size: "small",
                  onClick: (m) => k(c)
                }, {
                  default: t(() => [
                    s("删除")
                  ]),
                  _: 2
                }, 1032, ["onClick"])
              ]),
              e(b, { "label-width": "80px" }, {
                default: t(() => [
                  e(d, { label: "实拍主图" }, {
                    default: t(() => [
                      e(E, {
                        modelValue: l.imageUrl,
                        "onUpdate:modelValue": (m) => l.imageUrl = m,
                        limit: 1
                      }, null, 8, ["modelValue", "onUpdate:modelValue"])
                    ]),
                    _: 2
                  }, 1024),
                  e(d, { label: "商品标题" }, {
                    default: t(() => [
                      e(u, {
                        modelValue: l.title,
                        "onUpdate:modelValue": (m) => l.title = m,
                        modelModifiers: { trim: !0 },
                        placeholder: "如：油烟机全拆洗",
                        clearable: "",
                        maxlength: "16"
                      }, null, 8, ["modelValue", "onUpdate:modelValue"])
                    ]),
                    _: 2
                  }, 1024),
                  e(d, { label: "副标/原价" }, {
                    default: t(() => [
                      e(u, {
                        "model-value": l.subTitle || l.subtitle || "",
                        "onUpdate:modelValue": (m) => {
                          l.subTitle = m, l.subtitle = m;
                        },
                        placeholder: "如：会员价 / 原价¥699.00",
                        clearable: "",
                        maxlength: "20"
                      }, null, 8, ["model-value", "onUpdate:modelValue"])
                    ]),
                    _: 2
                  }, 1024),
                  e(d, { label: "现价/优惠" }, {
                    default: t(() => [
                      e(u, {
                        modelValue: l.price,
                        "onUpdate:modelValue": (m) => l.price = m,
                        modelModifiers: { trim: !0 },
                        placeholder: "如：125 / 45.8元/时起",
                        clearable: "",
                        maxlength: "16"
                      }, null, 8, ["modelValue", "onUpdate:modelValue"])
                    ]),
                    _: 2
                  }, 1024),
                  e(d, { label: "左上角标" }, {
                    default: t(() => [
                      e(u, {
                        "model-value": l.badge || l.tag || "",
                        "onUpdate:modelValue": (m) => {
                          l.badge = m, l.tag = m;
                        },
                        placeholder: "如：会员专享 / 新客专享",
                        clearable: "",
                        maxlength: "8"
                      }, null, 8, ["model-value", "onUpdate:modelValue"])
                    ]),
                    _: 2
                  }, 1024),
                  e(d, { label: "右侧按钮" }, {
                    default: t(() => [
                      e(u, {
                        modelValue: l.btnText,
                        "onUpdate:modelValue": (m) => l.btnText = m,
                        modelModifiers: { trim: !0 },
                        placeholder: "如：立即抢购 / 新客专享",
                        clearable: "",
                        maxlength: "8"
                      }, null, 8, ["modelValue", "onUpdate:modelValue"])
                    ]),
                    _: 2
                  }, 1024),
                  e(d, { label: "跳转链接" }, {
                    default: t(() => [
                      e(C, {
                        modelValue: l.link,
                        "onUpdate:modelValue": (m) => l.link = m
                      }, null, 8, ["modelValue", "onUpdate:modelValue"])
                    ]),
                    _: 2
                  }, 1024)
                ]),
                _: 2
              }, 1024)
            ]))), 128))
          ])
        ], 512), [
          [U, n(o).editTab == "content"]
        ]),
        g(i("div", Z, [
          i("div", ee, [
            le,
            e(b, {
              "label-width": "85px",
              class: "px-[10px]"
            }, {
              default: t(() => [
                e(d, { label: "主强调色" }, {
                  default: t(() => [
                    e(h, {
                      modelValue: n(o).editComponent.bgStartColor,
                      "onUpdate:modelValue": a[7] || (a[7] = (l) => n(o).editComponent.bgStartColor = l),
                      "show-alpha": ""
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                }),
                e(d, { label: "辅强调色" }, {
                  default: t(() => [
                    e(h, {
                      modelValue: n(o).editComponent.bgEndColor,
                      "onUpdate:modelValue": a[8] || (a[8] = (l) => n(o).editComponent.bgEndColor = l),
                      "show-alpha": ""
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                })
              ]),
              _: 1
            })
          ]),
          P(_.$slots, "style")
        ], 512), [
          [U, n(o).editTab == "style"]
        ])
      ], 64);
    };
  }
}), ue = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: oe
}, Symbol.toStringTag, { value: "Module" }));
export {
  ue as _
};
