import { ElButton as W, ElInput as X, ElFormItem as Y, ElForm as Z, ElTableColumn as ee, ElImage as te, ElTable as le, ElPagination as ae, ElDialog as oe, ElLoadingDirective as se } from "element-plus/es";
import { defineComponent as ne, computed as I, ref as w, reactive as N, openBlock as k, createElementBlock as D, createElementVNode as n, renderSlot as ie, createVNode as r, withCtx as i, createTextVNode as _, toDisplayString as d, unref as s, withDirectives as S, vShow as E, createBlock as F, nextTick as re, pushScopeId as de, popScopeId as pe } from "vue";
import { _ as R } from "./goods_default-6c5f5e3e.js";
import { t as o } from "/admin/assets/shared/admin-lang.js";
import { img as me } from "/admin/assets/shared/core-shared.js";
import { ElMessage as G } from "element-plus";
import { a as ce } from "./active-0fde51c7.js";
import { c as ue } from "./cloneDeep-547a7b8b.js";
import "./diy-goods-select-popup.vue_vue_type_style_index_0_scoped_c926a868_lang-4ed993c7.js";
import { _ as _e } from "./_plugin-vue_export-helper-dad06003.js";
import "/admin/assets/shared/core-shared.js";
import "./isArrayLike-62604998.js";
const fe = (v) => (de("data-v-c926a868"), v = v(), pe(), v), ge = { class: "inline-block ml-[10px] text-[14px]" }, he = { class: "text-primary mx-[2px]" }, ve = { class: "flex items-center cursor-pointer pr-[15px]" }, ye = { class: "min-w-[60px] h-[60px] flex items-center justify-center" }, xe = /* @__PURE__ */ fe(() => /* @__PURE__ */ n("div", { class: "image-slot" }, [
  /* @__PURE__ */ n("img", {
    class: "w-[60px] h-[60px]",
    src: R
  })
], -1)), be = {
  key: 1,
  class: "w-[60px] h-[60px]",
  src: R,
  fit: "contain"
}, ke = { class: "ml-2 flex flex-col items-start" }, Se = ["title"], we = { class: "mt-[16px] flex" }, Ee = { class: "flex items-center flex-1" }, Ce = { class: "mr-[10px]" }, Ve = { class: "text-primary mx-[2px]" }, Pe = { class: "dialog-footer" }, $e = /* @__PURE__ */ ne({
  __name: "diy-goods-select-popup",
  props: {
    modelValue: {
      type: [String, Array],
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
  setup(v, { expose: T, emit: z }) {
    const f = v, C = z, c = I({
      get() {
        return f.modelValue;
      },
      set(l) {
        C("update:modelValue", l);
      }
    }), h = w(!1), p = N({}), g = I(() => Object.keys(p).length), t = N({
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
    }), V = w(), b = w(), B = (l, e) => {
      let m = !1;
      for (let u = 0; u < l.length; u++)
        if (l[u].id == e.relay_id) {
          m = !0;
          break;
        }
      m ? p["goods_" + e.relay_id] = e : delete p["goods_" + e.relay_id];
    }, L = (l) => {
      l.length ? l.forEach((e) => {
        p["goods_" + e.relay_id] = e;
      }) : t.data.forEach((e) => {
        delete p["goods_" + e.relay_id];
      });
    }, y = (l = 1, e = null) => {
      t.loading = !0, t.page = l;
      const m = ue(t.searchParam);
      ce({
        page: t.page,
        limit: t.limit,
        ...m
      }).then((u) => {
        t.loading = !1, t.data = u.data.data, t.total = u.data.total, e && e(u.data.verify_relay_ids), P();
      }).catch(() => {
        t.loading = !1;
      });
    }, P = () => {
      re(() => {
        if (b.value)
          for (let l = 0; l < t.data.length; l++)
            b.value.toggleRowSelection(t.data[l], !1), p["goods_" + t.data[l].relay_id] && b.value.toggleRowSelection(t.data[l], !0);
      });
    }, U = (l) => {
      l && (l.resetFields(), y());
    }, j = () => {
      t.searchParam.verify_relay_ids = c.value, y(1, (l) => {
        if (c.value) {
          c.value.splice(0, c.value.length, ...l);
          for (let e in p) {
            const m = e.replace("goods_", "");
            c.value.includes(Number(m)) || delete p[e];
          }
          c.value.forEach((e) => {
            p["goods_" + e] || (p["goods_" + e] = {});
          });
          for (let e = 0; e < t.data.length; e++)
            c.value.indexOf(t.data[e].relay_id) != -1 && (p["goods_" + t.data[e].relay_id] = t.data[e]);
        }
      }), h.value = !0;
    }, A = () => {
      for (let l in p)
        delete p[l];
      P();
    }, M = () => {
      if (f.min && g.value < f.min) {
        G({
          type: "warning",
          message: `${o("所选商品数量不能少于")}${f.min}${o("个")}`
        });
        return;
      }
      if (f.max && f.max > 0 && g.value && g.value > f.max) {
        G({
          type: "warning",
          message: `${o("所选商品数量不能超过")}${f.max}${o("个")}`
        });
        return;
      }
      let l = [];
      for (let e in p)
        l.push(parseInt(e.replace("goods_", "")));
      c.value.splice(0, c.value.length, ...l), C("goodsSelect", p), h.value = !1;
    };
    return T({
      showDialog: h,
      selectGoods: p,
      selectGoodsNum: g
    }), (l, e) => {
      const m = W, u = X, $ = Y, O = Z, x = ee, q = te, H = le, J = ae, K = oe, Q = se;
      return k(), D("div", null, [
        n("div", { onClick: j }, [
          ie(l.$slots, "default", {}, () => [
            r(m, null, {
              default: i(() => [
                _(d(s(o)("选择商品")), 1)
              ]),
              _: 1
            }),
            S(n("div", ge, [
              n("span", null, d(s(o)("已选")), 1),
              n("span", he, d(c.value.length), 1),
              n("span", null, d(s(o)("个")), 1)
            ], 512), [
              [E, c.value.length]
            ])
          ], !0)
        ]),
        r(K, {
          modelValue: h.value,
          "onUpdate:modelValue": e[7] || (e[7] = (a) => h.value = a),
          title: s(o)("商品选择"),
          width: "1000px",
          "destroy-on-close": !0,
          "close-on-click-modal": !1
        }, {
          footer: i(() => [
            n("span", Pe, [
              r(m, {
                onClick: e[6] || (e[6] = (a) => h.value = !1)
              }, {
                default: i(() => [
                  _(d(s(o)("cancel")), 1)
                ]),
                _: 1
              }),
              r(m, {
                type: "primary",
                onClick: M
              }, {
                default: i(() => [
                  _(d(s(o)("confirm")), 1)
                ]),
                _: 1
              })
            ])
          ]),
          default: i(() => [
            r(O, {
              inline: !0,
              model: t.searchParam,
              ref_key: "searchFormRef",
              ref: V
            }, {
              default: i(() => [
                r($, {
                  label: s(o)("goodsSelectPopupGoodsName"),
                  prop: "name",
                  class: "form-item-wrap"
                }, {
                  default: i(() => [
                    r(u, {
                      modelValue: t.searchParam.goods_name,
                      "onUpdate:modelValue": e[0] || (e[0] = (a) => t.searchParam.goods_name = a),
                      modelModifiers: { trim: !0 },
                      placeholder: s(o)("goodsSelectPopupGoodsNamePlaceholder"),
                      maxlength: "60"
                    }, null, 8, ["modelValue", "placeholder"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                r($, { class: "form-item-wrap" }, {
                  default: i(() => [
                    r(m, {
                      type: "primary",
                      onClick: e[1] || (e[1] = (a) => y())
                    }, {
                      default: i(() => [
                        _(d(s(o)("search")), 1)
                      ]),
                      _: 1
                    }),
                    r(m, {
                      onClick: e[2] || (e[2] = (a) => U(V.value))
                    }, {
                      default: i(() => [
                        _(d(s(o)("reset")), 1)
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                })
              ]),
              _: 1
            }, 8, ["model"]),
            S((k(), F(H, {
              data: t.data,
              size: "large",
              ref_key: "goodsListTableRef",
              ref: b,
              "max-height": "400",
              onSelect: B,
              onSelectAll: L
            }, {
              empty: i(() => [
                n("span", null, d(t.loading ? "" : s(o)("emptyData")), 1)
              ]),
              default: i(() => [
                r(x, {
                  type: "selection",
                  width: "55"
                }),
                r(x, {
                  prop: "title",
                  label: s(o)("名称"),
                  "min-width": "200"
                }, {
                  default: i(({ row: a }) => [
                    n("div", ve, [
                      n("div", ye, [
                        a.cover_thumb_small ? (k(), F(q, {
                          key: 0,
                          class: "w-[60px] h-[60px]",
                          src: s(me)(a.cover_thumb_small),
                          fit: "contain"
                        }, {
                          error: i(() => [
                            xe
                          ]),
                          _: 2
                        }, 1032, ["src"])) : (k(), D("img", be))
                      ]),
                      n("div", ke, [
                        n("span", {
                          title: a.title,
                          class: "multi-hidden leading-[1.4]"
                        }, d(a.title), 9, Se)
                      ])
                    ])
                  ]),
                  _: 1
                }, 8, ["label"]),
                r(x, {
                  prop: "type_name",
                  label: s(o)("团购价"),
                  "min-width": "130"
                }, {
                  default: i(({ row: a }) => [
                    _(" ￥" + d(Number.parseFloat(a.show_price).toFixed(2)), 1)
                  ]),
                  _: 1
                }, 8, ["label"]),
                r(x, {
                  label: s(o)("活动名称"),
                  "min-width": "160"
                }, {
                  default: i(({ row: a }) => [
                    _(d(a.relay.title), 1)
                  ]),
                  _: 1
                }, 8, ["label"]),
                r(x, {
                  label: s(o)("活动类型"),
                  "min-width": "160"
                }, {
                  default: i(({ row: a }) => [
                    _(d(a.relay.type === "normal" && "普通" || a.relay.type === "ladder" && "阶梯" || a.relay.type === "referral" && "老带新"), 1)
                  ]),
                  _: 1
                }, 8, ["label"])
              ]),
              _: 1
            }, 8, ["data"])), [
              [Q, t.loading]
            ]),
            n("div", we, [
              n("div", Ee, [
                S(n("div", Ce, [
                  n("span", null, d(s(o)("已选择")), 1),
                  n("span", Ve, d(g.value), 1),
                  n("span", null, d(s(o)("个商品")), 1)
                ], 512), [
                  [E, g.value]
                ]),
                S(r(m, {
                  type: "primary",
                  link: "",
                  onClick: A
                }, {
                  default: i(() => [
                    _(d(s(o)("取消选择")), 1)
                  ]),
                  _: 1
                }, 512), [
                  [E, g.value]
                ])
              ]),
              r(J, {
                "current-page": t.page,
                "onUpdate:currentPage": e[3] || (e[3] = (a) => t.page = a),
                "page-size": t.limit,
                "onUpdate:pageSize": e[4] || (e[4] = (a) => t.limit = a),
                layout: "total, sizes, prev, pager, next, jumper",
                total: t.total,
                onSizeChange: e[5] || (e[5] = (a) => y()),
                onCurrentChange: y
              }, null, 8, ["current-page", "page-size", "total"])
            ])
          ]),
          _: 1
        }, 8, ["modelValue", "title"])
      ]);
    };
  }
}), Ae = /* @__PURE__ */ _e($e, [["__scopeId", "data-v-c926a868"]]);
export {
  Ae as default
};
