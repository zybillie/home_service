import { ElInput as B, ElFormItem as H, ElOption as I, ElSelect as L, ElDatePicker as R, ElButton as q, ElForm as A, ElCard as G, ElTableColumn as J, ElTable as K, ElPagination as Q, ElLoadingDirective as W } from "element-plus/es";
import { defineComponent as X, reactive as Z, ref as P, openBlock as s, createElementBlock as p, createVNode as a, withCtx as n, createElementVNode as m, toDisplayString as i, unref as l, Fragment as V, renderList as C, createBlock as E, createTextVNode as u, withDirectives as ee, createCommentVNode as te } from "vue";
import ae from "/admin/assets/shared/core-shared.js";
import { t as r } from "/admin/assets/shared/admin-lang.js";
import { C as le, D as re } from "./vipcard-f4bcf641.js";
import { getTablePageStorage as oe, img as w, setTablePageStorage as ne } from "/admin/assets/shared/core-shared.js";
import { useRoute as ie, useRouter as se } from "vue-router";
import "/admin/assets/shared/core-shared.js";
const de = { class: "main-container" }, me = { class: "flex justify-between items-center" }, ce = { class: "text-page-title" }, pe = { class: "mt-[10px]" }, _e = ["src"], ue = {
  key: 1,
  class: "w-[50px] h-[50px] mr-[10px]",
  src: "",
  alt: ""
}, fe = ["title"], ge = { key: 0 }, he = ["onClick"], be = ["src"], ve = {
  key: 1,
  class: "w-[50px] h-[50px] mr-[10px] rounded-full",
  src: ae,
  alt: ""
}, ye = { class: "flex flex-col" }, xe = { class: "mt-[16px] flex justify-end" }, Ye = /* @__PURE__ */ X({
  __name: "order",
  setup(ke) {
    const D = ie(), S = se(), T = D.meta.title, t = Z({
      page: 1,
      limit: 10,
      total: 0,
      loading: !0,
      data: [],
      searchParam: {
        order_no: "",
        order_status: "",
        create_time: [],
        pay_time: []
      }
    }), b = P(), f = (d = 1) => {
      t.loading = !0, t.page = d, le({
        page: t.page,
        limit: t.limit,
        ...t.searchParam
      }).then((o) => {
        t.loading = !1, t.data = o.data.data, t.total = o.data.total, ne(t.page, t.limit, t.searchParam);
      }).catch(() => {
        t.loading = !1;
      });
    };
    f(oe(t.searchParam).page);
    const N = () => {
      var d;
      (d = b.value) == null || d.resetFields(), f();
    }, v = P([]);
    (() => {
      re().then((d) => {
        v.value = d.data;
      }).catch(() => {
      });
    })();
    const Y = (d) => {
      S.push(`/vipcard/order/detail?order_id=${d.order_id}`);
    };
    return (d, o) => {
      const F = B, g = H, y = I, z = L, x = R, h = q, M = A, k = G, _ = J, O = K, U = Q, $ = W;
      return s(), p("div", de, [
        a(k, {
          class: "box-card !border-none",
          shadow: "never"
        }, {
          default: n(() => [
            m("div", me, [
              m("span", ce, i(l(T)), 1)
            ]),
            a(k, {
              class: "box-card !border-none my-[10px] table-search-wrap",
              shadow: "never"
            }, {
              default: n(() => [
                a(M, {
                  inline: !0,
                  model: t.searchParam,
                  ref_key: "searchFormRef",
                  ref: b
                }, {
                  default: n(() => [
                    a(g, {
                      label: l(r)("orderNo"),
                      prop: "order_no"
                    }, {
                      default: n(() => [
                        a(F, {
                          modelValue: t.searchParam.order_no,
                          "onUpdate:modelValue": o[0] || (o[0] = (e) => t.searchParam.order_no = e),
                          placeholder: l(r)("orderNoPlaceholder")
                        }, null, 8, ["modelValue", "placeholder"])
                      ]),
                      _: 1
                    }, 8, ["label"]),
                    a(g, {
                      label: l(r)("orderStatus"),
                      prop: "order_status"
                    }, {
                      default: n(() => [
                        a(z, {
                          modelValue: t.searchParam.order_status,
                          "onUpdate:modelValue": o[1] || (o[1] = (e) => t.searchParam.order_status = e),
                          clearable: "",
                          class: "input-width"
                        }, {
                          default: n(() => [
                            a(y, {
                              label: l(r)("selectPlaceholder"),
                              value: ""
                            }, null, 8, ["label"]),
                            (s(!0), p(V, null, C(v.value, (e, c) => (s(), E(y, {
                              label: e.name,
                              value: c,
                              key: c
                            }, null, 8, ["label", "value"]))), 128))
                          ]),
                          _: 1
                        }, 8, ["modelValue"])
                      ]),
                      _: 1
                    }, 8, ["label"]),
                    a(g, {
                      label: l(r)("createTime"),
                      prop: "create_time"
                    }, {
                      default: n(() => [
                        a(x, {
                          modelValue: t.searchParam.create_time,
                          "onUpdate:modelValue": o[2] || (o[2] = (e) => t.searchParam.create_time = e),
                          type: "datetimerange",
                          "value-format": "YYYY-MM-DD HH:mm:ss",
                          "start-placeholder": l(r)("startDate"),
                          "end-placeholder": l(r)("endDate")
                        }, null, 8, ["modelValue", "start-placeholder", "end-placeholder"])
                      ]),
                      _: 1
                    }, 8, ["label"]),
                    a(g, {
                      label: l(r)("payTime"),
                      prop: "pay_time"
                    }, {
                      default: n(() => [
                        a(x, {
                          modelValue: t.searchParam.pay_time,
                          "onUpdate:modelValue": o[3] || (o[3] = (e) => t.searchParam.pay_time = e),
                          type: "datetimerange",
                          "value-format": "YYYY-MM-DD HH:mm:ss",
                          "start-placeholder": l(r)("startDate"),
                          "end-placeholder": l(r)("endDate")
                        }, null, 8, ["modelValue", "start-placeholder", "end-placeholder"])
                      ]),
                      _: 1
                    }, 8, ["label"]),
                    a(g, null, {
                      default: n(() => [
                        a(h, {
                          type: "primary",
                          onClick: o[4] || (o[4] = (e) => f())
                        }, {
                          default: n(() => [
                            u(i(l(r)("search")), 1)
                          ]),
                          _: 1
                        }),
                        a(h, {
                          onClick: o[5] || (o[5] = (e) => N())
                        }, {
                          default: n(() => [
                            u(i(l(r)("reset")), 1)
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
            m("div", pe, [
              ee((s(), E(O, {
                data: t.data,
                size: "large"
              }, {
                empty: n(() => [
                  m("span", null, i(t.loading ? "" : l(r)("emptyData")), 1)
                ]),
                default: n(() => [
                  a(_, {
                    prop: "order_no",
                    label: l(r)("orderNo"),
                    align: "left",
                    "min-width": "240"
                  }, null, 8, ["label"]),
                  a(_, {
                    "show-overflow-tooltip": !0,
                    label: l(r)("goodsInfo"),
                    align: "left",
                    "min-width": "200"
                  }, {
                    default: n(({ row: e }) => [
                      (s(!0), p(V, null, C(e.item, (c, j) => (s(), p("div", {
                        class: "flex items-center cursor-pointer",
                        key: j
                      }, [
                        c.item_image_thumb_small ? (s(), p("img", {
                          key: 0,
                          class: "w-[50px] h-[50px] mr-[10px]",
                          src: l(w)(c.item_image_thumb_small),
                          alt: ""
                        }, null, 8, _e)) : (s(), p("img", ue)),
                        m("a", {
                          href: "javascript:;",
                          class: "flex-1 multi-hidden ml-2",
                          title: c.item_name
                        }, i(c.item_name), 9, fe)
                      ]))), 128))
                    ]),
                    _: 1
                  }, 8, ["label"]),
                  a(_, {
                    label: l(r)("orderMoney"),
                    "min-width": "180",
                    align: "center"
                  }, {
                    default: n(({ row: e }) => [
                      u(i(e.order_money) + " ", 1),
                      e.pay ? (s(), p("div", ge, i(e.member_id !== e.pay.main_id && e.pay.status == 2 ? e.pay.pay_type_name : ""), 1)) : te("", !0)
                    ]),
                    _: 1
                  }, 8, ["label"]),
                  a(_, {
                    prop: "order_from_name",
                    label: l(r)("orderSource"),
                    align: "center",
                    "min-width": "200"
                  }, null, 8, ["label"]),
                  a(_, {
                    "show-overflow-tooltip": !0,
                    label: l(r)("memberInfo"),
                    align: "left",
                    "min-width": "200"
                  }, {
                    default: n(({ row: e }) => [
                      m("div", {
                        class: "flex items-center cursor-pointer",
                        onClick: (c) => d.toMember(e.member.member_id)
                      }, [
                        e.member.headimg ? (s(), p("img", {
                          key: 0,
                          class: "w-[50px] h-[50px] mr-[10px]",
                          src: l(w)(e.member.headimg),
                          alt: ""
                        }, null, 8, be)) : (s(), p("img", ve)),
                        m("div", ye, [
                          m("span", null, i(e.member.nickname || ""), 1),
                          m("span", null, i(e.member.mobile || ""), 1)
                        ])
                      ], 8, he)
                    ]),
                    _: 1
                  }, 8, ["label"]),
                  a(_, {
                    label: l(r)("createTime"),
                    "min-width": "180",
                    align: "center"
                  }, {
                    default: n(({ row: e }) => [
                      u(i(e.create_time || ""), 1)
                    ]),
                    _: 1
                  }, 8, ["label"]),
                  a(_, {
                    label: l(r)("orderStatus"),
                    "min-width": "180",
                    align: "center"
                  }, {
                    default: n(({ row: e }) => [
                      u(i(e.order_status_info.name), 1)
                    ]),
                    _: 1
                  }, 8, ["label"]),
                  a(_, {
                    label: l(r)("operation"),
                    fixed: "right",
                    width: "130",
                    align: "right"
                  }, {
                    default: n(({ row: e }) => [
                      a(h, {
                        type: "primary",
                        link: "",
                        onClick: (c) => Y(e)
                      }, {
                        default: n(() => [
                          u(i(l(r)("info")), 1)
                        ]),
                        _: 2
                      }, 1032, ["onClick"])
                    ]),
                    _: 1
                  }, 8, ["label"])
                ]),
                _: 1
              }, 8, ["data"])), [
                [$, t.loading]
              ]),
              m("div", xe, [
                a(U, {
                  "current-page": t.page,
                  "onUpdate:currentPage": o[6] || (o[6] = (e) => t.page = e),
                  "page-size": t.limit,
                  "onUpdate:pageSize": o[7] || (o[7] = (e) => t.limit = e),
                  layout: "total, sizes, prev, pager, next, jumper",
                  total: t.total,
                  onSizeChange: o[8] || (o[8] = (e) => f()),
                  onCurrentChange: f
                }, null, 8, ["current-page", "page-size", "total"])
              ])
            ])
          ]),
          _: 1
        })
      ]);
    };
  }
});
export {
  Ye as default
};
