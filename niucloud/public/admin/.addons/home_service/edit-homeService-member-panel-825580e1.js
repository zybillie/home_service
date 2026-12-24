import { ElRadio as Q, ElRadioGroup as W, ElFormItem as H, ElInput as J, ElForm as K, ElButton as X, ElColorPicker as Y, ElCheckbox as Z, ElSwitch as ee } from "element-plus/es";
import { _ as le } from "./index.vue_vue_type_style_index_0_lang-545506cf.js";
import { _ as oe } from "./index-677a7bbf.js";
import { defineComponent as te, computed as M, watch as ne, openBlock as m, createElementBlock as u, Fragment as g, withDirectives as G, createElementVNode as a, createVNode as e, withCtx as o, unref as i, createTextVNode as c, createCommentVNode as q, renderList as k, toDisplayString as x, vShow as A, renderSlot as ae } from "vue";
import { u as de } from "./diy-e153892d.js";
const ie = { class: "content-wrap" }, se = { class: "edit-attr-item-wrap" }, re = /* @__PURE__ */ a("h3", { class: "mb-[10px]" }, "个人中心主体风格", -1), me = { class: "edit-attr-item-wrap" }, ue = { class: "flex items-center justify-between mb-[10px]" }, pe = /* @__PURE__ */ a("h3", null, "2 列特色入口卡（居家好物 / 家庭工具箱）", -1), ce = { class: "flex items-center justify-between mb-[6px]" }, _e = { class: "text-[13px] font-medium" }, be = { class: "edit-attr-item-wrap" }, he = { class: "flex items-center justify-between mb-[10px]" }, fe = /* @__PURE__ */ a("h3", null, "分组功能列表卡（入驻 / 管家 / 工具 / 师傅店铺）", -1), ge = { class: "flex items-center justify-between mb-[8px]" }, Ve = { class: "text-[13px] font-semibold text-[#303133]" }, xe = { class: "flex items-center justify-between mb-[6px]" }, Ce = { class: "text-[12px] text-[#606266]" }, ke = { class: "flex items-center gap-[10px]" }, ve = { class: "edit-attr-item-wrap" }, ye = { class: "flex items-center justify-between mb-[10px]" }, Ue = /* @__PURE__ */ a("h3", null, "4 列彩色订单入口", -1), we = { class: "flex items-center justify-between mb-[6px]" }, Fe = { class: "text-[13px] font-medium" }, Te = { class: "flex items-center gap-[10px]" }, De = { class: "edit-attr-item-wrap" }, Ee = { class: "flex items-center justify-between mb-[10px]" }, Me = /* @__PURE__ */ a("h3", null, "4 列营销小卡（喜币 / 拼团 / 秒杀 / 邀好友）", -1), Ge = { class: "flex items-center justify-between mb-[6px]" }, qe = { class: "text-[13px] font-medium" }, Ae = { class: "edit-attr-item-wrap" }, je = /* @__PURE__ */ a("h3", { class: "mb-[10px]" }, "通栏随心购横幅", -1), ze = { class: "edit-attr-item-wrap" }, Be = { class: "flex items-center justify-between mb-[10px]" }, Se = /* @__PURE__ */ a("h3", null, "2×5 线性工具网格", -1), $e = { class: "flex items-center justify-between mb-[6px]" }, Re = { class: "text-[13px] font-medium" }, Ne = { class: "edit-attr-item-wrap" }, Oe = /* @__PURE__ */ a("h3", { class: "mb-[10px]" }, "底部推荐商品流", -1), Pe = {
  key: 2,
  class: "edit-attr-item-wrap"
}, Ie = { class: "flex items-center justify-between mb-[10px]" }, Le = /* @__PURE__ */ a("h3", null, "权益与工具入口", -1), Qe = { class: "flex items-center justify-between mb-[8px]" }, We = { class: "text-[13px] font-medium text-[#303133]" }, He = { class: "style-wrap" }, Je = { class: "edit-attr-item-wrap" }, Ke = /* @__PURE__ */ a("h3", { class: "mb-[10px]" }, "配色设置", -1), Xe = /* @__PURE__ */ te({
  __name: "edit-homeService-member-panel",
  setup(Ye, { expose: j }) {
    const n = de();
    n.editComponent.ignore = ["componentBgUrl"];
    const U = M(() => n.editComponent.style === "wanshifu"), w = M(() => n.editComponent.style === "qingxi"), D = () => {
      const s = n.editComponent;
      Array.isArray(s.benefits) || (s.benefits = []), U.value ? ((!Array.isArray(s.featureCards) || !s.featureCards.length) && (s.featureCards = [
        { title: "居家好物", subTitle: "天天低价", bgColor: "#FFF9ED", icon: "🛍", link: { name: "", url: "/addon/home_service/user/pages/goods/category" } },
        { title: "家庭工具箱", subTitle: "测网速/算房贷", bgColor: "#EFFBF3", icon: "🧰", link: { name: "", url: "/addon/home_service/user/pages/member/help/help" } }
      ]), (!Array.isArray(s.menuGroups) || !s.menuGroups.length) && (s.menuGroups = [
        {
          items: [
            { icon: "🔧", iconColor: "#00B87C", title: "我是师傅", rightText: "查看如何入驻", showDot: !1, link: { name: "", url: "/addon/home_service/user/pages/settle/technician" } },
            { icon: "🏪", iconColor: "#333333", title: "我是商家", rightText: "查看商家专属版本", showDot: !1, link: { name: "", url: "/addon/home_service/user/pages/settle/store" } },
            { icon: "💰", iconColor: "#2B7BFF", title: "0门槛搞副业", rightText: "领取第二份收入", showDot: !0, link: { name: "", url: "/addon/home_service/user/pages/settle/technician" } },
            { icon: "👤", iconColor: "#00C27F", title: "找能人办事", rightText: "家教遛狗学AI，啥事都能办", showDot: !0, link: { name: "", url: "/addon/home_service/user/pages/goods/category" } }
          ]
        },
        {
          items: [
            { icon: "🧑‍💼", iconColor: "#333333", title: "添加专属管家", rightText: "", showDot: !1, link: { name: "", url: "/addon/home_service/user/pages/member/help/help" } },
            { icon: "🎁", iconColor: "#333333", title: "进群有礼", rightText: "", showDot: !1, link: { name: "", url: "/addon/home_service/user/pages/coupon/coupon" } }
          ]
        },
        {
          items: [
            { icon: "📍", iconColor: "#00B87C", title: "我的地址", rightText: "", showDot: !1, link: { name: "", url: "/addon/home_service/user/pages/address/index" } },
            { icon: "🧾", iconColor: "#333333", title: "开票与凭证", rightText: "", showDot: !1, link: { name: "", url: "/addon/home_service/user/pages/member/invoice/list" } },
            { icon: "📝", iconColor: "#00B87C", title: "意见反馈", rightText: "", showDot: !1, link: { name: "", url: "/addon/home_service/user/pages/member/feedback/feedback" } },
            { icon: "🛡", iconColor: "#333333", title: "安全中心", rightText: "", showDot: !1, link: { name: "", url: "/addon/home_service/user/pages/member/help/help" } },
            { icon: "🎧", iconColor: "#333333", title: "联系客服", rightText: "", showDot: !1, link: { name: "", url: "/addon/home_service/user/pages/member/help/help" } },
            { icon: "⚙", iconColor: "#333333", title: "设置", rightText: "", showDot: !1, link: { name: "", url: "/app/pages/setting/index" } }
          ]
        },
        {
          items: [
            { icon: "☆", iconColor: "#333333", title: "师傅店铺", rightText: "收藏/服务过", showDot: !1, link: { name: "", url: "/addon/home_service/user/pages/member/collect/goods" } }
          ]
        }
      ])) : w.value && ((!Array.isArray(s.orderEntries) || !s.orderEntries.length) && (s.orderEntries = [
        { title: "服务订单", bgColor: "#4A8DFF", icon: "📋", link: { name: "", url: "/addon/home_service/user/pages/order/list" } },
        { title: "保姆母婴", bgColor: "#F65D73", icon: "🍼", link: { name: "", url: "/addon/home_service/user/pages/order/list" } },
        { title: "实物订单", bgColor: "#1AC69D", icon: "🛍", link: { name: "", url: "/addon/home_service/user/pages/order/list" } },
        { title: "礼品记录", bgColor: "#FFA12B", icon: "🎁", link: { name: "", url: "/addon/home_service/user/pages/coupon/member_coupon" } }
      ]), (!Array.isArray(s.promoCards) || !s.promoCards.length) && (s.promoCards = [
        { title: "喜币商城", subTitle: "0元兑好礼", badge: "", bgColor: "#FFF6F5", imageUrl: "https://homeservice-1259495898.cos.ap-guangzhou.myqcloud.com/upload/home_service/real_1to1/qx/qx_mem_card_mall.png", link: { name: "", url: "/addon/home_service/user/pages/coupon/coupon" } },
        { title: "2人拼团", subTitle: "再送保洁2h", badge: "32元/h起", bgColor: "#FFF9EE", imageUrl: "https://homeservice-1259495898.cos.ap-guangzhou.myqcloud.com/upload/home_service/real_1to1/qx/qx_mem_card_group.png", link: { name: "", url: "/addon/home_service/user/pages/goods/category" } },
        { title: "闪购秒杀", subTitle: "阿姨极速上门", badge: "26元抢", bgColor: "#FFF5F2", imageUrl: "https://homeservice-1259495898.cos.ap-guangzhou.myqcloud.com/upload/home_service/real_1to1/qx/qx_mem_card_flash.png", link: { name: "", url: "/addon/home_service/user/pages/goods/category" } },
        { title: "邀好友下单", subTitle: "享超多福利", badge: "", bgColor: "#FFF6F4", imageUrl: "https://homeservice-1259495898.cos.ap-guangzhou.myqcloud.com/upload/home_service/real_1to1/qx/qx_mem_card_invite.png", link: { name: "", url: "/addon/home_service/user/pages/coupon/coupon" } }
      ]), (!s.banner || typeof s.banner != "object") && (s.banner = {
        show: !0,
        imageUrl: "https://homeservice-1259495898.cos.ap-guangzhou.myqcloud.com/upload/home_service/real_1to1/qx/qx_mem_banner_combo.png",
        link: { name: "", url: "/addon/home_service/user/pages/goods/category" }
      }), (!Array.isArray(s.toolGrid) || !s.toolGrid.length) && (s.toolGrid = [
        { title: "抽奖有礼", icon: "🎁", link: { name: "", url: "/addon/home_service/user/pages/coupon/coupon" } },
        { title: "我的拼团", icon: "👥", link: { name: "", url: "/addon/home_service/user/pages/order/list" } },
        { title: "轻喜优品", icon: "🏪", link: { name: "", url: "/addon/home_service/user/pages/goods/category" } },
        { title: "我的秒杀", icon: "⏱", link: { name: "", url: "/addon/home_service/user/pages/order/list" } },
        { title: "客服", icon: "🎧", link: { name: "", url: "/addon/home_service/user/pages/member/help/help" } },
        { title: "收藏阿姨", icon: "♡", link: { name: "", url: "/addon/home_service/user/pages/member/collect/goods" } },
        { title: "面试阿姨", icon: "👩", link: { name: "", url: "/addon/home_service/user/pages/goods/category" } },
        { title: "我的评价", icon: "☆", link: { name: "", url: "/addon/home_service/user/pages/order/evaluate/list" } },
        { title: "意见反馈", icon: "✉", link: { name: "", url: "/addon/home_service/user/pages/member/feedback/feedback" } },
        { title: "投诉建议", icon: "✏", link: { name: "", url: "/addon/home_service/user/pages/member/feedback/feedback" } }
      ]), typeof s.showRecommendGoods > "u" && (s.showRecommendGoods = !0));
    };
    D(), ne(() => n.editComponent.style, D);
    const z = () => {
      n.editComponent.featureCards.push({ title: "新入口", subTitle: "说明文案", bgColor: "#FFF9ED", icon: "★", link: { name: "" } });
    }, B = () => {
      n.editComponent.menuGroups.push({ items: [{ icon: "★", iconColor: "#333333", title: "新功能", rightText: "", showDot: !1, link: { name: "" } }] });
    }, S = (s) => {
      n.editComponent.menuGroups[s].items.push({ icon: "★", iconColor: "#333333", title: "新功能", rightText: "", showDot: !1, link: { name: "" } });
    }, $ = () => {
      n.editComponent.orderEntries.push({ title: "新订单", bgColor: "#4A8DFF", icon: "📋", link: { name: "" } });
    }, R = () => {
      n.editComponent.promoCards.push({ title: "新活动", subTitle: "限时优惠", badge: "", bgColor: "#FFF6F5", imageUrl: "", link: { name: "" } });
    }, N = () => {
      n.editComponent.toolGrid.push({ title: "新工具", icon: "☆", link: { name: "" } });
    }, O = () => {
      n.editComponent.benefits.push({ id: "mb_" + Date.now(), title: "新增权益", desc: "专属服务", iconUrl: "", link: { name: "" } });
    }, P = (s) => {
      n.editComponent.benefits.splice(s, 1);
    };
    return j({}), (s, p) => {
      const F = Q, I = W, d = H, _ = J, y = oe, V = K, b = X, v = Y, C = le, L = Z, E = ee;
      return m(), u(g, null, [
        G(a("div", ie, [
          a("div", se, [
            re,
            e(V, {
              "label-width": "90px",
              class: "px-[10px]"
            }, {
              default: o(() => [
                e(d, { label: "风格模板" }, {
                  default: o(() => [
                    e(I, {
                      modelValue: i(n).editComponent.style,
                      "onUpdate:modelValue": p[0] || (p[0] = (l) => i(n).editComponent.style = l)
                    }, {
                      default: o(() => [
                        e(F, { label: "wanshifu" }, {
                          default: o(() => [
                            c("万师傅 1:1")
                          ]),
                          _: 1
                        }),
                        e(F, { label: "qingxi" }, {
                          default: o(() => [
                            c("轻喜到家 1:1")
                          ]),
                          _: 1
                        }),
                        e(F, { label: "style-1" }, {
                          default: o(() => [
                            c("通用权益面板")
                          ]),
                          _: 1
                        })
                      ]),
                      _: 1
                    }, 8, ["modelValue"])
                  ]),
                  _: 1
                }),
                !U.value && !w.value ? (m(), u(g, { key: 0 }, [
                  e(d, { label: "面板标题" }, {
                    default: o(() => [
                      e(_, {
                        modelValue: i(n).editComponent.panelTitle,
                        "onUpdate:modelValue": p[1] || (p[1] = (l) => i(n).editComponent.panelTitle = l),
                        modelModifiers: { trim: !0 },
                        placeholder: "请输入面板标题",
                        clearable: "",
                        maxlength: "16"
                      }, null, 8, ["modelValue"])
                    ]),
                    _: 1
                  }),
                  e(d, { label: "面板副标题" }, {
                    default: o(() => [
                      e(_, {
                        modelValue: i(n).editComponent.panelSubtitle,
                        "onUpdate:modelValue": p[2] || (p[2] = (l) => i(n).editComponent.panelSubtitle = l),
                        modelModifiers: { trim: !0 },
                        placeholder: "请输入副标题",
                        clearable: "",
                        maxlength: "24"
                      }, null, 8, ["modelValue"])
                    ]),
                    _: 1
                  }),
                  e(d, { label: "头卡背景图" }, {
                    default: o(() => [
                      e(y, {
                        modelValue: i(n).editComponent.bgImageUrl,
                        "onUpdate:modelValue": p[3] || (p[3] = (l) => i(n).editComponent.bgImageUrl = l),
                        limit: 1
                      }, null, 8, ["modelValue"])
                    ]),
                    _: 1
                  })
                ], 64)) : q("", !0)
              ]),
              _: 1
            })
          ]),
          U.value ? (m(), u(g, { key: 0 }, [
            a("div", me, [
              a("div", ue, [
                pe,
                e(b, {
                  type: "primary",
                  link: "",
                  onClick: z
                }, {
                  default: o(() => [
                    c("+ 添加")
                  ]),
                  _: 1
                })
              ]),
              (m(!0), u(g, null, k(i(n).editComponent.featureCards, (l, r) => (m(), u("div", {
                key: r,
                class: "p-[10px] mb-[10px] border border-solid border-[#ebeef5] rounded-[6px]"
              }, [
                a("div", ce, [
                  a("span", _e, "特色卡 " + x(r + 1), 1),
                  e(b, {
                    type: "danger",
                    link: "",
                    size: "small",
                    onClick: (t) => i(n).editComponent.featureCards.splice(r, 1)
                  }, {
                    default: o(() => [
                      c("删除")
                    ]),
                    _: 2
                  }, 1032, ["onClick"])
                ]),
                e(V, { "label-width": "76px" }, {
                  default: o(() => [
                    e(d, { label: "主标题" }, {
                      default: o(() => [
                        e(_, {
                          modelValue: l.title,
                          "onUpdate:modelValue": (t) => l.title = t,
                          modelModifiers: { trim: !0 },
                          clearable: "",
                          maxlength: "12"
                        }, null, 8, ["modelValue", "onUpdate:modelValue"])
                      ]),
                      _: 2
                    }, 1024),
                    e(d, { label: "副标题" }, {
                      default: o(() => [
                        e(_, {
                          modelValue: l.subTitle,
                          "onUpdate:modelValue": (t) => l.subTitle = t,
                          modelModifiers: { trim: !0 },
                          clearable: "",
                          maxlength: "16"
                        }, null, 8, ["modelValue", "onUpdate:modelValue"])
                      ]),
                      _: 2
                    }, 1024),
                    e(d, { label: "右侧图标" }, {
                      default: o(() => [
                        e(_, {
                          modelValue: l.icon,
                          "onUpdate:modelValue": (t) => l.icon = t,
                          modelModifiers: { trim: !0 },
                          clearable: "",
                          maxlength: "4"
                        }, null, 8, ["modelValue", "onUpdate:modelValue"])
                      ]),
                      _: 2
                    }, 1024),
                    e(d, { label: "卡片底色" }, {
                      default: o(() => [
                        e(v, {
                          modelValue: l.bgColor,
                          "onUpdate:modelValue": (t) => l.bgColor = t
                        }, null, 8, ["modelValue", "onUpdate:modelValue"])
                      ]),
                      _: 2
                    }, 1024),
                    e(d, { label: "跳转链接" }, {
                      default: o(() => [
                        e(C, {
                          modelValue: l.link,
                          "onUpdate:modelValue": (t) => l.link = t
                        }, null, 8, ["modelValue", "onUpdate:modelValue"])
                      ]),
                      _: 2
                    }, 1024)
                  ]),
                  _: 2
                }, 1024)
              ]))), 128))
            ]),
            a("div", be, [
              a("div", he, [
                fe,
                e(b, {
                  type: "primary",
                  link: "",
                  onClick: B
                }, {
                  default: o(() => [
                    c("+ 添加分组")
                  ]),
                  _: 1
                })
              ]),
              (m(!0), u(g, null, k(i(n).editComponent.menuGroups, (l, r) => {
                var t;
                return m(), u("div", {
                  key: r,
                  class: "p-[10px] mb-[12px] border border-solid border-[#dcdfe6] rounded-[6px]"
                }, [
                  a("div", ge, [
                    a("span", Ve, "第 " + x(r + 1) + " 组（" + x(((t = l.items) == null ? void 0 : t.length) || 0) + " 项）", 1),
                    a("div", null, [
                      e(b, {
                        type: "primary",
                        link: "",
                        size: "small",
                        onClick: (h) => S(r)
                      }, {
                        default: o(() => [
                          c("+ 添加行")
                        ]),
                        _: 2
                      }, 1032, ["onClick"]),
                      e(b, {
                        type: "danger",
                        link: "",
                        size: "small",
                        onClick: (h) => i(n).editComponent.menuGroups.splice(r, 1)
                      }, {
                        default: o(() => [
                          c("删组")
                        ]),
                        _: 2
                      }, 1032, ["onClick"])
                    ])
                  ]),
                  (m(!0), u(g, null, k(l.items, (h, T) => (m(), u("div", {
                    key: T,
                    class: "p-[8px] mb-[8px] border border-solid border-[#ebeef5] rounded-[4px] bg-[#fafafa]"
                  }, [
                    a("div", xe, [
                      a("span", Ce, "条目 " + x(T + 1), 1),
                      e(b, {
                        type: "danger",
                        link: "",
                        size: "small",
                        onClick: (f) => l.items.splice(T, 1)
                      }, {
                        default: o(() => [
                          c("删除")
                        ]),
                        _: 2
                      }, 1032, ["onClick"])
                    ]),
                    e(V, {
                      "label-width": "76px",
                      size: "small"
                    }, {
                      default: o(() => [
                        e(d, { label: "标题" }, {
                          default: o(() => [
                            e(_, {
                              modelValue: h.title,
                              "onUpdate:modelValue": (f) => h.title = f,
                              modelModifiers: { trim: !0 },
                              clearable: "",
                              maxlength: "14"
                            }, null, 8, ["modelValue", "onUpdate:modelValue"])
                          ]),
                          _: 2
                        }, 1024),
                        e(d, { label: "右侧副文" }, {
                          default: o(() => [
                            e(_, {
                              modelValue: h.rightText,
                              "onUpdate:modelValue": (f) => h.rightText = f,
                              modelModifiers: { trim: !0 },
                              clearable: "",
                              maxlength: "24"
                            }, null, 8, ["modelValue", "onUpdate:modelValue"])
                          ]),
                          _: 2
                        }, 1024),
                        e(d, { label: "图标/红点" }, {
                          default: o(() => [
                            a("div", ke, [
                              e(_, {
                                modelValue: h.icon,
                                "onUpdate:modelValue": (f) => h.icon = f,
                                modelModifiers: { trim: !0 },
                                style: { width: "64px" },
                                maxlength: "4"
                              }, null, 8, ["modelValue", "onUpdate:modelValue"]),
                              e(v, {
                                modelValue: h.iconColor,
                                "onUpdate:modelValue": (f) => h.iconColor = f
                              }, null, 8, ["modelValue", "onUpdate:modelValue"]),
                              e(L, {
                                modelValue: h.showDot,
                                "onUpdate:modelValue": (f) => h.showDot = f
                              }, {
                                default: o(() => [
                                  c("红点")
                                ]),
                                _: 2
                              }, 1032, ["modelValue", "onUpdate:modelValue"])
                            ])
                          ]),
                          _: 2
                        }, 1024),
                        e(d, { label: "跳转链接" }, {
                          default: o(() => [
                            e(C, {
                              modelValue: h.link,
                              "onUpdate:modelValue": (f) => h.link = f
                            }, null, 8, ["modelValue", "onUpdate:modelValue"])
                          ]),
                          _: 2
                        }, 1024)
                      ]),
                      _: 2
                    }, 1024)
                  ]))), 128))
                ]);
              }), 128))
            ])
          ], 64)) : w.value ? (m(), u(g, { key: 1 }, [
            a("div", ve, [
              a("div", ye, [
                Ue,
                e(b, {
                  type: "primary",
                  link: "",
                  onClick: $
                }, {
                  default: o(() => [
                    c("+ 添加")
                  ]),
                  _: 1
                })
              ]),
              (m(!0), u(g, null, k(i(n).editComponent.orderEntries, (l, r) => (m(), u("div", {
                key: r,
                class: "p-[10px] mb-[10px] border border-solid border-[#ebeef5] rounded-[6px]"
              }, [
                a("div", we, [
                  a("span", Fe, "订单入口 " + x(r + 1), 1),
                  e(b, {
                    type: "danger",
                    link: "",
                    size: "small",
                    onClick: (t) => i(n).editComponent.orderEntries.splice(r, 1)
                  }, {
                    default: o(() => [
                      c("删除")
                    ]),
                    _: 2
                  }, 1032, ["onClick"])
                ]),
                e(V, { "label-width": "76px" }, {
                  default: o(() => [
                    e(d, { label: "标题" }, {
                      default: o(() => [
                        e(_, {
                          modelValue: l.title,
                          "onUpdate:modelValue": (t) => l.title = t,
                          modelModifiers: { trim: !0 },
                          clearable: "",
                          maxlength: "8"
                        }, null, 8, ["modelValue", "onUpdate:modelValue"])
                      ]),
                      _: 2
                    }, 1024),
                    e(d, { label: "图标/底色" }, {
                      default: o(() => [
                        a("div", Te, [
                          e(_, {
                            modelValue: l.icon,
                            "onUpdate:modelValue": (t) => l.icon = t,
                            modelModifiers: { trim: !0 },
                            style: { width: "72px" },
                            maxlength: "4"
                          }, null, 8, ["modelValue", "onUpdate:modelValue"]),
                          e(v, {
                            modelValue: l.bgColor,
                            "onUpdate:modelValue": (t) => l.bgColor = t
                          }, null, 8, ["modelValue", "onUpdate:modelValue"])
                        ])
                      ]),
                      _: 2
                    }, 1024),
                    e(d, { label: "跳转链接" }, {
                      default: o(() => [
                        e(C, {
                          modelValue: l.link,
                          "onUpdate:modelValue": (t) => l.link = t
                        }, null, 8, ["modelValue", "onUpdate:modelValue"])
                      ]),
                      _: 2
                    }, 1024)
                  ]),
                  _: 2
                }, 1024)
              ]))), 128))
            ]),
            a("div", De, [
              a("div", Ee, [
                Me,
                e(b, {
                  type: "primary",
                  link: "",
                  onClick: R
                }, {
                  default: o(() => [
                    c("+ 添加")
                  ]),
                  _: 1
                })
              ]),
              (m(!0), u(g, null, k(i(n).editComponent.promoCards, (l, r) => (m(), u("div", {
                key: r,
                class: "p-[10px] mb-[10px] border border-solid border-[#ebeef5] rounded-[6px]"
              }, [
                a("div", Ge, [
                  a("span", qe, "营销卡 " + x(r + 1), 1),
                  e(b, {
                    type: "danger",
                    link: "",
                    size: "small",
                    onClick: (t) => i(n).editComponent.promoCards.splice(r, 1)
                  }, {
                    default: o(() => [
                      c("删除")
                    ]),
                    _: 2
                  }, 1032, ["onClick"])
                ]),
                e(V, { "label-width": "76px" }, {
                  default: o(() => [
                    e(d, { label: "实拍图片" }, {
                      default: o(() => [
                        e(y, {
                          modelValue: l.imageUrl,
                          "onUpdate:modelValue": (t) => l.imageUrl = t,
                          limit: 1
                        }, null, 8, ["modelValue", "onUpdate:modelValue"])
                      ]),
                      _: 2
                    }, 1024),
                    e(d, { label: "主标题" }, {
                      default: o(() => [
                        e(_, {
                          modelValue: l.title,
                          "onUpdate:modelValue": (t) => l.title = t,
                          modelModifiers: { trim: !0 },
                          clearable: "",
                          maxlength: "10"
                        }, null, 8, ["modelValue", "onUpdate:modelValue"])
                      ]),
                      _: 2
                    }, 1024),
                    e(d, { label: "副标题" }, {
                      default: o(() => [
                        e(_, {
                          modelValue: l.subTitle,
                          "onUpdate:modelValue": (t) => l.subTitle = t,
                          modelModifiers: { trim: !0 },
                          clearable: "",
                          maxlength: "12"
                        }, null, 8, ["modelValue", "onUpdate:modelValue"])
                      ]),
                      _: 2
                    }, 1024),
                    e(d, { label: "图上角标" }, {
                      default: o(() => [
                        e(_, {
                          modelValue: l.badge,
                          "onUpdate:modelValue": (t) => l.badge = t,
                          modelModifiers: { trim: !0 },
                          placeholder: "如：32元/h起（选填）",
                          clearable: "",
                          maxlength: "10"
                        }, null, 8, ["modelValue", "onUpdate:modelValue"])
                      ]),
                      _: 2
                    }, 1024),
                    e(d, { label: "卡片底色" }, {
                      default: o(() => [
                        e(v, {
                          modelValue: l.bgColor,
                          "onUpdate:modelValue": (t) => l.bgColor = t
                        }, null, 8, ["modelValue", "onUpdate:modelValue"])
                      ]),
                      _: 2
                    }, 1024),
                    e(d, { label: "跳转链接" }, {
                      default: o(() => [
                        e(C, {
                          modelValue: l.link,
                          "onUpdate:modelValue": (t) => l.link = t
                        }, null, 8, ["modelValue", "onUpdate:modelValue"])
                      ]),
                      _: 2
                    }, 1024)
                  ]),
                  _: 2
                }, 1024)
              ]))), 128))
            ]),
            a("div", Ae, [
              je,
              e(V, {
                "label-width": "85px",
                class: "px-[10px]"
              }, {
                default: o(() => [
                  e(d, { label: "显示横幅" }, {
                    default: o(() => [
                      e(E, {
                        modelValue: i(n).editComponent.banner.show,
                        "onUpdate:modelValue": p[4] || (p[4] = (l) => i(n).editComponent.banner.show = l)
                      }, null, 8, ["modelValue"])
                    ]),
                    _: 1
                  }),
                  i(n).editComponent.banner.show !== !1 ? (m(), u(g, { key: 0 }, [
                    e(d, { label: "横幅图片" }, {
                      default: o(() => [
                        e(y, {
                          modelValue: i(n).editComponent.banner.imageUrl,
                          "onUpdate:modelValue": p[5] || (p[5] = (l) => i(n).editComponent.banner.imageUrl = l),
                          limit: 1
                        }, null, 8, ["modelValue"])
                      ]),
                      _: 1
                    }),
                    e(d, { label: "跳转链接" }, {
                      default: o(() => [
                        e(C, {
                          modelValue: i(n).editComponent.banner.link,
                          "onUpdate:modelValue": p[6] || (p[6] = (l) => i(n).editComponent.banner.link = l)
                        }, null, 8, ["modelValue"])
                      ]),
                      _: 1
                    })
                  ], 64)) : q("", !0)
                ]),
                _: 1
              })
            ]),
            a("div", ze, [
              a("div", Be, [
                Se,
                e(b, {
                  type: "primary",
                  link: "",
                  onClick: N
                }, {
                  default: o(() => [
                    c("+ 添加工具")
                  ]),
                  _: 1
                })
              ]),
              (m(!0), u(g, null, k(i(n).editComponent.toolGrid, (l, r) => (m(), u("div", {
                key: r,
                class: "p-[10px] mb-[10px] border border-solid border-[#ebeef5] rounded-[6px]"
              }, [
                a("div", $e, [
                  a("span", Re, "工具 " + x(r + 1), 1),
                  e(b, {
                    type: "danger",
                    link: "",
                    size: "small",
                    onClick: (t) => i(n).editComponent.toolGrid.splice(r, 1)
                  }, {
                    default: o(() => [
                      c("删除")
                    ]),
                    _: 2
                  }, 1032, ["onClick"])
                ]),
                e(V, { "label-width": "76px" }, {
                  default: o(() => [
                    e(d, { label: "名称" }, {
                      default: o(() => [
                        e(_, {
                          modelValue: l.title,
                          "onUpdate:modelValue": (t) => l.title = t,
                          modelModifiers: { trim: !0 },
                          clearable: "",
                          maxlength: "8"
                        }, null, 8, ["modelValue", "onUpdate:modelValue"])
                      ]),
                      _: 2
                    }, 1024),
                    e(d, { label: "图标字符" }, {
                      default: o(() => [
                        e(_, {
                          modelValue: l.icon,
                          "onUpdate:modelValue": (t) => l.icon = t,
                          modelModifiers: { trim: !0 },
                          clearable: "",
                          maxlength: "4"
                        }, null, 8, ["modelValue", "onUpdate:modelValue"])
                      ]),
                      _: 2
                    }, 1024),
                    e(d, { label: "跳转链接" }, {
                      default: o(() => [
                        e(C, {
                          modelValue: l.link,
                          "onUpdate:modelValue": (t) => l.link = t
                        }, null, 8, ["modelValue", "onUpdate:modelValue"])
                      ]),
                      _: 2
                    }, 1024)
                  ]),
                  _: 2
                }, 1024)
              ]))), 128))
            ]),
            a("div", Ne, [
              Oe,
              e(V, {
                "label-width": "110px",
                class: "px-[10px]"
              }, {
                default: o(() => [
                  e(d, { label: "显示双列推荐商品" }, {
                    default: o(() => [
                      e(E, {
                        modelValue: i(n).editComponent.showRecommendGoods,
                        "onUpdate:modelValue": p[7] || (p[7] = (l) => i(n).editComponent.showRecommendGoods = l)
                      }, null, 8, ["modelValue"])
                    ]),
                    _: 1
                  })
                ]),
                _: 1
              })
            ])
          ], 64)) : (m(), u("div", Pe, [
            a("div", Ie, [
              Le,
              e(b, {
                type: "primary",
                link: "",
                onClick: O
              }, {
                default: o(() => [
                  c("+ 添加入口")
                ]),
                _: 1
              })
            ]),
            (m(!0), u(g, null, k(i(n).editComponent.benefits, (l, r) => (m(), u("div", {
              key: l.id || r,
              class: "p-[10px] mb-[12px] border border-solid border-[#ebeef5] rounded-[6px]"
            }, [
              a("div", Qe, [
                a("span", We, "入口 " + x(r + 1), 1),
                e(b, {
                  type: "danger",
                  link: "",
                  size: "small",
                  onClick: (t) => P(r)
                }, {
                  default: o(() => [
                    c("删除")
                  ]),
                  _: 2
                }, 1032, ["onClick"])
              ]),
              e(V, { "label-width": "76px" }, {
                default: o(() => [
                  e(d, { label: "入口图标" }, {
                    default: o(() => [
                      e(y, {
                        modelValue: l.iconUrl,
                        "onUpdate:modelValue": (t) => l.iconUrl = t,
                        limit: 1
                      }, null, 8, ["modelValue", "onUpdate:modelValue"])
                    ]),
                    _: 2
                  }, 1024),
                  e(d, { label: "入口标题" }, {
                    default: o(() => [
                      e(_, {
                        modelValue: l.title,
                        "onUpdate:modelValue": (t) => l.title = t,
                        modelModifiers: { trim: !0 },
                        placeholder: "请输入标题",
                        clearable: "",
                        maxlength: "10"
                      }, null, 8, ["modelValue", "onUpdate:modelValue"])
                    ]),
                    _: 2
                  }, 1024),
                  e(d, { label: "入口描述" }, {
                    default: o(() => [
                      e(_, {
                        modelValue: l.desc,
                        "onUpdate:modelValue": (t) => l.desc = t,
                        modelModifiers: { trim: !0 },
                        placeholder: "请输入简短描述",
                        clearable: "",
                        maxlength: "16"
                      }, null, 8, ["modelValue", "onUpdate:modelValue"])
                    ]),
                    _: 2
                  }, 1024),
                  e(d, { label: "跳转链接" }, {
                    default: o(() => [
                      e(C, {
                        modelValue: l.link,
                        "onUpdate:modelValue": (t) => l.link = t
                      }, null, 8, ["modelValue", "onUpdate:modelValue"])
                    ]),
                    _: 2
                  }, 1024)
                ]),
                _: 2
              }, 1024)
            ]))), 128))
          ]))
        ], 512), [
          [A, i(n).editTab == "content"]
        ]),
        G(a("div", He, [
          a("div", Je, [
            Ke,
            e(V, {
              "label-width": "85px",
              class: "px-[10px]"
            }, {
              default: o(() => [
                e(d, { label: "强调主色" }, {
                  default: o(() => [
                    e(v, {
                      modelValue: i(n).editComponent.accentColor,
                      "onUpdate:modelValue": p[8] || (p[8] = (l) => i(n).editComponent.accentColor = l)
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                })
              ]),
              _: 1
            })
          ]),
          ae(s.$slots, "style")
        ], 512), [
          [A, i(n).editTab == "style"]
        ])
      ], 64);
    };
  }
}), nl = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Xe
}, Symbol.toStringTag, { value: "Module" }));
export {
  nl as _
};
