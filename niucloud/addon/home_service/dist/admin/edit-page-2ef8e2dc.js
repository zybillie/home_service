import { ElInput as F, ElFormItem as L, ElForm as q, ElSwitch as J, ElIcon as K, ElRadio as Q, ElRadioGroup as X, ElColorPicker as Y, ElButton as Z, ElDialog as ll, ElSlider as el } from "element-plus/es";
import { a as tl } from "./index.vue_vue_type_style_index_0_lang-ec4b5118.js";
import { _ as ol } from "./index.vue_vue_type_style_index_0_lang-b611538b.js";
import { _ as al } from "./index-8a4c6e7c.js";
import { defineComponent as sl, watch as W, ref as A, resolveComponent as dl, openBlock as u, createElementBlock as y, Fragment as N, withDirectives as V, createElementVNode as i, toDisplayString as r, unref as l, createVNode as o, withModifiers as P, withCtx as d, renderSlot as il, createBlock as k, createCommentVNode as _, createTextVNode as c, vShow as S, normalizeClass as v } from "vue";
import rl from "/admin/assets/shared/core-shared.js";
import nl from "/admin/assets/shared/core-shared.js";
import pl from "/admin/assets/shared/core-shared.js";
import ml from "/admin/assets/shared/core-shared.js";
import { t as s } from "/admin/assets/shared/admin-lang.js";
import { u as ul } from "./diy-6474c7d5.js";
import { img as I } from "/admin/assets/shared/core-shared.js";
import { t as bl } from "./tabbar-select-popup-5112b6d6.js";
const gl = { class: "content-wrap" }, _l = { class: "edit-attr-item-wrap" }, cl = { class: "mb-[10px]" }, fl = { class: "text-sm text-gray-400" }, xl = {
  key: 0,
  class: "edit-attr-item-wrap"
}, yl = { class: "mb-[10px]" }, hl = { class: "text-sm text-gray-400" }, wl = { class: "text-sm text-gray-400" }, Vl = { class: "flex" }, Sl = { class: "text-sm text-gray-400 leading-[1.5]" }, vl = { class: "text-sm text-gray-400 mt-[10px]" }, Bl = {
  key: 1,
  class: "edit-attr-item-wrap"
}, Cl = { class: "mb-[10px]" }, kl = { class: "text-sm text-gray-400" }, Ul = {
  key: 2,
  class: "edit-attr-item-wrap"
}, Tl = { class: "mb-[10px]" }, El = { class: "text-sm text-gray-400" }, Wl = { class: "edit-attr-item-wrap" }, Al = { class: "mb-[10px]" }, Nl = { class: "text-sm text-gray-400" }, Pl = { class: "flex flex-wrap" }, Il = /* @__PURE__ */ i("img", {
  class: "max-w-[100%] max-h-[100%]",
  src: rl
}, null, -1), $l = [
  Il
], Hl = /* @__PURE__ */ i("img", {
  class: "max-w-[100%] max-h-[100%]",
  src: nl
}, null, -1), jl = [
  Hl
], zl = /* @__PURE__ */ i("img", {
  class: "max-w-[100%] max-h-[100%]",
  src: pl
}, null, -1), Dl = [
  zl
], Ml = /* @__PURE__ */ i("img", {
  class: "max-w-[100%] max-h-[100%]",
  src: ml
}, null, -1), Rl = [
  Ml
], Gl = { class: "dialog-footer" }, Ol = { class: "style-wrap" }, Fl = { class: "edit-attr-item-wrap" }, Ll = { class: "mb-[10px]" }, ql = { class: "text-sm text-gray-400 ml-[80px] mb-[10px]" }, Jl = {
  key: 0,
  class: "edit-attr-item-wrap"
}, Kl = { class: "mb-[10px]" }, Ql = { class: "edit-attr-item-wrap" }, Xl = { class: "mb-[10px]" }, Yl = /* @__PURE__ */ sl({
  __name: "edit-page",
  setup(Zl, { expose: $ }) {
    const e = ul();
    W(
      () => e.global.bgUrl,
      (b, t) => {
        const m = new Image();
        m.src = I(e.global.bgUrl), m.onload = async () => {
          e.global.imgWidth = m.width, e.global.imgHeight = m.height;
        }, e.global.bgUrl || (e.global.imgWidth = "", e.global.imgHeight = "");
      }
    );
    const H = (b) => {
      e.value.forEach((t, m) => {
        t.margin.both = b;
      });
    };
    W(
      () => e.global,
      (b, t) => {
        p.value = b.topStatusBar.style;
      },
      { deep: !0 }
    );
    const h = A(!1), j = () => {
      h.value = !0;
    }, p = A("style-1"), z = () => {
      switch (p.value) {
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
      e.global.topStatusBar.style = p.value, h.value = !1;
    }, D = (b) => {
      const t = new Image();
      t.src = I(b), t.onload = async () => {
        e.global.popWindow.imgWidth = t.width, e.global.popWindow.imgHeight = t.height;
      };
    };
    return $({}), (b, t) => {
      const m = F, n = L, g = q, w = J, M = dl("ArrowRight"), R = K, B = al, x = Q, C = X, U = ol, f = Y, T = Z, G = ll, O = tl, E = el;
      return u(), y(N, null, [
        V(i("div", gl, [
          i("div", _l, [
            i("h3", cl, r(l(s)("pageContent")), 1),
            o(g, {
              "label-width": "80px",
              class: "px-[10px]",
              onSubmit: t[1] || (t[1] = P(() => {
              }, ["prevent"]))
            }, {
              default: d(() => [
                o(n, {
                  label: l(s)("diyPageTitle")
                }, {
                  default: d(() => [
                    o(m, {
                      modelValue: l(e).pageTitle,
                      "onUpdate:modelValue": t[0] || (t[0] = (a) => l(e).pageTitle = a),
                      modelModifiers: { trim: !0 },
                      placeholder: l(s)("diyPageTitlePlaceholder"),
                      clearable: "",
                      maxlength: "16",
                      "show-word-limit": ""
                    }, null, 8, ["modelValue", "placeholder"]),
                    i("div", fl, r(l(s)("pageTitleTips")), 1)
                  ]),
                  _: 1
                }, 8, ["label"])
              ]),
              _: 1
            })
          ]),
          il(b.$slots, "content"),
          l(e).global.topStatusBar.control ? (u(), y("div", xl, [
            i("h3", yl, r(l(s)("statusBarContent")), 1),
            o(g, {
              "label-width": "80px",
              class: "px-[10px]",
              onSubmit: t[8] || (t[8] = P(() => {
              }, ["prevent"]))
            }, {
              default: d(() => [
                o(n, {
                  label: l(s)("topStatusBarNav"),
                  class: "display-block"
                }, {
                  default: d(() => [
                    o(w, {
                      modelValue: l(e).global.topStatusBar.isShow,
                      "onUpdate:modelValue": t[2] || (t[2] = (a) => l(e).global.topStatusBar.isShow = a)
                    }, null, 8, ["modelValue"]),
                    i("div", hl, r(l(s)("statusBarSwitchTips")), 1)
                  ]),
                  _: 1
                }, 8, ["label"]),
                l(e).global.topStatusBar.isShow ? (u(), y(N, { key: 0 }, [
                  o(n, {
                    label: l(s)("diyTitle")
                  }, {
                    default: d(() => [
                      o(m, {
                        modelValue: l(e).global.title,
                        "onUpdate:modelValue": t[3] || (t[3] = (a) => l(e).global.title = a),
                        modelModifiers: { trim: !0 },
                        placeholder: l(s)("diyTitlePlaceholder"),
                        clearable: "",
                        maxlength: "12",
                        "show-word-limit": ""
                      }, null, 8, ["modelValue", "placeholder"]),
                      i("div", wl, r(l(s)("titleTips")), 1)
                    ]),
                    _: 1
                  }, 8, ["label"]),
                  o(n, {
                    label: l(s)("selectStyle"),
                    class: "display-block"
                  }, {
                    default: d(() => [
                      i("div", Vl, [
                        i("span", {
                          class: "text-primary flex-1 cursor-pointer",
                          onClick: j
                        }, r(l(e).global.topStatusBar.styleName), 1),
                        o(R, null, {
                          default: d(() => [
                            o(M)
                          ]),
                          _: 1
                        })
                      ]),
                      i("div", Sl, r(l(s)("styleShowTips")), 1)
                    ]),
                    _: 1
                  }, 8, ["label"]),
                  ["style-2", "style-3"].indexOf(l(e).global.topStatusBar.style) > -1 ? (u(), k(n, {
                    key: 0,
                    label: l(s)("topStatusBarImg")
                  }, {
                    default: d(() => [
                      o(B, {
                        modelValue: l(e).global.topStatusBar.imgUrl,
                        "onUpdate:modelValue": t[4] || (t[4] = (a) => l(e).global.topStatusBar.imgUrl = a),
                        limit: 1
                      }, null, 8, ["modelValue"]),
                      i("div", vl, r(l(s)("topStatusBarImgTips")), 1)
                    ]),
                    _: 1
                  }, 8, ["label"])) : _("", !0),
                  l(e).global.topStatusBar.style == "style-3" ? (u(), k(n, {
                    key: 1,
                    label: l(s)("topStatusBarSearchName")
                  }, {
                    default: d(() => [
                      o(m, {
                        modelValue: l(e).global.topStatusBar.inputPlaceholder,
                        "onUpdate:modelValue": t[5] || (t[5] = (a) => l(e).global.topStatusBar.inputPlaceholder = a),
                        modelModifiers: { trim: !0 },
                        placeholder: l(s)("topStatusBarSearchNamePlaceholder"),
                        clearable: "",
                        maxlength: "12",
                        "show-word-limit": ""
                      }, null, 8, ["modelValue", "placeholder"])
                    ]),
                    _: 1
                  }, 8, ["label"])) : _("", !0),
                  V(o(n, {
                    label: l(s)("textAlign")
                  }, {
                    default: d(() => [
                      o(C, {
                        modelValue: l(e).global.topStatusBar.textAlign,
                        "onUpdate:modelValue": t[6] || (t[6] = (a) => l(e).global.topStatusBar.textAlign = a)
                      }, {
                        default: d(() => [
                          o(x, { label: "left" }, {
                            default: d(() => [
                              c(r(l(s)("textAlignLeft")), 1)
                            ]),
                            _: 1
                          }),
                          o(x, { label: "center" }, {
                            default: d(() => [
                              c(r(l(s)("textAlignCenter")), 1)
                            ]),
                            _: 1
                          })
                        ]),
                        _: 1
                      }, 8, ["modelValue"])
                    ]),
                    _: 1
                  }, 8, ["label"]), [
                    [S, l(e).global.topStatusBar.style == "style-1"]
                  ]),
                  ["style-2", "style-3"].indexOf(l(e).global.topStatusBar.style) > -1 ? (u(), k(n, {
                    key: 2,
                    label: l(s)("link")
                  }, {
                    default: d(() => [
                      o(U, {
                        modelValue: l(e).global.topStatusBar.link,
                        "onUpdate:modelValue": t[7] || (t[7] = (a) => l(e).global.topStatusBar.link = a)
                      }, null, 8, ["modelValue"])
                    ]),
                    _: 1
                  }, 8, ["label"])) : _("", !0)
                ], 64)) : _("", !0)
              ]),
              _: 1
            })
          ])) : _("", !0),
          l(e).global.bottomTabBar.control ? (u(), y("div", Bl, [
            i("h3", Cl, r(l(s)("bottomNavContent")), 1),
            o(g, {
              "label-width": "80px",
              class: "px-[10px]"
            }, {
              default: d(() => [
                o(n, {
                  label: l(s)("tabbar"),
                  class: "display-block"
                }, {
                  default: d(() => [
                    o(w, {
                      modelValue: l(e).global.bottomTabBar.isShow,
                      "onUpdate:modelValue": t[9] || (t[9] = (a) => l(e).global.bottomTabBar.isShow = a)
                    }, null, 8, ["modelValue"]),
                    i("div", kl, r(l(s)("tabbarSwitchTips")), 1)
                  ]),
                  _: 1
                }, 8, ["label"]),
                o(n, {
                  label: l(s)("选择导航")
                }, {
                  default: d(() => [
                    o(bl, {
                      modelValue: l(e).global.bottomTabBar.designNav,
                      "onUpdate:modelValue": t[10] || (t[10] = (a) => l(e).global.bottomTabBar.designNav = a)
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                }, 8, ["label"])
              ]),
              _: 1
            })
          ])) : _("", !0),
          l(e).global.copyright.control ? (u(), y("div", Ul, [
            i("h3", Tl, r(l(s)("版权信息内容")), 1),
            o(g, {
              "label-width": "80px",
              class: "px-[10px]"
            }, {
              default: d(() => [
                o(n, {
                  label: l(s)("版权信息"),
                  class: "display-block"
                }, {
                  default: d(() => [
                    o(w, {
                      modelValue: l(e).global.copyright.isShow,
                      "onUpdate:modelValue": t[11] || (t[11] = (a) => l(e).global.copyright.isShow = a)
                    }, null, 8, ["modelValue"]),
                    i("div", El, r(l(s)("此处控制当前页面版权信息是否显示")), 1)
                  ]),
                  _: 1
                }, 8, ["label"]),
                o(n, {
                  label: l(s)("文字颜色"),
                  class: "display-block"
                }, {
                  default: d(() => [
                    o(f, {
                      modelValue: l(e).global.copyright.textColor,
                      "onUpdate:modelValue": t[12] || (t[12] = (a) => l(e).global.copyright.textColor = a),
                      "show-alpha": ""
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                }, 8, ["label"])
              ]),
              _: 1
            })
          ])) : _("", !0),
          i("div", Wl, [
            i("h3", Al, r(l(s)("popWindowAds")), 1),
            o(g, {
              "label-width": "80px",
              class: "px-[10px]"
            }, {
              default: d(() => [
                o(n, {
                  label: l(s)("popAdsIsEnabled"),
                  class: "display-block"
                }, {
                  default: d(() => [
                    o(w, {
                      modelValue: l(e).global.popWindow.show,
                      "onUpdate:modelValue": t[13] || (t[13] = (a) => l(e).global.popWindow.show = a)
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                V(i("div", null, [
                  o(n, {
                    label: l(s)("popAdsType")
                  }, {
                    default: d(() => [
                      o(C, {
                        modelValue: l(e).global.popWindow.count,
                        "onUpdate:modelValue": t[14] || (t[14] = (a) => l(e).global.popWindow.count = a)
                      }, {
                        default: d(() => [
                          o(x, { label: "once" }, {
                            default: d(() => [
                              c(r(l(s)("firstPop")), 1)
                            ]),
                            _: 1
                          }),
                          o(x, { label: "always" }, {
                            default: d(() => [
                              c(r(l(s)("everyTimePops")), 1)
                            ]),
                            _: 1
                          })
                        ]),
                        _: 1
                      }, 8, ["modelValue"]),
                      i("div", Nl, r(l(s)("popWindowCountTips")), 1)
                    ]),
                    _: 1
                  }, 8, ["label"]),
                  o(n, {
                    label: l(s)("popAdsImage")
                  }, {
                    default: d(() => [
                      o(B, {
                        modelValue: l(e).global.popWindow.imgUrl,
                        "onUpdate:modelValue": t[15] || (t[15] = (a) => l(e).global.popWindow.imgUrl = a),
                        limit: 1,
                        onChange: D
                      }, null, 8, ["modelValue"])
                    ]),
                    _: 1
                  }, 8, ["label"]),
                  o(n, {
                    label: l(s)("popAdsLink")
                  }, {
                    default: d(() => [
                      o(U, {
                        modelValue: l(e).global.popWindow.link,
                        "onUpdate:modelValue": t[16] || (t[16] = (a) => l(e).global.popWindow.link = a)
                      }, null, 8, ["modelValue"])
                    ]),
                    _: 1
                  }, 8, ["label"])
                ], 512), [
                  [S, l(e).global.popWindow.show]
                ])
              ]),
              _: 1
            })
          ]),
          o(G, {
            modelValue: h.value,
            "onUpdate:modelValue": t[22] || (t[22] = (a) => h.value = a),
            title: l(s)("selectStyle"),
            width: "800px"
          }, {
            footer: d(() => [
              i("span", Gl, [
                o(T, {
                  onClick: t[21] || (t[21] = (a) => h.value = !1)
                }, {
                  default: d(() => [
                    c(r(l(s)("cancel")), 1)
                  ]),
                  _: 1
                }),
                o(T, {
                  type: "primary",
                  onClick: z
                }, {
                  default: d(() => [
                    c(r(l(s)("confirm")), 1)
                  ]),
                  _: 1
                })
              ])
            ]),
            default: d(() => [
              i("div", Pl, [
                i("div", {
                  class: v(["flex items-center justify-center overflow-hidden w-[32%] h-[100px] mr-[2%] mb-[15px] cursor-pointer border bg-gray-50", { "border-primary": p.value == "style-1" }]),
                  onClick: t[17] || (t[17] = (a) => p.value = "style-1")
                }, $l, 2),
                i("div", {
                  class: v(["flex items-center justify-center overflow-hidden w-[32%] h-[100px] mr-[2%] mb-[15px] cursor-pointer border bg-gray-50", { "border-primary": p.value == "style-2" }]),
                  onClick: t[18] || (t[18] = (a) => p.value = "style-2")
                }, jl, 2),
                i("div", {
                  class: v(["flex items-center justify-center overflow-hidden w-[32%] h-[100px] mb-[15px] cursor-pointer border bg-gray-50", { "border-primary": p.value == "style-3" }]),
                  onClick: t[19] || (t[19] = (a) => p.value = "style-3")
                }, Dl, 2),
                i("div", {
                  class: v(["flex items-center justify-center overflow-hidden w-[32%] h-[100px] mr-[2%] cursor-pointer border bg-gray-50", { "border-primary": p.value == "style-4" }]),
                  onClick: t[20] || (t[20] = (a) => p.value = "style-4")
                }, Rl, 2)
              ])
            ]),
            _: 1
          }, 8, ["modelValue", "title"])
        ], 512), [
          [S, l(e).editTab == "content"]
        ]),
        V(i("div", Ol, [
          i("div", Fl, [
            i("h3", Ll, r(l(s)("pageStyle")), 1),
            o(g, {
              "label-width": "115px",
              class: "px-[10px]"
            }, {
              default: d(() => [
                o(n, {
                  label: l(s)("pageBgColor")
                }, {
                  default: d(() => [
                    o(f, {
                      modelValue: l(e).editComponent.pageStartBgColor,
                      "onUpdate:modelValue": t[23] || (t[23] = (a) => l(e).editComponent.pageStartBgColor = a),
                      "show-alpha": "",
                      predefine: l(e).predefineColors
                    }, null, 8, ["modelValue", "predefine"]),
                    o(O, {
                      name: "iconfont iconmap-connect",
                      size: "20px",
                      class: "block !text-gray-400 mx-[5px]"
                    }),
                    o(f, {
                      modelValue: l(e).editComponent.pageEndBgColor,
                      "onUpdate:modelValue": t[24] || (t[24] = (a) => l(e).editComponent.pageEndBgColor = a),
                      "show-alpha": "",
                      predefine: l(e).predefineColors
                    }, null, 8, ["modelValue", "predefine"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                o(n, {
                  label: l(s)("bgGradientAngle")
                }, {
                  default: d(() => [
                    o(C, {
                      modelValue: l(e).editComponent.pageGradientAngle,
                      "onUpdate:modelValue": t[25] || (t[25] = (a) => l(e).editComponent.pageGradientAngle = a)
                    }, {
                      default: d(() => [
                        o(x, { label: "to bottom" }, {
                          default: d(() => [
                            c(r(l(s)("topToBottom")), 1)
                          ]),
                          _: 1
                        }),
                        o(x, { label: "to right" }, {
                          default: d(() => [
                            c(r(l(s)("leftToRight")), 1)
                          ]),
                          _: 1
                        })
                      ]),
                      _: 1
                    }, 8, ["modelValue"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                o(n, {
                  label: l(s)("bgHeightScale")
                }, {
                  default: d(() => [
                    o(E, {
                      modelValue: l(e).global.bgHeightScale,
                      "onUpdate:modelValue": t[26] || (t[26] = (a) => l(e).global.bgHeightScale = a),
                      "show-input": "",
                      size: "small",
                      class: "ml-[10px] diy-nav-slider"
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                i("div", ql, r(l(s)("bgHeightScaleTip")), 1),
                o(n, {
                  label: l(s)("bgUrl")
                }, {
                  default: d(() => [
                    o(B, {
                      modelValue: l(e).global.bgUrl,
                      "onUpdate:modelValue": t[27] || (t[27] = (a) => l(e).global.bgUrl = a),
                      limit: 1
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                }, 8, ["label"])
              ]),
              _: 1
            })
          ]),
          l(e).global.topStatusBar.control ? (u(), y("div", Jl, [
            i("h3", Kl, r(l(s)("statusBarStyle")), 1),
            o(g, {
              "label-width": "115px",
              class: "px-[10px]"
            }, {
              default: d(() => [
                o(n, {
                  label: l(s)("topStatusBarBgColor"),
                  class: "display-block"
                }, {
                  default: d(() => [
                    o(f, {
                      modelValue: l(e).global.topStatusBar.bgColor,
                      "onUpdate:modelValue": t[28] || (t[28] = (a) => l(e).global.topStatusBar.bgColor = a),
                      "show-alpha": ""
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                o(n, {
                  label: l(s)("rollTopStatusBarBgColor"),
                  class: "display-block"
                }, {
                  default: d(() => [
                    o(f, {
                      modelValue: l(e).global.topStatusBar.rollBgColor,
                      "onUpdate:modelValue": t[29] || (t[29] = (a) => l(e).global.topStatusBar.rollBgColor = a),
                      "show-alpha": ""
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                o(n, {
                  label: l(s)("topStatusBarTextColor"),
                  class: "display-block"
                }, {
                  default: d(() => [
                    o(f, {
                      modelValue: l(e).global.topStatusBar.textColor,
                      "onUpdate:modelValue": t[30] || (t[30] = (a) => l(e).global.topStatusBar.textColor = a),
                      "show-alpha": ""
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                o(n, {
                  label: l(s)("rollTopStatusBarTextColor"),
                  class: "display-block"
                }, {
                  default: d(() => [
                    o(f, {
                      modelValue: l(e).global.topStatusBar.rollTextColor,
                      "onUpdate:modelValue": t[31] || (t[31] = (a) => l(e).global.topStatusBar.rollTextColor = a),
                      "show-alpha": ""
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                }, 8, ["label"])
              ]),
              _: 1
            })
          ])) : _("", !0),
          i("div", Ql, [
            i("h3", Xl, r(l(s)("marginSet")), 1),
            o(g, {
              "label-width": "115px",
              class: "px-[10px]"
            }, {
              default: d(() => [
                o(n, {
                  label: l(s)("marginBoth")
                }, {
                  default: d(() => [
                    o(E, {
                      modelValue: l(e).global.template.margin.both,
                      "onUpdate:modelValue": t[32] || (t[32] = (a) => l(e).global.template.margin.both = a),
                      "show-input": "",
                      size: "small",
                      onInput: H,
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
          [S, l(e).editTab == "style"]
        ])
      ], 64);
    };
  }
}), be = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Yl
}, Symbol.toStringTag, { value: "Module" }));
export {
  be as _
};
