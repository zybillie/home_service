import { ElButton as te, ElOption as le, ElSelect as ae, ElFormItem as se, ElInput as ne, ElCascader as de, ElForm as ie, ElTableColumn as ce, ElImage as pe, ElTag as re, ElTable as ue, ElPagination as ge, ElDialog as me, ElLoadingDirective as _e } from "element-plus/es";
import { defineComponent as fe, computed as $, ref as V, reactive as G, openBlock as k, createElementBlock as I, createElementVNode as d, renderSlot as he, createVNode as s, withCtx as i, createTextVNode as h, toDisplayString as u, unref as n, withDirectives as C, vShow as w, createBlock as N, nextTick as ve, pushScopeId as ye, popScopeId as Se } from "vue";
import { _ as B } from "./goods_default-68541be4.js";
import { t as l } from "/admin/assets/shared/admin-lang.js";
import { img as xe } from "/admin/assets/shared/core-shared.js";
import { ElMessage as z } from "element-plus";
import { g as Pe } from "./category-53567ab2.js";
import { g as be } from "./goods-561333b5.js";
import { c as ke } from "./cloneDeep-506ebb89.js";
import { _ as Ce } from "./_plugin-vue_export-helper-dad06003.js";
import "/admin/assets/shared/core-shared.js";
const Ee = (x) => (ye("data-v-dcacc2b3"), x = x(), Se(), x), Ve = { class: "inline-block ml-[10px] text-[14px]" }, Ge = { class: "text-primary mx-[2px]" }, we = { class: "flex items-center cursor-pointer" }, Te = { class: "min-w-[60px] h-[60px] flex items-center justify-center" }, De = /* @__PURE__ */ Ee(() => /* @__PURE__ */ d("div", { class: "image-slot" }, [
  /* @__PURE__ */ d("img", {
    class: "w-[60px] h-[60px]",
    src: B
  })
], -1)), $e = {
  key: 1,
  class: "w-[70px] h-[60px]",
  src: B,
  fit: "contain"
}, Ie = { class: "ml-2" }, Ne = ["title"], ze = { class: "mt-[16px] flex" }, Be = { class: "flex items-center flex-1" }, Fe = { class: "mr-[10px]" }, Re = { class: "text-primary mx-[2px]" }, Ue = { class: "dialog-footer" }, Le = /* @__PURE__ */ fe({
  __name: "goods-select-popup",
  props: {
    modelValue: {
      type: String,
      default: ""
    },
    max: {
      type: Number,
      default: 0
    },
    min: {
      type: Number,
      default: 0
    }
  },
  emits: ["update:modelValue"],
  setup(x, { expose: F, emit: R }) {
    const m = x, U = R, g = $({
      get() {
        return m.modelValue;
      },
      set(t) {
        U("update:modelValue", t);
      }
    }), v = V(!1), r = G({}), _ = $(() => Object.keys(r).length), o = G({
      page: 1,
      limit: 10,
      total: 0,
      loading: !0,
      data: [],
      searchParam: {
        goods_name: "",
        goods_category: "",
        select_type: "all",
        goods_ids: "",
        verify_goods_ids: ""
      }
    }), T = V(), L = (t) => {
      y();
    }, E = G([]);
    (() => {
      Pe().then((t) => {
        const e = t.data;
        if (e) {
          const p = [];
          e.forEach((c) => {
            const S = [];
            c.children && c.children.forEach((f) => {
              S.push({
                value: f.category_id,
                label: f.category_name
              });
            }), p.push({
              value: c.category_id,
              label: c.category_name,
              children: S
            });
          }), E.splice(0, E.length, ...p);
        }
      });
    })();
    const P = V(), A = (t, e) => {
      let p = !1;
      for (let c = 0; c < t.length; c++)
        if (t[c].goods_id == e.goods_id) {
          p = !0;
          break;
        }
      p ? r["goods_" + e.goods_id] = e : delete r["goods_" + e.goods_id];
    }, O = (t) => {
      t.length ? t.forEach((e) => {
        r["goods_" + e.goods_id] = e;
      }) : o.data.forEach((e) => {
        delete r["goods_" + e.goods_id];
      });
    }, y = (t = 1, e = null) => {
      o.loading = !0, o.page = t;
      const p = ke(o.searchParam);
      if (p.select_type == "selected") {
        const c = [];
        for (let S in r)
          c.push(parseInt(S.replace("goods_", "")));
        p.goods_ids = c;
      } else
        p.goods_ids = "";
      be({
        page: o.page,
        limit: o.limit,
        ...p
      }).then((c) => {
        o.loading = !1, o.data = c.data.data, o.total = c.data.total, e && e(c.data.verify_goods_ids), D();
      }).catch(() => {
        o.loading = !1;
      });
    }, D = () => {
      ve(() => {
        if (P.value)
          for (let t = 0; t < o.data.length; t++)
            P.value.toggleRowSelection(o.data[t], !1), r["goods_" + o.data[t].goods_id] && P.value.toggleRowSelection(o.data[t], !0);
      });
    }, j = (t) => {
      t && (t.resetFields(), y());
    }, M = () => {
      for (let t in r)
        delete r[t];
      o.searchParam.verify_goods_ids = g.value, y(1, (t) => {
        if (g.value) {
          g.value.splice(0, g.value.length, ...t), g.value.forEach((e) => {
            r["goods_" + e] || (r["goods_" + e] = {});
          });
          for (let e = 0; e < o.data.length; e++)
            g.value.indexOf(o.data[e].goods_id) != -1 && (r["goods_" + o.data[e].goods_id] = o.data[e]);
        }
      }), v.value = !0;
    }, q = () => {
      for (let t in r)
        delete r[t];
      D();
    }, H = () => {
      if (m.min && _.value < m.min) {
        z({
          type: "warning",
          message: `${l("goodsSelectPopupGoodsMinTip")}${m.min}${l("goodsSelectPopupPiece")}`
        });
        return;
      }
      if (m.max && m.max > 0 && _.value && _.value > m.max) {
        z({
          type: "warning",
          message: `${l("goodsSelectPopupGoodsMaxTip")}${m.max}${l("goodsSelectPopupPiece")}`
        });
        return;
      }
      let t = [];
      for (let e in r)
        t.push(parseInt(e.replace("goods_", "")));
      g.value.splice(0, g.value.length, ...t), v.value = !1;
    };
    return F({
      showDialog: v,
      selectGoods: r,
      selectGoodsNum: _
    }), (t, e) => {
      const p = te, c = le, S = ae, f = se, J = ne, K = de, Q = ie, b = ce, W = pe, X = re, Y = ue, Z = ge, ee = me, oe = _e;
      return k(), I("div", null, [
        d("div", { onClick: M }, [
          he(t.$slots, "default", {}, () => [
            s(p, null, {
              default: i(() => [
                h(u(n(l)("goodsSelectPopupSelectGoodsButton")), 1)
              ]),
              _: 1
            }),
            C(d("div", Ve, [
              d("span", null, u(n(l)("goodsSelectPopupSelect")), 1),
              d("span", Ge, u(g.value.length), 1),
              d("span", null, u(n(l)("goodsSelectPopupPiece")), 1)
            ], 512), [
              [w, g.value.length]
            ])
          ], !0)
        ]),
        s(ee, {
          modelValue: v.value,
          "onUpdate:modelValue": e[9] || (e[9] = (a) => v.value = a),
          title: n(l)("goodsSelectPopupSelectGoodsDialog"),
          width: "1000px",
          "destroy-on-close": !0,
          "close-on-click-modal": !1
        }, {
          footer: i(() => [
            d("span", Ue, [
              s(p, {
                onClick: e[8] || (e[8] = (a) => v.value = !1)
              }, {
                default: i(() => [
                  h(u(n(l)("cancel")), 1)
                ]),
                _: 1
              }),
              s(p, {
                type: "primary",
                onClick: H
              }, {
                default: i(() => [
                  h(u(n(l)("confirm")), 1)
                ]),
                _: 1
              })
            ])
          ]),
          default: i(() => [
            s(Q, {
              inline: !0,
              model: o.searchParam,
              ref_key: "searchFormRef",
              ref: T
            }, {
              default: i(() => [
                s(f, {
                  prop: "select_type",
                  class: "form-item-wrap"
                }, {
                  default: i(() => [
                    s(S, {
                      modelValue: o.searchParam.select_type,
                      "onUpdate:modelValue": e[0] || (e[0] = (a) => o.searchParam.select_type = a),
                      onChange: L
                    }, {
                      default: i(() => [
                        s(c, {
                          label: n(l)("goodsSelectPopupAllGoods"),
                          value: "all"
                        }, null, 8, ["label"]),
                        s(c, {
                          label: n(l)("goodsSelectPopupSelectedGoods"),
                          value: "selected"
                        }, null, 8, ["label"])
                      ]),
                      _: 1
                    }, 8, ["modelValue"])
                  ]),
                  _: 1
                }),
                s(f, {
                  label: n(l)("goodsSelectPopupGoodsName"),
                  prop: "goods_name",
                  class: "form-item-wrap"
                }, {
                  default: i(() => [
                    s(J, {
                      modelValue: o.searchParam.goods_name,
                      "onUpdate:modelValue": e[1] || (e[1] = (a) => o.searchParam.goods_name = a),
                      placeholder: n(l)("goodsSelectPopupGoodsNamePlaceholder"),
                      maxlength: "60"
                    }, null, 8, ["modelValue", "placeholder"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                s(f, {
                  label: n(l)("goodsSelectPopupGoodsCategory"),
                  prop: "goods_category",
                  class: "form-item-wrap"
                }, {
                  default: i(() => [
                    s(K, {
                      modelValue: o.searchParam.goods_category,
                      "onUpdate:modelValue": e[2] || (e[2] = (a) => o.searchParam.goods_category = a),
                      props: { value: "value", label: "label", emitPath: !1 },
                      options: E,
                      placeholder: n(l)("goodsSelectPopupGoodsCategoryPlaceholder"),
                      clearable: ""
                    }, null, 8, ["modelValue", "options", "placeholder"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                s(f, { class: "form-item-wrap" }, {
                  default: i(() => [
                    s(p, {
                      type: "primary",
                      onClick: e[3] || (e[3] = (a) => y())
                    }, {
                      default: i(() => [
                        h(u(n(l)("search")), 1)
                      ]),
                      _: 1
                    }),
                    s(p, {
                      onClick: e[4] || (e[4] = (a) => j(T.value))
                    }, {
                      default: i(() => [
                        h(u(n(l)("reset")), 1)
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                })
              ]),
              _: 1
            }, 8, ["model"]),
            C((k(), N(Y, {
              data: o.data,
              size: "large",
              ref_key: "goodsListTableRef",
              ref: P,
              "max-height": "400",
              onSelect: A,
              onSelectAll: O
            }, {
              empty: i(() => [
                d("span", null, u(o.loading ? "" : n(l)("emptyData")), 1)
              ]),
              default: i(() => [
                s(b, {
                  type: "selection",
                  width: "55"
                }),
                s(b, {
                  prop: "goods_id",
                  label: n(l)("goodsSelectPopupGoodsInfo"),
                  "min-width": "300"
                }, {
                  default: i(({ row: a }) => [
                    d("div", we, [
                      d("div", Te, [
                        a.goods_cover ? (k(), N(W, {
                          key: 0,
                          class: "w-[60px] h-[60px]",
                          src: n(xe)(a.goods_cover),
                          fit: "contain"
                        }, {
                          error: i(() => [
                            De
                          ]),
                          _: 2
                        }, 1032, ["src"])) : (k(), I("img", $e))
                      ]),
                      d("div", Ie, [
                        d("span", {
                          title: a.goods_name,
                          class: "multi-hidden"
                        }, u(a.goods_name), 9, Ne),
                        d("div", null, [
                          s(X, null, {
                            default: i(() => [
                              h(u(a.buy_type_name), 1)
                            ]),
                            _: 2
                          }, 1024)
                        ])
                      ])
                    ])
                  ]),
                  _: 1
                }, 8, ["label"]),
                s(b, {
                  prop: "price",
                  label: n(l)("goodsSelectPopupPrice"),
                  "min-width": "300",
                  align: "center"
                }, {
                  default: i(({ row: a }) => [
                    d("div", null, "￥" + u(a.price), 1)
                  ]),
                  _: 1
                }, 8, ["label"]),
                s(b, {
                  prop: "sale_num",
                  label: n(l)("goodsSelectPopupStock"),
                  "min-width": "220",
                  align: "center"
                }, null, 8, ["label"])
              ]),
              _: 1
            }, 8, ["data"])), [
              [oe, o.loading]
            ]),
            d("div", ze, [
              d("div", Be, [
                C(d("div", Fe, [
                  d("span", null, u(n(l)("goodsSelectPopupBeforeTip")), 1),
                  d("span", Re, u(_.value), 1),
                  d("span", null, u(n(l)("goodsSelectPopupAfterTip")), 1)
                ], 512), [
                  [w, _.value]
                ]),
                C(s(p, {
                  type: "primary",
                  link: "",
                  onClick: q
                }, {
                  default: i(() => [
                    h(u(n(l)("goodsSelectPopupClearGoods")), 1)
                  ]),
                  _: 1
                }, 512), [
                  [w, _.value]
                ])
              ]),
              s(Z, {
                "current-page": o.page,
                "onUpdate:currentPage": e[5] || (e[5] = (a) => o.page = a),
                "page-size": o.limit,
                "onUpdate:pageSize": e[6] || (e[6] = (a) => o.limit = a),
                layout: "total, sizes, prev, pager, next, jumper",
                total: o.total,
                onSizeChange: e[7] || (e[7] = (a) => y()),
                onCurrentChange: y
              }, null, 8, ["current-page", "page-size", "total"])
            ])
          ]),
          _: 1
        }, 8, ["modelValue", "title"])
      ]);
    };
  }
});
const Ze = /* @__PURE__ */ Ce(Le, [["__scopeId", "data-v-dcacc2b3"]]);
export {
  Ze as default
};
