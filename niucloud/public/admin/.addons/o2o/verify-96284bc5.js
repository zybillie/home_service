import { ElInput as N, ElFormItem as Y, ElOption as M, ElSelect as H, ElDatePicker as I, ElButton as q, ElForm as O, ElCard as A, ElTableColumn as G, ElTable as J, ElPagination as K, ElLoadingDirective as Q } from "element-plus/es";
import { defineComponent as W, reactive as X, ref as b, openBlock as m, createElementBlock as h, createVNode as t, withCtx as i, createElementVNode as c, toDisplayString as s, unref as r, Fragment as k, renderList as T, createBlock as V, createTextVNode as _, withDirectives as Z } from "vue";
import { t as o } from "/admin/assets/shared/admin-lang.js";
import { useRoute as ee } from "vue-router";
import { getVerifyRecord as le, getVerifyTypeList as te, getVerifierSelect as ae } from "/admin/assets/shared/core-shared.js";
import { _ as re } from "./verify-detail.vue_vue_type_script_setup_true_lang-8bc2ddef.js";

import "/admin/assets/shared/core-shared.js";
const oe = { class: "main-container" }, ie = { class: "flex justify-between items-center" }, ne = { class: "text-page-title" }, de = { class: "mt-[10px]" }, se = { class: "flex justify-end" }, me = { class: "mt-[16px] flex justify-end" }, Pe = /* @__PURE__ */ W({
  __name: "verify",
  setup(ce) {
    const P = ee(), L = P.meta.title, e = X({
      page: 1,
      limit: 10,
      total: 0,
      loading: !0,
      data: [],
      searchParam: {
        code: "",
        type: P.query.type || "",
        verifier_member_id: "",
        create_time: []
      }
    }), w = b(), p = (n = 1) => {
      e.loading = !0, e.page = n, le({
        page: e.page,
        limit: e.limit,
        ...e.searchParam
      }).then((a) => {
        e.loading = !1, e.data = a.data.data, e.total = a.data.total;
      }).catch(() => {
        e.loading = !1;
      });
    };
    p();
    const x = b([]);
    (() => {
      te().then((n) => {
        x.value = n.data;
      }).catch();
    })();
    const D = b([]);
    (() => {
      ae().then((n) => {
        D.value = n.data;
      }).catch();
    })();
    const F = (n) => {
      n && (n.resetFields(), p());
    };
    let y = b(null);
    const z = (n) => {
      y.value.setFormData({ code: n.code }), y.value.showDialog = !0;
    };
    return (n, a) => {
      const U = N, u = Y, v = M, C = H, R = I, g = q, S = O, E = A, f = G, $ = J, j = K, B = Q;
      return m(), h("div", oe, [
        t(E, {
          class: "box-card !border-none",
          shadow: "never"
        }, {
          default: i(() => [
            c("div", ie, [
              c("span", ne, s(r(L)), 1)
            ]),
            t(E, {
              class: "box-card mt-[10px] !border-none table-search-wrap",
              shadow: "never"
            }, {
              default: i(() => [
                t(S, {
                  inline: !0,
                  model: e.searchParam,
                  ref_key: "searchFormRef",
                  ref: w
                }, {
                  default: i(() => [
                    t(u, {
                      label: r(o)("verifyCode"),
                      prop: "code"
                    }, {
                      default: i(() => [
                        t(U, {
                          modelValue: e.searchParam.code,
                          "onUpdate:modelValue": a[0] || (a[0] = (l) => e.searchParam.code = l),
                          modelModifiers: { trim: !0 },
                          placeholder: r(o)("verifyCodePlaceholder")
                        }, null, 8, ["modelValue", "placeholder"])
                      ]),
                      _: 1
                    }, 8, ["label"]),
                    t(u, {
                      label: r(o)("verifyType"),
                      prop: "type"
                    }, {
                      default: i(() => [
                        t(C, {
                          modelValue: e.searchParam.type,
                          "onUpdate:modelValue": a[1] || (a[1] = (l) => e.searchParam.type = l),
                          clearable: "",
                          placeholder: r(o)("verifyTypePlaceholder"),
                          class: "input-width"
                        }, {
                          default: i(() => [
                            t(v, {
                              label: r(o)("selectPlaceholder"),
                              value: ""
                            }, null, 8, ["label"]),
                            (m(!0), h(k, null, T(x.value, (l, d) => (m(), V(v, {
                              label: l.name,
                              value: d,
                              key: d
                            }, null, 8, ["label", "value"]))), 128))
                          ]),
                          _: 1
                        }, 8, ["modelValue", "placeholder"])
                      ]),
                      _: 1
                    }, 8, ["label"]),
                    t(u, {
                      label: r(o)("verifyer"),
                      prop: "verifier_member_id"
                    }, {
                      default: i(() => [
                        t(C, {
                          modelValue: e.searchParam.verifier_member_id,
                          "onUpdate:modelValue": a[2] || (a[2] = (l) => e.searchParam.verifier_member_id = l),
                          clearable: "",
                          placeholder: r(o)("verifierPlaceholder"),
                          class: "input-width"
                        }, {
                          default: i(() => [
                            t(v, {
                              label: r(o)("selectPlaceholder"),
                              value: ""
                            }, null, 8, ["label"]),
                            (m(!0), h(k, null, T(D.value, (l, d) => (m(), V(v, {
                              label: l.member.nickname,
                              value: l.member_id,
                              key: d
                            }, null, 8, ["label", "value"]))), 128))
                          ]),
                          _: 1
                        }, 8, ["modelValue", "placeholder"])
                      ]),
                      _: 1
                    }, 8, ["label"]),
                    t(u, {
                      label: r(o)("verifyTime"),
                      prop: "create_time"
                    }, {
                      default: i(() => [
                        t(R, {
                          modelValue: e.searchParam.create_time,
                          "onUpdate:modelValue": a[3] || (a[3] = (l) => e.searchParam.create_time = l),
                          type: "datetimerange",
                          "value-format": "YYYY-MM-DD HH:mm:ss",
                          "start-placeholder": r(o)("startDate"),
                          "end-placeholder": r(o)("endDate")
                        }, null, 8, ["modelValue", "start-placeholder", "end-placeholder"])
                      ]),
                      _: 1
                    }, 8, ["label"]),
                    t(u, null, {
                      default: i(() => [
                        t(g, {
                          type: "primary",
                          onClick: a[4] || (a[4] = (l) => p())
                        }, {
                          default: i(() => [
                            _(s(r(o)("search")), 1)
                          ]),
                          _: 1
                        }),
                        t(g, {
                          onClick: a[5] || (a[5] = (l) => F(w.value))
                        }, {
                          default: i(() => [
                            _(s(r(o)("reset")), 1)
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
            c("div", de, [
              Z((m(), V($, {
                data: e.data,
                size: "large"
              }, {
                empty: i(() => [
                  c("span", null, s(e.loading ? "" : r(o)("emptyData")), 1)
                ]),
                default: i(() => [
                  t(f, {
                    label: r(o)("verifyTime"),
                    "min-width": "180",
                    align: "left",
                    "show-overflow-tooltip": !0
                  }, {
                    default: i(({ row: l }) => [
                      _(s(l.create_time || ""), 1)
                    ]),
                    _: 1
                  }, 8, ["label"]),
                  t(f, {
                    prop: "type_name",
                    label: r(o)("verifyType"),
                    align: "left",
                    "min-width": "150"
                  }, null, 8, ["label"]),
                  t(f, {
                    prop: "code",
                    "show-overflow-tooltip": !0,
                    label: r(o)("verifyCode"),
                    align: "left",
                    "min-width": "150"
                  }, null, 8, ["label"]),
                  t(f, {
                    label: r(o)("verifyer"),
                    "min-width": "180",
                    align: "center"
                  }, {
                    default: i(({ row: l }) => {
                      var d;
                      return [
                        _(s(l.is_admin == 1 ? "后台核销" : (d = l.member) == null ? void 0 : d.nickname), 1)
                      ];
                    }),
                    _: 1
                  }, 8, ["label"]),
                  t(f, {
                    label: r(o)("operation"),
                    align: "right",
                    fixed: "right",
                    width: "100"
                  }, {
                    default: i(({ row: l }) => [
                      c("div", se, [
                        t(g, {
                          type: "primary",
                          link: "",
                          onClick: (d) => z(l)
                        }, {
                          default: i(() => [
                            _(s(r(o)("详情")), 1)
                          ]),
                          _: 2
                        }, 1032, ["onClick"])
                      ])
                    ]),
                    _: 1
                  }, 8, ["label"])
                ]),
                _: 1
              }, 8, ["data"])), [
                [B, e.loading]
              ]),
              c("div", me, [
                t(j, {
                  "current-page": e.page,
                  "onUpdate:currentPage": a[6] || (a[6] = (l) => e.page = l),
                  "page-size": e.limit,
                  "onUpdate:pageSize": a[7] || (a[7] = (l) => e.limit = l),
                  layout: "total, sizes, prev, pager, next, jumper",
                  total: e.total,
                  onSizeChange: a[8] || (a[8] = (l) => p()),
                  onCurrentChange: p
                }, null, 8, ["current-page", "page-size", "total"])
              ])
            ]),
            t(re, {
              ref_key: "verifyDetailDialog",
              ref: y
            }, null, 512)
          ]),
          _: 1
        })
      ]);
    };
  }
});
export {
  Pe as default
};
