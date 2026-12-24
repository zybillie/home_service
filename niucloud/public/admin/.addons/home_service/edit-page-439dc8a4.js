import { ElInput as K, ElFormItem as Q, ElForm as X, ElSwitch as Y, ElIcon as Z, ElRadio as ll, ElRadioGroup as el, ElColorPicker as ol, ElOption as tl, ElSelect as al, ElButton as sl, ElDialog as dl, ElSlider as il } from "element-plus/es";
import { a as nl } from "./index.vue_vue_type_style_index_0_lang-18dc23a0.js";
import { _ as pl } from "./index.vue_vue_type_style_index_0_lang-545506cf.js";
import { _ as rl } from "./index-677a7bbf.js";
import { defineComponent as ul, watch as T, ref as E, onMounted as ml, resolveComponent as bl, openBlock as r, createElementBlock as _, Fragment as V, withDirectives as B, createElementVNode as i, toDisplayString as p, unref as l, createVNode as t, withModifiers as $, withCtx as s, renderSlot as gl, createBlock as C, createCommentVNode as w, createTextVNode as g, vShow as k, renderList as _l, normalizeClass as W } from "vue";
import fl from "/admin/assets/shared/core-shared.js";
import cl from "/admin/assets/shared/core-shared.js";
import wl from "/admin/assets/shared/core-shared.js";
import yl from "/admin/assets/shared/core-shared.js";
import { t as d } from "/admin/assets/shared/admin-lang.js";
import xl from "/admin/assets/shared/core-shared.js";
import { u as Vl } from "./diy-e153892d.js";
import { img as H } from "/admin/assets/shared/core-shared.js";
import { t as hl } from "./tabbar-select-popup-dfb49320.js";
const Sl = { class: "content-wrap" }, vl = { class: "edit-attr-item-wrap" }, Bl = { class: "mb-[10px]" }, Cl = { class: "text-sm text-gray-400" }, kl = {
  key: 0,
  class: "edit-attr-item-wrap"
}, Wl = { class: "mb-[10px]" }, Ul = { class: "text-sm text-gray-400" }, Tl = { class: "text-sm text-gray-400" }, El = { class: "flex" }, Al = { class: "text-sm text-gray-400 leading-[1.5]" }, Nl = { class: "text-sm text-gray-400 mt-[10px]" }, Pl = {
  key: 1,
  class: "edit-attr-item-wrap"
}, Il = { class: "mb-[10px]" }, $l = { class: "text-sm text-gray-400" }, Hl = {
  key: 2,
  class: "edit-attr-item-wrap"
}, jl = { class: "mb-[10px]" }, Dl = { class: "text-sm text-gray-400" }, Ml = { class: "edit-attr-item-wrap" }, Ol = { class: "mb-[10px]" }, zl = { class: "text-sm text-gray-400" }, Rl = { class: "flex flex-wrap" }, Gl = /* @__PURE__ */ i("img", {
  class: "max-w-[100%] max-h-[100%]",
  src: fl
}, null, -1), Fl = [
  Gl
], Ll = /* @__PURE__ */ i("img", {
  class: "max-w-[100%] max-h-[100%]",
  src: cl
}, null, -1), ql = [
  Ll
], Jl = /* @__PURE__ */ i("img", {
  class: "max-w-[100%] max-h-[100%]",
  src: wl
}, null, -1), Kl = [
  Jl
], Ql = /* @__PURE__ */ i("img", {
  class: "max-w-[100%] max-h-[100%]",
  src: yl
}, null, -1), Xl = [
  Ql
], Yl = { class: "dialog-footer" }, Zl = { class: "style-wrap" }, le = { class: "edit-attr-item-wrap" }, ee = { class: "mb-[10px]" }, oe = { class: "text-sm text-gray-400 ml-[80px] mb-[10px]" }, te = {
  key: 0,
  class: "edit-attr-item-wrap"
}, ae = { class: "mb-[10px]" }, se = { class: "edit-attr-item-wrap" }, de = { class: "mb-[10px]" }, ie = /* @__PURE__ */ ul({
  __name: "edit-page",
  setup(ne, { expose: j }) {
    const e = Vl();
    T(
      () => e.global.bgUrl,
      (b, o) => {
        const u = new Image();
        u.src = H(e.global.bgUrl), u.onload = async () => {
          e.global.imgWidth = u.width, e.global.imgHeight = u.height;
        }, e.global.bgUrl || (e.global.imgWidth = "", e.global.imgHeight = "");
      }
    );
    const D = (b) => {
      e.value.forEach((o, u) => {
        o.margin.both = b;
      });
    };
    T(
      () => e.global,
      (b, o) => {
        m.value = b.topStatusBar.style;
      },
      { deep: !0 }
    );
    const x = E(!1), M = () => {
      x.value = !0;
    }, m = E("style-1"), O = () => {
      switch (m.value) {
        case "style-1":
          e.global.topStatusBar.styleName = "风格1";
          break;
        case "style-2":
          e.global.topStatusBar.styleName = "风格2";
          break;
        case "style-3":
          e.global.topStatusBar.styleName = "风格3";
          break;
        case "style-4":
          e.global.topStatusBar.styleName = "风格4";
          break;
      }
      e.global.topStatusBar.style = m.value, x.value = !1;
    }, z = (b) => {
      const o = new Image();
      o.src = H(b), o.onload = async () => {
        e.global.popWindow.imgWidth = o.width, e.global.popWindow.imgHeight = o.height;
      };
    }, U = E([]), A = () => {
      e.global.popWindow && (e.global.popWindow.type || (e.global.popWindow.type = "image"), Array.isArray(e.global.popWindow.coupon_ids) || (e.global.popWindow.coupon_ids = []), typeof e.global.popWindow.title != "string" && (e.global.popWindow.title = "新人专享大礼包"), typeof e.global.popWindow.subtitle != "string" && (e.global.popWindow.subtitle = "下单立减 · 一键领取"), typeof e.global.popWindow.btn_text != "string" && (e.global.popWindow.btn_text = "一键领取全部"), typeof e.global.popWindow.bg_img != "string" && (e.global.popWindow.bg_img = ""));
    };
    return T(
      () => e.global.popWindow,
      () => A(),
      { deep: !0, immediate: !0 }
    ), ml(async () => {
      var b;
      A();
      try {
        const o = await xl.get("home_service/goods/coupon", { params: { page: 1, limit: 100 } });
        U.value = ((b = o == null ? void 0 : o.data) == null ? void 0 : b.data) || (o == null ? void 0 : o.data) || [];
      } catch {
        U.value = [];
      }
    }), j({}), (b, o) => {
      const u = K, n = Q, f = X, h = Y, R = bl("ArrowRight"), G = Z, S = rl, c = ll, v = el, N = pl, y = ol, F = tl, L = al, P = sl, q = dl, J = nl, I = il;
      return r(), _(V, null, [
        B(i("div", Sl, [
          i("div", vl, [
            i("h3", Bl, p(l(d)("pageContent")), 1),
            t(f, {
              "label-width": "80px",
              class: "px-[10px]",
              onSubmit: o[1] || (o[1] = $(() => {
              }, ["prevent"]))
            }, {
              default: s(() => [
                t(n, {
                  label: l(d)("diyPageTitle")
                }, {
                  default: s(() => [
                    t(u, {
                      modelValue: l(e).pageTitle,
                      "onUpdate:modelValue": o[0] || (o[0] = (a) => l(e).pageTitle = a),
                      modelModifiers: { trim: !0 },
                      placeholder: l(d)("diyPageTitlePlaceholder"),
                      clearable: "",
                      maxlength: "16",
                      "show-word-limit": ""
                    }, null, 8, ["modelValue", "placeholder"]),
                    i("div", Cl, p(l(d)("pageTitleTips")), 1)
                  ]),
                  _: 1
                }, 8, ["label"])
              ]),
              _: 1
            })
          ]),
          gl(b.$slots, "content"),
          l(e).global.topStatusBar.control ? (r(), _("div", kl, [
            i("h3", Wl, p(l(d)("statusBarContent")), 1),
            t(f, {
              "label-width": "80px",
              class: "px-[10px]",
              onSubmit: o[8] || (o[8] = $(() => {
              }, ["prevent"]))
            }, {
              default: s(() => [
                t(n, {
                  label: l(d)("topStatusBarNav"),
                  class: "display-block"
                }, {
                  default: s(() => [
                    t(h, {
                      modelValue: l(e).global.topStatusBar.isShow,
                      "onUpdate:modelValue": o[2] || (o[2] = (a) => l(e).global.topStatusBar.isShow = a)
                    }, null, 8, ["modelValue"]),
                    i("div", Ul, p(l(d)("statusBarSwitchTips")), 1)
                  ]),
                  _: 1
                }, 8, ["label"]),
                l(e).global.topStatusBar.isShow ? (r(), _(V, { key: 0 }, [
                  t(n, {
                    label: l(d)("diyTitle")
                  }, {
                    default: s(() => [
                      t(u, {
                        modelValue: l(e).global.title,
                        "onUpdate:modelValue": o[3] || (o[3] = (a) => l(e).global.title = a),
                        modelModifiers: { trim: !0 },
                        placeholder: l(d)("diyTitlePlaceholder"),
                        clearable: "",
                        maxlength: "12",
                        "show-word-limit": ""
                      }, null, 8, ["modelValue", "placeholder"]),
                      i("div", Tl, p(l(d)("titleTips")), 1)
                    ]),
                    _: 1
                  }, 8, ["label"]),
                  t(n, {
                    label: l(d)("selectStyle"),
                    class: "display-block"
                  }, {
                    default: s(() => [
                      i("div", El, [
                        i("span", {
                          class: "text-primary flex-1 cursor-pointer",
                          onClick: M
                        }, p(l(e).global.topStatusBar.styleName), 1),
                        t(G, null, {
                          default: s(() => [
                            t(R)
                          ]),
                          _: 1
                        })
                      ]),
                      i("div", Al, p(l(d)("styleShowTips")), 1)
                    ]),
                    _: 1
                  }, 8, ["label"]),
                  ["style-2", "style-3"].indexOf(l(e).global.topStatusBar.style) > -1 ? (r(), C(n, {
                    key: 0,
                    label: l(d)("topStatusBarImg")
                  }, {
                    default: s(() => [
                      t(S, {
                        modelValue: l(e).global.topStatusBar.imgUrl,
                        "onUpdate:modelValue": o[4] || (o[4] = (a) => l(e).global.topStatusBar.imgUrl = a),
                        limit: 1
                      }, null, 8, ["modelValue"]),
                      i("div", Nl, p(l(d)("topStatusBarImgTips")), 1)
                    ]),
                    _: 1
                  }, 8, ["label"])) : w("", !0),
                  l(e).global.topStatusBar.style == "style-3" ? (r(), C(n, {
                    key: 1,
                    label: l(d)("topStatusBarSearchName")
                  }, {
                    default: s(() => [
                      t(u, {
                        modelValue: l(e).global.topStatusBar.inputPlaceholder,
                        "onUpdate:modelValue": o[5] || (o[5] = (a) => l(e).global.topStatusBar.inputPlaceholder = a),
                        modelModifiers: { trim: !0 },
                        placeholder: l(d)("topStatusBarSearchNamePlaceholder"),
                        clearable: "",
                        maxlength: "12",
                        "show-word-limit": ""
                      }, null, 8, ["modelValue", "placeholder"])
                    ]),
                    _: 1
                  }, 8, ["label"])) : w("", !0),
                  B(t(n, {
                    label: l(d)("textAlign")
                  }, {
                    default: s(() => [
                      t(v, {
                        modelValue: l(e).global.topStatusBar.textAlign,
                        "onUpdate:modelValue": o[6] || (o[6] = (a) => l(e).global.topStatusBar.textAlign = a)
                      }, {
                        default: s(() => [
                          t(c, { label: "left" }, {
                            default: s(() => [
                              g(p(l(d)("textAlignLeft")), 1)
                            ]),
                            _: 1
                          }),
                          t(c, { label: "center" }, {
                            default: s(() => [
                              g(p(l(d)("textAlignCenter")), 1)
                            ]),
                            _: 1
                          })
                        ]),
                        _: 1
                      }, 8, ["modelValue"])
                    ]),
                    _: 1
                  }, 8, ["label"]), [
                    [k, l(e).global.topStatusBar.style == "style-1"]
                  ]),
                  ["style-2", "style-3"].indexOf(l(e).global.topStatusBar.style) > -1 ? (r(), C(n, {
                    key: 2,
                    label: l(d)("link")
                  }, {
                    default: s(() => [
                      t(N, {
                        modelValue: l(e).global.topStatusBar.link,
                        "onUpdate:modelValue": o[7] || (o[7] = (a) => l(e).global.topStatusBar.link = a)
                      }, null, 8, ["modelValue"])
                    ]),
                    _: 1
                  }, 8, ["label"])) : w("", !0)
                ], 64)) : w("", !0)
              ]),
              _: 1
            })
          ])) : w("", !0),
          l(e).global.bottomTabBar.control ? (r(), _("div", Pl, [
            i("h3", Il, p(l(d)("bottomNavContent")), 1),
            t(f, {
              "label-width": "80px",
              class: "px-[10px]"
            }, {
              default: s(() => [
                t(n, {
                  label: l(d)("tabbar"),
                  class: "display-block"
                }, {
                  default: s(() => [
                    t(h, {
                      modelValue: l(e).global.bottomTabBar.isShow,
                      "onUpdate:modelValue": o[9] || (o[9] = (a) => l(e).global.bottomTabBar.isShow = a)
                    }, null, 8, ["modelValue"]),
                    i("div", $l, p(l(d)("tabbarSwitchTips")), 1)
                  ]),
                  _: 1
                }, 8, ["label"]),
                t(n, {
                  label: l(d)("选择导航")
                }, {
                  default: s(() => [
                    t(hl, {
                      modelValue: l(e).global.bottomTabBar.designNav,
                      "onUpdate:modelValue": o[10] || (o[10] = (a) => l(e).global.bottomTabBar.designNav = a)
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                }, 8, ["label"])
              ]),
              _: 1
            })
          ])) : w("", !0),
          l(e).global.copyright.control ? (r(), _("div", Hl, [
            i("h3", jl, p(l(d)("版权信息内容")), 1),
            t(f, {
              "label-width": "80px",
              class: "px-[10px]"
            }, {
              default: s(() => [
                t(n, {
                  label: l(d)("版权信息"),
                  class: "display-block"
                }, {
                  default: s(() => [
                    t(h, {
                      modelValue: l(e).global.copyright.isShow,
                      "onUpdate:modelValue": o[11] || (o[11] = (a) => l(e).global.copyright.isShow = a)
                    }, null, 8, ["modelValue"]),
                    i("div", Dl, p(l(d)("此处控制当前页面版权信息是否显示")), 1)
                  ]),
                  _: 1
                }, 8, ["label"]),
                t(n, {
                  label: l(d)("文字颜色"),
                  class: "display-block"
                }, {
                  default: s(() => [
                    t(y, {
                      modelValue: l(e).global.copyright.textColor,
                      "onUpdate:modelValue": o[12] || (o[12] = (a) => l(e).global.copyright.textColor = a),
                      "show-alpha": ""
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                }, 8, ["label"])
              ]),
              _: 1
            })
          ])) : w("", !0),
          i("div", Ml, [
            i("h3", Ol, p(l(d)("popWindowAds")), 1),
            t(f, {
              "label-width": "80px",
              class: "px-[10px]"
            }, {
              default: s(() => [
                t(n, {
                  label: l(d)("popAdsIsEnabled"),
                  class: "display-block"
                }, {
                  default: s(() => [
                    t(h, {
                      modelValue: l(e).global.popWindow.show,
                      "onUpdate:modelValue": o[13] || (o[13] = (a) => l(e).global.popWindow.show = a)
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                B(i("div", null, [
                  t(n, {
                    label: l(d)("popAdsType")
                  }, {
                    default: s(() => [
                      t(v, {
                        modelValue: l(e).global.popWindow.count,
                        "onUpdate:modelValue": o[14] || (o[14] = (a) => l(e).global.popWindow.count = a)
                      }, {
                        default: s(() => [
                          t(c, { label: "once" }, {
                            default: s(() => [
                              g(p(l(d)("firstPop")), 1)
                            ]),
                            _: 1
                          }),
                          t(c, { label: "always" }, {
                            default: s(() => [
                              g(p(l(d)("everyTimePops")), 1)
                            ]),
                            _: 1
                          })
                        ]),
                        _: 1
                      }, 8, ["modelValue"]),
                      i("div", zl, p(l(d)("popWindowCountTips")), 1)
                    ]),
                    _: 1
                  }, 8, ["label"]),
                  t(n, { label: "弹窗模式" }, {
                    default: s(() => [
                      t(v, {
                        modelValue: l(e).global.popWindow.type,
                        "onUpdate:modelValue": o[15] || (o[15] = (a) => l(e).global.popWindow.type = a)
                      }, {
                        default: s(() => [
                          t(c, { label: "image" }, {
                            default: s(() => [
                              g("图片广告")
                            ]),
                            _: 1
                          }),
                          t(c, { label: "coupon" }, {
                            default: s(() => [
                              g("领券弹窗")
                            ]),
                            _: 1
                          })
                        ]),
                        _: 1
                      }, 8, ["modelValue"])
                    ]),
                    _: 1
                  }),
                  l(e).global.popWindow.type === "coupon" ? (r(), _(V, { key: 0 }, [
                    t(n, { label: "弹窗主标题" }, {
                      default: s(() => [
                        t(u, {
                          modelValue: l(e).global.popWindow.title,
                          "onUpdate:modelValue": o[16] || (o[16] = (a) => l(e).global.popWindow.title = a),
                          placeholder: "例如：新人专享大礼包",
                          clearable: ""
                        }, null, 8, ["modelValue"])
                      ]),
                      _: 1
                    }),
                    t(n, { label: "弹窗副标题" }, {
                      default: s(() => [
                        t(u, {
                          modelValue: l(e).global.popWindow.subtitle,
                          "onUpdate:modelValue": o[17] || (o[17] = (a) => l(e).global.popWindow.subtitle = a),
                          placeholder: "例如：下单立减 · 一键领取",
                          clearable: ""
                        }, null, 8, ["modelValue"])
                      ]),
                      _: 1
                    }),
                    t(n, { label: "选择优惠券" }, {
                      default: s(() => [
                        t(L, {
                          modelValue: l(e).global.popWindow.coupon_ids,
                          "onUpdate:modelValue": o[18] || (o[18] = (a) => l(e).global.popWindow.coupon_ids = a),
                          multiple: "",
                          filterable: "",
                          "collapse-tags": "",
                          "collapse-tags-tooltip": "",
                          placeholder: "请选择要展示的优惠券（可多选）",
                          class: "w-full"
                        }, {
                          default: s(() => [
                            (r(!0), _(V, null, _l(U.value, (a) => (r(), C(F, {
                              key: a.id,
                              label: `${a.title} (¥${a.price})`,
                              value: a.id
                            }, null, 8, ["label", "value"]))), 128))
                          ]),
                          _: 1
                        }, 8, ["modelValue"])
                      ]),
                      _: 1
                    }),
                    t(n, { label: "按钮文案" }, {
                      default: s(() => [
                        t(u, {
                          modelValue: l(e).global.popWindow.btn_text,
                          "onUpdate:modelValue": o[19] || (o[19] = (a) => l(e).global.popWindow.btn_text = a),
                          placeholder: "例如：一键领取全部",
                          clearable: ""
                        }, null, 8, ["modelValue"])
                      ]),
                      _: 1
                    }),
                    t(n, { label: "弹窗背景图" }, {
                      default: s(() => [
                        t(S, {
                          modelValue: l(e).global.popWindow.bg_img,
                          "onUpdate:modelValue": o[20] || (o[20] = (a) => l(e).global.popWindow.bg_img = a),
                          limit: 1
                        }, null, 8, ["modelValue"])
                      ]),
                      _: 1
                    })
                  ], 64)) : (r(), _(V, { key: 1 }, [
                    t(n, {
                      label: l(d)("popAdsImage")
                    }, {
                      default: s(() => [
                        t(S, {
                          modelValue: l(e).global.popWindow.imgUrl,
                          "onUpdate:modelValue": o[21] || (o[21] = (a) => l(e).global.popWindow.imgUrl = a),
                          limit: 1,
                          onChange: z
                        }, null, 8, ["modelValue"])
                      ]),
                      _: 1
                    }, 8, ["label"]),
                    t(n, {
                      label: l(d)("popAdsLink")
                    }, {
                      default: s(() => [
                        t(N, {
                          modelValue: l(e).global.popWindow.link,
                          "onUpdate:modelValue": o[22] || (o[22] = (a) => l(e).global.popWindow.link = a)
                        }, null, 8, ["modelValue"])
                      ]),
                      _: 1
                    }, 8, ["label"])
                  ], 64))
                ], 512), [
                  [k, l(e).global.popWindow.show]
                ])
              ]),
              _: 1
            })
          ]),
          t(q, {
            modelValue: x.value,
            "onUpdate:modelValue": o[28] || (o[28] = (a) => x.value = a),
            title: l(d)("selectStyle"),
            width: "800px"
          }, {
            footer: s(() => [
              i("span", Yl, [
                t(P, {
                  onClick: o[27] || (o[27] = (a) => x.value = !1)
                }, {
                  default: s(() => [
                    g(p(l(d)("cancel")), 1)
                  ]),
                  _: 1
                }),
                t(P, {
                  type: "primary",
                  onClick: O
                }, {
                  default: s(() => [
                    g(p(l(d)("confirm")), 1)
                  ]),
                  _: 1
                })
              ])
            ]),
            default: s(() => [
              i("div", Rl, [
                i("div", {
                  class: W(["flex items-center justify-center overflow-hidden w-[32%] h-[100px] mr-[2%] mb-[15px] cursor-pointer border bg-gray-50", { "border-primary": m.value == "style-1" }]),
                  onClick: o[23] || (o[23] = (a) => m.value = "style-1")
                }, Fl, 2),
                i("div", {
                  class: W(["flex items-center justify-center overflow-hidden w-[32%] h-[100px] mr-[2%] mb-[15px] cursor-pointer border bg-gray-50", { "border-primary": m.value == "style-2" }]),
                  onClick: o[24] || (o[24] = (a) => m.value = "style-2")
                }, ql, 2),
                i("div", {
                  class: W(["flex items-center justify-center overflow-hidden w-[32%] h-[100px] mb-[15px] cursor-pointer border bg-gray-50", { "border-primary": m.value == "style-3" }]),
                  onClick: o[25] || (o[25] = (a) => m.value = "style-3")
                }, Kl, 2),
                i("div", {
                  class: W(["flex items-center justify-center overflow-hidden w-[32%] h-[100px] mr-[2%] cursor-pointer border bg-gray-50", { "border-primary": m.value == "style-4" }]),
                  onClick: o[26] || (o[26] = (a) => m.value = "style-4")
                }, Xl, 2)
              ])
            ]),
            _: 1
          }, 8, ["modelValue", "title"])
        ], 512), [
          [k, l(e).editTab == "content"]
        ]),
        B(i("div", Zl, [
          i("div", le, [
            i("h3", ee, p(l(d)("pageStyle")), 1),
            t(f, {
              "label-width": "115px",
              class: "px-[10px]"
            }, {
              default: s(() => [
                t(n, {
                  label: l(d)("pageBgColor")
                }, {
                  default: s(() => [
                    t(y, {
                      modelValue: l(e).editComponent.pageStartBgColor,
                      "onUpdate:modelValue": o[29] || (o[29] = (a) => l(e).editComponent.pageStartBgColor = a),
                      "show-alpha": "",
                      predefine: l(e).predefineColors
                    }, null, 8, ["modelValue", "predefine"]),
                    t(J, {
                      name: "iconfont iconmap-connect",
                      size: "20px",
                      class: "block !text-gray-400 mx-[5px]"
                    }),
                    t(y, {
                      modelValue: l(e).editComponent.pageEndBgColor,
                      "onUpdate:modelValue": o[30] || (o[30] = (a) => l(e).editComponent.pageEndBgColor = a),
                      "show-alpha": "",
                      predefine: l(e).predefineColors
                    }, null, 8, ["modelValue", "predefine"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                t(n, {
                  label: l(d)("bgGradientAngle")
                }, {
                  default: s(() => [
                    t(v, {
                      modelValue: l(e).editComponent.pageGradientAngle,
                      "onUpdate:modelValue": o[31] || (o[31] = (a) => l(e).editComponent.pageGradientAngle = a)
                    }, {
                      default: s(() => [
                        t(c, { label: "to bottom" }, {
                          default: s(() => [
                            g(p(l(d)("topToBottom")), 1)
                          ]),
                          _: 1
                        }),
                        t(c, { label: "to right" }, {
                          default: s(() => [
                            g(p(l(d)("leftToRight")), 1)
                          ]),
                          _: 1
                        })
                      ]),
                      _: 1
                    }, 8, ["modelValue"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                t(n, {
                  label: l(d)("bgHeightScale")
                }, {
                  default: s(() => [
                    t(I, {
                      modelValue: l(e).global.bgHeightScale,
                      "onUpdate:modelValue": o[32] || (o[32] = (a) => l(e).global.bgHeightScale = a),
                      "show-input": "",
                      size: "small",
                      class: "ml-[10px] diy-nav-slider"
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                i("div", oe, p(l(d)("bgHeightScaleTip")), 1),
                t(n, {
                  label: l(d)("bgUrl")
                }, {
                  default: s(() => [
                    t(S, {
                      modelValue: l(e).global.bgUrl,
                      "onUpdate:modelValue": o[33] || (o[33] = (a) => l(e).global.bgUrl = a),
                      limit: 1
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                }, 8, ["label"])
              ]),
              _: 1
            })
          ]),
          l(e).global.topStatusBar.control ? (r(), _("div", te, [
            i("h3", ae, p(l(d)("statusBarStyle")), 1),
            t(f, {
              "label-width": "115px",
              class: "px-[10px]"
            }, {
              default: s(() => [
                t(n, {
                  label: l(d)("topStatusBarBgColor"),
                  class: "display-block"
                }, {
                  default: s(() => [
                    t(y, {
                      modelValue: l(e).global.topStatusBar.bgColor,
                      "onUpdate:modelValue": o[34] || (o[34] = (a) => l(e).global.topStatusBar.bgColor = a),
                      "show-alpha": ""
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                t(n, {
                  label: l(d)("rollTopStatusBarBgColor"),
                  class: "display-block"
                }, {
                  default: s(() => [
                    t(y, {
                      modelValue: l(e).global.topStatusBar.rollBgColor,
                      "onUpdate:modelValue": o[35] || (o[35] = (a) => l(e).global.topStatusBar.rollBgColor = a),
                      "show-alpha": ""
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                t(n, {
                  label: l(d)("topStatusBarTextColor"),
                  class: "display-block"
                }, {
                  default: s(() => [
                    t(y, {
                      modelValue: l(e).global.topStatusBar.textColor,
                      "onUpdate:modelValue": o[36] || (o[36] = (a) => l(e).global.topStatusBar.textColor = a),
                      "show-alpha": ""
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                t(n, {
                  label: l(d)("rollTopStatusBarTextColor"),
                  class: "display-block"
                }, {
                  default: s(() => [
                    t(y, {
                      modelValue: l(e).global.topStatusBar.rollTextColor,
                      "onUpdate:modelValue": o[37] || (o[37] = (a) => l(e).global.topStatusBar.rollTextColor = a),
                      "show-alpha": ""
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                }, 8, ["label"])
              ]),
              _: 1
            })
          ])) : w("", !0),
          i("div", se, [
            i("h3", de, p(l(d)("marginSet")), 1),
            t(f, {
              "label-width": "115px",
              class: "px-[10px]"
            }, {
              default: s(() => [
                t(n, {
                  label: l(d)("marginBoth")
                }, {
                  default: s(() => [
                    t(I, {
                      modelValue: l(e).global.template.margin.both,
                      "onUpdate:modelValue": o[38] || (o[38] = (a) => l(e).global.template.margin.both = a),
                      "show-input": "",
                      size: "small",
                      onInput: D,
                      class: "ml-[10px] diy-nav-slider"
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                }, 8, ["label"])
              ]),
              _: 1
            })
          ])
        ], 512), [
          [k, l(e).editTab == "style"]
        ])
      ], 64);
    };
  }
}), Se = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: ie
}, Symbol.toStringTag, { value: "Module" }));
export {
  Se as _
};
