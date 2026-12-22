import { ElButton as J, ElInput as K, ElFormItem as Q, ElDatePicker as W, ElForm as X, ElTableColumn as Z, ElTable as ee, ElPagination as te, ElDialog as le, ElLoadingDirective as ae } from "element-plus/es";
import { defineComponent as oe, reactive as k, computed as D, ref as y, openBlock as E, createElementBlock as ne, createElementVNode as i, renderSlot as se, createVNode as n, withCtx as c, createTextVNode as g, toDisplayString as r, unref as o, withDirectives as b, vShow as w, createBlock as ie, nextTick as ce } from "vue";
import { t as l } from "/admin/assets/shared/admin-lang.js";
import { img as re } from "/admin/assets/shared/core-shared.js";
import { ElMessage as T } from "element-plus";
import { b as de } from "./tourism-5d7d7a2e.js";
import { c as pe } from "./cloneDeep-547a7b8b.js";
import "./tickets-select-popup.vue_vue_type_style_index_0_scoped_8e0a7bcd_lang-4ed993c7.js";
import { _ as me } from "./_plugin-vue_export-helper-dad06003.js";
import "/admin/assets/shared/core-shared.js";
import "./isArrayLike-62604998.js";
const ue = { class: "inline-block ml-[10px] text-[14px]" }, _e = { class: "text-primary mx-[2px]" }, fe = { class: "flex items-center" }, ge = { class: "min-w-[60px] h-[60px] flex items-center justify-center" }, he = ["src"], ve = ["title"], Se = { class: "mt-[16px] flex" }, xe = { class: "flex items-center flex-1" }, be = { class: "mr-[10px]" }, Pe = { class: "text-primary mx-[2px]" }, ke = { class: "dialog-footer" }, ye = /* @__PURE__ */ oe({
  __name: "tickets-select-popup",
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
  setup($, { expose: N, emit: F }) {
    const m = $, z = k({
      1: l("oneStar"),
      2: l("twoStar"),
      3: l("threeStar"),
      4: l("fourStar"),
      5: l("fiveStar")
    }), G = F, _ = D({
      get() {
        return m.modelValue;
      },
      set(a) {
        G("update:modelValue", a);
      }
    }), h = y(!1), d = k({}), f = D(() => Object.keys(d).length), t = k({
      page: 1,
      limit: 10,
      total: 0,
      loading: !0,
      data: [],
      searchParam: {
        scenic_name: "",
        create_time: "",
        goods_type: "scenic"
      }
    }), C = y(), x = y(), I = (a, e) => {
      let p = !1;
      for (let u = 0; u < a.length; u++)
        if (a[u].scenic_id == e.scenic_id) {
          p = !0;
          break;
        }
      p ? d["scenic_" + e.scenic_id] = e : delete d["scenic_" + e.scenic_id];
    }, R = (a) => {
      a.length ? a.forEach((e) => {
        d["scenic_" + e.scenic_id] = e;
      }) : t.data.forEach((e) => {
        delete d["scenic_" + e.scenic_id];
      });
    }, S = (a = 1, e = null) => {
      t.loading = !0, t.page = a;
      const p = pe(t.searchParam);
      de({
        page: t.page,
        limit: t.limit,
        ...p
      }).then((u) => {
        t.loading = !1, t.data = u.data.data, t.total = u.data.total, e && e(), V();
      }).catch(() => {
        t.loading = !1;
      });
    }, V = () => {
      ce(() => {
        if (x.value)
          for (let a = 0; a < t.data.length; a++)
            x.value.toggleRowSelection(t.data[a], !1), d["scenic_" + t.data[a].scenic_id] && x.value.toggleRowSelection(t.data[a], !0);
      });
    }, j = (a) => {
      a && (a.resetFields(), S());
    }, A = () => {
      S(1, () => {
        if (_.value) {
          const a = [];
          for (let e = 0; e < t.data.length; e++)
            _.value.indexOf(t.data[e].scenic_id) != -1 && (a.push(t.data[e].scenic_id), d["scenic_" + t.data[e].scenic_id] = t.data[e]);
          _.value = a;
        }
      }), h.value = !0;
    }, B = () => {
      for (const a in d)
        delete d[a];
      V();
    }, L = () => {
      if (m.min && f.value < m.min) {
        T({
          type: "warning",
          message: `${l("ticketsSelectPopupGoodsMinTip")}${m.min}${l("goodsSelectPopupPiece")}`
        });
        return;
      }
      if (m.max && m.max > 0 && f.value && f.value > m.max) {
        T({
          type: "warning",
          message: `${l("ticketsSelectPopupGoodsMaxTip")}${m.max}${l("goodsSelectPopupPiece")}`
        });
        return;
      }
      const a = [];
      for (const e in d)
        a.push(parseInt(e.replace("scenic_", "")));
      _.value.splice(0, _.value.length, ...a), h.value = !1;
    };
    return N({
      showDialog: h,
      selectScenic: d,
      selectGoodsNum: f
    }), (a, e) => {
      const p = J, u = K, P = Q, M = W, U = X, v = Z, Y = ee, H = te, O = le, q = ae;
      return E(), ne("div", null, [
        i("div", { onClick: A }, [
          se(a.$slots, "default", {}, () => [
            n(p, null, {
              default: c(() => [
                g(r(o(l)("ticketsSelectPopupAllTickets")), 1)
              ]),
              _: 1
            }),
            b(i("div", ue, [
              i("span", null, r(o(l)("goodsSelectPopupSelect")), 1),
              i("span", _e, r(_.value.length), 1),
              i("span", null, r(o(l)("goodsSelectPopupPiece")), 1)
            ], 512), [
              [w, _.value.length]
            ])
          ], !0)
        ]),
        n(O, {
          modelValue: h.value,
          "onUpdate:modelValue": e[8] || (e[8] = (s) => h.value = s),
          title: o(l)("ticketsSelectPopupSelectGoodsDialog"),
          width: "1000px",
          "destroy-on-close": !0,
          "close-on-click-modal": !1
        }, {
          footer: c(() => [
            i("span", ke, [
              n(p, {
                onClick: e[7] || (e[7] = (s) => h.value = !1)
              }, {
                default: c(() => [
                  g(r(o(l)("cancel")), 1)
                ]),
                _: 1
              }),
              n(p, {
                type: "primary",
                onClick: L
              }, {
                default: c(() => [
                  g(r(o(l)("confirm")), 1)
                ]),
                _: 1
              })
            ])
          ]),
          default: c(() => [
            n(U, {
              inline: !0,
              model: t.searchParam,
              ref_key: "searchFormRef",
              ref: C
            }, {
              default: c(() => [
                n(P, {
                  label: o(l)("scenicNameSelectPopup"),
                  prop: "scenic_name",
                  class: "form-item-wrap"
                }, {
                  default: c(() => [
                    n(u, {
                      modelValue: t.searchParam.scenic_name,
                      "onUpdate:modelValue": e[0] || (e[0] = (s) => t.searchParam.scenic_name = s),
                      placeholder: o(l)("scenicNameSelectPopupPlaceholder"),
                      maxlength: "60"
                    }, null, 8, ["modelValue", "placeholder"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                n(P, {
                  label: o(l)("createTime"),
                  prop: "create_time",
                  class: "form-item-wrap"
                }, {
                  default: c(() => [
                    n(M, {
                      modelValue: t.searchParam.create_time,
                      "onUpdate:modelValue": e[1] || (e[1] = (s) => t.searchParam.create_time = s),
                      type: "datetimerange",
                      "value-format": "YYYY-MM-DD HH:mm:ss",
                      "start-placeholder": o(l)("startDate"),
                      "end-placeholder": o(l)("endDate")
                    }, null, 8, ["modelValue", "start-placeholder", "end-placeholder"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                n(P, { class: "form-item-wrap" }, {
                  default: c(() => [
                    n(p, {
                      type: "primary",
                      onClick: e[2] || (e[2] = (s) => S())
                    }, {
                      default: c(() => [
                        g(r(o(l)("search")), 1)
                      ]),
                      _: 1
                    }),
                    n(p, {
                      onClick: e[3] || (e[3] = (s) => j(C.value))
                    }, {
                      default: c(() => [
                        g(r(o(l)("reset")), 1)
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                })
              ]),
              _: 1
            }, 8, ["model"]),
            b((E(), ie(Y, {
              data: t.data,
              size: "large",
              ref_key: "scenicListTableRef",
              ref: x,
              "max-height": "400",
              onSelect: I,
              onSelectAll: R
            }, {
              empty: c(() => [
                i("span", null, r(t.loading ? "" : o(l)("emptyData")), 1)
              ]),
              default: c(() => [
                n(v, {
                  type: "selection",
                  width: "55"
                }),
                n(v, {
                  "show-overflow-tooltip": !0,
                  label: o(l)("scenicInfo"),
                  "min-width": "180",
                  align: "left"
                }, {
                  default: c(({ row: s }) => [
                    i("div", fe, [
                      i("div", ge, [
                        i("img", {
                          class: "max-w-[60px] max-h-[60px]",
                          src: o(re)(s.cover_thumb_small)
                        }, null, 8, he)
                      ]),
                      i("a", {
                        href: "javascript:;",
                        title: s.scenic_name,
                        class: "multi-hidden ml-2"
                      }, r(s.scenic_name), 9, ve)
                    ])
                  ]),
                  _: 1
                }, 8, ["label"]),
                n(v, {
                  prop: "scenic_star",
                  label: o(l)("scenicStar"),
                  "min-width": "100"
                }, {
                  default: c(({ row: s }) => [
                    g(r(z[s.scenic_level]), 1)
                  ]),
                  _: 1
                }, 8, ["label"]),
                n(v, {
                  prop: "full_address",
                  label: o(l)("scenicFullAddress"),
                  "min-width": "150"
                }, null, 8, ["label"]),
                n(v, {
                  prop: "status_name",
                  label: o(l)("scenicStatus"),
                  "min-width": "100"
                }, null, 8, ["label"]),
                n(v, {
                  prop: "create_time",
                  label: o(l)("goodsSelectPopupCreateTime"),
                  "min-width": "120"
                }, null, 8, ["label"])
              ]),
              _: 1
            }, 8, ["data"])), [
              [q, t.loading]
            ]),
            i("div", Se, [
              i("div", xe, [
                b(i("div", be, [
                  i("span", null, r(o(l)("goodsSelectPopupBeforeTip")), 1),
                  i("span", Pe, r(f.value), 1),
                  i("span", null, r(o(l)("ticketsSelectPopupAfterTip")), 1)
                ], 512), [
                  [w, f.value]
                ]),
                b(n(p, {
                  type: "primary",
                  link: "",
                  onClick: B
                }, {
                  default: c(() => [
                    g(r(o(l)("goodsSelectPopupClearGoods")), 1)
                  ]),
                  _: 1
                }, 512), [
                  [w, f.value]
                ])
              ]),
              n(H, {
                "current-page": t.page,
                "onUpdate:currentPage": e[4] || (e[4] = (s) => t.page = s),
                "page-size": t.limit,
                "onUpdate:pageSize": e[5] || (e[5] = (s) => t.limit = s),
                layout: "total, sizes, prev, pager, next, jumper",
                total: t.total,
                onSizeChange: e[6] || (e[6] = (s) => S()),
                onCurrentChange: S
              }, null, 8, ["current-page", "page-size", "total"])
            ])
          ]),
          _: 1
        }, 8, ["modelValue", "title"])
      ]);
    };
  }
}), Ie = /* @__PURE__ */ me(ye, [["__scopeId", "data-v-8e0a7bcd"]]);
export {
  Ie as default
};
