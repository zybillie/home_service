import { ElMessage as Ve, ElRadio as we, ElRadioGroup as ke, ElFormItem as Ue, ElSlider as Ee, ElForm as Le, ElIcon as Be, ElInput as Re, ElButton as Ie, ElTableColumn as Ae, ElImage as Te, ElDialog as Ne, ElCheckbox as Pe, ElSwitch as je, ElColorPicker as ze, ElLoadingDirective as De } from "element-plus/es";
import { S as Ge, _ as We, b as Me } from "./index-db456756.js";
import { defineComponent as $e, ref as E, reactive as H, onMounted as Fe, nextTick as j, resolveComponent as ie, openBlock as u, createElementBlock as g, Fragment as L, withDirectives as v, createElementVNode as s, toDisplayString as i, unref as e, createVNode as a, withCtx as n, createTextVNode as _, vShow as S, withModifiers as Oe, createBlock as y, renderList as M, createCommentVNode as h, normalizeStyle as qe, normalizeClass as $, renderSlot as He, pushScopeId as Je, popScopeId as Ke } from "vue";
import { _ as z } from "./category_default-e4e23a6b.js";
import { t as d } from "/admin/assets/shared/admin-lang.js";
import { img as J } from "/admin/assets/shared/core-shared.js";
import { u as Qe } from "./diy-33b3a7fd.js";
import { ElTable as Xe } from "element-plus";
import { g as Ye, d as Ze } from "./goods-6da654e1.js";
import el from "./goods-select-popup-82e18213.js";
import { r as ll } from "./range-8d7603e3.js";
import "./edit-many-goods-list.vue_vue_type_style_index_0_scoped_12ca3d7d_lang-4ed993c7.js";
import { _ as ol } from "./_plugin-vue_export-helper-dad06003.js";
const k = (D) => (Je("data-v-12ca3d7d"), D = D(), Ke(), D), tl = { class: "content-wrap" }, al = { class: "edit-attr-item-wrap" }, nl = { class: "mb-[10px]" }, dl = { class: "edit-attr-item-wrap" }, sl = { class: "mb-[10px]" }, il = { class: "edit-attr-item-wrap" }, rl = { class: "mb-[10px]" }, ml = { class: "edit-attr-item-wrap" }, ul = { class: "mb-[10px]" }, cl = ["onClick"], pl = { class: "text-sm text-gray-400 mb-[10px]" }, _l = { class: "flex items-center w-full" }, gl = ["onClick"], fl = { class: "text-[var(--el-color-primary)]" }, yl = /* @__PURE__ */ k(() => /* @__PURE__ */ s("span", { class: "iconfont iconxiangyoujiantou" }, null, -1)), hl = ["onClick"], bl = { class: "order-2" }, Cl = { class: "h-[30px]" }, xl = /* @__PURE__ */ k(() => /* @__PURE__ */ s("div", { class: "image-slot" }, [
  /* @__PURE__ */ s("img", {
    class: "w-[30px] h-[30px]",
    src: z
  })
], -1)), vl = { class: "flex items-center justify-end mt-[15px]" }, Sl = { class: "table w-[100%] mt-[15px]" }, Vl = /* @__PURE__ */ k(() => /* @__PURE__ */ s("div", { class: "w-[6%]" }, null, -1)), wl = /* @__PURE__ */ k(() => /* @__PURE__ */ s("div", { class: "w-[10%]" }, null, -1)), kl = { class: "w-[50%]" }, Ul = { class: "w-[34%] h-[30px] leading-[30px]" }, El = { class: "flex items-center border-solid border-[#e5e7eb] py-[10px] border-b-[1px]" }, Ll = ["onClick"], Bl = {
  key: 1,
  class: "w-[6%]"
}, Rl = { class: "w-[10%]" }, Il = { class: "ml-2 flex flex-col items-start w-[50%]" }, Al = ["title"], Tl = { class: "flex items-center cursor-pointer w-[34%]" }, Nl = { class: "min-w-[30px] h-[30px] flex items-center justify-center" }, Pl = /* @__PURE__ */ k(() => /* @__PURE__ */ s("div", { class: "image-slot" }, [
  /* @__PURE__ */ s("img", {
    class: "w-[30px] h-[30px]",
    src: z
  })
], -1)), jl = {
  key: 1,
  class: "w-[30px] h-[30px]",
  src: z,
  fit: "contain"
}, zl = /* @__PURE__ */ k(() => /* @__PURE__ */ s("div", { class: "w-[9%]" }, null, -1)), Dl = { class: "w-[7%]" }, Gl = { class: "ml-2 flex flex-col items-start w-[50%]" }, Wl = ["title"], Ml = { class: "flex items-center cursor-pointer w-[34%]" }, $l = { class: "min-w-[30px] h-[30px] flex items-center justify-center" }, Fl = /* @__PURE__ */ k(() => /* @__PURE__ */ s("div", { class: "image-slot" }, [
  /* @__PURE__ */ s("img", {
    class: "w-[30px] h-[30px]",
    src: z
  })
], -1)), Ol = {
  key: 1,
  class: "w-[30px] h-[30px]",
  src: z,
  fit: "contain"
}, ql = {
  key: 0,
  class: "h-[60px] flex items-center justify-center border-solid border-[#e5e7eb] py-[12px] border-b-[1px]"
}, Hl = { class: "flex items-center justify-end mt-[15px]" }, Jl = { class: "edit-attr-item-wrap mt-[20px]" }, Kl = { class: "mb-[10px]" }, Ql = { class: "flex" }, Xl = ["onClick"], Yl = ["onClick"], Zl = { class: "edit-attr-item-wrap" }, eo = { class: "mb-[10px]" }, lo = { class: "style-wrap" }, oo = { class: "edit-attr-item-wrap" }, to = { class: "mb-[10px]" }, ao = /* @__PURE__ */ k(() => /* @__PURE__ */ s("div", { class: "mr-[20px]" }, null, -1)), no = {
  key: 0,
  class: "edit-attr-item-wrap"
}, so = { class: "mb-[10px]" }, io = /* @__PURE__ */ $e({
  __name: "edit-many-goods-list",
  setup(D, { expose: re }) {
    const o = Qe();
    o.editComponent.ignore = ["componentBgUrl"], o.editComponent.verify = (m) => {
      const t = { code: !0, message: "" };
      if (o.value[m].source == "custom")
        o.value[m].list.forEach((r) => {
          if (r.source === "category") {
            if (r.goods_category == "")
              return t.code = !1, t.message = d("goodsCategoryPlaceholder"), t;
          } else
            r.source == "custom" && r.goods_ids.length == 0 && (t.code = !1, t.message = d("goodsPlaceholder"));
        });
      else if (o.value[m].source == "goods_category" && o.value[m].goods_category == "")
        return t.code = !1, t.message = d("goodsCategoryPlaceholder"), t;
      return t;
    }, o.editComponent.list.forEach((m) => {
      m.id || (m.id = o.generateRandom());
    });
    const B = E(!1), V = H({
      loading: !0,
      data: [],
      searchParam: {
        level: 1
      }
    }), K = E(), me = () => {
      V.loading = !0, Ze({
        ...V.searchParam
      }).then((m) => {
        V.loading = !1, V.data = m.data;
      }).catch(() => {
        V.loading = !1;
      });
    }, ue = () => {
      o.editComponent.goods_category = R.category_id, o.editComponent.goods_category_name = R.category_name, B.value = !1;
    }, ce = () => {
      B.value = !0, R && setTimeout(() => {
        K.value.setCurrentRow(R);
      }, 200);
    }, pe = H([
      {
        isShow: !0,
        type: "button",
        title: o.editComponent.btnStyle.text,
        value: "button"
      },
      {
        isShow: !0,
        type: "icon",
        title: "nc-icon-jiahaoV6xx",
        value: "nc-icon-jiahaoV6xx"
      },
      {
        isShow: !0,
        type: "icon",
        title: "nc-icon-gouwuche1",
        value: "nc-icon-gouwuche1"
      }
    ]);
    o.editComponent.btnStyle.style = "nc-icon-jiahaoV6xx";
    const Q = (m) => {
      o.editComponent.btnStyle.style = m.value;
    }, _e = () => {
      o.editComponent.goods_category = "", o.editComponent.goods_category_name = "";
    };
    let R = {};
    const ge = (m) => {
      R = m;
    }, I = E(!1), X = E(), b = H({
      loading: !0,
      data: []
    });
    Fe(() => {
      fe(), me(), j(() => {
        const m = Ge.create(X.value, {
          group: "item-wrap",
          animation: 200,
          onEnd: (t) => {
            const r = o.editComponent.list[t.oldIndex];
            o.editComponent.list.splice(t.oldIndex, 1), o.editComponent.list.splice(t.newIndex, 0, r), m.sort(
              ll(o.editComponent.list.length).map((x) => x.toString())
            );
          }
        });
      }), window.addEventListener("resize", F);
    });
    const fe = () => {
      b.loading = !0, Ye().then((m) => {
        b.loading = !1, b.data = m.data, b.data.forEach((t) => {
          t.isShow = !1, t.isSecondLevelIndeterminate = !1, t.secondLevelCheckAll = !1, t.child_list && t.child_list.length && t.child_list.forEach((r) => {
            r.threeLevelCheckAll = !1;
          });
        });
      }).catch(() => {
        b.loading = !1;
      });
    }, ye = () => {
      o.editComponent.list.push({
        id: o.generateRandom(),
        title: "分类",
        desc: "分类描述",
        source: "all",
        goods_category: "",
        goods_category_name: "请选择",
        goods_ids: [],
        imageUrl: ""
      });
    }, Y = E(0), G = E(null), F = () => {
      j(() => {
        G.value && (Y.value = G.value.offsetWidth - G.value.clientWidth);
      });
    };
    let f = 0;
    const C = E({}), he = (m) => {
      m.isShow = !m.isShow, j(() => F());
    }, be = () => {
      const m = C.value[f];
      if (!m || !m.category_id) {
        Ve({
          type: "warning",
          message: d("请选择分类")
        });
        return;
      }
      o.editComponent.list[f].goods_category = C.value[f].category_id, o.editComponent.list[f].goods_category_name = C.value[f].category_name, I.value = !1;
    }, Z = () => {
      b.data.forEach((m) => {
        m.secondLevelCheckAll = !1, m.child_list && m.child_list.forEach((t) => {
          t.threeLevelCheckAll = !1;
        });
      });
    }, Ce = (m) => {
      f = m, Z(), b.data.forEach((t) => {
        t.isShow = !1;
      }), C.value[f] || (C.value[f] = {}), j(() => {
        const t = o.editComponent.list[f];
        C.value[f] || (C.value[f] = {}, C.value[f].category_id = t.goods_category, C.value[f].category_name = t.goods_category_name), t && b.data.forEach((r) => {
          r.category_id === t.goods_category && (r.secondLevelCheckAll = !0, r.isShow = !0), r.child_list && r.child_list.forEach((x) => {
            x.category_id === t.goods_category && (x.threeLevelCheckAll = !0, r.isShow = !0);
          });
        });
      }), j(() => F()), I.value = !0;
    }, ee = (m, t, r) => {
      Z(), m ? r ? (t.threeLevelCheckAll = m, C.value[f] = t, r.isShow = !0) : (t.secondLevelCheckAll = m, C.value[f] = t, t.isShow = !0) : delete C.value[f];
    };
    return re({}), (m, t) => {
      const r = we, x = ke, c = Ue, A = Ee, w = Le, xe = ie("Close"), le = Be, ve = ie("ArrowRight"), W = Re, Se = We, oe = Me, T = Ie, te = Ae, O = Te, ae = Ne, ne = Pe, N = je, U = ze, de = De;
      return u(), g(L, null, [
        v(s("div", tl, [
          s("div", al, [
            s("h3", nl, i(e(d)("selectStyle")), 1),
            a(w, {
              "label-width": "80px",
              class: "px-[10px]"
            }, {
              default: n(() => [
                a(c, {
                  label: e(d)("styleLabel")
                }, {
                  default: n(() => [
                    a(x, {
                      modelValue: e(o).editComponent.headStyle,
                      "onUpdate:modelValue": t[0] || (t[0] = (l) => e(o).editComponent.headStyle = l)
                    }, {
                      default: n(() => [
                        a(r, { label: "style-1" }, {
                          default: n(() => [
                            _(i(e(d)("headStyle1")), 1)
                          ]),
                          _: 1
                        }),
                        a(r, { label: "style-2" }, {
                          default: n(() => [
                            _(i(e(d)("headStyle2")), 1)
                          ]),
                          _: 1
                        }),
                        a(r, { label: "style-3" }, {
                          default: n(() => [
                            _(i(e(d)("headStyle3")), 1)
                          ]),
                          _: 1
                        }),
                        a(r, { label: "style-4" }, {
                          default: n(() => [
                            _(i(e(d)("headStyle4")), 1)
                          ]),
                          _: 1
                        })
                      ]),
                      _: 1
                    }, 8, ["modelValue"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                v(a(c, {
                  label: e(d)("manyGoodsListAroundRadius")
                }, {
                  default: n(() => [
                    a(A, {
                      modelValue: e(o).editComponent.aroundRadius,
                      "onUpdate:modelValue": t[1] || (t[1] = (l) => e(o).editComponent.aroundRadius = l),
                      "show-input": "",
                      size: "small",
                      class: "ml-[10px] diy-nav-slider",
                      max: 50
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                }, 8, ["label"]), [
                  [S, e(o).editComponent.headStyle == "style-3"]
                ])
              ]),
              _: 1
            })
          ]),
          s("div", dl, [
            s("h3", sl, i(e(d)("goodsSet")), 1),
            a(w, {
              "label-width": "80px",
              class: "px-[10px]"
            }, {
              default: n(() => [
                a(c, {
                  label: e(d)("sortWay")
                }, {
                  default: n(() => [
                    a(x, {
                      modelValue: e(o).editComponent.sortWay,
                      "onUpdate:modelValue": t[2] || (t[2] = (l) => e(o).editComponent.sortWay = l)
                    }, {
                      default: n(() => [
                        a(r, { label: "default" }, {
                          default: n(() => [
                            _(i(e(d)("default")), 1)
                          ]),
                          _: 1
                        }),
                        a(r, { label: "sale_num" }, {
                          default: n(() => [
                            _(i(e(d)("sales")), 1)
                          ]),
                          _: 1
                        }),
                        a(r, { label: "price" }, {
                          default: n(() => [
                            _(i(e(d)("price")), 1)
                          ]),
                          _: 1
                        })
                      ]),
                      _: 1
                    }, 8, ["modelValue"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                a(c, {
                  label: e(d)("goodsNum")
                }, {
                  default: n(() => [
                    a(A, {
                      "show-input": "",
                      class: "diy-nav-slider",
                      modelValue: e(o).editComponent.num,
                      "onUpdate:modelValue": t[3] || (t[3] = (l) => e(o).editComponent.num = l),
                      min: 1,
                      max: "20",
                      size: "small"
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                }, 8, ["label"])
              ]),
              _: 1
            })
          ]),
          s("div", il, [
            s("h3", rl, i(e(d)("图片展示模式")), 1),
            a(w, {
              "label-width": "80px",
              class: "px-[10px]"
            }, {
              default: n(() => [
                a(c, {
                  label: e(d)("模式")
                }, {
                  default: n(() => [
                    a(x, {
                      modelValue: e(o).editComponent.mode,
                      "onUpdate:modelValue": t[4] || (t[4] = (l) => e(o).editComponent.mode = l)
                    }, {
                      default: n(() => [
                        a(r, { label: "aspectFill" }, {
                          default: n(() => [
                            _(i(e(d)("短边完整，长边裁剪")), 1)
                          ]),
                          _: 1
                        }),
                        a(r, { label: "aspectFit" }, {
                          default: n(() => [
                            _(i(e(d)("长边适配，等比缩放")), 1)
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
          s("div", ml, [
            s("h3", ul, i(e(d)("manyGoodsListCategorySet")), 1),
            a(w, {
              "label-width": "80px",
              class: "px-[10px]"
            }, {
              default: n(() => [
                a(c, {
                  label: e(d)("dataSources")
                }, {
                  default: n(() => [
                    a(x, {
                      modelValue: e(o).editComponent.source,
                      "onUpdate:modelValue": t[5] || (t[5] = (l) => e(o).editComponent.source = l)
                    }, {
                      default: n(() => [
                        a(r, { label: "custom" }, {
                          default: n(() => [
                            _(i(e(d)("manyGoodsListSourceDiy")), 1)
                          ]),
                          _: 1
                        }),
                        a(r, { label: "goods_category" }, {
                          default: n(() => [
                            _(i(e(d)("manyGoodsListSourceCategory")), 1)
                          ]),
                          _: 1
                        })
                      ]),
                      _: 1
                    }, 8, ["modelValue"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                v(a(c, {
                  label: e(d)("goodsCategoryTitle")
                }, {
                  default: n(() => [
                    a(W, {
                      modelValue: e(o).editComponent.goods_category_name,
                      "onUpdate:modelValue": t[6] || (t[6] = (l) => e(o).editComponent.goods_category_name = l),
                      modelModifiers: { trim: !0 },
                      placeholder: e(d)("selectCategory"),
                      readonly: "",
                      class: "select-diy-page-input",
                      onClick: t[7] || (t[7] = (l) => ce())
                    }, {
                      suffix: n(() => [
                        s("div", {
                          onClick: Oe(_e, ["stop"])
                        }, [
                          e(o).editComponent.goods_category_name ? (u(), y(le, { key: 0 }, {
                            default: n(() => [
                              a(xe)
                            ]),
                            _: 1
                          })) : (u(), y(le, { key: 1 }, {
                            default: n(() => [
                              a(ve)
                            ]),
                            _: 1
                          }))
                        ], 8, cl)
                      ]),
                      _: 1
                    }, 8, ["modelValue", "placeholder"])
                  ]),
                  _: 1
                }, 8, ["label"]), [
                  [S, e(o).editComponent.source == "goods_category"]
                ]),
                v(s("div", null, [
                  s("p", pl, i(e(d)("dragMouseAdjustOrder")), 1),
                  s("div", {
                    ref_key: "goodsBoxRef",
                    ref: X
                  }, [
                    (u(!0), g(L, null, M(e(o).editComponent.list, (l, P) => (u(), g("div", {
                      key: l.id,
                      class: "item-wrap p-[10px] pb-0 relative border border-dashed border-gray-300 mb-[16px]"
                    }, [
                      a(c, {
                        label: e(d)("manyGoodsListCategoryName")
                      }, {
                        default: n(() => [
                          a(W, {
                            modelValue: l.title,
                            "onUpdate:modelValue": (p) => l.title = p,
                            modelModifiers: { trim: !0 },
                            clearable: "",
                            maxlength: "4",
                            "show-word-limit": ""
                          }, null, 8, ["modelValue", "onUpdate:modelValue"])
                        ]),
                        _: 2
                      }, 1032, ["label"]),
                      v(a(c, {
                        label: e(d)("manyGoodsListSubTitle")
                      }, {
                        default: n(() => [
                          a(W, {
                            modelValue: l.desc,
                            "onUpdate:modelValue": (p) => l.desc = p,
                            modelModifiers: { trim: !0 },
                            clearable: "",
                            maxlength: "5",
                            "show-word-limit": ""
                          }, null, 8, ["modelValue", "onUpdate:modelValue"])
                        ]),
                        _: 2
                      }, 1032, ["label"]), [
                        [S, e(o).editComponent.headStyle == "style-1"]
                      ]),
                      a(c, {
                        label: e(d)("goodsSelectPopupSelectGoodsButton")
                      }, {
                        default: n(() => [
                          a(x, {
                            modelValue: l.source,
                            "onUpdate:modelValue": (p) => l.source = p
                          }, {
                            default: n(() => [
                              a(r, { label: "all" }, {
                                default: n(() => [
                                  _(i(e(d)("goodsSelectPopupAllGoods")), 1)
                                ]),
                                _: 1
                              }),
                              a(r, { label: "category" }, {
                                default: n(() => [
                                  _(i(e(d)("selectCategory")), 1)
                                ]),
                                _: 1
                              }),
                              a(r, { label: "custom" }, {
                                default: n(() => [
                                  _(i(e(d)("manualSelectionSources")), 1)
                                ]),
                                _: 1
                              })
                            ]),
                            _: 2
                          }, 1032, ["modelValue", "onUpdate:modelValue"])
                        ]),
                        _: 2
                      }, 1032, ["label"]),
                      l.source == "category" ? (u(), y(c, {
                        key: 0,
                        label: e(d)("selectCategory")
                      }, {
                        default: n(() => [
                          s("div", _l, [
                            s("div", {
                              class: "cursor-pointer ml-auto",
                              onClick: (p) => Ce(P)
                            }, [
                              s("span", fl, i(l.goods_category_name), 1),
                              yl
                            ], 8, gl)
                          ])
                        ]),
                        _: 2
                      }, 1032, ["label"])) : h("", !0),
                      l.source == "custom" ? (u(), y(c, {
                        key: 1,
                        label: e(d)("customGoods")
                      }, {
                        default: n(() => [
                          a(el, {
                            ref_for: !0,
                            ref: "goodsSelectPopupRef",
                            modelValue: l.goods_ids,
                            "onUpdate:modelValue": (p) => l.goods_ids = p,
                            min: 1,
                            max: 99
                          }, null, 8, ["modelValue", "onUpdate:modelValue"])
                        ]),
                        _: 2
                      }, 1032, ["label"])) : h("", !0),
                      v(a(c, {
                        label: e(d)("image")
                      }, {
                        default: n(() => [
                          a(Se, {
                            modelValue: l.imageUrl,
                            "onUpdate:modelValue": (p) => l.imageUrl = p,
                            limit: 1
                          }, null, 8, ["modelValue", "onUpdate:modelValue"])
                        ]),
                        _: 2
                      }, 1032, ["label"]), [
                        [S, e(o).editComponent.headStyle == "style-3"]
                      ]),
                      v(s("div", {
                        class: "del absolute cursor-pointer z-[2] top-[-8px] right-[-8px]",
                        onClick: (p) => e(o).editComponent.list.splice(P, 1)
                      }, [
                        a(oe, {
                          name: "element CircleCloseFilled",
                          color: "#bbb",
                          size: "20px"
                        })
                      ], 8, hl), [
                        [S, e(o).editComponent.list.length > 1]
                      ])
                    ]))), 128))
                  ], 512),
                  a(T, {
                    class: "w-full",
                    onClick: ye
                  }, {
                    default: n(() => [
                      _(i(e(d)("manyGoodsLisAddItem")), 1)
                    ]),
                    _: 1
                  })
                ], 512), [
                  [S, e(o).editComponent.source == "custom"]
                ])
              ]),
              _: 1
            }),
            a(ae, {
              modelValue: B.value,
              "onUpdate:modelValue": t[9] || (t[9] = (l) => B.value = l),
              title: e(d)("goodsCategoryTitle"),
              width: "750px",
              "destroy-on-close": !0,
              "close-on-click-modal": !1
            }, {
              default: n(() => [
                v((u(), y(e(Xe), {
                  data: V.data,
                  ref_key: "firstCategoryTableRef",
                  ref: K,
                  size: "large",
                  height: "450px",
                  onCurrentChange: ge,
                  "row-key": "category_id",
                  "highlight-current-row": ""
                }, {
                  empty: n(() => [
                    s("span", null, i(V.loading ? "" : e(d)("emptyData")), 1)
                  ]),
                  default: n(() => [
                    a(te, {
                      label: e(d)("categoryName"),
                      "min-width": "120"
                    }, {
                      default: n(({ row: l }) => [
                        s("span", bl, i(l.category_name), 1)
                      ]),
                      _: 1
                    }, 8, ["label"]),
                    a(te, {
                      label: e(d)("categoryImage"),
                      width: "170",
                      align: "left"
                    }, {
                      default: n(({ row: l }) => [
                        s("div", Cl, [
                          a(O, {
                            class: "w-[30px] h-[30px]",
                            src: e(J)(l.image),
                            fit: "contain"
                          }, {
                            error: n(() => [
                              xl
                            ]),
                            _: 2
                          }, 1032, ["src"])
                        ])
                      ]),
                      _: 1
                    }, 8, ["label"])
                  ]),
                  _: 1
                }, 8, ["data"])), [
                  [de, V.loading]
                ]),
                s("div", vl, [
                  a(T, {
                    type: "primary",
                    onClick: ue
                  }, {
                    default: n(() => [
                      _(i(e(d)("confirm")), 1)
                    ]),
                    _: 1
                  }),
                  a(T, {
                    onClick: t[8] || (t[8] = (l) => B.value = !1)
                  }, {
                    default: n(() => [
                      _(i(e(d)("cancel")), 1)
                    ]),
                    _: 1
                  })
                ])
              ]),
              _: 1
            }, 8, ["modelValue", "title"]),
            a(ae, {
              modelValue: I.value,
              "onUpdate:modelValue": t[11] || (t[11] = (l) => I.value = l),
              title: e(d)("goodsCategoryTitle"),
              width: "750px",
              "destroy-on-close": !0,
              "close-on-click-modal": !1
            }, {
              default: n(() => [
                v((u(), g("div", Sl, [
                  s("div", {
                    class: "table-head flex items-center bg-[#f5f7f9] py-[10px] text-[14px]",
                    style: qe({ paddingRight: Y.value + "px" })
                  }, [
                    Vl,
                    wl,
                    s("div", kl, i(e(d)("categoryName")), 1),
                    s("div", Ul, i(e(d)("categoryImage")), 1)
                  ], 4),
                  s("div", {
                    class: "table-body max-h-[500px] overflow-y-auto",
                    ref_key: "tableBodyRef",
                    ref: G
                  }, [
                    (u(!0), g(L, null, M(b.data, (l, P) => (u(), g("div", {
                      key: P,
                      class: "flex flex-col"
                    }, [
                      s("div", El, [
                        l.child_list && l.child_list.length ? (u(), g("div", {
                          key: 0,
                          class: $(["w-[6%] cursor-pointer text-center !text-[10px]", { "iconfont iconxiangyoujiantou": l.child_list.length, "arrow-show": l.isShow }]),
                          onClick: (p) => he(l)
                        }, null, 10, Ll)) : (u(), g("div", Bl)),
                        s("div", Rl, [
                          a(ne, {
                            modelValue: l.secondLevelCheckAll,
                            "onUpdate:modelValue": (p) => l.secondLevelCheckAll = p,
                            indeterminate: l.isSecondLevelIndeterminate,
                            onChange: (p) => ee(p, l)
                          }, null, 8, ["modelValue", "onUpdate:modelValue", "indeterminate", "onChange"])
                        ]),
                        s("div", Il, [
                          s("span", {
                            title: l.category_name,
                            class: "multi-hidden leading-[1.4] mr-5 text-[14px] text-[#666]"
                          }, i(l.category_name), 9, Al)
                        ]),
                        s("div", Tl, [
                          s("div", Nl, [
                            l.img ? (u(), y(O, {
                              key: 0,
                              class: "w-[30px] h-[30px]",
                              src: e(J)(l.img),
                              fit: "contain"
                            }, {
                              error: n(() => [
                                Pl
                              ]),
                              _: 2
                            }, 1032, ["src"])) : (u(), g("img", jl))
                          ])
                        ])
                      ]),
                      v(s("div", null, [
                        (u(!0), g(L, null, M(l.child_list, (p, se) => (u(), g("div", {
                          key: se,
                          class: $(["flex items-center py-[10px] border-solid border-b-[1px]", { hidden: !l.isShow, "border-[#e5e7eb]": se == l.child_list.length - 1 }])
                        }, [
                          zl,
                          s("div", Dl, [
                            a(ne, {
                              modelValue: p.threeLevelCheckAll,
                              "onUpdate:modelValue": (q) => p.threeLevelCheckAll = q,
                              onChange: (q) => ee(q, p, l)
                            }, null, 8, ["modelValue", "onUpdate:modelValue", "onChange"])
                          ]),
                          s("div", Gl, [
                            s("span", {
                              title: p.category_name,
                              class: "multi-hidden leading-[1.4] mr-5 text-[14px] text-[#666]"
                            }, i(p.category_name), 9, Wl)
                          ]),
                          s("div", Ml, [
                            s("div", $l, [
                              l.img ? (u(), y(O, {
                                key: 0,
                                class: "w-[30px] h-[30px]",
                                src: e(J)(l.img),
                                fit: "contain"
                              }, {
                                error: n(() => [
                                  Fl
                                ]),
                                _: 2
                              }, 1032, ["src"])) : (u(), g("img", Ol))
                            ])
                          ])
                        ], 2))), 128))
                      ], 512), [
                        [S, l.child_list && l.isShow]
                      ])
                    ]))), 128)),
                    !b.data.length && !b.loading ? (u(), g("div", ql, i(e(d)("emptyData")), 1)) : h("", !0)
                  ], 512)
                ])), [
                  [de, b.loading]
                ]),
                s("div", Hl, [
                  a(T, {
                    type: "primary",
                    onClick: be
                  }, {
                    default: n(() => [
                      _(i(e(d)("confirm")), 1)
                    ]),
                    _: 1
                  }),
                  a(T, {
                    onClick: t[10] || (t[10] = (l) => I.value = !1)
                  }, {
                    default: n(() => [
                      _(i(e(d)("cancel")), 1)
                    ]),
                    _: 1
                  })
                ])
              ]),
              _: 1
            }, 8, ["modelValue", "title"])
          ]),
          s("div", Jl, [
            s("h3", Kl, i(e(d)("goodsBuyBtn")), 1),
            a(w, {
              "label-width": "90px",
              class: "px-[10px]"
            }, {
              default: n(() => [
                a(c, {
                  label: e(d)("goodsBtnIsShow")
                }, {
                  default: n(() => [
                    a(N, {
                      modelValue: e(o).editComponent.btnStyle.control,
                      "onUpdate:modelValue": t[12] || (t[12] = (l) => e(o).editComponent.btnStyle.control = l)
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                e(o).editComponent.btnStyle.control ? (u(), y(c, {
                  key: 0,
                  label: e(d)("goodsCartIncident")
                }, {
                  default: n(() => [
                    a(x, {
                      modelValue: e(o).editComponent.btnStyle.cartEvent,
                      "onUpdate:modelValue": t[13] || (t[13] = (l) => e(o).editComponent.btnStyle.cartEvent = l)
                    }, {
                      default: n(() => [
                        a(r, { label: "detail" }, {
                          default: n(() => [
                            _(i(e(d)("goodsDetail")), 1)
                          ]),
                          _: 1
                        }),
                        a(r, { label: "cart" }, {
                          default: n(() => [
                            _(i(e(d)("goodsAddCart")), 1)
                          ]),
                          _: 1
                        })
                      ]),
                      _: 1
                    }, 8, ["modelValue"])
                  ]),
                  _: 1
                }, 8, ["label"])) : h("", !0),
                e(o).editComponent.btnStyle.control ? (u(), y(c, {
                  key: 1,
                  label: e(d)("goodsBtnStyle"),
                  class: "!items-center"
                }, {
                  default: n(() => [
                    s("div", Ql, [
                      (u(!0), g(L, null, M(pe, (l, P) => (u(), g(L, null, [
                        l.isShow == !0 ? (u(), g("div", {
                          key: 0,
                          class: $(["cursor-pointer flex items-center justify-center border-[1px] border-solid border-transparent rounded-[6px] py-[5px] px-[8px] mr-[10px]", { "!border-[var(--el-color-primary)]": e(o).editComponent.btnStyle.style == l.value }])
                        }, [
                          l.type == "icon" ? (u(), g("div", {
                            key: 0,
                            class: $(["nc-iconfont !text-[25px] text-[var(--el-color-primary)]", l.title]),
                            onClick: (p) => Q(l)
                          }, null, 10, Xl)) : h("", !0),
                          l.type == "button" ? (u(), g("div", {
                            key: 1,
                            class: "leading-[1] text-[12px] px-[10px] py-[8px] text-[#fff] rounded-[20px] bg-[var(--el-color-primary)]",
                            onClick: (p) => Q(l)
                          }, i(l.title), 9, Yl)) : h("", !0)
                        ], 2)) : h("", !0)
                      ], 64))), 256))
                    ])
                  ]),
                  _: 1
                }, 8, ["label"])) : h("", !0),
                e(o).editComponent.btnStyle.control && e(o).editComponent.btnStyle.style == "button" ? (u(), y(c, {
                  key: 2,
                  label: e(d)("goodsBtnText")
                }, {
                  default: n(() => [
                    a(W, {
                      modelValue: e(o).editComponent.btnStyle.text,
                      "onUpdate:modelValue": t[14] || (t[14] = (l) => e(o).editComponent.btnStyle.text = l),
                      modelModifiers: { trim: !0 },
                      placeholder: e(d)("goodsBtnTextPlaceholder"),
                      clearable: "",
                      maxlength: "4",
                      "show-word-limit": ""
                    }, null, 8, ["modelValue", "placeholder"])
                  ]),
                  _: 1
                }, 8, ["label"])) : h("", !0)
              ]),
              _: 1
            })
          ]),
          s("div", Zl, [
            s("h3", eo, i(e(d)("goodsShowContent")), 1),
            a(w, {
              "label-width": "90px",
              class: "px-[10px]"
            }, {
              default: n(() => [
                e(o).editComponent.goodsNameStyle.isShow ? (u(), y(c, {
                  key: 0,
                  label: e(d)("goodsSelectPopupGoodsName")
                }, {
                  default: n(() => [
                    a(N, {
                      modelValue: e(o).editComponent.goodsNameStyle.control,
                      "onUpdate:modelValue": t[15] || (t[15] = (l) => e(o).editComponent.goodsNameStyle.control = l)
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                }, 8, ["label"])) : h("", !0),
                e(o).editComponent.priceStyle.isShow ? (u(), y(c, {
                  key: 1,
                  label: e(d)("goodsPriceColor")
                }, {
                  default: n(() => [
                    a(N, {
                      modelValue: e(o).editComponent.priceStyle.control,
                      "onUpdate:modelValue": t[16] || (t[16] = (l) => e(o).editComponent.priceStyle.control = l)
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                }, 8, ["label"])) : h("", !0),
                e(o).editComponent.saleStyle.isShow ? (u(), y(c, {
                  key: 2,
                  label: e(d)("goodsSaleNum")
                }, {
                  default: n(() => [
                    a(N, {
                      modelValue: e(o).editComponent.saleStyle.control,
                      "onUpdate:modelValue": t[17] || (t[17] = (l) => e(o).editComponent.saleStyle.control = l)
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                }, 8, ["label"])) : h("", !0),
                e(o).editComponent.labelStyle.isShow ? (u(), y(c, {
                  key: 3,
                  label: e(d)("goodsLabel")
                }, {
                  default: n(() => [
                    a(N, {
                      modelValue: e(o).editComponent.labelStyle.control,
                      "onUpdate:modelValue": t[18] || (t[18] = (l) => e(o).editComponent.labelStyle.control = l)
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                }, 8, ["label"])) : h("", !0)
              ]),
              _: 1
            })
          ])
        ], 512), [
          [S, e(o).editTab == "content"]
        ]),
        v(s("div", lo, [
          s("div", oo, [
            s("h3", to, i(e(d)("goodsStyle")), 1),
            a(w, {
              "label-width": "80px",
              class: "px-[10px]"
            }, {
              default: n(() => [
                a(c, {
                  label: e(d)("goodsBgColor")
                }, {
                  default: n(() => [
                    a(U, {
                      modelValue: e(o).editComponent.elementBgColor,
                      "onUpdate:modelValue": t[19] || (t[19] = (l) => e(o).editComponent.elementBgColor = l),
                      "show-alpha": "",
                      predefine: e(o).predefineColors
                    }, null, 8, ["modelValue", "predefine"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                a(c, {
                  label: e(d)("goodsNameColor")
                }, {
                  default: n(() => [
                    a(U, {
                      modelValue: e(o).editComponent.goodsNameStyle.color,
                      "onUpdate:modelValue": t[20] || (t[20] = (l) => e(o).editComponent.goodsNameStyle.color = l),
                      "show-alpha": "",
                      predefine: e(o).predefineColors
                    }, null, 8, ["modelValue", "predefine"]),
                    ao,
                    a(x, {
                      modelValue: e(o).editComponent.goodsNameStyle.fontWeight,
                      "onUpdate:modelValue": t[21] || (t[21] = (l) => e(o).editComponent.goodsNameStyle.fontWeight = l)
                    }, {
                      default: n(() => [
                        a(r, { label: "normal" }, {
                          default: n(() => [
                            _(i(e(d)("fontWeightNormal")), 1)
                          ]),
                          _: 1
                        }),
                        a(r, { label: "bold" }, {
                          default: n(() => [
                            _(i(e(d)("fontWeightBold")), 1)
                          ]),
                          _: 1
                        })
                      ]),
                      _: 1
                    }, 8, ["modelValue"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                a(c, {
                  label: e(d)("imageRounded")
                }, {
                  default: n(() => [
                    a(A, {
                      modelValue: e(o).editComponent.imgElementRounded,
                      "onUpdate:modelValue": t[22] || (t[22] = (l) => e(o).editComponent.imgElementRounded = l),
                      "show-input": "",
                      size: "small",
                      class: "ml-[10px] diy-nav-slider",
                      max: 50
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                a(c, {
                  label: e(d)("goodsPriceColor")
                }, {
                  default: n(() => [
                    a(U, {
                      modelValue: e(o).editComponent.priceStyle.color,
                      "onUpdate:modelValue": t[23] || (t[23] = (l) => e(o).editComponent.priceStyle.color = l),
                      "show-alpha": "",
                      predefine: e(o).predefineColors
                    }, null, 8, ["modelValue", "predefine"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                a(c, {
                  label: e(d)("goodsSaleColor")
                }, {
                  default: n(() => [
                    a(U, {
                      modelValue: e(o).editComponent.saleStyle.color,
                      "onUpdate:modelValue": t[24] || (t[24] = (l) => e(o).editComponent.saleStyle.color = l),
                      "show-alpha": "",
                      predefine: e(o).predefineColors
                    }, null, 8, ["modelValue", "predefine"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                a(c, {
                  label: e(d)("topRounded")
                }, {
                  default: n(() => [
                    a(A, {
                      modelValue: e(o).editComponent.topElementRounded,
                      "onUpdate:modelValue": t[25] || (t[25] = (l) => e(o).editComponent.topElementRounded = l),
                      "show-input": "",
                      size: "small",
                      class: "ml-[10px] diy-nav-slider",
                      max: 50
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                a(c, {
                  label: e(d)("bottomRounded")
                }, {
                  default: n(() => [
                    a(A, {
                      modelValue: e(o).editComponent.bottomElementRounded,
                      "onUpdate:modelValue": t[26] || (t[26] = (l) => e(o).editComponent.bottomElementRounded = l),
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
          e(o).editComponent.btnStyle.control ? (u(), g("div", no, [
            s("h3", so, i(e(d)("goodsBuyBtn")), 1),
            a(w, {
              "label-width": "80px",
              class: "px-[10px]"
            }, {
              default: n(() => [
                a(c, {
                  label: e(d)("goodsTextColor")
                }, {
                  default: n(() => [
                    a(U, {
                      modelValue: e(o).editComponent.btnStyle.textColor,
                      "onUpdate:modelValue": t[27] || (t[27] = (l) => e(o).editComponent.btnStyle.textColor = l),
                      "show-alpha": "",
                      predefine: e(o).predefineColors
                    }, null, 8, ["modelValue", "predefine"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                a(c, {
                  label: e(d)("listFrameColor")
                }, {
                  default: n(() => [
                    a(U, {
                      modelValue: e(o).editComponent.btnStyle.startBgColor,
                      "onUpdate:modelValue": t[28] || (t[28] = (l) => e(o).editComponent.btnStyle.startBgColor = l),
                      "show-alpha": "",
                      predefine: e(o).predefineColors
                    }, null, 8, ["modelValue", "predefine"]),
                    a(oe, {
                      name: "iconfont iconmap-connect",
                      size: "20px",
                      class: "block !text-gray-400 mx-[5px]"
                    }),
                    a(U, {
                      modelValue: e(o).editComponent.btnStyle.endBgColor,
                      "onUpdate:modelValue": t[29] || (t[29] = (l) => e(o).editComponent.btnStyle.endBgColor = l),
                      "show-alpha": "",
                      predefine: e(o).predefineColors
                    }, null, 8, ["modelValue", "predefine"])
                  ]),
                  _: 1
                }, 8, ["label"])
              ]),
              _: 1
            })
          ])) : h("", !0),
          He(m.$slots, "style", {}, void 0, !0)
        ], 512), [
          [S, e(o).editTab == "style"]
        ])
      ], 64);
    };
  }
}), ro = /* @__PURE__ */ ol(io, [["__scopeId", "data-v-12ca3d7d"]]), So = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: ro
}, Symbol.toStringTag, { value: "Module" }));
export {
  So as _
};
