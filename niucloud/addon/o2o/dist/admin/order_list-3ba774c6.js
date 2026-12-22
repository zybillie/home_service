import { ElOption as G, ElSelect as q, ElInput as A, ElFormItem as J, ElDatePicker as K, ElButton as Q, ElForm as W, ElCard as X, ElTabPane as Z, ElTabs as ee, ElTableColumn as ae, ElTable as te, ElPagination as le, ElLoadingDirective as oe } from "element-plus/es";
import { defineComponent as re, ref as y, reactive as ne, openBlock as d, createElementBlock as m, createVNode as t, withCtx as n, createElementVNode as p, toDisplayString as s, unref as l, Fragment as v, renderList as P, createBlock as k, createTextVNode as x, withDirectives as se, createCommentVNode as N } from "vue";
import { _ as de } from "./goods_default-73d50e43.js";
import { t as o } from "/admin/assets/shared/admin-lang.js";
import { g as ie, a as me, b as pe, c as _e } from "./order-fdefca85.js";
import { getTablePageStorage as ce, img as ue, setTablePageStorage as fe } from "/admin/assets/shared/core-shared.js";
import { useRoute as be, useRouter as he } from "vue-router";
import { _ as ge } from "./_plugin-vue_export-helper-dad06003.js";
import "/admin/assets/shared/core-shared.js";
const ye = { class: "main-container" }, xe = { class: "flex justify-between items-center" }, ve = { class: "text-page-title" }, Pe = { class: "text-[14px]" }, Ve = { class: "flex cursor-pointer" }, ke = { class: "flex items-center min-w-[50px] mr-[10px]" }, we = ["src"], De = {
  key: 1,
  class: "w-[50px] h-[50px]",
  src: de,
  alt: ""
}, Ee = { class: "flex flex-col" }, Te = { class: "multi-hidden text-[14px]" }, Ce = { class: "text-[12px] text-[#999]" }, Fe = { class: "flex flex-col" }, Ne = {
  key: 0,
  class: "text-[14px]"
}, Se = { key: 0 }, Ue = {
  key: 1,
  class: "text-[13px]"
}, Ye = { class: "text-[13px] mt-[5px]" }, ze = {
  key: 0,
  class: "text-[14px]"
}, Me = { key: 0 }, Oe = {
  key: 1,
  class: "text-[14px]"
}, Be = { class: "text-[14px]" }, He = { class: "text-[14px]" }, Ie = { class: "mt-[16px] flex justify-end" }, Le = /* @__PURE__ */ re({
  __name: "order_list",
  setup(Re) {
    const S = be(), U = he(), Y = S.meta.title, w = y(""), z = y([]), D = y([]), E = y([]);
    (async () => {
      z.value = await (await ie()).data, D.value = await (await me()).data, E.value = await (await pe()).data;
    })();
    const a = ne({
      page: 1,
      limit: 10,
      total: 0,
      loading: !0,
      data: [],
      searchParam: {
        search_type: "order_no",
        search_name: "",
        pay_type: "",
        order_from: "",
        status: "",
        create_time: [],
        pay_time: [],
        activity_type: "exchange"
      }
    }), T = y(), f = (_ = 1) => {
      a.loading = !0, a.page = _, _e({
        page: a.page,
        limit: a.limit,
        ...a.searchParam
      }).then((r) => {
        a.loading = !1, a.data = r.data.data.map((c) => (c.order_goods.forEach((h) => {
          h.rowNum = c.order_goods.length;
        }), c)), a.total = r.data.total, fe(a.page, a.limit, a.searchParam);
      }).catch(() => {
        a.loading = !1;
      });
    };
    f(ce(a.searchParam).page);
    const M = (_) => {
      a.searchParam.status = _, f();
    }, O = (_) => {
      U.push("/shop/order/detail?order_id=" + _.order_id);
    }, B = (_) => {
      _ && (_.resetFields(), f());
    };
    return (_, r) => {
      const c = G, h = q, H = A, b = J, C = K, V = Q, I = W, F = X, g = Z, L = ee, u = ae, R = te, $ = le, j = oe;
      return d(), m("div", ye, [
        t(F, {
          class: "box-card !border-none",
          shadow: "never"
        }, {
          default: n(() => [
            p("div", xe, [
              p("span", ve, s(l(Y)), 1)
            ]),
            t(F, {
              class: "box-card !border-none my-[10px] table-search-wrap",
              shadow: "never"
            }, {
              default: n(() => [
                t(I, {
                  inline: !0,
                  model: a.searchParam,
                  ref_key: "searchFormRef",
                  ref: T
                }, {
                  default: n(() => [
                    t(b, {
                      label: l(o)("orderInfo"),
                      prop: "search_name"
                    }, {
                      default: n(() => [
                        t(h, {
                          modelValue: a.searchParam.search_type,
                          "onUpdate:modelValue": r[0] || (r[0] = (e) => a.searchParam.search_type = e),
                          clearable: "",
                          class: "input-item"
                        }, {
                          default: n(() => [
                            t(c, {
                              label: l(o)("orderNo"),
                              value: "order_no"
                            }, null, 8, ["label"]),
                            t(c, {
                              label: l(o)("outTradeNo"),
                              value: "out_trade_no"
                            }, null, 8, ["label"])
                          ]),
                          _: 1
                        }, 8, ["modelValue"]),
                        t(H, {
                          class: "input-item ml-3",
                          modelValue: a.searchParam.search_name,
                          "onUpdate:modelValue": r[1] || (r[1] = (e) => a.searchParam.search_name = e),
                          modelModifiers: { trim: !0 }
                        }, null, 8, ["modelValue"])
                      ]),
                      _: 1
                    }, 8, ["label"]),
                    t(b, {
                      label: l(o)("payType"),
                      prop: "pay_type"
                    }, {
                      default: n(() => [
                        t(h, {
                          modelValue: a.searchParam.pay_type,
                          "onUpdate:modelValue": r[2] || (r[2] = (e) => a.searchParam.pay_type = e),
                          clearable: "",
                          class: "input-item"
                        }, {
                          default: n(() => [
                            (d(!0), m(v, null, P(D.value, (e, i) => (d(), k(c, {
                              key: i,
                              label: e.name,
                              value: e.key
                            }, null, 8, ["label", "value"]))), 128))
                          ]),
                          _: 1
                        }, 8, ["modelValue"])
                      ]),
                      _: 1
                    }, 8, ["label"]),
                    t(b, {
                      label: l(o)("fromType"),
                      prop: "order_from"
                    }, {
                      default: n(() => [
                        t(h, {
                          modelValue: a.searchParam.order_from,
                          "onUpdate:modelValue": r[3] || (r[3] = (e) => a.searchParam.order_from = e),
                          clearable: "",
                          class: "input-item"
                        }, {
                          default: n(() => [
                            (d(!0), m(v, null, P(E.value, (e, i) => (d(), k(c, {
                              key: i,
                              label: e,
                              value: i
                            }, null, 8, ["label", "value"]))), 128))
                          ]),
                          _: 1
                        }, 8, ["modelValue"])
                      ]),
                      _: 1
                    }, 8, ["label"]),
                    t(b, {
                      label: l(o)("createTime"),
                      prop: "create_time"
                    }, {
                      default: n(() => [
                        t(C, {
                          modelValue: a.searchParam.create_time,
                          "onUpdate:modelValue": r[4] || (r[4] = (e) => a.searchParam.create_time = e),
                          type: "datetimerange",
                          "value-format": "YYYY-MM-DD HH:mm:ss",
                          "start-placeholder": l(o)("startDate"),
                          "end-placeholder": l(o)("endDate")
                        }, null, 8, ["modelValue", "start-placeholder", "end-placeholder"])
                      ]),
                      _: 1
                    }, 8, ["label"]),
                    t(b, {
                      label: l(o)("payTime"),
                      prop: "pay_time"
                    }, {
                      default: n(() => [
                        t(C, {
                          modelValue: a.searchParam.pay_time,
                          "onUpdate:modelValue": r[5] || (r[5] = (e) => a.searchParam.pay_time = e),
                          type: "datetimerange",
                          "value-format": "YYYY-MM-DD HH:mm:ss",
                          "start-placeholder": l(o)("startDate"),
                          "end-placeholder": l(o)("endDate")
                        }, null, 8, ["modelValue", "start-placeholder", "end-placeholder"])
                      ]),
                      _: 1
                    }, 8, ["label"]),
                    t(b, null, {
                      default: n(() => [
                        t(V, {
                          type: "primary",
                          onClick: r[6] || (r[6] = (e) => f())
                        }, {
                          default: n(() => [
                            x(s(l(o)("search")), 1)
                          ]),
                          _: 1
                        }),
                        t(V, {
                          onClick: r[7] || (r[7] = (e) => B(T.value))
                        }, {
                          default: n(() => [
                            x(s(l(o)("reset")), 1)
                          ]),
                          _: 1
                        })
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                }, 8, ["model"])
              ]),
              _: 1
            }),
            t(L, {
              modelValue: w.value,
              "onUpdate:modelValue": r[8] || (r[8] = (e) => w.value = e),
              class: "demo-tabs",
              onTabChange: M
            }, {
              default: n(() => [
                t(g, {
                  label: l(o)("all"),
                  name: ""
                }, null, 8, ["label"]),
                t(g, {
                  label: l(o)("toBeShipped"),
                  name: "2"
                }, null, 8, ["label"]),
                t(g, {
                  label: l(o)("shipped"),
                  name: "3"
                }, null, 8, ["label"]),
                t(g, {
                  label: l(o)("completed"),
                  name: "5"
                }, null, 8, ["label"]),
                t(g, {
                  label: l(o)("closed"),
                  name: "-1"
                }, null, 8, ["label"])
              ]),
              _: 1
            }, 8, ["modelValue"]),
            se((d(), k(R, {
              data: a.data,
              size: "large"
            }, {
              empty: n(() => [
                p("span", null, s(a.loading ? "" : l(o)("emptyData")), 1)
              ]),
              default: n(() => [
                t(u, {
                  label: l(o)("orderNo"),
                  "min-width": "250"
                }, {
                  default: n(({ row: e }) => [
                    p("span", Pe, s(e.order_no), 1)
                  ]),
                  _: 1
                }, 8, ["label"]),
                t(u, {
                  label: l(o)("orderGoods"),
                  "min-width": "350"
                }, {
                  default: n(({ row: e }) => [
                    (d(!0), m(v, null, P(e.order_goods, (i) => (d(), m("div", Ve, [
                      p("div", ke, [
                        i.goods_image_thumb_small ? (d(), m("img", {
                          key: 0,
                          class: "w-[50px] h-[50px]",
                          src: l(ue)(i.goods_image_thumb_small),
                          alt: ""
                        }, null, 8, we)) : (d(), m("img", De))
                      ]),
                      p("div", Ee, [
                        p("p", Te, s(i.goods_name), 1),
                        p("span", Ce, s(i.sku_name), 1)
                      ])
                    ]))), 256))
                  ]),
                  _: 1
                }, 8, ["label"]),
                t(u, {
                  label: l(o)("goodsPriceNumber"),
                  "min-width": "200"
                }, {
                  default: n(({ row: e }) => [
                    (d(!0), m(v, null, P(e.order_goods, (i) => (d(), m("div", Fe, [
                      e.activity_type == "exchange" ? (d(), m("span", Ne, [
                        x(s(i.extend.point) + s(l(o)("point")) + " ", 1),
                        parseFloat(i.extend.price) ? (d(), m("span", Se, "+￥" + s(i.extend.price), 1)) : N("", !0)
                      ])) : (d(), m("span", Ue, "￥" + s(i.price), 1)),
                      p("span", Ye, s(i.num) + s(l(o)("piece")), 1)
                    ]))), 256))
                  ]),
                  _: 1
                }, 8, ["label"]),
                t(u, {
                  label: l(o)("orderMoney"),
                  "min-width": "200"
                }, {
                  default: n(({ row: e }) => [
                    e.activity_type == "exchange" ? (d(), m("span", ze, [
                      x(s(e.point) + s(l(o)("point")) + " ", 1),
                      parseFloat(e.order_money) ? (d(), m("span", Me, "+￥" + s(e.order_money), 1)) : N("", !0)
                    ])) : (d(), m("span", Oe, "￥" + s(e.order_money), 1))
                  ]),
                  _: 1
                }, 8, ["label"]),
                t(u, {
                  label: l(o)("createTime"),
                  "min-width": "200"
                }, {
                  default: n(({ row: e }) => [
                    p("span", Be, s(e.create_time), 1)
                  ]),
                  _: 1
                }, 8, ["label"]),
                t(u, {
                  label: l(o)("orderStatus"),
                  "min-width": "100"
                }, {
                  default: n(({ row: e }) => [
                    p("span", He, s(e.status_name.name), 1)
                  ]),
                  _: 1
                }, 8, ["label"]),
                t(u, {
                  label: l(o)("操作"),
                  fixed: "right",
                  align: "right",
                  "min-width": "100"
                }, {
                  default: n(({ row: e }) => [
                    t(V, {
                      type: "primary",
                      link: "",
                      onClick: (i) => O(e)
                    }, {
                      default: n(() => [
                        x(s(l(o)("info")), 1)
                      ]),
                      _: 2
                    }, 1032, ["onClick"])
                  ]),
                  _: 1
                }, 8, ["label"])
              ]),
              _: 1
            }, 8, ["data"])), [
              [j, a.loading]
            ]),
            p("div", Ie, [
              t($, {
                "current-page": a.page,
                "onUpdate:currentPage": r[9] || (r[9] = (e) => a.page = e),
                "page-size": a.limit,
                "onUpdate:pageSize": r[10] || (r[10] = (e) => a.limit = e),
                layout: "total, sizes, prev, pager, next, jumper",
                total: a.total,
                onSizeChange: r[11] || (r[11] = (e) => f()),
                onCurrentChange: f
              }, null, 8, ["current-page", "page-size", "total"])
            ])
          ]),
          _: 1
        })
      ]);
    };
  }
});
const Ze = /* @__PURE__ */ ge(Le, [["__scopeId", "data-v-0361ef1a"]]);
export {
  Ze as default
};
