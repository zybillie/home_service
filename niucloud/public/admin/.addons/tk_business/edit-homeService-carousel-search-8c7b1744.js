import { ElRadio as he, ElRadioGroup as fe, ElFormItem as be, ElInput as Ce, ElSwitch as ge, ElForm as _e, ElColorPicker as we, ElIcon as xe, ElButton as Se, ElDialog as Ve, ElSlider as ye, ElCollapseItem as ve, ElCollapse as Ue } from "element-plus/es";
import ke from "./index-86e9d9b0.js";
import { _ as Be } from "./index.vue_vue_type_script_setup_true_lang-5a5a43e9.js";
import { _ as We } from "./index.vue_vue_type_style_index_0_lang-bd96f309.js";
import { defineComponent as Ie, computed as R, reactive as H, ref as V, onMounted as O, nextTick as Ee, watch as Te, resolveComponent as Re, openBlock as f, createElementBlock as C, Fragment as W, withDirectives as y, createElementVNode as m, createVNode as o, withModifiers as q, withCtx as n, unref as e, createTextVNode as c, createBlock as Q, createCommentVNode as v, toDisplayString as p, vShow as U, renderList as A, normalizeClass as He } from "vue";
import { t as d } from "/admin/assets/shared/admin-lang.js";
import { img as J } from "/admin/assets/shared/core-shared.js";
import { u as Ae } from "./diy-e153892d.js";
import { S as M } from "./sortable.esm-fc069a97.js";
import { getDiyPageListByCarouselSearch as Me } from "/admin/assets/shared/core-shared.js";
import { r as P } from "./range-bbaaa244.js";
import { c as Pe } from "./cloneDeep-506ebb89.js";
import "./edit-homeService-carousel-search.vue_vue_type_style_index_0_lang-4ed993c7.js";
const ze = { class: "content-wrap" }, De = {
  key: 0,
  class: "edit-attr-item-wrap"
}, Ne = /* @__PURE__ */ m("h3", { class: "mb-[10px]" }, "品牌顶栏配置（1:1 原版可编辑）", -1), Fe = { class: "edit-attr-item-wrap" }, $e = { class: "mb-[10px]" }, je = {
  key: 0,
  class: "text-sm text-gray-400 mb-[10px]"
}, Le = { class: "edit-attr-item-wrap" }, Ge = { class: "mb-[10px]" }, Oe = { class: "text-sm text-gray-400 mt-[10px] leading-[1.5]" }, qe = { class: "flex flex-wrap" }, Qe = ["onClick"], Je = ["src"], Ke = { class: "dialog-footer" }, Xe = { class: "edit-attr-item-wrap mb-[20px]" }, Ye = { class: "mb-[10px]" }, Ze = { class: "text-sm text-gray-400 mb-[10px]" }, el = ["onClick"], ll = { class: "text-sm text-gray-400 mb-[10px]" }, tl = ["onClick"], ol = { class: "style-wrap" }, al = {
  key: 0,
  class: "edit-attr-item-wrap"
}, nl = { class: "mb-[10px]" }, dl = { class: "edit-attr-item-wrap" }, il = { class: "mb-[10px]" }, rl = { class: "edit-attr-item-wrap" }, sl = { class: "mb-[10px]" }, pl = { class: "edit-attr-item-wrap" }, ml = { class: "mb-[10px]" }, ul = /* @__PURE__ */ Ie({
  __name: "edit-homeService-carousel-search",
  setup(cl, { expose: K }) {
    const l = Ae(), b = R(() => {
      var t;
      const r = l.editComponent;
      return ((t = r == null ? void 0 : r.search) == null ? void 0 : t.style) === "qingxi" || String((r == null ? void 0 : r.id) || "").startsWith("qx_");
    }), z = R(() => {
      var t;
      const r = l.editComponent;
      return !b.value && (((t = r == null ? void 0 : r.search) == null ? void 0 : t.style) === "wanshifu" || String((r == null ? void 0 : r.id) || "").startsWith("ws_"));
    }), X = R(() => z.value || b.value);
    !l.editComponent.brand || typeof l.editComponent.brand != "object" ? l.editComponent.brand = b.value ? { title: "轻喜到家", slogan: "家政年货节", badgeHighlight: "省", badgeSuffix: "", showBadge: !0 } : { title: "万师傅", slogan: "价格透明·服务保障", badgeHighlight: "AI", badgeSuffix: "版", showBadge: !0 } : typeof l.editComponent.brand.showBadge > "u" && (l.editComponent.brand.showBadge = !0), z.value ? (l.editComponent.search.btnText || (l.editComponent.search.btnText = "搜索"), l.editComponent.search.defaultCity || (l.editComponent.search.defaultCity = "崇川区")) : b.value && (l.editComponent.search.defaultCity || (l.editComponent.search.defaultCity = "南通市")), l.editComponent.ignore = ["componentBgColor", "componentBgUrl", "marginTop", "marginBottom", "topRounded", "bottomRounded", "pageBgColor", "marginBoth"], l.editComponent.verify = (r) => {
      const t = { code: !0, message: "" };
      return l.value[r].search.hotWord.list.forEach((s) => {
        if (s.text == "")
          return t.code = !1, t.message = d("carouselSearchHotWordTextPlaceholder"), t;
      }), l.value[r].tab.list.forEach((s) => {
        if (s.text == "")
          return t.code = !1, t.message = d("carouselSearchTabCategoryTextPlaceholder"), t;
      }), l.value[r].swiper.control && l.value[r].swiper.list.forEach((s) => {
        if (s.imageUrl == "")
          return t.code = !1, t.message = d("imageUrlTip"), t;
      }), t;
    };
    const S = H({
      title: l.editComponent.search.styleName,
      value: l.editComponent.search.style
    }), k = V(!1), D = () => {
      k.value = !0, S.title = l.editComponent.search.styleName, S.value = l.editComponent.search.style;
    }, Y = (r) => {
      S.title = r.title, S.value = r.value;
    }, Z = () => {
      l.editComponent.search.styleName = S.title, l.editComponent.search.style = S.value, k.value = !1;
    }, ee = H([
      {
        url: "static/resource/images/diy/carousel_search/style_1.png",
        title: "风格1",
        value: "style-1"
      },
      {
        url: "static/resource/images/diy/carousel_search/style_2.png",
        title: "风格2",
        value: "style-2"
      }
    ]);
    l.editComponent.search.hotWord.list.forEach((r) => {
      r.id || (r.id = l.generateRandom());
    }), l.editComponent.tab.list.forEach((r) => {
      r.id || (r.id = l.generateRandom());
    }), l.editComponent.swiper.list.forEach((r) => {
      r.id || (r.id = l.generateRandom());
    });
    const N = V(["tab", "swiper"]), le = (r) => {
    };
    O(() => {
      ae();
    });
    const te = () => {
      l.editComponent.search.hotWord.list.push({
        id: l.generateRandom(),
        text: "关键词"
      });
    }, F = V(), oe = V(), $ = V();
    O(() => {
      Ee(() => {
        M.create(F.value, {
          group: "item-wrap",
          animation: 200,
          onEnd: (s) => {
            const u = l.editComponent.search.hotWord.list[s.oldIndex];
            l.editComponent.search.hotWord.list.splice(s.oldIndex, 1), l.editComponent.search.hotWord.list.splice(s.newIndex, 0, u), r.sort(
              P(l.editComponent.search.hotWord.list.length).map((i) => i.toString())
            );
          }
        });
        const r = M.create(oe.value, {
          group: "item-wrap",
          animation: 200,
          onEnd: (s) => {
            const u = l.editComponent.tab.list[s.oldIndex];
            l.editComponent.tab.list.splice(s.oldIndex, 1), l.editComponent.tab.list.splice(s.newIndex, 0, u), r.sort(
              P(l.editComponent.tab.list.length).map((i) => i.toString())
            );
          }
        }), t = M.create($.value, {
          group: "item-wrap",
          animation: 200,
          onEnd: (s) => {
            const u = l.editComponent.swiper.list[s.oldIndex];
            l.editComponent.swiper.list.splice(s.oldIndex, 1), l.editComponent.swiper.list.splice(s.newIndex, 0, u), t.sort(
              P(l.editComponent.swiper.list.length).map((i) => i.toString())
            ), I(!0);
          }
        });
      });
    }), V(!1);
    const g = H({
      page: 1,
      limit: 10,
      total: 0,
      loading: !0,
      data: [],
      searchParam: {}
    });
    V();
    const ae = (r = 1) => {
      g.loading = !0, g.page = r, Me({
        page: g.page,
        limit: g.limit,
        ...g.searchParam
      }).then((t) => {
        g.loading = !1;
        const s = t.data.data;
        let u = [], i = 0;
        if (l.id)
          for (let h = 0; h < s.length; h++)
            s[h].id == l.id ? i++ : u.push(s[h]);
        else
          u = Pe(s);
        i && (t.data.total = t.data.total - i), g.data = u, g.total = t.data.total;
      }).catch(() => {
        g.loading = !1;
      });
    };
    Te(
      () => l.editComponent.swiper.list,
      (r, t) => {
        I();
      },
      { deep: !0 }
    );
    const ne = () => {
      l.editComponent.swiper.list.push({
        id: l.generateRandom(),
        imageUrl: "",
        imgWidth: 0,
        imgHeight: 0,
        link: { name: "" }
      });
    }, de = (r) => {
      I(!0);
    }, ie = (r) => {
      I(!0);
    }, I = (r = !1) => {
      l.editComponent.swiper.list.forEach((t, s) => {
        const u = new Image();
        u.src = J(t.imageUrl), u.onload = async () => {
          if (t.imgWidth = u.width, t.imgHeight = u.height, r && s == 0) {
            const i = t.imgHeight / t.imgWidth;
            l.editComponent.swiper.swiperStyle == "style-1" ? t.width = 375 * 0.92 : t.width = 355, t.height = t.width * i, l.editComponent.swiper.imageHeight = parseInt(t.height);
          }
        };
      });
    };
    return K({}), (r, t) => {
      const s = he, u = fe, i = be, h = Ce, j = ge, _ = _e, w = we, re = Re("ArrowRight"), se = xe, L = We, E = Se, pe = Ve, T = ye, G = Be, me = ke, ue = ve, ce = Ue;
      return f(), C(W, null, [
        y(m("div", ze, [
          X.value ? (f(), C("div", De, [
            Ne,
            o(_, {
              "label-width": "100px",
              class: "px-[10px]",
              onSubmit: t[8] || (t[8] = q(() => {
              }, ["prevent"]))
            }, {
              default: n(() => [
                o(i, { label: "顶栏风格" }, {
                  default: n(() => [
                    o(u, {
                      modelValue: e(l).editComponent.search.style,
                      "onUpdate:modelValue": t[0] || (t[0] = (a) => e(l).editComponent.search.style = a)
                    }, {
                      default: n(() => [
                        o(s, { label: "wanshifu" }, {
                          default: n(() => [
                            c("万师傅顶栏")
                          ]),
                          _: 1
                        }),
                        o(s, { label: "qingxi" }, {
                          default: n(() => [
                            c("轻喜到家顶栏")
                          ]),
                          _: 1
                        }),
                        o(s, { label: "style-2" }, {
                          default: n(() => [
                            c("标准默认")
                          ]),
                          _: 1
                        })
                      ]),
                      _: 1
                    }, 8, ["modelValue"])
                  ]),
                  _: 1
                }),
                o(i, { label: "品牌主标题" }, {
                  default: n(() => [
                    o(h, {
                      modelValue: e(l).editComponent.brand.title,
                      "onUpdate:modelValue": t[1] || (t[1] = (a) => e(l).editComponent.brand.title = a),
                      modelModifiers: { trim: !0 },
                      placeholder: b.value ? "如：轻喜到家" : "如：万师傅",
                      clearable: "",
                      maxlength: "16"
                    }, null, 8, ["modelValue", "placeholder"])
                  ]),
                  _: 1
                }),
                o(i, {
                  label: b.value ? "活动标签文案" : "品牌副标"
                }, {
                  default: n(() => [
                    o(h, {
                      modelValue: e(l).editComponent.brand.slogan,
                      "onUpdate:modelValue": t[2] || (t[2] = (a) => e(l).editComponent.brand.slogan = a),
                      modelModifiers: { trim: !0 },
                      placeholder: b.value ? "如：家政年货节" : "如：价格透明·服务保障",
                      clearable: "",
                      maxlength: "24"
                    }, null, 8, ["modelValue", "placeholder"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                o(i, { label: "显示右侧角标" }, {
                  default: n(() => [
                    o(j, {
                      modelValue: e(l).editComponent.brand.showBadge,
                      "onUpdate:modelValue": t[3] || (t[3] = (a) => e(l).editComponent.brand.showBadge = a)
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                }),
                e(l).editComponent.brand.showBadge ? (f(), C(W, { key: 0 }, [
                  o(i, {
                    label: b.value ? "圆形角标字" : "高亮角标前缀"
                  }, {
                    default: n(() => [
                      o(h, {
                        modelValue: e(l).editComponent.brand.badgeHighlight,
                        "onUpdate:modelValue": t[4] || (t[4] = (a) => e(l).editComponent.brand.badgeHighlight = a),
                        modelModifiers: { trim: !0 },
                        placeholder: b.value ? "如：省" : "如：AI",
                        clearable: "",
                        maxlength: "6"
                      }, null, 8, ["modelValue", "placeholder"])
                    ]),
                    _: 1
                  }, 8, ["label"]),
                  b.value ? v("", !0) : (f(), Q(i, {
                    key: 0,
                    label: "角标后缀"
                  }, {
                    default: n(() => [
                      o(h, {
                        modelValue: e(l).editComponent.brand.badgeSuffix,
                        "onUpdate:modelValue": t[5] || (t[5] = (a) => e(l).editComponent.brand.badgeSuffix = a),
                        modelModifiers: { trim: !0 },
                        placeholder: "如：版",
                        clearable: "",
                        maxlength: "6"
                      }, null, 8, ["modelValue"])
                    ]),
                    _: 1
                  }))
                ], 64)) : v("", !0),
                b.value ? v("", !0) : (f(), Q(i, {
                  key: 1,
                  label: "搜索按钮文案"
                }, {
                  default: n(() => [
                    o(h, {
                      modelValue: e(l).editComponent.search.btnText,
                      "onUpdate:modelValue": t[6] || (t[6] = (a) => e(l).editComponent.search.btnText = a),
                      modelModifiers: { trim: !0 },
                      placeholder: "如：搜索",
                      clearable: "",
                      maxlength: "6"
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                })),
                o(i, { label: "默认定位城市" }, {
                  default: n(() => [
                    o(h, {
                      modelValue: e(l).editComponent.search.defaultCity,
                      "onUpdate:modelValue": t[7] || (t[7] = (a) => e(l).editComponent.search.defaultCity = a),
                      modelModifiers: { trim: !0 },
                      placeholder: b.value ? "如：南通市" : "如：崇川区",
                      clearable: "",
                      maxlength: "12"
                    }, null, 8, ["modelValue", "placeholder"])
                  ]),
                  _: 1
                })
              ]),
              _: 1
            })
          ])) : v("", !0),
          m("div", Fe, [
            m("h3", $e, p(e(d)("carouselSearchShowPosition")), 1),
            o(_, {
              "label-width": "100px",
              class: "px-[10px]"
            }, {
              default: n(() => [
                o(i, {
                  label: e(d)("carouselSearchShowWay")
                }, {
                  default: n(() => [
                    o(u, {
                      modelValue: e(l).editComponent.positionWay,
                      "onUpdate:modelValue": t[9] || (t[9] = (a) => e(l).editComponent.positionWay = a)
                    }, {
                      default: n(() => [
                        o(s, { label: "static" }, {
                          default: n(() => [
                            c(p(e(d)("carouselSearchShowWayStatic")), 1)
                          ]),
                          _: 1
                        }),
                        o(s, { label: "fixed" }, {
                          default: n(() => [
                            c(p(e(d)("carouselSearchShowWayFixed")), 1)
                          ]),
                          _: 1
                        })
                      ]),
                      _: 1
                    }, 8, ["modelValue"]),
                    e(l).editComponent.positionWay == "fixed" ? (f(), C("div", je, "滑动页面查看效果")) : v("", !0)
                  ]),
                  _: 1
                }, 8, ["label"]),
                y(o(i, {
                  label: e(d)("carouselSearchFixedBgColor")
                }, {
                  default: n(() => [
                    o(w, {
                      modelValue: e(l).editComponent.fixedBgColor,
                      "onUpdate:modelValue": t[10] || (t[10] = (a) => e(l).editComponent.fixedBgColor = a),
                      "show-alpha": "",
                      predefine: e(l).predefineColors
                    }, null, 8, ["modelValue", "predefine"])
                  ]),
                  _: 1
                }, 8, ["label"]), [
                  [U, e(l).editComponent.positionWay == "fixed"]
                ]),
                o(i, {
                  label: e(d)("carouselSearchBgGradient")
                }, {
                  default: n(() => [
                    o(u, {
                      modelValue: e(l).editComponent.bgGradient,
                      "onUpdate:modelValue": t[11] || (t[11] = (a) => e(l).editComponent.bgGradient = a)
                    }, {
                      default: n(() => [
                        o(s, { label: !0 }, {
                          default: n(() => [
                            c(p(e(d)("carouselSearchOpen")), 1)
                          ]),
                          _: 1
                        }),
                        o(s, { label: !1 }, {
                          default: n(() => [
                            c(p(e(d)("carouselSearchClose")), 1)
                          ]),
                          _: 1
                        })
                      ]),
                      _: 1
                    }, 8, ["modelValue"])
                  ]),
                  _: 1
                }, 8, ["label"])
              ]),
              _: 1
            })
          ]),
          m("div", Le, [
            m("h3", Ge, p(e(d)("carouselSearchSet")), 1),
            o(_, {
              "label-width": "100px",
              class: "px-[10px]",
              onSubmit: t[14] || (t[14] = q(() => {
              }, ["prevent"]))
            }, {
              default: n(() => [
                o(i, {
                  label: e(d)("selectStyle"),
                  class: "flex"
                }, {
                  default: n(() => [
                    m("span", {
                      class: "text-primary flex-1 cursor-pointer",
                      onClick: D
                    }, p(e(l).editComponent.search.styleName), 1),
                    o(se, {
                      onClick: D,
                      class: "cursor-pointer"
                    }, {
                      default: n(() => [
                        o(re)
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                }, 8, ["label"]),
                o(i, {
                  label: e(d)("carouselSearchText")
                }, {
                  default: n(() => [
                    m("div", null, [
                      o(h, {
                        modelValue: e(l).editComponent.search.text,
                        "onUpdate:modelValue": t[12] || (t[12] = (a) => e(l).editComponent.search.text = a),
                        modelModifiers: { trim: !0 },
                        placeholder: e(d)("carouselSearchPlaceholder"),
                        clearable: "",
                        maxlength: "20",
                        "show-word-limit": ""
                      }, null, 8, ["modelValue", "placeholder"]),
                      m("p", Oe, p(e(d)("carouselSearchTextTips")), 1)
                    ])
                  ]),
                  _: 1
                }, 8, ["label"]),
                o(i, {
                  label: e(d)("link")
                }, {
                  default: n(() => [
                    o(L, {
                      modelValue: e(l).editComponent.search.link,
                      "onUpdate:modelValue": t[13] || (t[13] = (a) => e(l).editComponent.search.link = a)
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                }, 8, ["label"])
              ]),
              _: 1
            }),
            o(pe, {
              modelValue: k.value,
              "onUpdate:modelValue": t[16] || (t[16] = (a) => k.value = a),
              title: e(d)("selectStyle"),
              width: "500px"
            }, {
              footer: n(() => [
                m("span", Ke, [
                  o(E, {
                    onClick: t[15] || (t[15] = (a) => k.value = !1)
                  }, {
                    default: n(() => [
                      c(p(e(d)("cancel")), 1)
                    ]),
                    _: 1
                  }),
                  o(E, {
                    type: "primary",
                    onClick: Z
                  }, {
                    default: n(() => [
                      c(p(e(d)("confirm")), 1)
                    ]),
                    _: 1
                  })
                ])
              ]),
              default: n(() => [
                m("div", qe, [
                  (f(!0), C(W, null, A(ee, (a, B) => (f(), C("div", {
                    key: B,
                    class: He([{ "border-primary": S.value == a.value }, "flex items-center justify-center overflow-hidden w-[200px] h-[100px] m-[6px] cursor-pointer border bg-[#eee]"]),
                    onClick: (x) => Y(a)
                  }, [
                    m("img", {
                      src: e(J)(a.url)
                    }, null, 8, Je)
                  ], 10, Qe))), 128))
                ])
              ]),
              _: 1
            }, 8, ["modelValue", "title"])
          ]),
          m("div", Xe, [
            m("h3", Ye, p(e(d)("carouselSearchHotWordSet")), 1),
            o(_, {
              "label-width": "100px",
              class: "px-[10px]"
            }, {
              default: n(() => [
                o(i, {
                  label: e(d)("carouselSearchHotWordInterval")
                }, {
                  default: n(() => [
                    o(T, {
                      modelValue: e(l).editComponent.search.hotWord.interval,
                      "onUpdate:modelValue": t[17] || (t[17] = (a) => e(l).editComponent.search.hotWord.interval = a),
                      "show-input": "",
                      size: "small",
                      class: "ml-[10px] diy-nav-slider",
                      min: 1,
                      max: 10
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                m("p", Ze, p(e(d)("dragMouseAdjustOrder")), 1),
                m("div", {
                  ref_key: "searchHotWordTabBoxRef",
                  ref: F
                }, [
                  (f(!0), C(W, null, A(e(l).editComponent.search.hotWord.list, (a, B) => (f(), C("div", {
                    key: a.id,
                    class: "item-wrap p-[10px] relative border border-dashed border-gray-300 mb-[16px]"
                  }, [
                    o(i, {
                      label: e(d)("carouselSearchHotWordText"),
                      class: "!mb-0"
                    }, {
                      default: n(() => [
                        o(h, {
                          modelValue: a.text,
                          "onUpdate:modelValue": (x) => a.text = x,
                          modelModifiers: { trim: !0 },
                          placeholder: e(d)("carouselSearchHotWordTextPlaceholder"),
                          clearable: "",
                          maxlength: "4",
                          "show-word-limit": ""
                        }, null, 8, ["modelValue", "onUpdate:modelValue", "placeholder"])
                      ]),
                      _: 2
                    }, 1032, ["label"]),
                    m("div", {
                      class: "del absolute cursor-pointer z-[2] top-[-8px] right-[-8px]",
                      onClick: (x) => e(l).editComponent.search.hotWord.list.splice(B, 1)
                    }, [
                      o(G, {
                        name: "element CircleCloseFilled",
                        color: "#bbb",
                        size: "20px"
                      })
                    ], 8, el)
                  ]))), 128)),
                  y(o(E, {
                    class: "w-full",
                    onClick: te
                  }, {
                    default: n(() => [
                      c(p(e(d)("carouselSearchAddHotWordItem")), 1)
                    ]),
                    _: 1
                  }, 512), [
                    [U, e(l).editComponent.search.hotWord.list.length < 50]
                  ])
                ], 512)
              ]),
              _: 1
            })
          ]),
          o(ce, {
            modelValue: N.value,
            "onUpdate:modelValue": t[20] || (t[20] = (a) => N.value = a),
            onChange: le,
            class: "collapse-wrap"
          }, {
            default: n(() => [
              o(ue, {
                title: e(d)("carouselSearchSwiperSet"),
                name: "swiper"
              }, {
                default: n(() => [
                  o(_, {
                    "label-width": "100px",
                    class: "px-[10px]"
                  }, {
                    default: n(() => [
                      o(i, {
                        label: e(d)("carouselSearchSwiperControl")
                      }, {
                        default: n(() => [
                          o(j, {
                            modelValue: e(l).editComponent.swiper.control,
                            "onUpdate:modelValue": t[18] || (t[18] = (a) => e(l).editComponent.swiper.control = a)
                          }, null, 8, ["modelValue"])
                        ]),
                        _: 1
                      }, 8, ["label"]),
                      o(i, {
                        label: e(d)("carouselSearchSwiperInterval")
                      }, {
                        default: n(() => [
                          o(T, {
                            modelValue: e(l).editComponent.swiper.interval,
                            "onUpdate:modelValue": t[19] || (t[19] = (a) => e(l).editComponent.swiper.interval = a),
                            "show-input": "",
                            size: "small",
                            class: "ml-[10px] diy-nav-slider",
                            min: 1,
                            max: 10
                          }, null, 8, ["modelValue"])
                        ]),
                        _: 1
                      }, 8, ["label"]),
                      m("div", ll, p(e(d)("carouselSearchSwiperTips")), 1),
                      m("div", {
                        ref_key: "imageBoxRef",
                        ref: $
                      }, [
                        (f(!0), C(W, null, A(e(l).editComponent.swiper.list, (a, B) => (f(), C("div", {
                          key: a.id,
                          class: "item-wrap p-[10px] pb-0 relative border border-dashed border-gray-300 mb-[16px]"
                        }, [
                          o(i, {
                            label: e(d)("image")
                          }, {
                            default: n(() => [
                              o(me, {
                                modelValue: a.imageUrl,
                                "onUpdate:modelValue": (x) => a.imageUrl = x,
                                limit: 1,
                                onChange: de
                              }, null, 8, ["modelValue", "onUpdate:modelValue"])
                            ]),
                            _: 2
                          }, 1032, ["label"]),
                          y(m("div", {
                            class: "del absolute cursor-pointer z-[2] top-[-8px] right-[-8px]",
                            onClick: (x) => e(l).editComponent.swiper.list.splice(B, 1)
                          }, [
                            o(G, {
                              name: "element CircleCloseFilled",
                              color: "#bbb",
                              size: "20px"
                            })
                          ], 8, tl), [
                            [U, e(l).editComponent.swiper.list.length > 1]
                          ]),
                          o(i, {
                            label: e(d)("link")
                          }, {
                            default: n(() => [
                              o(L, {
                                modelValue: a.link,
                                "onUpdate:modelValue": (x) => a.link = x
                              }, null, 8, ["modelValue", "onUpdate:modelValue"])
                            ]),
                            _: 2
                          }, 1032, ["label"])
                        ]))), 128))
                      ], 512),
                      y(o(E, {
                        class: "w-full",
                        onClick: ne
                      }, {
                        default: n(() => [
                          c(p(e(d)("addImageAd")), 1)
                        ]),
                        _: 1
                      }, 512), [
                        [U, e(l).editComponent.swiper.list.length < 10]
                      ])
                    ]),
                    _: 1
                  })
                ]),
                _: 1
              }, 8, ["title"])
            ]),
            _: 1
          }, 8, ["modelValue"])
        ], 512), [
          [U, e(l).editTab == "content"]
        ]),
        y(m("div", ol, [
          e(l).editComponent.search.style == "style-2" ? (f(), C("div", al, [
            m("h3", nl, p(e(d)("carouselSearchPositionStyle")), 1),
            o(_, {
              "label-width": "100px",
              class: "px-[10px]"
            }, {
              default: n(() => [
                o(i, {
                  label: e(d)("carouselSearchTextColor")
                }, {
                  default: n(() => [
                    o(w, {
                      modelValue: e(l).editComponent.search.positionColor,
                      "onUpdate:modelValue": t[21] || (t[21] = (a) => e(l).editComponent.search.positionColor = a),
                      "show-alpha": "",
                      predefine: e(l).predefineColors
                    }, null, 8, ["modelValue", "predefine"])
                  ]),
                  _: 1
                }, 8, ["label"])
              ]),
              _: 1
            })
          ])) : v("", !0),
          m("div", dl, [
            m("h3", il, p(e(d)("carouselSearchStyle")), 1),
            o(_, {
              "label-width": "120px",
              class: "px-[10px]"
            }, {
              default: n(() => [
                o(i, {
                  label: e(d)("carouselSearchTextColor")
                }, {
                  default: n(() => [
                    o(w, {
                      modelValue: e(l).editComponent.search.color,
                      "onUpdate:modelValue": t[22] || (t[22] = (a) => e(l).editComponent.search.color = a),
                      "show-alpha": "",
                      predefine: e(l).predefineColors
                    }, null, 8, ["modelValue", "predefine"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                o(i, {
                  label: e(d)("carouselSearchBgColor")
                }, {
                  default: n(() => [
                    o(w, {
                      modelValue: e(l).editComponent.search.bgColor,
                      "onUpdate:modelValue": t[23] || (t[23] = (a) => e(l).editComponent.search.bgColor = a),
                      "show-alpha": "",
                      predefine: e(l).predefineColors
                    }, null, 8, ["modelValue", "predefine"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                o(i, {
                  label: e(d)("carouselSearchBtnColor")
                }, {
                  default: n(() => [
                    o(w, {
                      modelValue: e(l).editComponent.search.btnColor,
                      "onUpdate:modelValue": t[24] || (t[24] = (a) => e(l).editComponent.search.btnColor = a),
                      "show-alpha": "",
                      predefine: e(l).predefineColors
                    }, null, 8, ["modelValue", "predefine"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                o(i, {
                  label: e(d)("carouselSearchBtnBgColor")
                }, {
                  default: n(() => [
                    o(w, {
                      modelValue: e(l).editComponent.search.btnBgColor,
                      "onUpdate:modelValue": t[25] || (t[25] = (a) => e(l).editComponent.search.btnBgColor = a),
                      "show-alpha": "",
                      predefine: e(l).predefineColors
                    }, null, 8, ["modelValue", "predefine"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                o(i, { label: "滚动后背景颜色" }, {
                  default: n(() => [
                    o(w, {
                      modelValue: e(l).editComponent.search.scrollBgColor,
                      "onUpdate:modelValue": t[26] || (t[26] = (a) => e(l).editComponent.search.scrollBgColor = a),
                      "show-alpha": "",
                      predefine: e(l).predefineColors
                    }, null, 8, ["modelValue", "predefine"])
                  ]),
                  _: 1
                })
              ]),
              _: 1
            })
          ]),
          m("div", rl, [
            m("h3", sl, p(e(d)("carouselSearchSwiperSet")), 1),
            o(_, {
              "label-width": "100px",
              class: "px-[10px]"
            }, {
              default: n(() => [
                o(i, {
                  label: e(d)("carouselSearchSwiperStyle"),
                  onChange: ie
                }, {
                  default: n(() => [
                    o(u, {
                      modelValue: e(l).editComponent.swiper.swiperStyle,
                      "onUpdate:modelValue": t[27] || (t[27] = (a) => e(l).editComponent.swiper.swiperStyle = a)
                    }, {
                      default: n(() => [
                        o(s, { label: "style-1" }, {
                          default: n(() => [
                            c(p(e(d)("carouselSearchSwiperIndicatorStyle1")), 1)
                          ]),
                          _: 1
                        }),
                        o(s, { label: "style-2" }, {
                          default: n(() => [
                            c(p(e(d)("carouselSearchSwiperIndicatorStyle2")), 1)
                          ]),
                          _: 1
                        }),
                        o(s, { label: "style-3" }, {
                          default: n(() => [
                            c(p(e(d)("carouselSearchSwiperIndicatorStyle3")), 1)
                          ]),
                          _: 1
                        })
                      ]),
                      _: 1
                    }, 8, ["modelValue"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                o(i, {
                  label: e(d)("topRounded")
                }, {
                  default: n(() => [
                    o(T, {
                      modelValue: e(l).editComponent.swiper.topRounded,
                      "onUpdate:modelValue": t[28] || (t[28] = (a) => e(l).editComponent.swiper.topRounded = a),
                      "show-input": "",
                      size: "small",
                      class: "ml-[10px] diy-nav-slider",
                      max: 50
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                o(i, {
                  label: e(d)("bottomRounded")
                }, {
                  default: n(() => [
                    o(T, {
                      modelValue: e(l).editComponent.swiper.bottomRounded,
                      "onUpdate:modelValue": t[29] || (t[29] = (a) => e(l).editComponent.swiper.bottomRounded = a),
                      "show-input": "",
                      size: "small",
                      class: "ml-[10px] diy-nav-slider",
                      max: 50
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                }, 8, ["label"])
              ]),
              _: 1
            })
          ]),
          m("div", pl, [
            m("h3", ml, p(e(d)("carouselSearchSwiperIndicatorSet")), 1),
            o(_, {
              "label-width": "100px",
              class: "px-[10px]"
            }, {
              default: n(() => [
                o(i, {
                  label: e(d)("carouselSearchSwiperIndicatorStyle")
                }, {
                  default: n(() => [
                    o(u, {
                      modelValue: e(l).editComponent.swiper.indicatorStyle,
                      "onUpdate:modelValue": t[30] || (t[30] = (a) => e(l).editComponent.swiper.indicatorStyle = a)
                    }, {
                      default: n(() => [
                        o(s, { label: "style-1" }, {
                          default: n(() => [
                            c(p(e(d)("carouselSearchSwiperIndicatorStyle1")), 1)
                          ]),
                          _: 1
                        }),
                        o(s, { label: "style-2" }, {
                          default: n(() => [
                            c(p(e(d)("carouselSearchSwiperIndicatorStyle2")), 1)
                          ]),
                          _: 1
                        }),
                        o(s, { label: "style-3" }, {
                          default: n(() => [
                            c(p(e(d)("carouselSearchSwiperIndicatorStyle3")), 1)
                          ]),
                          _: 1
                        })
                      ]),
                      _: 1
                    }, 8, ["modelValue"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                o(i, {
                  label: e(d)("carouselSearchSwiperIndicatorAlign")
                }, {
                  default: n(() => [
                    o(u, {
                      modelValue: e(l).editComponent.swiper.indicatorAlign,
                      "onUpdate:modelValue": t[31] || (t[31] = (a) => e(l).editComponent.swiper.indicatorAlign = a)
                    }, {
                      default: n(() => [
                        o(s, { label: "left" }, {
                          default: n(() => [
                            c(p(e(d)("alignLeft")), 1)
                          ]),
                          _: 1
                        }),
                        o(s, { label: "center" }, {
                          default: n(() => [
                            c(p(e(d)("alignCenter")), 1)
                          ]),
                          _: 1
                        }),
                        o(s, { label: "right" }, {
                          default: n(() => [
                            c(p(e(d)("alignRight")), 1)
                          ]),
                          _: 1
                        })
                      ]),
                      _: 1
                    }, 8, ["modelValue"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                o(i, {
                  label: e(d)("noColor")
                }, {
                  default: n(() => [
                    o(w, {
                      modelValue: e(l).editComponent.swiper.indicatorColor,
                      "onUpdate:modelValue": t[32] || (t[32] = (a) => e(l).editComponent.swiper.indicatorColor = a),
                      "show-alpha": "",
                      predefine: e(l).predefineColors
                    }, null, 8, ["modelValue", "predefine"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                o(i, {
                  label: e(d)("selectColor")
                }, {
                  default: n(() => [
                    o(w, {
                      modelValue: e(l).editComponent.swiper.indicatorActiveColor,
                      "onUpdate:modelValue": t[33] || (t[33] = (a) => e(l).editComponent.swiper.indicatorActiveColor = a),
                      "show-alpha": "",
                      predefine: e(l).predefineColors
                    }, null, 8, ["modelValue", "predefine"])
                  ]),
                  _: 1
                }, 8, ["label"])
              ]),
              _: 1
            })
          ])
        ], 512), [
          [U, e(l).editTab == "style"]
        ])
      ], 64);
    };
  }
}), kl = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: ul
}, Symbol.toStringTag, { value: "Module" }));
export {
  kl as _
};
