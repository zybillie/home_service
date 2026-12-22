import { ElButton as W, ElInput as q, ElFormItem as J, ElDatePicker as K, ElForm as Q, ElTableColumn as X, ElTable as Z, ElPagination as ee, ElDialog as te, ElLoadingDirective as ae } from "element-plus/es";
import { defineComponent as le, computed as T, ref as b, reactive as V, openBlock as D, createElementBlock as oe, createElementVNode as i, renderSlot as ne, createVNode as s, withCtx as d, createTextVNode as m, toDisplayString as r, unref as n, withDirectives as x, vShow as P, createBlock as ie, nextTick as se } from "vue";
import { t as a } from "/admin/assets/shared/admin-lang.js";
import { img as re } from "/admin/assets/shared/core-shared.js";
import { ElMessage as E } from "element-plus";
import { c as de } from "./tourism-5d7d7a2e.js";
import { c as pe } from "./cloneDeep-547a7b8b.js";
import "./travel-select-popup.vue_vue_type_style_index_0_scoped_3e807a02_lang-4ed993c7.js";
import { _ as ce } from "./_plugin-vue_export-helper-dad06003.js";
import "/admin/assets/shared/core-shared.js";
import "./isArrayLike-62604998.js";
const me = { class: "inline-block ml-[10px] text-[14px]" }, ue = { class: "text-primary mx-[2px]" }, _e = { class: "flex items-center cursor-pointer" }, fe = { class: "min-w-[60px] h-[60px] flex items-center justify-center" }, ge = ["src"], ye = ["title"], ve = { class: "mt-[16px] flex" }, he = { class: "flex items-center flex-1" }, we = { class: "mr-[10px]" }, xe = { class: "text-primary mx-[2px]" }, Se = { class: "dialog-footer" }, be = /* @__PURE__ */ le({
  __name: "travel-select-popup",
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
  setup($, { expose: N, emit: z }) {
    const u = $, F = z, f = T({
      get() {
        return u.modelValue;
      },
      set(l) {
        F("update:modelValue", l);
      }
    }), v = b(!1), p = V({}), g = T(() => Object.keys(p).length), t = V({
      page: 1,
      limit: 10,
      total: 0,
      loading: !0,
      data: [],
      searchParam: {
        way_name: "",
        create_time: "",
        goods_type: "way"
      }
    }), k = b(), w = b(), G = (l, e) => {
      let c = !1;
      for (let _ = 0; _ < l.length; _++)
        if (l[_].way_id == e.way_id) {
          c = !0;
          break;
        }
      c ? p["way_" + e.way_id] = e : delete p["way_" + e.way_id];
    }, I = (l) => {
      l.length ? l.forEach((e) => {
        p["way_" + e.way_id] = e;
      }) : t.data.forEach((e) => {
        delete p["way_" + e.way_id];
      });
    }, h = (l = 1, e = null) => {
      t.loading = !0, t.page = l;
      const c = pe(t.searchParam);
      de({
        page: t.page,
        limit: t.limit,
        ...c
      }).then((_) => {
        t.loading = !1, t.data = _.data.data, t.total = _.data.total, e && e(), C();
      }).catch(() => {
        t.loading = !1;
      });
    }, C = () => {
      se(() => {
        if (w.value)
          for (let l = 0; l < t.data.length; l++)
            w.value.toggleRowSelection(t.data[l], !1), p["way_" + t.data[l].way_id] && w.value.toggleRowSelection(t.data[l], !0);
      });
    }, R = (l) => {
      l && (l.resetFields(), h());
    }, j = () => {
      h(1, () => {
        if (f.value) {
          const l = [];
          for (let e = 0; e < t.data.length; e++)
            f.value.indexOf(t.data[e].way_id) != -1 && (l.push(t.data[e].way_id), p["way_" + t.data[e].way_id] = t.data[e] || {});
          f.value = l;
        }
      }), v.value = !0;
    }, B = () => {
      for (const l in p)
        delete p[l];
      C();
    }, L = () => {
      if (u.min && g.value < u.min) {
        E({
          type: "warning",
          message: `${a("travelSelectPopupGoodsMinTip")}${u.min}${a("goodsSelectPopupPiece")}`
        });
        return;
      }
      if (u.max && u.max > 0 && g.value && g.value > u.max) {
        E({
          type: "warning",
          message: `${a("travelSelectPopupGoodsMaxTip")}${u.max}${a("goodsSelectPopupPiece")}`
        });
        return;
      }
      const l = [];
      for (const e in p)
        l.push(parseInt(e.replace("way_", "")));
      f.value.splice(0, f.value.length, ...l), v.value = !1;
    };
    return N({
      showDialog: v,
      selectTravel: p,
      selectGoodsNum: g
    }), (l, e) => {
      const c = W, _ = q, S = J, M = K, U = Q, y = X, A = Z, Y = ee, H = te, O = ae;
      return D(), oe("div", null, [
        i("div", { onClick: j }, [
          ne(l.$slots, "default", {}, () => [
            s(c, null, {
              default: d(() => [
                m(r(n(a)("travelSelectPopupAllTravel")), 1)
              ]),
              _: 1
            }),
            x(i("div", me, [
              i("span", null, r(n(a)("goodsSelectPopupSelect")), 1),
              i("span", ue, r(f.value.length), 1),
              i("span", null, r(n(a)("goodsSelectPopupPiece")), 1)
            ], 512), [
              [P, f.value.length]
            ])
          ], !0)
        ]),
        s(H, {
          modelValue: v.value,
          "onUpdate:modelValue": e[8] || (e[8] = (o) => v.value = o),
          title: n(a)("travelSelectPopupSelectGoodsDialog"),
          width: "1000px",
          "destroy-on-close": !0,
          "close-on-click-modal": !1
        }, {
          footer: d(() => [
            i("span", Se, [
              s(c, {
                onClick: e[7] || (e[7] = (o) => v.value = !1)
              }, {
                default: d(() => [
                  m(r(n(a)("cancel")), 1)
                ]),
                _: 1
              }),
              s(c, {
                type: "primary",
                onClick: L
              }, {
                default: d(() => [
                  m(r(n(a)("confirm")), 1)
                ]),
                _: 1
              })
            ])
          ]),
          default: d(() => [
            s(U, {
              inline: !0,
              model: t.searchParam,
              ref_key: "searchFormRef",
              ref: k
            }, {
              default: d(() => [
                s(S, {
                  label: n(a)("wayNameSelectPopup"),
                  prop: "way_name",
                  class: "form-item-wrap"
                }, {
                  default: d(() => [
                    s(_, {
                      modelValue: t.searchParam.way_name,
                      "onUpdate:modelValue": e[0] || (e[0] = (o) => t.searchParam.way_name = o),
                      placeholder: n(a)("wayNameSelectPopupPlaceholder"),
                      maxlength: "60"
                    }, null, 8, ["modelValue", "placeholder"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                s(S, {
                  label: n(a)("createTime"),
                  prop: "create_time",
                  class: "form-item-wrap"
                }, {
                  default: d(() => [
                    s(M, {
                      modelValue: t.searchParam.create_time,
                      "onUpdate:modelValue": e[1] || (e[1] = (o) => t.searchParam.create_time = o),
                      type: "datetimerange",
                      "value-format": "YYYY-MM-DD HH:mm:ss",
                      "start-placeholder": n(a)("startDate"),
                      "end-placeholder": n(a)("endDate")
                    }, null, 8, ["modelValue", "start-placeholder", "end-placeholder"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                s(S, { class: "form-item-wrap" }, {
                  default: d(() => [
                    s(c, {
                      type: "primary",
                      onClick: e[2] || (e[2] = (o) => h())
                    }, {
                      default: d(() => [
                        m(r(n(a)("search")), 1)
                      ]),
                      _: 1
                    }),
                    s(c, {
                      onClick: e[3] || (e[3] = (o) => R(k.value))
                    }, {
                      default: d(() => [
                        m(r(n(a)("reset")), 1)
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                })
              ]),
              _: 1
            }, 8, ["model"]),
            x((D(), ie(A, {
              data: t.data,
              size: "large",
              ref_key: "travelListTableRef",
              ref: w,
              "max-height": "400",
              onSelect: G,
              onSelectAll: I
            }, {
              empty: d(() => [
                i("span", null, r(t.loading ? "" : n(a)("emptyData")), 1)
              ]),
              default: d(() => [
                s(y, {
                  type: "selection",
                  width: "55"
                }),
                s(y, {
                  label: n(a)("wayInfo"),
                  "min-width": "240",
                  align: "left",
                  "show-overflow-tooltip": ""
                }, {
                  default: d(({ row: o }) => [
                    i("div", _e, [
                      i("div", fe, [
                        i("img", {
                          class: "max-w-[60px] max-h-[60px]",
                          src: n(re)(o.goods.cover_thumb_small)
                        }, null, 8, ge)
                      ]),
                      i("a", {
                        href: "javascript:;",
                        title: o.way_name,
                        class: "multi-hidden ml-2"
                      }, r(o.way_name), 9, ye)
                    ])
                  ]),
                  _: 1
                }, 8, ["label"]),
                s(y, {
                  label: n(a)("wayCity"),
                  "min-width": "200",
                  align: "left"
                }, {
                  default: d(({ row: o }) => [
                    i("div", null, [
                      i("span", null, r(n(a)("startCity")) + "：" + r(o.start_city), 1)
                    ]),
                    i("div", null, [
                      i("span", null, r(n(a)("endCity")) + "：" + r(o.end_city), 1)
                    ])
                  ]),
                  _: 1
                }, 8, ["label"]),
                s(y, {
                  label: n(a)("linePrice"),
                  "min-width": "120",
                  align: "left"
                }, {
                  default: d(({ row: o }) => [
                    m(r(o.goods.price), 1)
                  ]),
                  _: 1
                }, 8, ["label"]),
                s(y, {
                  label: n(a)("stock"),
                  "min-width": "120",
                  align: "left"
                }, {
                  default: d(({ row: o }) => [
                    m(r(o.goods.stock), 1)
                  ]),
                  _: 1
                }, 8, ["label"]),
                s(y, {
                  label: n(a)("createTime"),
                  "min-width": "180",
                  align: "center"
                }, {
                  default: d(({ row: o }) => [
                    m(r(o.create_time || ""), 1)
                  ]),
                  _: 1
                }, 8, ["label"]),
                s(y, {
                  prop: "status_name",
                  label: n(a)("wayStatus"),
                  "min-width": "120"
                }, null, 8, ["label"])
              ]),
              _: 1
            }, 8, ["data"])), [
              [O, t.loading]
            ]),
            i("div", ve, [
              i("div", he, [
                x(i("div", we, [
                  i("span", null, r(n(a)("goodsSelectPopupBeforeTip")), 1),
                  i("span", xe, r(g.value), 1),
                  i("span", null, r(n(a)("travelSelectPopupAfterTip")), 1)
                ], 512), [
                  [P, g.value]
                ]),
                x(s(c, {
                  type: "primary",
                  link: "",
                  onClick: B
                }, {
                  default: d(() => [
                    m(r(n(a)("goodsSelectPopupClearGoods")), 1)
                  ]),
                  _: 1
                }, 512), [
                  [P, g.value]
                ])
              ]),
              s(Y, {
                "current-page": t.page,
                "onUpdate:currentPage": e[4] || (e[4] = (o) => t.page = o),
                "page-size": t.limit,
                "onUpdate:pageSize": e[5] || (e[5] = (o) => t.limit = o),
                layout: "total, sizes, prev, pager, next, jumper",
                total: t.total,
                onSizeChange: e[6] || (e[6] = (o) => h()),
                onCurrentChange: h
              }, null, 8, ["current-page", "page-size", "total"])
            ])
          ]),
          _: 1
        }, 8, ["modelValue", "title"])
      ]);
    };
  }
}), Ge = /* @__PURE__ */ ce(be, [["__scopeId", "data-v-3e807a02"]]);
export {
  Ge as default
};
