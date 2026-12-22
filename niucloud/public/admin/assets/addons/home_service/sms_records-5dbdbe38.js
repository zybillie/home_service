import { ElInput as K, ElFormItem as M, ElOption as O, ElOptionGroup as H, ElSelect as I, ElDatePicker as G, ElButton as q, ElForm as A, ElCard as J, ElTableColumn as Q, ElTable as W, ElPagination as X, ElLoadingDirective as Z } from "element-plus/es";
import { defineComponent as ee, reactive as V, ref as L, openBlock as u, createElementBlock as k, createVNode as l, withCtx as r, createElementVNode as b, toDisplayString as f, unref as n, Fragment as T, renderList as F, createBlock as E, createTextVNode as x, withDirectives as te } from "vue";
import { t as a } from "/admin/assets/shared/admin-lang.js";
import { getNoticeList as le, getSmsLog as ae } from "/admin/assets/shared/core-shared.js";
import { _ as oe } from "./sms-records-info.vue_vue_type_script_setup_true_lang-6b65e40b.js";
import { useRoute as ne } from "vue-router";
const re = { class: "main-container" }, ie = { class: "flex justify-between items-center" }, se = { class: "text-page-title" }, ce = { class: "mt-[10px]" }, de = { class: "mt-[16px] flex justify-end" }, ve = /* @__PURE__ */ ee({
  __name: "sms_records",
  setup(me) {
    const N = ne().meta.title, t = V({
      page: 1,
      limit: 10,
      total: 0,
      loading: !0,
      data: [],
      searchParam: {
        key: "",
        mobile: "",
        create_time: []
      }
    }), d = V({
      buyer: {
        label: a("buyerNotice"),
        list: []
      },
      seller: {
        label: a("sellerNotice"),
        list: []
      }
    });
    (async () => {
      le({}).then((i) => {
        d.buyer.list = [], d.seller.list = [], i.data.forEach((e) => {
          if (e.notice.length) {
            const p = [], s = [];
            Object.keys(e.notice).forEach((h, P) => {
              const c = e.notice[h];
              c.addon_name = e.title, c.receiver_type == 1 ? p.push({ name: c.name, value: c.key }) : s.push({ name: c.name, value: c.key });
            }), p.length && (p.unshift({ name: e.title, value: e.key, disabled: !0 }), d.buyer.list = d.buyer.list.concat(p)), s.length && (s.unshift({ name: e.title, value: e.key, disabled: !0 }), d.seller.list = d.seller.list.concat(s));
          }
        });
      }).catch((i) => {
      });
    })();
    const D = L(), m = (i = 1) => {
      t.loading = !0, t.page = i, ae({
        page: t.page,
        limit: t.limit,
        ...t.searchParam
      }).then((e) => {
        t.loading = !1, t.data = e.data.data, t.total = e.data.total;
      }).catch(() => {
        t.loading = !1;
      });
    };
    m();
    const z = (i) => {
      i && (i.resetFields(), m());
    }, g = L(null), S = (i) => {
      g.value.setFormData(i), g.value.showDialog = !0;
    };
    return (i, e) => {
      const p = K, s = M, h = O, P = H, c = I, U = G, y = q, $ = A, w = J, _ = Q, j = W, B = X, R = Z;
      return u(), k("div", re, [
        l(w, {
          class: "box-card !border-none",
          shadow: "never"
        }, {
          default: r(() => [
            b("div", ie, [
              b("span", se, f(n(N)), 1)
            ]),
            l(w, {
              class: "box-card !border-none my-[10px] table-search-wrap",
              shadow: "never"
            }, {
              default: r(() => [
                l($, {
                  inline: !0,
                  model: t.searchParam,
                  ref_key: "searchFormRef",
                  ref: D
                }, {
                  default: r(() => [
                    l(s, {
                      label: n(a)("searchReceiver"),
                      prop: "mobile"
                    }, {
                      default: r(() => [
                        l(p, {
                          modelValue: t.searchParam.mobile,
                          "onUpdate:modelValue": e[0] || (e[0] = (o) => t.searchParam.mobile = o),
                          modelModifiers: { trim: !0 },
                          placeholder: n(a)("receiverPlaceholder")
                        }, null, 8, ["modelValue", "placeholder"])
                      ]),
                      _: 1
                    }, 8, ["label"]),
                    l(s, {
                      label: n(a)("noticeKey"),
                      prop: "key"
                    }, {
                      default: r(() => [
                        l(c, {
                          modelValue: t.searchParam.key,
                          "onUpdate:modelValue": e[1] || (e[1] = (o) => t.searchParam.key = o),
                          clearable: "",
                          placeholder: n(a)("noticeKeyPlaceholder"),
                          class: "input-width"
                        }, {
                          default: r(() => [
                            (u(!0), k(T, null, F(d, (o, C) => (u(), E(P, {
                              key: C,
                              label: o.label
                            }, {
                              default: r(() => [
                                (u(!0), k(T, null, F(o.list, (v, Y) => (u(), E(h, {
                                  label: v.name,
                                  value: v.value,
                                  disabled: v.disabled ?? !1,
                                  key: Y
                                }, null, 8, ["label", "value", "disabled"]))), 128))
                              ]),
                              _: 2
                            }, 1032, ["label"]))), 128))
                          ]),
                          _: 1
                        }, 8, ["modelValue", "placeholder"])
                      ]),
                      _: 1
                    }, 8, ["label"]),
                    l(s, {
                      label: n(a)("createTime"),
                      prop: "create_time"
                    }, {
                      default: r(() => [
                        l(U, {
                          modelValue: t.searchParam.create_time,
                          "onUpdate:modelValue": e[2] || (e[2] = (o) => t.searchParam.create_time = o),
                          type: "datetimerange",
                          "value-format": "YYYY-MM-DD HH:mm:ss",
                          "start-placeholder": n(a)("startDate"),
                          "end-placeholder": n(a)("endDate")
                        }, null, 8, ["modelValue", "start-placeholder", "end-placeholder"])
                      ]),
                      _: 1
                    }, 8, ["label"]),
                    l(s, null, {
                      default: r(() => [
                        l(y, {
                          type: "primary",
                          onClick: e[3] || (e[3] = (o) => m())
                        }, {
                          default: r(() => [
                            x(f(n(a)("search")), 1)
                          ]),
                          _: 1
                        }),
                        l(y, {
                          onClick: e[4] || (e[4] = (o) => z(D.value))
                        }, {
                          default: r(() => [
                            x(f(n(a)("reset")), 1)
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
            b("div", ce, [
              te((u(), E(j, {
                data: t.data,
                size: "large"
              }, {
                empty: r(() => [
                  b("span", null, f(t.loading ? "" : n(a)("emptyData")), 1)
                ]),
                default: r(() => [
                  l(_, {
                    prop: "name",
                    label: n(a)("noticeKey"),
                    "min-width": "120"
                  }, null, 8, ["label"]),
                  l(_, {
                    prop: "sms_type_name",
                    label: n(a)("smsType"),
                    "min-width": "120"
                  }, null, 8, ["label"]),
                  l(_, {
                    prop: "mobile",
                    label: n(a)("receiver"),
                    "min-width": "120"
                  }, null, 8, ["label"]),
                  l(_, {
                    prop: "create_time",
                    label: n(a)("createTime"),
                    "min-width": "140"
                  }, null, 8, ["label"]),
                  l(_, {
                    label: n(a)("operation"),
                    align: "right",
                    fixed: "right",
                    width: "100"
                  }, {
                    default: r(({ row: o }) => [
                      l(y, {
                        type: "primary",
                        link: "",
                        onClick: (C) => S(o)
                      }, {
                        default: r(() => [
                          x(f(n(a)("info")), 1)
                        ]),
                        _: 2
                      }, 1032, ["onClick"])
                    ]),
                    _: 1
                  }, 8, ["label"])
                ]),
                _: 1
              }, 8, ["data"])), [
                [R, t.loading]
              ]),
              b("div", de, [
                l(B, {
                  "current-page": t.page,
                  "onUpdate:currentPage": e[5] || (e[5] = (o) => t.page = o),
                  "page-size": t.limit,
                  "onUpdate:pageSize": e[6] || (e[6] = (o) => t.limit = o),
                  layout: "total, sizes, prev, pager, next, jumper",
                  total: t.total,
                  onSizeChange: e[7] || (e[7] = (o) => m()),
                  onCurrentChange: m
                }, null, 8, ["current-page", "page-size", "total"])
              ])
            ]),
            l(oe, {
              ref_key: "recordsDialog",
              ref: g,
              onComplete: m
            }, null, 512)
          ]),
          _: 1
        })
      ]);
    };
  }
});
export {
  ve as default
};
