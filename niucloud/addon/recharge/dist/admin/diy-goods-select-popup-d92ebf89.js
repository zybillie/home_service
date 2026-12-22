import { ElButton as W, ElInput as X, ElFormItem as Y, ElForm as Z, ElTableColumn as ee, ElImage as te, ElTable as le, ElPagination as oe, ElDialog as ae, ElLoadingDirective as se } from "element-plus/es";
import { defineComponent as ne, computed as I, ref as w, reactive as N, openBlock as S, createElementBlock as D, createElementVNode as n, renderSlot as ie, createVNode as d, withCtx as i, createTextVNode as f, toDisplayString as r, unref as s, withDirectives as k, vShow as E, createBlock as F, nextTick as de, pushScopeId as re, popScopeId as pe } from "vue";
import { _ as T } from "./goods_default-bd0cc1e2.js";
import { t as a } from "/admin/assets/shared/admin-lang.js";
import { img as me } from "/admin/assets/shared/core-shared.js";
import { ElMessage as G } from "element-plus";
import { b as ce } from "./active-589ffb3e.js";
import { c as _e } from "./cloneDeep-547a7b8b.js";
import "./diy-goods-select-popup.vue_vue_type_style_index_0_scoped_e3a4b730_lang-4ed993c7.js";
import { _ as ue } from "./_plugin-vue_export-helper-dad06003.js";
import "/admin/assets/shared/core-shared.js";
import "./isArrayLike-62604998.js";
const fe = (v) => (re("data-v-e3a4b730"), v = v(), pe(), v), ge = { class: "inline-block ml-[10px] text-[14px]" }, he = { class: "text-primary mx-[2px]" }, ve = { class: "flex items-center cursor-pointer pr-[15px]" }, xe = { class: "min-w-[60px] h-[60px] flex items-center justify-center" }, ye = /* @__PURE__ */ fe(() => /* @__PURE__ */ n("div", { class: "image-slot" }, [
  /* @__PURE__ */ n("img", {
    class: "w-[60px] h-[60px]",
    src: T
  })
], -1)), be = {
  key: 1,
  class: "w-[60px] h-[60px]",
  src: T,
  fit: "contain"
}, Se = { class: "ml-2 flex flex-col items-start" }, ke = ["title"], we = { class: "mt-[16px] flex" }, Ee = { class: "flex items-center flex-1" }, Ce = { class: "mr-[10px]" }, Pe = { class: "text-primary mx-[2px]" }, Ve = { class: "dialog-footer" }, $e = /* @__PURE__ */ ne({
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
    },
    type: {
      type: String,
      default: 0
    }
  },
  emits: ["update:modelValue", "goodsSelect"],
  setup(v, { expose: z, emit: R }) {
    const _ = v, C = R, c = I({
      get() {
        return _.modelValue;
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
        type: _.type
      }
    }), P = w(), b = w(), B = (l, e) => {
      let m = !1;
      for (let u = 0; u < l.length; u++)
        if (l[u].id == e.friend_help_id) {
          m = !0;
          break;
        }
      m ? p["goods_" + e.friend_help_id] = e : delete p["goods_" + e.friend_help_id];
    }, L = (l) => {
      l.length ? l.forEach((e) => {
        p["goods_" + e.friend_help_id] = e;
      }) : t.data.forEach((e) => {
        delete p["goods_" + e.friend_help_id];
      });
    }, x = (l = 1, e = null) => {
      t.loading = !0, t.page = l;
      const m = _e(t.searchParam);
      ce({
        page: t.page,
        limit: t.limit,
        ...m
      }).then((u) => {
        t.loading = !1, t.data = u.data.data, t.total = u.data.total, e && e(u.data.verify_friend_help_ids), V();
      }).catch(() => {
        t.loading = !1;
      });
    }, V = () => {
      de(() => {
        if (b.value)
          for (let l = 0; l < t.data.length; l++)
            b.value.toggleRowSelection(t.data[l], !1), p["goods_" + t.data[l].friend_help_id] && b.value.toggleRowSelection(t.data[l], !0);
      });
    }, U = (l) => {
      l && (l.resetFields(), x());
    }, j = () => {
      t.searchParam.type = _.type, t.searchParam.verify_friend_help_ids = c.value, x(1, (l) => {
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
            c.value.indexOf(t.data[e].friend_help_id) != -1 && (p["goods_" + t.data[e].friend_help_id] = t.data[e]);
        }
      }), h.value = !0;
    }, A = () => {
      for (let l in p)
        delete p[l];
      V();
    }, M = () => {
      if (_.min && g.value < _.min) {
        G({
          type: "warning",
          message: `${a("所选商品数量不能少于")}${_.min}${a("个")}`
        });
        return;
      }
      if (_.max && _.max > 0 && g.value && g.value > _.max) {
        G({
          type: "warning",
          message: `${a("所选商品数量不能超过")}${_.max}${a("个")}`
        });
        return;
      }
      let l = [];
      for (let e in p)
        l.push(parseInt(e.replace("goods_", "")));
      c.value.splice(0, c.value.length, ...l), C("goodsSelect", p), h.value = !1;
    };
    return z({
      showDialog: h,
      selectGoods: p,
      selectGoodsNum: g
    }), (l, e) => {
      const m = W, u = X, $ = Y, O = Z, y = ee, H = te, q = le, J = oe, K = ae, Q = se;
      return S(), D("div", null, [
        n("div", { onClick: j }, [
          ie(l.$slots, "default", {}, () => [
            d(m, null, {
              default: i(() => [
                f(r(s(a)("选择商品")), 1)
              ]),
              _: 1
            }),
            k(n("div", ge, [
              n("span", null, r(s(a)("已选")), 1),
              n("span", he, r(c.value.length), 1),
              n("span", null, r(s(a)("个")), 1)
            ], 512), [
              [E, c.value.length]
            ])
          ], !0)
        ]),
        d(K, {
          modelValue: h.value,
          "onUpdate:modelValue": e[7] || (e[7] = (o) => h.value = o),
          title: s(a)("商品选择"),
          width: "1000px",
          "destroy-on-close": !0,
          "close-on-click-modal": !1
        }, {
          footer: i(() => [
            n("span", Ve, [
              d(m, {
                onClick: e[6] || (e[6] = (o) => h.value = !1)
              }, {
                default: i(() => [
                  f(r(s(a)("cancel")), 1)
                ]),
                _: 1
              }),
              d(m, {
                type: "primary",
                onClick: M
              }, {
                default: i(() => [
                  f(r(s(a)("confirm")), 1)
                ]),
                _: 1
              })
            ])
          ]),
          default: i(() => [
            d(O, {
              inline: !0,
              model: t.searchParam,
              ref_key: "searchFormRef",
              ref: P
            }, {
              default: i(() => [
                d($, {
                  label: s(a)("goodsSelectPopupGoodsName"),
                  prop: "goods_name",
                  class: "form-item-wrap"
                }, {
                  default: i(() => [
                    d(u, {
                      modelValue: t.searchParam.goods_name,
                      "onUpdate:modelValue": e[0] || (e[0] = (o) => t.searchParam.goods_name = o),
                      modelModifiers: { trim: !0 },
                      placeholder: s(a)("goodsSelectPopupGoodsNamePlaceholder"),
                      maxlength: "60"
                    }, null, 8, ["modelValue", "placeholder"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                d($, { class: "form-item-wrap" }, {
                  default: i(() => [
                    d(m, {
                      type: "primary",
                      onClick: e[1] || (e[1] = (o) => x())
                    }, {
                      default: i(() => [
                        f(r(s(a)("search")), 1)
                      ]),
                      _: 1
                    }),
                    d(m, {
                      onClick: e[2] || (e[2] = (o) => U(P.value))
                    }, {
                      default: i(() => [
                        f(r(s(a)("reset")), 1)
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                })
              ]),
              _: 1
            }, 8, ["model"]),
            k((S(), F(q, {
              data: t.data,
              size: "large",
              ref_key: "goodsListTableRef",
              ref: b,
              "max-height": "400",
              onSelect: B,
              onSelectAll: L
            }, {
              empty: i(() => [
                n("span", null, r(t.loading ? "" : s(a)("emptyData")), 1)
              ]),
              default: i(() => [
                d(y, {
                  type: "selection",
                  width: "55"
                }),
                d(y, {
                  prop: "title",
                  label: s(a)("商品名称"),
                  "min-width": "200"
                }, {
                  default: i(({ row: o }) => [
                    n("div", ve, [
                      n("div", xe, [
                        o.cover_thumb_small ? (S(), F(H, {
                          key: 0,
                          class: "w-[60px] h-[60px]",
                          src: s(me)(o.cover_thumb_small),
                          fit: "contain"
                        }, {
                          error: i(() => [
                            ye
                          ]),
                          _: 2
                        }, 1032, ["src"])) : (S(), D("img", be))
                      ]),
                      n("div", Se, [
                        n("span", {
                          title: o.title,
                          class: "multi-hidden leading-[1.4]"
                        }, r(o.title), 9, ke)
                      ])
                    ])
                  ]),
                  _: 1
                }, 8, ["label"]),
                d(y, {
                  prop: "type_name",
                  label: s(a)("助力价"),
                  "min-width": "130"
                }, {
                  default: i(({ row: o }) => [
                    f(" ￥" + r(Number.parseFloat(o.show_price).toFixed(2)), 1)
                  ]),
                  _: 1
                }, 8, ["label"]),
                d(y, {
                  label: s(a)("活动名称"),
                  "min-width": "160"
                }, {
                  default: i(({ row: o }) => [
                    f(r(o.friend_help.title), 1)
                  ]),
                  _: 1
                }, 8, ["label"]),
                d(y, {
                  label: s(a)("活动类型"),
                  "min-width": "160"
                }, {
                  default: i(({ row: o }) => [
                    f(r(o.friend_help.type_name), 1)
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
                k(n("div", Ce, [
                  n("span", null, r(s(a)("已选择")), 1),
                  n("span", Pe, r(g.value), 1),
                  n("span", null, r(s(a)("个商品")), 1)
                ], 512), [
                  [E, g.value]
                ]),
                k(d(m, {
                  type: "primary",
                  link: "",
                  onClick: A
                }, {
                  default: i(() => [
                    f(r(s(a)("取消选择")), 1)
                  ]),
                  _: 1
                }, 512), [
                  [E, g.value]
                ])
              ]),
              d(J, {
                "current-page": t.page,
                "onUpdate:currentPage": e[3] || (e[3] = (o) => t.page = o),
                "page-size": t.limit,
                "onUpdate:pageSize": e[4] || (e[4] = (o) => t.limit = o),
                layout: "total, sizes, prev, pager, next, jumper",
                total: t.total,
                onSizeChange: e[5] || (e[5] = (o) => x()),
                onCurrentChange: x
              }, null, 8, ["current-page", "page-size", "total"])
            ])
          ]),
          _: 1
        }, 8, ["modelValue", "title"])
      ]);
    };
  }
}), Ae = /* @__PURE__ */ ue($e, [["__scopeId", "data-v-e3a4b730"]]);
export {
  Ae as default
};
