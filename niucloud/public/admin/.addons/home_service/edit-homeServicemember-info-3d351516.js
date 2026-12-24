import { ElRadio as N, ElRadioGroup as P, ElFormItem as O, ElInput as Q, ElForm as R, ElButton as G, ElSwitch as L, ElColorPicker as W, ElOption as H, ElSelect as J } from "element-plus/es";
import { _ as X } from "./index.vue_vue_type_style_index_0_lang-545506cf.js";
import { _ as Y } from "./index-677a7bbf.js";
import { defineComponent as Z, computed as B, watch as ee, openBlock as s, createElementBlock as r, Fragment as b, withDirectives as S, createElementVNode as u, createVNode as e, withCtx as o, unref as a, createTextVNode as f, createBlock as F, createCommentVNode as V, renderList as T, toDisplayString as g, vShow as E, renderSlot as le } from "vue";
import { t as A } from "/admin/assets/shared/admin-lang.js";
import { u as te } from "./diy-e153892d.js";
const oe = { class: "content-wrap" }, ae = { class: "edit-attr-item-wrap" }, ne = /* @__PURE__ */ u("h3", { class: "mb-[10px]" }, "基础风格设置", -1), ie = {
  key: 0,
  class: "edit-attr-item-wrap"
}, de = { class: "flex items-center justify-between mb-[10px]" }, ue = /* @__PURE__ */ u("h3", null, "右上快捷入口（地址 / 管家 / 设置）", -1), me = { class: "flex items-center justify-between mb-[6px]" }, se = { class: "text-[13px] font-medium" }, re = {
  key: 1,
  class: "edit-attr-item-wrap"
}, pe = { class: "mb-[10px]" }, ce = { class: "flex items-center justify-between mt-[10px] mb-[8px] px-[10px]" }, _e = /* @__PURE__ */ u("span", { class: "text-[13px] font-medium text-[#303133]" }, "会员权益项", -1), be = { class: "flex items-center justify-between mb-[6px]" }, fe = { class: "text-[13px] font-medium" }, ve = {
  key: 2,
  class: "edit-attr-item-wrap"
}, Ve = { class: "flex items-center justify-between mb-[10px]" }, xe = { class: "flex items-center justify-between mb-[6px]" }, Ce = { class: "text-[13px] font-medium" }, ge = { class: "flex items-center gap-[10px]" }, he = /* @__PURE__ */ u("span", { class: "text-[12px] text-[#909399]" }, "底色", -1), ke = /* @__PURE__ */ u("span", { class: "text-[12px] text-[#909399]" }, "字色", -1), ye = { class: "style-wrap" }, Ue = { class: "edit-attr-item-wrap" }, we = { class: "mb-[10px]" }, Fe = /* @__PURE__ */ Z({
  __name: "edit-homeServicemember-info",
  setup(Te, { expose: I }) {
    const t = te();
    t.editComponent.ignore = ["componentBgUrl"];
    const v = B(() => t.editComponent.style === "wanshifu"), _ = B(() => t.editComponent.style === "qingxi"), M = () => {
      const m = t.editComponent;
      v.value ? (!m.vipCard || typeof m.vipCard != "object" ? m.vipCard = {
        show: !0,
        title: "开通灯火大会员",
        subTitle: "可享4项权益",
        btnText: "开通点亮",
        badgeImageUrl: "https://homeservice-1259495898.cos.ap-guangzhou.myqcloud.com/upload/home_service/real_1to1/wsf/wsf_mem_vip_badge.png",
        link: { name: "", url: "/addon/home_service/user/pages/card/list" },
        benefits: [
          { title: "月月领券", icon: "¥", link: { name: "", url: "/addon/home_service/user/pages/coupon/coupon" } },
          { title: "免空跑费", icon: "🚪", link: { name: "", url: "/addon/home_service/user/pages/card/list" } },
          { title: "星级管家", icon: "★", link: { name: "", url: "/addon/home_service/user/pages/member/help/help" } },
          { title: "订单加速", icon: "🚀", link: { name: "", url: "/addon/home_service/user/pages/order/list" } }
        ]
      } : Array.isArray(m.vipCard.benefits) || (m.vipCard.benefits = []), (!Array.isArray(m.assetItems) || !m.assetItems.length) && (m.assetItems = [
        { title: "优惠券", icon: "¥", iconBg: "#FF5B37", iconColor: "#FFFFFF", link: { name: "", url: "/addon/home_service/user/pages/coupon/member_coupon" } },
        { title: "服务卡", icon: "▣", iconBg: "#27A6FF", iconColor: "#FFFFFF", link: { name: "", url: "/addon/home_service/user/pages/card/my_card" } },
        { title: "钱包", icon: "▤", iconBg: "#FF9A1F", iconColor: "#FFFFFF", link: { name: "", url: "/app/pages/member/balance" } }
      ])) : _.value && ((!m.vipCard || typeof m.vipCard != "object") && (m.vipCard = {
        show: !0,
        title: "开通Plus会员",
        subTitle: "平均年省3990元回本",
        btnText: "去开通",
        link: { name: "", url: "/addon/home_service/user/pages/card/list" }
      }), (!Array.isArray(m.quickActions) || !m.quickActions.length) && (m.quickActions = [
        { title: "地址", icon: "📍", link: { name: "", url: "/addon/home_service/user/pages/address/index" } },
        { title: "管家", icon: "👤", link: { name: "", url: "/addon/home_service/user/pages/member/help/help" } },
        { title: "设置", icon: "⚙", link: { name: "", url: "/app/pages/setting/index" } }
      ]), (!Array.isArray(m.assetItems) || !m.assetItems.length) && (m.assetItems = [
        { valueKey: "balance", valueText: "0.00", title: "余额", badge: "", link: { name: "", url: "/app/pages/member/balance" } },
        { valueKey: "freeMoney", valueText: "0.00", title: "自由金", badge: "", link: { name: "", url: "/app/pages/member/balance" } },
        { valueKey: "coupon", valueText: "0", title: "优惠券", badge: "", link: { name: "", url: "/addon/home_service/user/pages/coupon/member_coupon" } },
        { valueKey: "point", valueText: "0", title: "喜币兑礼", badge: "", link: { name: "", url: "/addon/home_service/user/pages/coupon/coupon" } },
        { valueKey: "custom", valueText: "单单折扣", title: "M套餐", badge: "至低6折", link: { name: "", url: "/addon/home_service/user/pages/card/list" } }
      ]));
    };
    M(), ee(() => t.editComponent.style, M);
    const j = () => {
      t.editComponent.quickActions.push({ title: "新入口", icon: "★", link: { name: "" } });
    }, K = () => {
      t.editComponent.vipCard.benefits.push({ title: "新增权益", icon: "★", link: { name: "" } });
    }, z = () => {
      v.value ? t.editComponent.assetItems.push({ title: "新资产", icon: "¥", iconBg: "#FF5B37", iconColor: "#FFFFFF", link: { name: "" } }) : t.editComponent.assetItems.push({ valueKey: "custom", valueText: "0", title: "新资产", badge: "", link: { name: "" } });
    };
    return I({}), (m, d) => {
      const y = N, $ = P, i = O, U = Y, p = Q, x = R, C = G, k = X, q = L, w = W, h = H, D = J;
      return s(), r(b, null, [
        S(u("div", oe, [
          u("div", ae, [
            ne,
            e(x, {
              "label-width": "90px",
              class: "px-[10px]"
            }, {
              default: o(() => [
                e(i, { label: "风格样式" }, {
                  default: o(() => [
                    e($, {
                      modelValue: a(t).editComponent.style,
                      "onUpdate:modelValue": d[0] || (d[0] = (l) => a(t).editComponent.style = l)
                    }, {
                      default: o(() => [
                        e(y, { label: "style-1" }, {
                          default: o(() => [
                            f("默认风格")
                          ]),
                          _: 1
                        }),
                        e(y, { label: "wanshifu" }, {
                          default: o(() => [
                            f("万师傅 1:1")
                          ]),
                          _: 1
                        }),
                        e(y, { label: "qingxi" }, {
                          default: o(() => [
                            f("轻喜到家 1:1")
                          ]),
                          _: 1
                        })
                      ]),
                      _: 1
                    }, 8, ["modelValue"])
                  ]),
                  _: 1
                }),
                !v.value && !_.value ? (s(), F(i, {
                  key: 0,
                  label: a(A)("bgUrl")
                }, {
                  default: o(() => [
                    e(U, {
                      modelValue: a(t).editComponent.bgUrl,
                      "onUpdate:modelValue": d[1] || (d[1] = (l) => a(t).editComponent.bgUrl = l),
                      limit: 1
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                }, 8, ["label"])) : (s(), r(b, { key: 1 }, [
                  e(i, { label: "默认头像" }, {
                    default: o(() => [
                      e(U, {
                        modelValue: a(t).editComponent.avatarUrl,
                        "onUpdate:modelValue": d[2] || (d[2] = (l) => a(t).editComponent.avatarUrl = l),
                        limit: 1
                      }, null, 8, ["modelValue"])
                    ]),
                    _: 1
                  }),
                  e(i, { label: "登录按钮字" }, {
                    default: o(() => [
                      e(p, {
                        modelValue: a(t).editComponent.loginBtnText,
                        "onUpdate:modelValue": d[3] || (d[3] = (l) => a(t).editComponent.loginBtnText = l),
                        modelModifiers: { trim: !0 },
                        placeholder: _.value ? "点击登录·注册" : "立即登录",
                        clearable: "",
                        maxlength: "16"
                      }, null, 8, ["modelValue", "placeholder"])
                    ]),
                    _: 1
                  }),
                  _.value ? (s(), F(i, {
                    key: 0,
                    label: "未登录副标"
                  }, {
                    default: o(() => [
                      e(p, {
                        modelValue: a(t).editComponent.loginSubTag,
                        "onUpdate:modelValue": d[4] || (d[4] = (l) => a(t).editComponent.loginSubTag = l),
                        modelModifiers: { trim: !0 },
                        placeholder: "登录享会员权益",
                        clearable: "",
                        maxlength: "20"
                      }, null, 8, ["modelValue"])
                    ]),
                    _: 1
                  })) : V("", !0)
                ], 64))
              ]),
              _: 1
            })
          ]),
          _.value ? (s(), r("div", ie, [
            u("div", de, [
              ue,
              e(C, {
                type: "primary",
                link: "",
                onClick: j
              }, {
                default: o(() => [
                  f("+ 添加")
                ]),
                _: 1
              })
            ]),
            (s(!0), r(b, null, T(a(t).editComponent.quickActions, (l, c) => (s(), r("div", {
              key: c,
              class: "p-[10px] mb-[10px] border border-solid border-[#ebeef5] rounded-[6px]"
            }, [
              u("div", me, [
                u("span", se, "入口 " + g(c + 1), 1),
                e(C, {
                  type: "danger",
                  link: "",
                  size: "small",
                  onClick: (n) => a(t).editComponent.quickActions.splice(c, 1)
                }, {
                  default: o(() => [
                    f("删除")
                  ]),
                  _: 2
                }, 1032, ["onClick"])
              ]),
              e(x, { "label-width": "72px" }, {
                default: o(() => [
                  e(i, { label: "标题" }, {
                    default: o(() => [
                      e(p, {
                        modelValue: l.title,
                        "onUpdate:modelValue": (n) => l.title = n,
                        modelModifiers: { trim: !0 },
                        clearable: "",
                        maxlength: "6"
                      }, null, 8, ["modelValue", "onUpdate:modelValue"])
                    ]),
                    _: 2
                  }, 1024),
                  e(i, { label: "图标字符" }, {
                    default: o(() => [
                      e(p, {
                        modelValue: l.icon,
                        "onUpdate:modelValue": (n) => l.icon = n,
                        modelModifiers: { trim: !0 },
                        clearable: "",
                        maxlength: "4"
                      }, null, 8, ["modelValue", "onUpdate:modelValue"])
                    ]),
                    _: 2
                  }, 1024),
                  e(i, { label: "跳转链接" }, {
                    default: o(() => [
                      e(k, {
                        modelValue: l.link,
                        "onUpdate:modelValue": (n) => l.link = n
                      }, null, 8, ["modelValue", "onUpdate:modelValue"])
                    ]),
                    _: 2
                  }, 1024)
                ]),
                _: 2
              }, 1024)
            ]))), 128))
          ])) : V("", !0),
          v.value || _.value ? (s(), r("div", re, [
            u("h3", pe, g(_.value ? "Plus 会员横条" : "灯火大会员卡"), 1),
            e(x, {
              "label-width": "90px",
              class: "px-[10px]"
            }, {
              default: o(() => [
                e(i, { label: "显示会员卡" }, {
                  default: o(() => [
                    e(q, {
                      modelValue: a(t).editComponent.vipCard.show,
                      "onUpdate:modelValue": d[5] || (d[5] = (l) => a(t).editComponent.vipCard.show = l)
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                }),
                a(t).editComponent.vipCard.show !== !1 ? (s(), r(b, { key: 0 }, [
                  e(i, { label: "主标题" }, {
                    default: o(() => [
                      e(p, {
                        modelValue: a(t).editComponent.vipCard.title,
                        "onUpdate:modelValue": d[6] || (d[6] = (l) => a(t).editComponent.vipCard.title = l),
                        modelModifiers: { trim: !0 },
                        clearable: "",
                        maxlength: "16"
                      }, null, 8, ["modelValue"])
                    ]),
                    _: 1
                  }),
                  e(i, { label: "副标题" }, {
                    default: o(() => [
                      e(p, {
                        modelValue: a(t).editComponent.vipCard.subTitle,
                        "onUpdate:modelValue": d[7] || (d[7] = (l) => a(t).editComponent.vipCard.subTitle = l),
                        modelModifiers: { trim: !0 },
                        clearable: "",
                        maxlength: "24"
                      }, null, 8, ["modelValue"])
                    ]),
                    _: 1
                  }),
                  e(i, { label: "按钮文案" }, {
                    default: o(() => [
                      e(p, {
                        modelValue: a(t).editComponent.vipCard.btnText,
                        "onUpdate:modelValue": d[8] || (d[8] = (l) => a(t).editComponent.vipCard.btnText = l),
                        modelModifiers: { trim: !0 },
                        clearable: "",
                        maxlength: "10"
                      }, null, 8, ["modelValue"])
                    ]),
                    _: 1
                  }),
                  v.value ? (s(), F(i, {
                    key: 0,
                    label: "右侧徽章图"
                  }, {
                    default: o(() => [
                      e(U, {
                        modelValue: a(t).editComponent.vipCard.badgeImageUrl,
                        "onUpdate:modelValue": d[9] || (d[9] = (l) => a(t).editComponent.vipCard.badgeImageUrl = l),
                        limit: 1
                      }, null, 8, ["modelValue"])
                    ]),
                    _: 1
                  })) : V("", !0),
                  e(i, { label: "跳转链接" }, {
                    default: o(() => [
                      e(k, {
                        modelValue: a(t).editComponent.vipCard.link,
                        "onUpdate:modelValue": d[10] || (d[10] = (l) => a(t).editComponent.vipCard.link = l)
                      }, null, 8, ["modelValue"])
                    ]),
                    _: 1
                  })
                ], 64)) : V("", !0)
              ]),
              _: 1
            }),
            v.value && a(t).editComponent.vipCard.show !== !1 ? (s(), r(b, { key: 0 }, [
              u("div", ce, [
                _e,
                e(C, {
                  type: "primary",
                  link: "",
                  onClick: K
                }, {
                  default: o(() => [
                    f("+ 添加权益")
                  ]),
                  _: 1
                })
              ]),
              (s(!0), r(b, null, T(a(t).editComponent.vipCard.benefits, (l, c) => (s(), r("div", {
                key: c,
                class: "p-[10px] mb-[10px] border border-solid border-[#ebeef5] rounded-[6px]"
              }, [
                u("div", be, [
                  u("span", fe, "权益 " + g(c + 1), 1),
                  e(C, {
                    type: "danger",
                    link: "",
                    size: "small",
                    onClick: (n) => a(t).editComponent.vipCard.benefits.splice(c, 1)
                  }, {
                    default: o(() => [
                      f("删除")
                    ]),
                    _: 2
                  }, 1032, ["onClick"])
                ]),
                e(x, { "label-width": "72px" }, {
                  default: o(() => [
                    e(i, { label: "名称" }, {
                      default: o(() => [
                        e(p, {
                          modelValue: l.title,
                          "onUpdate:modelValue": (n) => l.title = n,
                          modelModifiers: { trim: !0 },
                          clearable: "",
                          maxlength: "8"
                        }, null, 8, ["modelValue", "onUpdate:modelValue"])
                      ]),
                      _: 2
                    }, 1024),
                    e(i, { label: "图标字符" }, {
                      default: o(() => [
                        e(p, {
                          modelValue: l.icon,
                          "onUpdate:modelValue": (n) => l.icon = n,
                          modelModifiers: { trim: !0 },
                          clearable: "",
                          maxlength: "4"
                        }, null, 8, ["modelValue", "onUpdate:modelValue"])
                      ]),
                      _: 2
                    }, 1024),
                    e(i, { label: "跳转链接" }, {
                      default: o(() => [
                        e(k, {
                          modelValue: l.link,
                          "onUpdate:modelValue": (n) => l.link = n
                        }, null, 8, ["modelValue", "onUpdate:modelValue"])
                      ]),
                      _: 2
                    }, 1024)
                  ]),
                  _: 2
                }, 1024)
              ]))), 128))
            ], 64)) : V("", !0)
          ])) : V("", !0),
          v.value || _.value ? (s(), r("div", ve, [
            u("div", Ve, [
              u("h3", null, g(_.value ? "5 列资产数字卡" : "3 列资产卡"), 1),
              e(C, {
                type: "primary",
                link: "",
                onClick: z
              }, {
                default: o(() => [
                  f("+ 添加资产项")
                ]),
                _: 1
              })
            ]),
            (s(!0), r(b, null, T(a(t).editComponent.assetItems, (l, c) => (s(), r("div", {
              key: c,
              class: "p-[10px] mb-[10px] border border-solid border-[#ebeef5] rounded-[6px]"
            }, [
              u("div", xe, [
                u("span", Ce, "资产项 " + g(c + 1), 1),
                e(C, {
                  type: "danger",
                  link: "",
                  size: "small",
                  onClick: (n) => a(t).editComponent.assetItems.splice(c, 1)
                }, {
                  default: o(() => [
                    f("删除")
                  ]),
                  _: 2
                }, 1032, ["onClick"])
              ]),
              e(x, { "label-width": "76px" }, {
                default: o(() => [
                  e(i, { label: "名称" }, {
                    default: o(() => [
                      e(p, {
                        modelValue: l.title,
                        "onUpdate:modelValue": (n) => l.title = n,
                        modelModifiers: { trim: !0 },
                        clearable: "",
                        maxlength: "8"
                      }, null, 8, ["modelValue", "onUpdate:modelValue"])
                    ]),
                    _: 2
                  }, 1024),
                  v.value ? (s(), r(b, { key: 0 }, [
                    e(i, { label: "图标字符" }, {
                      default: o(() => [
                        e(p, {
                          modelValue: l.icon,
                          "onUpdate:modelValue": (n) => l.icon = n,
                          modelModifiers: { trim: !0 },
                          clearable: "",
                          maxlength: "4"
                        }, null, 8, ["modelValue", "onUpdate:modelValue"])
                      ]),
                      _: 2
                    }, 1024),
                    e(i, { label: "图标配色" }, {
                      default: o(() => [
                        u("div", ge, [
                          he,
                          e(w, {
                            modelValue: l.iconBg,
                            "onUpdate:modelValue": (n) => l.iconBg = n
                          }, null, 8, ["modelValue", "onUpdate:modelValue"]),
                          ke,
                          e(w, {
                            modelValue: l.iconColor,
                            "onUpdate:modelValue": (n) => l.iconColor = n
                          }, null, 8, ["modelValue", "onUpdate:modelValue"])
                        ])
                      ]),
                      _: 2
                    }, 1024)
                  ], 64)) : (s(), r(b, { key: 1 }, [
                    e(i, { label: "数据来源" }, {
                      default: o(() => [
                        e(D, {
                          modelValue: l.valueKey,
                          "onUpdate:modelValue": (n) => l.valueKey = n,
                          class: "w-full"
                        }, {
                          default: o(() => [
                            e(h, {
                              label: "余额 (balance)",
                              value: "balance"
                            }),
                            e(h, {
                              label: "自由金 (freeMoney)",
                              value: "freeMoney"
                            }),
                            e(h, {
                              label: "优惠券数 (coupon)",
                              value: "coupon"
                            }),
                            e(h, {
                              label: "积分/喜币 (point)",
                              value: "point"
                            }),
                            e(h, {
                              label: "自定义文本 (custom)",
                              value: "custom"
                            })
                          ]),
                          _: 2
                        }, 1032, ["modelValue", "onUpdate:modelValue"])
                      ]),
                      _: 2
                    }, 1024),
                    e(i, { label: "展示文本" }, {
                      default: o(() => [
                        e(p, {
                          modelValue: l.valueText,
                          "onUpdate:modelValue": (n) => l.valueText = n,
                          modelModifiers: { trim: !0 },
                          placeholder: "如：0.00 / 单单折扣",
                          clearable: "",
                          maxlength: "12"
                        }, null, 8, ["modelValue", "onUpdate:modelValue"])
                      ]),
                      _: 2
                    }, 1024),
                    e(i, { label: "顶部角标" }, {
                      default: o(() => [
                        e(p, {
                          modelValue: l.badge,
                          "onUpdate:modelValue": (n) => l.badge = n,
                          modelModifiers: { trim: !0 },
                          placeholder: "如：至低6折（选填）",
                          clearable: "",
                          maxlength: "8"
                        }, null, 8, ["modelValue", "onUpdate:modelValue"])
                      ]),
                      _: 2
                    }, 1024)
                  ], 64)),
                  e(i, { label: "跳转链接" }, {
                    default: o(() => [
                      e(k, {
                        modelValue: l.link,
                        "onUpdate:modelValue": (n) => l.link = n
                      }, null, 8, ["modelValue", "onUpdate:modelValue"])
                    ]),
                    _: 2
                  }, 1024)
                ]),
                _: 2
              }, 1024)
            ]))), 128))
          ])) : V("", !0)
        ], 512), [
          [E, a(t).editTab == "content"]
        ]),
        S(u("div", ye, [
          u("div", Ue, [
            u("h3", we, g(a(A)("memberStyle")), 1),
            e(x, {
              "label-width": "80px",
              class: "px-[10px]"
            }, {
              default: o(() => [
                e(i, {
                  label: a(A)("textColor")
                }, {
                  default: o(() => [
                    e(w, {
                      modelValue: a(t).editComponent.textColor,
                      "onUpdate:modelValue": d[11] || (d[11] = (l) => a(t).editComponent.textColor = l)
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                }, 8, ["label"])
              ]),
              _: 1
            })
          ]),
          le(m.$slots, "style")
        ], 512), [
          [E, a(t).editTab == "style"]
        ])
      ], 64);
    };
  }
}), je = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Fe
}, Symbol.toStringTag, { value: "Module" }));
export {
  je as _
};
