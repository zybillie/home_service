import { ElButton as q, ElInput as A, ElFormItem as G, ElDatePicker as J, ElForm as K, ElCard as W, ElTableColumn as X, ElIcon as Z, ElTooltip as ee, ElTag as te, ElTable as ae, ElPagination as le, ElLoadingDirective as ne } from "element-plus/es";
import { defineComponent as re, ref as E, reactive as oe, resolveComponent as ie, openBlock as _, createElementBlock as h, createVNode as t, withCtx as o, createElementVNode as c, toDisplayString as s, unref as n, createTextVNode as u, withDirectives as se, createBlock as ce, createCommentVNode as v, Fragment as de, renderList as me } from "vue";
import { t as a } from "/admin/assets/shared/admin-lang.js";
import { useRouter as pe, useRoute as ue } from "vue-router";
import { ElMessage as ge, ElMessageBox as _e } from "element-plus";
import { _ as he } from "./detail.vue_vue_type_style_index_0_lang-777e0323.js";
import { getTablePageStorage as y, debounce as fe, setTablePageStorage as be } from "/admin/assets/shared/core-shared.js";
import { m as ke, n as ve, o as ye, p as Ce } from "./recharge-61177bcf.js";
import "/admin/assets/shared/core-shared.js";
const Pe = { class: "main-container" }, xe = { class: "flex justify-between items-center" }, Ee = { class: "text-page-title" }, De = { key: 0 }, Ve = { key: 1 }, Te = { style: { display: "inline-flex", "align-items": "center" } }, Re = { class: "mr-[5px]" }, $e = { class: "mt-[16px] flex justify-end" }, Ye = /* @__PURE__ */ re({
  __name: "list",
  setup(Ne) {
    const f = pe(), D = ue().meta.title, C = E(), l = oe({
      page: 1,
      limit: 10,
      total: 0,
      loading: !1,
      data: [],
      searchParam: {
        create_time: [],
        recharge_name: ""
      }
    }), g = (i = 1) => {
      l.loading = !0, l.page = i, ve({
        page: l.page,
        limit: l.limit,
        ...l.searchParam
      }).then((r) => {
        l.loading = !1, l.data = r.data.data, l.total = r.data.total, be(l.page, l.limit, l.searchParam);
      }).catch(() => {
        l.loading = !1;
      });
    };
    g(y(l.searchParam).page);
    const V = (i) => {
      i && (i.resetFields(), g());
    }, T = () => {
      f.push("/recharge/package/edit");
    }, R = (i) => {
      f.push("/recharge/package/edit?recharge_id=" + i.recharge_id);
    }, b = E(null), $ = (i) => {
      const r = { id: i };
      b.value.setFormData(r), b.value.showDialog = !0;
    }, N = (i) => {
      i.status = i.status === 1 ? 0 : 1;
      const r = {
        recharge_id: i.recharge_id,
        status: i.status
      };
      ye(r);
    }, F = {
      number: /^\d{0,10}$/,
      digit: /^\d{0,10}(.?\d{0,2})$/
    }, B = fe((i, r) => {
      if (isNaN(i) || !F.number.test(i)) {
        ge({
          type: "warning",
          message: `${a("sortTips")}`
        });
        return;
      }
      i > 99999999 && (r.sort = 99999999), ke({
        recharge_id: r.recharge_id,
        sort: i
      }).then((m) => {
        g(y(l.searchParam).page);
      });
    }), I = (i) => {
      _e.confirm(
        a("deleteTips"),
        a("warning"),
        {
          confirmButtonText: a("confirm"),
          cancelButtonText: a("cancel"),
          type: "warning"
        }
      ).then(() => {
        Ce(i).then(() => {
          g(y(l.searchParam).page);
        });
      });
    }, w = (i) => {
      f.push("/recharge/order/list?recharge_id=" + i);
    };
    return (i, r) => {
      const m = q, P = A, k = G, S = J, z = K, x = W, p = X, L = ie("QuestionFilled"), M = Z, U = ee, j = te, Y = ae, H = le, Q = ne;
      return _(), h("div", Pe, [
        t(x, {
          class: "box-card !border-none",
          shadow: "never"
        }, {
          default: o(() => [
            c("div", xe, [
              c("span", Ee, s(n(D)), 1),
              t(m, {
                type: "primary",
                onClick: T
              }, {
                default: o(() => [
                  u(s(n(a)("addRecharge")), 1)
                ]),
                _: 1
              })
            ]),
            t(x, {
              class: "box-card !border-none my-[10px] table-search-wrap",
              shadow: "never"
            }, {
              default: o(() => [
                t(z, {
                  inline: !0,
                  model: l.searchParam,
                  ref_key: "searchFormRef",
                  ref: C
                }, {
                  default: o(() => [
                    t(k, {
                      label: n(a)("rechargeName"),
                      prop: "recharge_name"
                    }, {
                      default: o(() => [
                        t(P, {
                          modelValue: l.searchParam.recharge_name,
                          "onUpdate:modelValue": r[0] || (r[0] = (e) => l.searchParam.recharge_name = e),
                          modelModifiers: { trim: !0 },
                          placeholder: n(a)("rechargeNamePlaceholder")
                        }, null, 8, ["modelValue", "placeholder"])
                      ]),
                      _: 1
                    }, 8, ["label"]),
                    t(k, null, {
                      default: o(() => [
                        t(k, {
                          label: n(a)("createTime"),
                          prop: "create_time"
                        }, {
                          default: o(() => [
                            t(S, {
                              modelValue: l.searchParam.create_time,
                              "onUpdate:modelValue": r[1] || (r[1] = (e) => l.searchParam.create_time = e),
                              type: "datetimerange",
                              "value-format": "YYYY-MM-DD HH:mm:ss",
                              "start-placeholder": n(a)("startDate"),
                              "end-placeholder": n(a)("endDate")
                            }, null, 8, ["modelValue", "start-placeholder", "end-placeholder"])
                          ]),
                          _: 1
                        }, 8, ["label"]),
                        t(m, {
                          type: "primary",
                          onClick: r[2] || (r[2] = (e) => g())
                        }, {
                          default: o(() => [
                            u(s(n(a)("search")), 1)
                          ]),
                          _: 1
                        }),
                        t(m, {
                          onClick: r[3] || (r[3] = (e) => V(C.value))
                        }, {
                          default: o(() => [
                            u(s(n(a)("reset")), 1)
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
            c("div", null, [
              se((_(), ce(Y, {
                data: l.data,
                size: "large",
                ref: "rechargePackageTableRef"
              }, {
                default: o(() => [
                  t(p, {
                    prop: "recharge_name",
                    label: n(a)("rechargeName"),
                    "min-width": "130"
                  }, null, 8, ["label"]),
                  t(p, {
                    prop: "rechargeInfo",
                    label: n(a)("rechargeInfo"),
                    "min-width": "130"
                  }, {
                    default: o(({ row: e }) => [
                      c("div", null, [
                        c("p", null, s(n(a)("faceValue")) + "：" + s(e.face_value), 1),
                        c("p", null, s(n(a)("price")) + "：" + s(e.buy_price), 1)
                      ])
                    ]),
                    _: 1
                  }, 8, ["label"]),
                  t(p, {
                    prop: "giftPackInfo",
                    label: n(a)("giftPackInfo"),
                    "min-width": "130"
                  }, {
                    default: o(({ row: e }) => [
                      c("div", null, [
                        e.point > 0 ? (_(), h("p", De, s(n(a)("point")) + "：" + s(e.point), 1)) : v("", !0),
                        e.growth > 0 ? (_(), h("p", Ve, s(n(a)("growth")) + "：" + s(e.growth), 1)) : v("", !0),
                        e.gift_content ? (_(!0), h(de, { key: 2 }, me(e.gift_content, (d, O) => (_(), h("p", { key: O }, s(d.info), 1))), 128)) : v("", !0)
                      ])
                    ]),
                    _: 1
                  }, 8, ["label"]),
                  t(p, {
                    prop: "sale_num",
                    label: n(a)("saleNum"),
                    "min-width": "100"
                  }, null, 8, ["label"]),
                  t(p, {
                    prop: "sort",
                    "min-width": "100",
                    "show-overflow-tooltip": !0
                  }, {
                    header: o(() => [
                      c("div", Te, [
                        c("span", Re, s(n(a)("sort")), 1),
                        t(U, {
                          class: "box-item",
                          effect: "light",
                          content: n(a)("sortRules"),
                          placement: "top"
                        }, {
                          default: o(() => [
                            t(M, { color: "#666" }, {
                              default: o(() => [
                                t(L)
                              ]),
                              _: 1
                            })
                          ]),
                          _: 1
                        }, 8, ["content"])
                      ])
                    ]),
                    default: o(({ row: e }) => [
                      t(P, {
                        modelValue: e.sort,
                        "onUpdate:modelValue": (d) => e.sort = d,
                        modelModifiers: { number: !0 },
                        class: "w-[70px]",
                        maxlength: "8",
                        onBlur: (d) => n(B)(e.sort, e)
                      }, null, 8, ["modelValue", "onUpdate:modelValue", "onBlur"])
                    ]),
                    _: 1
                  }),
                  t(p, {
                    prop: "status",
                    label: n(a)("status"),
                    "min-width": "130"
                  }, {
                    default: o(({ row: e }) => [
                      t(j, {
                        class: "cursor-pointer",
                        type: e.status != 0 ? "success" : "danger",
                        onClick: (d) => N(e)
                      }, {
                        default: o(() => [
                          u(s(e.status != 0 ? "开启" : "关闭 "), 1)
                        ]),
                        _: 2
                      }, 1032, ["type", "onClick"])
                    ]),
                    _: 1
                  }, 8, ["label"]),
                  t(p, {
                    prop: "create_time",
                    label: n(a)("createTime"),
                    "min-width": "150"
                  }, {
                    default: o(({ row: e }) => [
                      c("div", null, s(e.create_time), 1)
                    ]),
                    _: 1
                  }, 8, ["label"]),
                  t(p, {
                    label: n(a)("operation"),
                    fixed: "right",
                    align: "right",
                    "min-width": "120"
                  }, {
                    default: o(({ row: e }) => [
                      t(m, {
                        type: "primary",
                        link: "",
                        onClick: (d) => R(e)
                      }, {
                        default: o(() => [
                          u(s(n(a)("edit")), 1)
                        ]),
                        _: 2
                      }, 1032, ["onClick"]),
                      t(m, {
                        type: "primary",
                        link: "",
                        onClick: (d) => $(e.recharge_id)
                      }, {
                        default: o(() => [
                          u(s(n(a)("detail")), 1)
                        ]),
                        _: 2
                      }, 1032, ["onClick"]),
                      t(m, {
                        type: "primary",
                        link: "",
                        onClick: (d) => w(e.recharge_id)
                      }, {
                        default: o(() => [
                          u(s(n(a)("rechargeRecord")), 1)
                        ]),
                        _: 2
                      }, 1032, ["onClick"]),
                      t(m, {
                        type: "primary",
                        link: "",
                        onClick: (d) => I(e.recharge_id)
                      }, {
                        default: o(() => [
                          u(s(n(a)("delete")), 1)
                        ]),
                        _: 2
                      }, 1032, ["onClick"])
                    ]),
                    _: 1
                  }, 8, ["label"])
                ]),
                _: 1
              }, 8, ["data"])), [
                [Q, l.loading]
              ]),
              c("div", $e, [
                t(H, {
                  "current-page": l.page,
                  "onUpdate:currentPage": r[4] || (r[4] = (e) => l.page = e),
                  "page-size": l.limit,
                  "onUpdate:pageSize": r[5] || (r[5] = (e) => l.limit = e),
                  layout: "total, sizes, prev, pager, next, jumper",
                  total: l.total,
                  onSizeChange: r[6] || (r[6] = (e) => g()),
                  onCurrentChange: g
                }, null, 8, ["current-page", "page-size", "total"])
              ])
            ])
          ]),
          _: 1
        }),
        t(he, {
          ref_key: "packageDetailDialog",
          ref: b
        }, null, 512)
      ]);
    };
  }
});
export {
  Ye as default
};
