import { _ as N } from "./index.vue_vue_type_style_index_0_lang-545506cf.js";
import { ElRadio as j, ElRadioGroup as q, ElFormItem as A, ElSwitch as H, ElInputNumber as $, ElSlider as W, ElForm as K, ElButton as Q, ElInput as X, ElColorPicker as J } from "element-plus/es";
import { _ as Y } from "./index-677a7bbf.js";
import { defineComponent as Z, computed as F, openBlock as r, createElementBlock as _, Fragment as U, withDirectives as B, createElementVNode as i, createVNode as l, withCtx as d, unref as t, createTextVNode as u, createBlock as ee, toDisplayString as v, createCommentVNode as V, renderList as I, vShow as M, renderSlot as le } from "vue";
import { u as oe } from "./diy-e153892d.js";
const te = { class: "content-wrap" }, ne = { class: "edit-attr-item-wrap" }, de = /* @__PURE__ */ i("h3", { class: "mb-[10px]" }, "基础设置", -1), ae = /* @__PURE__ */ i("span", { class: "ml-[8px] text-[12px] text-[#909399]" }, "超出每页数量自动滑动翻页", -1), ie = { class: "flex items-center gap-[8px]" }, me = { class: "text-[12px] text-[#909399]" }, pe = { class: "flex items-center gap-[8px] w-full" }, se = /* @__PURE__ */ i("span", { class: "text-[12px] text-[#909399]" }, "rpx", -1), ue = { class: "flex items-center gap-[8px] w-full" }, re = /* @__PURE__ */ i("span", { class: "text-[12px] text-[#909399]" }, "rpx", -1), be = { class: "edit-attr-item-wrap" }, fe = { class: "flex items-center justify-between mb-[10px]" }, _e = /* @__PURE__ */ i("h3", null, "角标金刚区列表（纯图标，无图内字）", -1), Ce = { class: "flex items-center justify-between mb-[8px]" }, Ve = { class: "text-[13px] font-medium text-[#303133]" }, xe = {
  key: 0,
  class: "text-[11px] font-normal text-[#909399] ml-[4px]"
}, ge = { class: "flex items-center gap-[6px]" }, ce = { class: "flex items-center gap-[12px]" }, he = /* @__PURE__ */ i("span", { class: "text-[12px] text-[#909399]" }, "底色", -1), we = /* @__PURE__ */ i("span", { class: "text-[12px] text-[#909399]" }, "文字", -1), Ue = {
  key: 0,
  class: "edit-attr-item-wrap"
}, ye = { class: "flex items-center justify-between mb-[10px]" }, ve = /* @__PURE__ */ i("h3", null, "底部入口卡（宜家组装 / 企业服务 / 加入会员）", -1), Se = { class: "flex items-center justify-between mb-[8px]" }, ke = { class: "text-[13px] font-medium text-[#303133]" }, Ee = { class: "flex items-center gap-[12px]" }, Fe = /* @__PURE__ */ i("span", { class: "text-[12px] text-[#909399]" }, "底色", -1), ze = /* @__PURE__ */ i("span", { class: "text-[12px] text-[#909399]" }, "文字", -1), Be = { class: "edit-attr-item-wrap" }, Ie = /* @__PURE__ */ i("h3", { class: "mb-[10px]" }, "双列不对称营销卡（年货节 / 拼团 / 闪购）", -1), Me = { class: "p-[10px] mb-[12px] border border-solid border-[#ebeef5] rounded-[6px]" }, Ge = /* @__PURE__ */ i("div", { class: "text-[13px] font-medium text-[#303133] mb-[8px]" }, "左侧主推大图卡", -1), Te = { class: "p-[10px] mb-[12px] border border-solid border-[#ebeef5] rounded-[6px]" }, Oe = /* @__PURE__ */ i("div", { class: "text-[13px] font-medium text-[#303133] mb-[8px]" }, "右上拼团卡", -1), Le = { class: "p-[10px] mb-[12px] border border-solid border-[#ebeef5] rounded-[6px]" }, De = /* @__PURE__ */ i("div", { class: "text-[13px] font-medium text-[#303133] mb-[8px]" }, "右下限时闪购卡", -1), Re = { class: "edit-attr-item-wrap" }, Pe = /* @__PURE__ */ i("h3", { class: "mb-[10px]" }, "底部悬浮新人条", -1), Ne = { class: "style-wrap" }, je = { class: "edit-attr-item-wrap" }, qe = /* @__PURE__ */ i("h3", { class: "mb-[10px]" }, "外观样式", -1), Ae = /* @__PURE__ */ Z({
  __name: "edit-homeService-badge-nav",
  setup(He, { expose: G }) {
    const e = oe();
    e.editComponent.ignore = ["componentBgUrl"];
    const y = F(() => e.editComponent.style === "qingxi" || String(e.editComponent.id || "").startsWith("qx_")), T = F(() => !y.value && (e.editComponent.style === "wanshifu" || String(e.editComponent.id || "").startsWith("ws_")));
    Array.isArray(e.editComponent.list) || (e.editComponent.list = []), typeof e.editComponent.capsuleFirstRow > "u" && (e.editComponent.capsuleFirstRow = !y.value), typeof e.editComponent.showPagination > "u" && (e.editComponent.showPagination = !y.value), typeof e.editComponent.enableSwiper > "u" && (e.editComponent.enableSwiper = !0), (!e.editComponent.pageSize || Number(e.editComponent.pageSize) < 1) && (e.editComponent.pageSize = 15), (!e.editComponent.topIconSize || Number(e.editComponent.topIconSize) < 1) && (e.editComponent.topIconSize = 96), (!e.editComponent.subIconSize || Number(e.editComponent.subIconSize) < 1) && (e.editComponent.subIconSize = 72);
    const O = F(() => {
      var n;
      const b = Math.max(1, Number(e.editComponent.pageSize) || 15);
      return Math.max(1, Math.ceil((((n = e.editComponent.list) == null ? void 0 : n.length) || 0) / b));
    });
    typeof e.editComponent.showEntryCards > "u" && (e.editComponent.showEntryCards = !0), (!Array.isArray(e.editComponent.entryCards) || e.editComponent.entryCards.length === 0) && (e.editComponent.entryCards = [
      { title: "宜家组装", sub: "合作平台", tag: "IKEA", pillBg: "#EBF3FF", pillColor: "#1D4ED8", link: { name: "HOME_SERVICE_GOODS_LIST", title: "服务列表", url: "/addon/home_service/user/pages/goods/list" } },
      { title: "企业服务", sub: "维修保养", tag: "政企", pillBg: "#FFF1EB", pillColor: "#EA580C", link: { name: "HOME_SERVICE_GOODS_LIST", title: "服务列表", url: "/addon/home_service/user/pages/goods/list" } },
      { title: "加入会员", sub: "一单即回本", tag: "省160", pillBg: "#FFF0F0", pillColor: "#E11D48", link: { name: "HOME_SERVICE_MEMBER_INDEX", title: "个人中心", url: "/addon/home_service/user/pages/member/index" } }
    ]), typeof e.editComponent.showPromoGrid > "u" && (e.editComponent.showPromoGrid = !0), (!e.editComponent.promoLeft || typeof e.editComponent.promoLeft != "object") && (e.editComponent.promoLeft = {
      imageUrl: "https://homeservice-1259495898.cos.ap-guangzhou.myqcloud.com/upload/home_service/real_1to1/qx/qx_promo_left.png",
      badge: "家政年货节",
      title: "新客优惠专区",
      link: { name: "HOME_SERVICE_GOODS_LIST", title: "服务列表", url: "/addon/home_service/user/pages/goods/list" }
    }), (!e.editComponent.promoGroup || typeof e.editComponent.promoGroup != "object") && (e.editComponent.promoGroup = {
      title: "限时拼团",
      badge: "再送保洁单次",
      subTitle: "2人成团 免费洗鞋",
      btnText: "立即开团",
      imageUrl: "https://homeservice-1259495898.cos.ap-guangzhou.myqcloud.com/upload/home_service/real_1to1/qx/qx_promo_group.png",
      link: { name: "HOME_SERVICE_GOODS_LIST", title: "服务列表", url: "/addon/home_service/user/pages/goods/list" }
    }), (!e.editComponent.promoFlash || typeof e.editComponent.promoFlash != "object") && (e.editComponent.promoFlash = {
      title: "限时闪购",
      countdown: "20:14:46",
      link: { name: "HOME_SERVICE_GOODS_LIST", title: "服务列表", url: "/addon/home_service/user/pages/goods/list" }
    }), (!e.editComponent.floatBar || typeof e.editComponent.floatBar != "object") && (e.editComponent.floatBar = {
      show: !0,
      prefix: "新人首单优惠",
      highlight: "870元",
      btnText: "登录领取",
      link: { name: "LOGIN", title: "登录", url: "/app/pages/auth/login" }
    });
    const L = () => {
      e.editComponent.list.push({
        id: "bn_" + Date.now(),
        title: "新增类目",
        imageUrl: "",
        badge: "",
        badgeText: "",
        badgeBgColor: y.value ? "#FF3B4E" : "#FF4D2D",
        badgeTextColor: "#FFFFFF",
        link: { name: "" }
      });
    }, D = (b) => {
      e.editComponent.list.splice(b, 1);
    }, z = (b, n) => {
      const C = e.editComponent.list, x = b + n;
      if (x < 0 || x >= C.length)
        return;
      const [a] = C.splice(b, 1);
      C.splice(x, 0, a);
    }, R = () => {
      e.editComponent.entryCards.push({
        title: "新增入口",
        sub: "服务说明",
        tag: "推荐",
        pillBg: "#EBF3FF",
        pillColor: "#1D4ED8",
        link: { name: "" }
      });
    }, P = (b) => {
      e.editComponent.entryCards.splice(b, 1);
    };
    return G({}), (b, n) => {
      const C = j, x = q, a = A, g = H, k = $, S = W, f = K, c = Q, E = Y, p = X, h = J, w = N;
      return r(), _(U, null, [
        B(i("div", te, [
          i("div", ne, [
            de,
            l(f, {
              "label-width": "95px",
              class: "px-[10px]"
            }, {
              default: d(() => [
                l(a, { label: "风格样式" }, {
                  default: d(() => [
                    l(x, {
                      modelValue: t(e).editComponent.style,
                      "onUpdate:modelValue": n[0] || (n[0] = (o) => t(e).editComponent.style = o)
                    }, {
                      default: d(() => [
                        l(C, { label: "wanshifu" }, {
                          default: d(() => [
                            u("万师傅 5×3")
                          ]),
                          _: 1
                        }),
                        l(C, { label: "qingxi" }, {
                          default: d(() => [
                            u("轻喜 5×3 扁平")
                          ]),
                          _: 1
                        }),
                        l(C, { label: "style-1" }, {
                          default: d(() => [
                            u("标准网格")
                          ]),
                          _: 1
                        })
                      ]),
                      _: 1
                    }, 8, ["modelValue"])
                  ]),
                  _: 1
                }),
                l(a, { label: "每行列数" }, {
                  default: d(() => [
                    l(x, {
                      modelValue: t(e).editComponent.rowCount,
                      "onUpdate:modelValue": n[1] || (n[1] = (o) => t(e).editComponent.rowCount = o)
                    }, {
                      default: d(() => [
                        l(C, { label: 4 }, {
                          default: d(() => [
                            u("4列")
                          ]),
                          _: 1
                        }),
                        l(C, { label: 5 }, {
                          default: d(() => [
                            u("5列")
                          ]),
                          _: 1
                        })
                      ]),
                      _: 1
                    }, 8, ["modelValue"])
                  ]),
                  _: 1
                }),
                l(a, { label: "首行胶囊托底" }, {
                  default: d(() => [
                    l(g, {
                      modelValue: t(e).editComponent.capsuleFirstRow,
                      "onUpdate:modelValue": n[2] || (n[2] = (o) => t(e).editComponent.capsuleFirstRow = o)
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                }),
                l(a, { label: "底部分页条" }, {
                  default: d(() => [
                    l(g, {
                      modelValue: t(e).editComponent.showPagination,
                      "onUpdate:modelValue": n[3] || (n[3] = (o) => t(e).editComponent.showPagination = o)
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                }),
                l(a, { label: "开启分页轮播" }, {
                  default: d(() => [
                    l(g, {
                      modelValue: t(e).editComponent.enableSwiper,
                      "onUpdate:modelValue": n[4] || (n[4] = (o) => t(e).editComponent.enableSwiper = o)
                    }, null, 8, ["modelValue"]),
                    ae
                  ]),
                  _: 1
                }),
                t(e).editComponent.enableSwiper ? (r(), ee(a, {
                  key: 0,
                  label: "每页显示数量"
                }, {
                  default: d(() => [
                    i("div", ie, [
                      l(k, {
                        modelValue: t(e).editComponent.pageSize,
                        "onUpdate:modelValue": n[5] || (n[5] = (o) => t(e).editComponent.pageSize = o),
                        min: 5,
                        max: 30,
                        step: 5,
                        size: "small"
                      }, null, 8, ["modelValue"]),
                      i("span", me, "当前共 " + v(t(e).editComponent.list.length) + " 项（" + v(O.value) + " 页）", 1)
                    ])
                  ]),
                  _: 1
                })) : V("", !0),
                l(a, { label: "首排图标尺寸" }, {
                  default: d(() => [
                    i("div", pe, [
                      l(S, {
                        modelValue: t(e).editComponent.topIconSize,
                        "onUpdate:modelValue": n[6] || (n[6] = (o) => t(e).editComponent.topIconSize = o),
                        min: 60,
                        max: 140,
                        step: 2,
                        class: "flex-1"
                      }, null, 8, ["modelValue"]),
                      l(k, {
                        modelValue: t(e).editComponent.topIconSize,
                        "onUpdate:modelValue": n[7] || (n[7] = (o) => t(e).editComponent.topIconSize = o),
                        min: 60,
                        max: 140,
                        step: 2,
                        size: "small",
                        "controls-position": "right",
                        class: "!w-[82px]"
                      }, null, 8, ["modelValue"]),
                      se
                    ])
                  ]),
                  _: 1
                }),
                l(a, { label: "2/3排图标尺寸" }, {
                  default: d(() => [
                    i("div", ue, [
                      l(S, {
                        modelValue: t(e).editComponent.subIconSize,
                        "onUpdate:modelValue": n[8] || (n[8] = (o) => t(e).editComponent.subIconSize = o),
                        min: 48,
                        max: 120,
                        step: 2,
                        class: "flex-1"
                      }, null, 8, ["modelValue"]),
                      l(k, {
                        modelValue: t(e).editComponent.subIconSize,
                        "onUpdate:modelValue": n[9] || (n[9] = (o) => t(e).editComponent.subIconSize = o),
                        min: 48,
                        max: 120,
                        step: 2,
                        size: "small",
                        "controls-position": "right",
                        class: "!w-[82px]"
                      }, null, 8, ["modelValue"]),
                      re
                    ])
                  ]),
                  _: 1
                })
              ]),
              _: 1
            })
          ]),
          i("div", be, [
            i("div", fe, [
              _e,
              l(c, {
                type: "primary",
                link: "",
                onClick: L
              }, {
                default: d(() => [
                  u("+ 添加类目")
                ]),
                _: 1
              })
            ]),
            (r(!0), _(U, null, I(t(e).editComponent.list, (o, s) => (r(), _("div", {
              key: o.id || s,
              class: "p-[10px] mb-[12px] border border-solid border-[#ebeef5] rounded-[6px] relative"
            }, [
              i("div", Ce, [
                i("span", Ve, [
                  u(" 第 " + v(s + 1) + " 项 ", 1),
                  t(e).editComponent.enableSwiper ? (r(), _("span", xe, " (第 " + v(Math.floor(s / (t(e).editComponent.pageSize || 15)) + 1) + " 页) ", 1)) : V("", !0)
                ]),
                i("div", ge, [
                  l(c, {
                    link: "",
                    size: "small",
                    disabled: s === 0,
                    onClick: (m) => z(s, -1)
                  }, {
                    default: d(() => [
                      u("上移")
                    ]),
                    _: 2
                  }, 1032, ["disabled", "onClick"]),
                  l(c, {
                    link: "",
                    size: "small",
                    disabled: s === t(e).editComponent.list.length - 1,
                    onClick: (m) => z(s, 1)
                  }, {
                    default: d(() => [
                      u("下移")
                    ]),
                    _: 2
                  }, 1032, ["disabled", "onClick"]),
                  l(c, {
                    type: "danger",
                    link: "",
                    size: "small",
                    onClick: (m) => D(s)
                  }, {
                    default: d(() => [
                      u("删除")
                    ]),
                    _: 2
                  }, 1032, ["onClick"])
                ])
              ]),
              l(f, { "label-width": "76px" }, {
                default: d(() => [
                  l(a, { label: "类目图标" }, {
                    default: d(() => [
                      l(E, {
                        modelValue: o.imageUrl,
                        "onUpdate:modelValue": (m) => o.imageUrl = m,
                        limit: 1
                      }, null, 8, ["modelValue", "onUpdate:modelValue"])
                    ]),
                    _: 2
                  }, 1024),
                  l(a, { label: "类目名称" }, {
                    default: d(() => [
                      l(p, {
                        modelValue: o.title,
                        "onUpdate:modelValue": (m) => o.title = m,
                        modelModifiers: { trim: !0 },
                        placeholder: "请输入名称",
                        clearable: "",
                        maxlength: "8",
                        "show-word-limit": ""
                      }, null, 8, ["modelValue", "onUpdate:modelValue"])
                    ]),
                    _: 2
                  }, 1024),
                  l(a, { label: "角标文案" }, {
                    default: d(() => [
                      l(p, {
                        "model-value": o.badge || o.badgeText || "",
                        "onUpdate:modelValue": (m) => {
                          o.badge = m, o.badgeText = m;
                        },
                        placeholder: "如：打孔开锁 / 年前抢（选填）",
                        clearable: "",
                        maxlength: "8"
                      }, null, 8, ["model-value", "onUpdate:modelValue"])
                    ]),
                    _: 2
                  }, 1024),
                  l(a, { label: "角标配色" }, {
                    default: d(() => [
                      i("div", ce, [
                        he,
                        l(h, {
                          modelValue: o.badgeBgColor,
                          "onUpdate:modelValue": (m) => o.badgeBgColor = m
                        }, null, 8, ["modelValue", "onUpdate:modelValue"]),
                        we,
                        l(h, {
                          modelValue: o.badgeTextColor,
                          "onUpdate:modelValue": (m) => o.badgeTextColor = m
                        }, null, 8, ["modelValue", "onUpdate:modelValue"])
                      ])
                    ]),
                    _: 2
                  }, 1024),
                  l(a, { label: "跳转链接" }, {
                    default: d(() => [
                      l(w, {
                        modelValue: o.link,
                        "onUpdate:modelValue": (m) => o.link = m
                      }, null, 8, ["modelValue", "onUpdate:modelValue"])
                    ]),
                    _: 2
                  }, 1024)
                ]),
                _: 2
              }, 1024)
            ]))), 128))
          ]),
          T.value ? (r(), _("div", Ue, [
            i("div", ye, [
              ve,
              l(c, {
                type: "primary",
                link: "",
                onClick: R
              }, {
                default: d(() => [
                  u("+ 添加入口卡")
                ]),
                _: 1
              })
            ]),
            l(f, {
              "label-width": "95px",
              class: "px-[10px] mb-[8px]"
            }, {
              default: d(() => [
                l(a, { label: "显示入口卡" }, {
                  default: d(() => [
                    l(g, {
                      modelValue: t(e).editComponent.showEntryCards,
                      "onUpdate:modelValue": n[10] || (n[10] = (o) => t(e).editComponent.showEntryCards = o)
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                })
              ]),
              _: 1
            }),
            t(e).editComponent.showEntryCards ? (r(!0), _(U, { key: 0 }, I(t(e).editComponent.entryCards, (o, s) => (r(), _("div", {
              key: s,
              class: "p-[10px] mb-[12px] border border-solid border-[#ebeef5] rounded-[6px]"
            }, [
              i("div", Se, [
                i("span", ke, "入口卡 " + v(s + 1), 1),
                l(c, {
                  type: "danger",
                  link: "",
                  size: "small",
                  onClick: (m) => P(s)
                }, {
                  default: d(() => [
                    u("删除")
                  ]),
                  _: 2
                }, 1032, ["onClick"])
              ]),
              l(f, { "label-width": "76px" }, {
                default: d(() => [
                  l(a, { label: "主标题" }, {
                    default: d(() => [
                      l(p, {
                        modelValue: o.title,
                        "onUpdate:modelValue": (m) => o.title = m,
                        modelModifiers: { trim: !0 },
                        placeholder: "如：宜家组装",
                        clearable: "",
                        maxlength: "10"
                      }, null, 8, ["modelValue", "onUpdate:modelValue"])
                    ]),
                    _: 2
                  }, 1024),
                  l(a, { label: "副标题" }, {
                    default: d(() => [
                      l(p, {
                        modelValue: o.sub,
                        "onUpdate:modelValue": (m) => o.sub = m,
                        modelModifiers: { trim: !0 },
                        placeholder: "如：合作平台",
                        clearable: "",
                        maxlength: "12"
                      }, null, 8, ["modelValue", "onUpdate:modelValue"])
                    ]),
                    _: 2
                  }, 1024),
                  l(a, { label: "胶囊标签" }, {
                    default: d(() => [
                      l(p, {
                        modelValue: o.tag,
                        "onUpdate:modelValue": (m) => o.tag = m,
                        modelModifiers: { trim: !0 },
                        placeholder: "如：IKEA / 政企 / 省160",
                        clearable: "",
                        maxlength: "8"
                      }, null, 8, ["modelValue", "onUpdate:modelValue"])
                    ]),
                    _: 2
                  }, 1024),
                  l(a, { label: "标签配色" }, {
                    default: d(() => [
                      i("div", Ee, [
                        Fe,
                        l(h, {
                          modelValue: o.pillBg,
                          "onUpdate:modelValue": (m) => o.pillBg = m
                        }, null, 8, ["modelValue", "onUpdate:modelValue"]),
                        ze,
                        l(h, {
                          modelValue: o.pillColor,
                          "onUpdate:modelValue": (m) => o.pillColor = m
                        }, null, 8, ["modelValue", "onUpdate:modelValue"])
                      ])
                    ]),
                    _: 2
                  }, 1024),
                  l(a, { label: "跳转链接" }, {
                    default: d(() => [
                      l(w, {
                        modelValue: o.link,
                        "onUpdate:modelValue": (m) => o.link = m
                      }, null, 8, ["modelValue", "onUpdate:modelValue"])
                    ]),
                    _: 2
                  }, 1024)
                ]),
                _: 2
              }, 1024)
            ]))), 128)) : V("", !0)
          ])) : V("", !0),
          y.value ? (r(), _(U, { key: 1 }, [
            i("div", Be, [
              Ie,
              l(f, {
                "label-width": "95px",
                class: "px-[10px]"
              }, {
                default: d(() => [
                  l(a, { label: "显示营销卡" }, {
                    default: d(() => [
                      l(g, {
                        modelValue: t(e).editComponent.showPromoGrid,
                        "onUpdate:modelValue": n[11] || (n[11] = (o) => t(e).editComponent.showPromoGrid = o)
                      }, null, 8, ["modelValue"])
                    ]),
                    _: 1
                  })
                ]),
                _: 1
              }),
              t(e).editComponent.showPromoGrid ? (r(), _(U, { key: 0 }, [
                i("div", Me, [
                  Ge,
                  l(f, { "label-width": "76px" }, {
                    default: d(() => [
                      l(a, { label: "主推图片" }, {
                        default: d(() => [
                          l(E, {
                            modelValue: t(e).editComponent.promoLeft.imageUrl,
                            "onUpdate:modelValue": n[12] || (n[12] = (o) => t(e).editComponent.promoLeft.imageUrl = o),
                            limit: 1
                          }, null, 8, ["modelValue"])
                        ]),
                        _: 1
                      }),
                      l(a, { label: "左上角标" }, {
                        default: d(() => [
                          l(p, {
                            modelValue: t(e).editComponent.promoLeft.badge,
                            "onUpdate:modelValue": n[13] || (n[13] = (o) => t(e).editComponent.promoLeft.badge = o),
                            modelModifiers: { trim: !0 },
                            placeholder: "如：家政年货节",
                            clearable: "",
                            maxlength: "12"
                          }, null, 8, ["modelValue"])
                        ]),
                        _: 1
                      }),
                      l(a, { label: "底部标题" }, {
                        default: d(() => [
                          l(p, {
                            modelValue: t(e).editComponent.promoLeft.title,
                            "onUpdate:modelValue": n[14] || (n[14] = (o) => t(e).editComponent.promoLeft.title = o),
                            modelModifiers: { trim: !0 },
                            placeholder: "如：新客优惠专区",
                            clearable: "",
                            maxlength: "12"
                          }, null, 8, ["modelValue"])
                        ]),
                        _: 1
                      }),
                      l(a, { label: "跳转链接" }, {
                        default: d(() => [
                          l(w, {
                            modelValue: t(e).editComponent.promoLeft.link,
                            "onUpdate:modelValue": n[15] || (n[15] = (o) => t(e).editComponent.promoLeft.link = o)
                          }, null, 8, ["modelValue"])
                        ]),
                        _: 1
                      })
                    ]),
                    _: 1
                  })
                ]),
                i("div", Te, [
                  Oe,
                  l(f, { "label-width": "76px" }, {
                    default: d(() => [
                      l(a, { label: "卡片图片" }, {
                        default: d(() => [
                          l(E, {
                            modelValue: t(e).editComponent.promoGroup.imageUrl,
                            "onUpdate:modelValue": n[16] || (n[16] = (o) => t(e).editComponent.promoGroup.imageUrl = o),
                            limit: 1
                          }, null, 8, ["modelValue"])
                        ]),
                        _: 1
                      }),
                      l(a, { label: "主标题" }, {
                        default: d(() => [
                          l(p, {
                            modelValue: t(e).editComponent.promoGroup.title,
                            "onUpdate:modelValue": n[17] || (n[17] = (o) => t(e).editComponent.promoGroup.title = o),
                            modelModifiers: { trim: !0 },
                            placeholder: "如：限时拼团",
                            clearable: "",
                            maxlength: "10"
                          }, null, 8, ["modelValue"])
                        ]),
                        _: 1
                      }),
                      l(a, { label: "红色标签" }, {
                        default: d(() => [
                          l(p, {
                            modelValue: t(e).editComponent.promoGroup.badge,
                            "onUpdate:modelValue": n[18] || (n[18] = (o) => t(e).editComponent.promoGroup.badge = o),
                            modelModifiers: { trim: !0 },
                            placeholder: "如：再送保洁单次",
                            clearable: "",
                            maxlength: "12"
                          }, null, 8, ["modelValue"])
                        ]),
                        _: 1
                      }),
                      l(a, { label: "副标题" }, {
                        default: d(() => [
                          l(p, {
                            modelValue: t(e).editComponent.promoGroup.subTitle,
                            "onUpdate:modelValue": n[19] || (n[19] = (o) => t(e).editComponent.promoGroup.subTitle = o),
                            modelModifiers: { trim: !0 },
                            placeholder: "如：2人成团 免费洗鞋",
                            clearable: "",
                            maxlength: "16"
                          }, null, 8, ["modelValue"])
                        ]),
                        _: 1
                      }),
                      l(a, { label: "按钮文案" }, {
                        default: d(() => [
                          l(p, {
                            modelValue: t(e).editComponent.promoGroup.btnText,
                            "onUpdate:modelValue": n[20] || (n[20] = (o) => t(e).editComponent.promoGroup.btnText = o),
                            modelModifiers: { trim: !0 },
                            placeholder: "如：立即开团",
                            clearable: "",
                            maxlength: "8"
                          }, null, 8, ["modelValue"])
                        ]),
                        _: 1
                      }),
                      l(a, { label: "跳转链接" }, {
                        default: d(() => [
                          l(w, {
                            modelValue: t(e).editComponent.promoGroup.link,
                            "onUpdate:modelValue": n[21] || (n[21] = (o) => t(e).editComponent.promoGroup.link = o)
                          }, null, 8, ["modelValue"])
                        ]),
                        _: 1
                      })
                    ]),
                    _: 1
                  })
                ]),
                i("div", Le, [
                  De,
                  l(f, { "label-width": "76px" }, {
                    default: d(() => [
                      l(a, { label: "主标题" }, {
                        default: d(() => [
                          l(p, {
                            modelValue: t(e).editComponent.promoFlash.title,
                            "onUpdate:modelValue": n[22] || (n[22] = (o) => t(e).editComponent.promoFlash.title = o),
                            modelModifiers: { trim: !0 },
                            placeholder: "如：限时闪购",
                            clearable: "",
                            maxlength: "10"
                          }, null, 8, ["modelValue"])
                        ]),
                        _: 1
                      }),
                      l(a, { label: "倒计时" }, {
                        default: d(() => [
                          l(p, {
                            modelValue: t(e).editComponent.promoFlash.countdown,
                            "onUpdate:modelValue": n[23] || (n[23] = (o) => t(e).editComponent.promoFlash.countdown = o),
                            modelModifiers: { trim: !0 },
                            placeholder: "如：20:14:46",
                            clearable: "",
                            maxlength: "12"
                          }, null, 8, ["modelValue"])
                        ]),
                        _: 1
                      }),
                      l(a, { label: "跳转链接" }, {
                        default: d(() => [
                          l(w, {
                            modelValue: t(e).editComponent.promoFlash.link,
                            "onUpdate:modelValue": n[24] || (n[24] = (o) => t(e).editComponent.promoFlash.link = o)
                          }, null, 8, ["modelValue"])
                        ]),
                        _: 1
                      })
                    ]),
                    _: 1
                  })
                ])
              ], 64)) : V("", !0)
            ]),
            i("div", Re, [
              Pe,
              l(f, {
                "label-width": "85px",
                class: "px-[10px]"
              }, {
                default: d(() => [
                  l(a, { label: "显示悬浮条" }, {
                    default: d(() => [
                      l(g, {
                        modelValue: t(e).editComponent.floatBar.show,
                        "onUpdate:modelValue": n[25] || (n[25] = (o) => t(e).editComponent.floatBar.show = o)
                      }, null, 8, ["modelValue"])
                    ]),
                    _: 1
                  }),
                  t(e).editComponent.floatBar.show ? (r(), _(U, { key: 0 }, [
                    l(a, { label: "前置文案" }, {
                      default: d(() => [
                        l(p, {
                          modelValue: t(e).editComponent.floatBar.prefix,
                          "onUpdate:modelValue": n[26] || (n[26] = (o) => t(e).editComponent.floatBar.prefix = o),
                          modelModifiers: { trim: !0 },
                          placeholder: "如：新人首单优惠",
                          clearable: "",
                          maxlength: "16"
                        }, null, 8, ["modelValue"])
                      ]),
                      _: 1
                    }),
                    l(a, { label: "高亮金额" }, {
                      default: d(() => [
                        l(p, {
                          modelValue: t(e).editComponent.floatBar.highlight,
                          "onUpdate:modelValue": n[27] || (n[27] = (o) => t(e).editComponent.floatBar.highlight = o),
                          modelModifiers: { trim: !0 },
                          placeholder: "如：870元",
                          clearable: "",
                          maxlength: "10"
                        }, null, 8, ["modelValue"])
                      ]),
                      _: 1
                    }),
                    l(a, { label: "按钮文案" }, {
                      default: d(() => [
                        l(p, {
                          modelValue: t(e).editComponent.floatBar.btnText,
                          "onUpdate:modelValue": n[28] || (n[28] = (o) => t(e).editComponent.floatBar.btnText = o),
                          modelModifiers: { trim: !0 },
                          placeholder: "如：登录领取",
                          clearable: "",
                          maxlength: "8"
                        }, null, 8, ["modelValue"])
                      ]),
                      _: 1
                    }),
                    l(a, { label: "跳转链接" }, {
                      default: d(() => [
                        l(w, {
                          modelValue: t(e).editComponent.floatBar.link,
                          "onUpdate:modelValue": n[29] || (n[29] = (o) => t(e).editComponent.floatBar.link = o)
                        }, null, 8, ["modelValue"])
                      ]),
                      _: 1
                    })
                  ], 64)) : V("", !0)
                ]),
                _: 1
              })
            ])
          ], 64)) : V("", !0)
        ], 512), [
          [M, t(e).editTab == "content"]
        ]),
        B(i("div", Ne, [
          i("div", je, [
            qe,
            l(f, {
              "label-width": "85px",
              class: "px-[10px]"
            }, {
              default: d(() => [
                l(a, { label: "背景颜色" }, {
                  default: d(() => [
                    l(h, {
                      modelValue: t(e).editComponent.bgColor,
                      "onUpdate:modelValue": n[30] || (n[30] = (o) => t(e).editComponent.bgColor = o),
                      "show-alpha": ""
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                }),
                l(a, { label: "标题颜色" }, {
                  default: d(() => [
                    l(h, {
                      modelValue: t(e).editComponent.titleColor,
                      "onUpdate:modelValue": n[31] || (n[31] = (o) => t(e).editComponent.titleColor = o)
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                }),
                l(a, { label: "图标尺寸" }, {
                  default: d(() => [
                    l(S, {
                      modelValue: t(e).editComponent.iconSize,
                      "onUpdate:modelValue": n[32] || (n[32] = (o) => t(e).editComponent.iconSize = o),
                      min: 28,
                      max: 68,
                      "show-input": "",
                      size: "small"
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                }),
                l(a, { label: "图标圆角" }, {
                  default: d(() => [
                    l(S, {
                      modelValue: t(e).editComponent.iconRadius,
                      "onUpdate:modelValue": n[33] || (n[33] = (o) => t(e).editComponent.iconRadius = o),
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
          le(b.$slots, "style")
        ], 512), [
          [M, t(e).editTab == "style"]
        ])
      ], 64);
    };
  }
}), Je = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Ae
}, Symbol.toStringTag, { value: "Module" }));
export {
  Je as _
};
