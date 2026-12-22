import { ElButton as oe, ElInput as ae, ElFormItem as se, ElCascader as ne, ElForm as ie, ElTableColumn as de, ElImage as re, ElTable as ce, ElPagination as pe, ElDialog as me, ElLoadingDirective as ue } from "element-plus/es";
import { defineComponent as _e, computed as F, ref as P, reactive as S, openBlock as x, createElementBlock as C, createElementVNode as n, renderSlot as ge, createVNode as i, withCtx as d, createTextVNode as _, toDisplayString as r, unref as s, withDirectives as w, vShow as D, createBlock as z, Fragment as fe, renderList as he, nextTick as ve, pushScopeId as xe, popScopeId as ye } from "vue";
import { _ as L } from "./goods_default-73d50e43.js";
import { t as a } from "/admin/assets/shared/admin-lang.js";
import { img as be } from "/admin/assets/shared/core-shared.js";
import { ElMessage as R } from "element-plus";
import { b as ke } from "./goods-ed63c8f8.js";
import { g as Se } from "./active-3507f128.js";
import { c as Ce } from "./cloneDeep-547a7b8b.js";
import "./goods-diy-select-popup.vue_vue_type_style_index_0_scoped_6ca83da1_lang-4ed993c7.js";
import { _ as we } from "./_plugin-vue_export-helper-dad06003.js";
import "/admin/assets/shared/core-shared.js";
import "./isArrayLike-62604998.js";
const Ee = (y) => (xe("data-v-6ca83da1"), y = y(), ye(), y), Ve = { class: "inline-block ml-[10px] text-[14px]" }, Pe = { class: "text-primary mx-[2px]" }, De = { class: "flex items-center cursor-pointer pr-[15px]" }, $e = { class: "min-w-[60px] h-[60px] flex items-center justify-center" }, Ie = /* @__PURE__ */ Ee(() => /* @__PURE__ */ n("div", { class: "image-slot" }, [
  /* @__PURE__ */ n("img", {
    class: "w-[60px] h-[60px]",
    src: L
  })
], -1)), Te = {
  key: 1,
  class: "w-[60px] h-[60px]",
  src: L,
  fit: "contain"
}, Ne = { class: "ml-2 flex flex-col items-start" }, Ge = ["title"], Fe = { class: "text-primary text-[12px]" }, ze = { class: "flex flex-wrap gap-[10px]" }, Re = ["title"], Le = { class: "mt-[16px] flex" }, Ue = { class: "flex items-center flex-1" }, je = { class: "mr-[10px]" }, Be = { class: "text-primary mx-[2px]" }, Ae = { class: "dialog-footer" }, Oe = /* @__PURE__ */ _e({
  __name: "goods-diy-select-popup",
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
  emits: ["update:modelValue", "goodsSelect"],
  setup(y, { expose: U, emit: j }) {
    const g = y, $ = j, u = F({
      get() {
        return g.modelValue;
      },
      set(t) {
        $("update:modelValue", t);
      }
    }), h = P(!1), c = S({}), f = F(() => Object.keys(c).length), l = S({
      page: 1,
      limit: 10,
      total: 0,
      loading: !0,
      data: [],
      searchParam: {
        goods_name: "",
        verify_goods_ids: "",
        seckill_id: ""
        // time_id: ''
      }
    }), B = (t) => t.start_time_format + " - " + t.end_time_format, I = P(), k = P(), A = (t, e) => {
      let p = !1;
      for (let m = 0; m < t.length; m++)
        if (t[m].goods_id == e.goods_id) {
          p = !0;
          break;
        }
      p ? c["goods_" + e.goods_id] = e : delete c["goods_" + e.goods_id];
    }, O = (t) => {
      t.length ? t.forEach((e) => {
        c["goods_" + e.goods_id] = e;
      }) : l.data.forEach((e) => {
        delete c["goods_" + e.goods_id];
      });
    }, E = S([]);
    (() => {
      Se().then((t) => {
        const e = t.data;
        if (e) {
          const p = [];
          e.forEach((m) => {
            p.push({
              value: m.id,
              label: m.seckill_name
              // children
            });
          }), E.splice(0, E.length, ...p);
        }
      });
    })();
    const T = S([]), M = (t) => {
      l.searchParam.seckill_id = t[0];
    }, b = (t = 1, e = null) => {
      l.loading = !0, l.page = t;
      const p = Ce(l.searchParam);
      ke({
        page: l.page,
        limit: l.limit,
        ...p
      }).then((m) => {
        l.loading = !1, l.data = m.data.data, l.total = m.data.total, e && e(m.data.verify_goods_ids), N();
      }).catch(() => {
        l.loading = !1;
      });
    }, N = () => {
      ve(() => {
        if (k.value)
          for (let t = 0; t < l.data.length; t++)
            k.value.toggleRowSelection(l.data[t], !1), c["goods_" + l.data[t].goods_id] && k.value.toggleRowSelection(l.data[t], !0);
      });
    }, q = (t) => {
      t && (t.resetFields(), b());
    }, H = () => {
      l.searchParam.verify_goods_ids = u.value, b(1, (t) => {
        if (u.value) {
          u.value.splice(0, u.value.length, ...t);
          for (let e in c) {
            const p = e.replace("goods_", "");
            u.value.includes(Number(p)) || delete c[e];
          }
          u.value.forEach((e) => {
            c["goods_" + e] || (c["goods_" + e] = {});
          });
          for (let e = 0; e < l.data.length; e++)
            u.value.indexOf(l.data[e].goods_id) != -1 && (c["goods_" + l.data[e].goods_id] = l.data[e]);
        }
      }), h.value = !0;
    }, J = () => {
      for (let t in c)
        delete c[t];
      N();
    }, K = () => {
      if (g.min && f.value < g.min) {
        R({
          type: "warning",
          message: `${a("所选商品数量不能少于")}${g.min}${a("个")}`
        });
        return;
      }
      if (g.max && g.max > 0 && f.value && f.value > g.max) {
        R({
          type: "warning",
          message: `${a("所选商品数量不能超过")}${g.max}${a("个")}`
        });
        return;
      }
      let t = [];
      for (let e in c)
        t.push(parseInt(e.replace("goods_", "")));
      u.value.splice(0, u.value.length, ...t), $("goodsSelect", c), h.value = !1;
    };
    return U({
      showDialog: h,
      selectGoods: c,
      selectGoodsNum: f
    }), (t, e) => {
      const p = oe, m = ae, V = se, Q = ne, W = ie, v = de, X = re, Y = ce, Z = pe, ee = me, te = ue;
      return x(), C("div", null, [
        n("div", { onClick: H }, [
          ge(t.$slots, "default", {}, () => [
            i(p, null, {
              default: d(() => [
                _(r(s(a)("选择商品")), 1)
              ]),
              _: 1
            }),
            w(n("div", Ve, [
              n("span", null, r(s(a)("已选")), 1),
              n("span", Pe, r(u.value.length), 1),
              n("span", null, r(s(a)("个")), 1)
            ], 512), [
              [D, u.value.length]
            ])
          ], !0)
        ]),
        i(ee, {
          modelValue: h.value,
          "onUpdate:modelValue": e[8] || (e[8] = (o) => h.value = o),
          title: s(a)("商品选择"),
          width: "1000px",
          "destroy-on-close": !0,
          "close-on-click-modal": !1
        }, {
          footer: d(() => [
            n("span", Ae, [
              i(p, {
                onClick: e[7] || (e[7] = (o) => h.value = !1)
              }, {
                default: d(() => [
                  _(r(s(a)("cancel")), 1)
                ]),
                _: 1
              }),
              i(p, {
                type: "primary",
                onClick: K
              }, {
                default: d(() => [
                  _(r(s(a)("confirm")), 1)
                ]),
                _: 1
              })
            ])
          ]),
          default: d(() => [
            i(W, {
              inline: !0,
              model: l.searchParam,
              ref_key: "searchFormRef",
              ref: I
            }, {
              default: d(() => [
                i(V, {
                  label: s(a)("goodsSelectPopupGoodsName"),
                  prop: "name",
                  class: "form-item-wrap"
                }, {
                  default: d(() => [
                    i(m, {
                      modelValue: l.searchParam.goods_name,
                      "onUpdate:modelValue": e[0] || (e[0] = (o) => l.searchParam.goods_name = o),
                      modelModifiers: { trim: !0 },
                      placeholder: s(a)("goodsSelectPopupGoodsNamePlaceholder"),
                      maxlength: "60"
                    }, null, 8, ["modelValue", "placeholder"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                i(V, {
                  label: s(a)("活动名称"),
                  prop: "time_id",
                  class: "form-item-wrap"
                }, {
                  default: d(() => [
                    i(Q, {
                      modelValue: T,
                      "onUpdate:modelValue": e[1] || (e[1] = (o) => T = o),
                      options: E,
                      placeholder: s(a)("请选择活动"),
                      onChange: M,
                      clearable: "",
                      props: { value: "value", label: "label" }
                    }, null, 8, ["modelValue", "options", "placeholder"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                i(V, { class: "form-item-wrap" }, {
                  default: d(() => [
                    i(p, {
                      type: "primary",
                      onClick: e[2] || (e[2] = (o) => b())
                    }, {
                      default: d(() => [
                        _(r(s(a)("search")), 1)
                      ]),
                      _: 1
                    }),
                    i(p, {
                      onClick: e[3] || (e[3] = (o) => q(I.value))
                    }, {
                      default: d(() => [
                        _(r(s(a)("reset")), 1)
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                })
              ]),
              _: 1
            }, 8, ["model"]),
            w((x(), z(Y, {
              data: l.data,
              size: "large",
              ref_key: "goodsListTableRef",
              ref: k,
              "max-height": "400",
              onSelect: A,
              onSelectAll: O
            }, {
              empty: d(() => [
                n("span", null, r(l.loading ? "" : s(a)("emptyData")), 1)
              ]),
              default: d(() => [
                i(v, {
                  type: "selection",
                  width: "55"
                }),
                i(v, {
                  prop: "title",
                  label: s(a)("名称"),
                  "min-width": "200"
                }, {
                  default: d(({ row: o }) => [
                    n("div", De, [
                      n("div", $e, [
                        o.goods_cover_thumb_small ? (x(), z(X, {
                          key: 0,
                          class: "w-[60px] h-[60px]",
                          src: s(be)(o.goods_cover_thumb_small),
                          fit: "contain"
                        }, {
                          error: d(() => [
                            Ie
                          ]),
                          _: 2
                        }, 1032, ["src"])) : (x(), C("img", Te))
                      ]),
                      n("div", Ne, [
                        n("span", {
                          title: o.name,
                          class: "multi-hidden leading-[1.4]"
                        }, r(o.name), 9, Ge),
                        n("span", Fe, r(o.goods_type_name), 1)
                      ])
                    ])
                  ]),
                  _: 1
                }, 8, ["label"]),
                i(v, {
                  prop: "type_name",
                  label: s(a)("秒杀价"),
                  "min-width": "130"
                }, {
                  default: d(({ row: o }) => [
                    _(" ￥" + r(o.seckill_price), 1)
                  ]),
                  _: 1
                }, 8, ["label"]),
                i(v, {
                  label: s(a)("活动名称"),
                  "min-width": "160"
                }, {
                  default: d(({ row: o }) => [
                    _(r(o.seckill.seckill_name), 1)
                  ]),
                  _: 1
                }, 8, ["label"]),
                i(v, {
                  label: s(a)("活动状态"),
                  "min-width": "160"
                }, {
                  default: d(({ row: o }) => [
                    _(r(o.seckill.status_name), 1)
                  ]),
                  _: 1
                }, 8, ["label"]),
                i(v, {
                  label: s(a)("活动场次"),
                  "min-width": "160"
                }, {
                  default: d(({ row: o }) => [
                    n("div", ze, [
                      (x(!0), C(fe, null, he(o.seckill.seckill_time_info, (G, le) => (x(), C("div", {
                        key: le,
                        class: "relative bg-[#f7f7f7] border-solid border-[1px] border-[#e9e9e9] flex items-center justify-center rounded-[3px] leading-[1] px-[10px] py-[6px] text-[12px] cursor-pointer",
                        title: B(G)
                      }, r(G.name), 9, Re))), 128))
                    ])
                  ]),
                  _: 1
                }, 8, ["label"])
              ]),
              _: 1
            }, 8, ["data"])), [
              [te, l.loading]
            ]),
            n("div", Le, [
              n("div", Ue, [
                w(n("div", je, [
                  n("span", null, r(s(a)("已选择")), 1),
                  n("span", Be, r(f.value), 1),
                  n("span", null, r(s(a)("个商品")), 1)
                ], 512), [
                  [D, f.value]
                ]),
                w(i(p, {
                  type: "primary",
                  link: "",
                  onClick: J
                }, {
                  default: d(() => [
                    _(r(s(a)("取消选择")), 1)
                  ]),
                  _: 1
                }, 512), [
                  [D, f.value]
                ])
              ]),
              i(Z, {
                "current-page": l.page,
                "onUpdate:currentPage": e[4] || (e[4] = (o) => l.page = o),
                "page-size": l.limit,
                "onUpdate:pageSize": e[5] || (e[5] = (o) => l.limit = o),
                layout: "total, sizes, prev, pager, next, jumper",
                total: l.total,
                onSizeChange: e[6] || (e[6] = (o) => b()),
                onCurrentChange: b
              }, null, 8, ["current-page", "page-size", "total"])
            ])
          ]),
          _: 1
        }, 8, ["modelValue", "title"])
      ]);
    };
  }
}), at = /* @__PURE__ */ we(Oe, [["__scopeId", "data-v-6ca83da1"]]);
export {
  at as default
};
