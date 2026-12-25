import { ElMessage as w, ElButton as pe, ElInput as ue, ElFormItem as me, ElForm as de, ElCard as _e, ElTabPane as he, ElTabs as fe, ElCheckbox as ge, ElTableColumn as ve, ElIcon as ye, ElTooltip as be, ElTable as ke, ElPagination as Ce, ElLoadingDirective as xe } from "element-plus/es";
import { defineComponent as Te, ref as f, reactive as Ee, resolveComponent as Pe, openBlock as r, createElementBlock as u, createVNode as a, withCtx as s, createElementVNode as p, toDisplayString as l, unref as n, createTextVNode as m, Fragment as z, renderList as Re, createBlock as y, createCommentVNode as b, withDirectives as Se } from "vue";
import { useRouter as $e, useRoute as De } from "vue-router";
import { h as Be, j as Fe, k as I, l as N } from "./marketing-b08cdd07.js";
import { ElMessageBox as x } from "element-plus";
import { t as e } from "/admin/assets/shared/admin-lang.js";
import { setTablePageStorage as Ve, getTablePageStorage as Le } from "/admin/assets/shared/core-shared.js";
import { _ as we } from "./coupon-collection.vue_vue_type_style_index_0_lang-0ef9ef6a.js";
import { _ as ze } from "./coupon-send-records.vue_vue_type_style_index_0_lang-ce888ac4.js";
import { _ as Ie } from "./coupon-send-popop.vue_vue_type_script_setup_true_lang-68189260.js";
import { _ as Ne } from "./index.vue_vue_type_script_setup_true_lang-6eb805c3.js";
import { _ as Ue } from "./index.vue_vue_type_script_setup_true_lang-655fab84.js";
import "/admin/assets/shared/core-shared.js";
import "./voucher-291d4c01.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "./select-member-76a5d8c3.js";
import "./cloneDeep-506ebb89.js";
import "./_plugin-vue_export-helper-dad06003.js";
import "./browser-b31b1ebf.js";
import "/admin/assets/shared/core-shared.js";
import "./index-5a4bd000.js";
import "/admin/assets/shared/core-shared.js";
import "./index-66f942f1.js";
import "./index-86e9d9b0.js";
import "./index.vue_vue_type_style_index_0_lang-56926009.js";
import "./attachment-42108ec9.js";
import "./index.vue_vue_type_script_setup_true_lang-ae963a3b.js";
import "./index.vue_vue_type_script_setup_true_lang-5de6e358.js";
import "./index.vue_vue_type_script_setup_true_lang-5a5a43e9.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "./sortable.esm-fc069a97.js";
import "./index-146d5a69.js";
import "./user-59ce33de.js";
import "pinia";
import "/admin/assets/shared/core-shared.js";
import "./tabbar-2fd18b1b.js";
import "./system-a592d76c.js";
import "/admin/assets/shared/core-shared.js";
import "./addon-loader-31d45337.js";
const je = { class: "main-container" }, Me = { class: "flex justify-between items-center" }, Ge = { class: "text-page-title" }, Qe = { class: "flex items-center gap-[10px]" }, Ae = { class: "mt-[10px]" }, He = { class: "mb-[10px] flex items-center" }, qe = { key: 0 }, Je = { key: 1 }, Ke = { style: { display: "inline-flex", "align-items": "center" } }, Oe = { class: "mr-[5px]" }, We = /* @__PURE__ */ p("br", null, null, -1), Xe = /* @__PURE__ */ p("br", null, null, -1), Ye = /* @__PURE__ */ p("br", null, null, -1), Ze = { style: { "white-space": "normal" } }, et = { key: 0 }, tt = { key: 1 }, nt = { key: 0 }, ot = { key: 1 }, lt = { key: 0 }, at = { key: 1 }, it = { key: 1 }, st = { key: 0 }, ct = {
  key: 0,
  class: "flex flex-col"
}, rt = { key: 1 }, pt = { key: 1 }, ut = { class: "mt-[16px] flex justify-end" }, nn = /* @__PURE__ */ Te({
  __name: "list",
  setup(mt) {
    const P = $e(), U = De().meta.title, R = f(null), o = Ee({
      page: 1,
      limit: 10,
      total: 0,
      loading: !0,
      data: [],
      searchParam: {
        title: "",
        status: ""
      }
    }), S = f(), j = (i, c) => {
      o.searchParam.status = i.props.name, h();
    }, k = f(), C = f(!1), M = (i) => {
      C.value = !1, $.value.toggleAllSelection();
    }, $ = f(), g = f([]), G = (i) => {
      g.value = i, k.value = !1, g.value.length > 0 && g.value.length < o.data.length ? C.value = !0 : C.value = !1, g.value.length == o.data.length && o.data.length && g.value.length && (k.value = !0);
    };
    (() => {
      Be().then((i) => {
        R.value = i.data;
      });
    })();
    const h = (i = 1) => {
      o.loading = !0, o.page = i, Fe({
        page: o.page,
        limit: o.limit,
        ...o.searchParam
      }).then((c) => {
        o.loading = !1, o.data = c.data.data, o.total = c.data.total, Ve(o.page, o.limit, o.searchParam);
      }).catch(() => {
        o.loading = !1;
      });
    }, D = () => {
      h(Le(o.searchParam).page);
    };
    D();
    const T = f(null), Q = f(null), A = () => {
      P.push("/home_service/marketing/coupon/add");
    }, H = (i) => {
      P.push("/home_service/marketing/coupon/edit?id=" + i.id);
    }, B = f(null), q = (i) => {
      B.value.show(i.id);
    }, J = (i) => {
      const c = { id: i.id };
      T.value.setFormData(c), T.value.showDialog = !0;
    }, E = f(null), K = (i) => {
      const c = { id: i.id };
      E.value.setFormData(c), E.value.showDialog = !0;
    }, O = (i) => {
      x.confirm(
        e("couponDeleteTips"),
        e("warning"),
        {
          confirmButtonText: e("confirm"),
          cancelButtonText: e("cancel"),
          type: "warning"
        }
      ).then(() => {
        I({ ids: [i.id] }).then(() => {
          h();
        }).catch(() => {
        });
      });
    }, W = (i) => {
      x.confirm(
        e("couponCloseTips"),
        e("warning"),
        {
          confirmButtonText: e("confirm"),
          cancelButtonText: e("cancel"),
          type: "warning"
        }
      ).then(() => {
        N({ ids: [i.id] }).then(() => {
          h();
        }).catch(() => {
        });
      });
    }, X = () => {
      if (g.value.length == 0) {
        w({
          type: "warning",
          message: `${e("batchEmptySelectedGoodsTips")}`
        });
        return;
      }
      x.confirm(e("batchDeleteTips"), e("warning"), {
        confirmButtonText: e("confirm"),
        cancelButtonText: e("cancel"),
        type: "warning"
      }).then(() => {
        const i = [];
        g.value.forEach((c) => {
          i.push(c.id);
        }), I({
          ids: i
        }).then(() => {
          h();
        }).catch(() => {
        });
      });
    }, Y = () => {
      if (g.value.length == 0) {
        w({
          type: "warning",
          message: `${e("batchEmptySelectedGoodsTips")}`
        });
        return;
      }
      x.confirm(e("batchCloseTips"), e("warning"), {
        confirmButtonText: e("confirm"),
        cancelButtonText: e("cancel"),
        type: "warning"
      }).then(() => {
        const i = [];
        g.value.forEach((c) => {
          i.push(c.id);
        }), N({
          ids: i
        }).then(() => {
          h();
        }).catch(() => {
        });
      });
    }, Z = (i) => {
      i && (i.resetFields(), h());
    };
    return (i, c) => {
      const d = pe, ee = ue, F = me, te = de, V = _e, L = he, ne = fe, oe = ge, _ = ve, le = Pe("QuestionFilled"), ae = ye, ie = be, se = ke, ce = Ce, re = xe;
      return r(), u("div", je, [
        a(V, {
          class: "box-card !border-none",
          shadow: "never"
        }, {
          default: s(() => [
            p("div", Me, [
              p("span", Ge, l(n(U)), 1),
              p("div", Qe, [
                a(Ue, { activity: "coupon_popup" }),
                a(d, {
                  type: "primary",
                  onClick: A
                }, {
                  default: s(() => [
                    m(l(n(e)("addCoupon")), 1)
                  ]),
                  _: 1
                })
              ])
            ]),
            a(V, {
              class: "box-card !border-none my-[20px] table-search-wrap",
              shadow: "never"
            }, {
              default: s(() => [
                a(te, {
                  inline: !0,
                  model: o.searchParam,
                  ref_key: "searchFormRef",
                  ref: S
                }, {
                  default: s(() => [
                    a(F, {
                      label: n(e)("title"),
                      prop: "title"
                    }, {
                      default: s(() => [
                        a(ee, {
                          modelValue: o.searchParam.title,
                          "onUpdate:modelValue": c[0] || (c[0] = (t) => o.searchParam.title = t),
                          modelModifiers: { trim: !0 },
                          placeholder: n(e)("titlePlaceholder")
                        }, null, 8, ["modelValue", "placeholder"])
                      ]),
                      _: 1
                    }, 8, ["label"]),
                    a(F, null, {
                      default: s(() => [
                        a(d, {
                          type: "primary",
                          onClick: c[1] || (c[1] = (t) => h())
                        }, {
                          default: s(() => [
                            m(l(n(e)("search")), 1)
                          ]),
                          _: 1
                        }),
                        a(d, {
                          onClick: c[2] || (c[2] = (t) => Z(S.value))
                        }, {
                          default: s(() => [
                            m(l(n(e)("reset")), 1)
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
            p("div", Ae, [
              a(ne, {
                modelValue: o.searchParam.status,
                "onUpdate:modelValue": c[3] || (c[3] = (t) => o.searchParam.status = t),
                class: "goods-tabs",
                onTabClick: j
              }, {
                default: s(() => [
                  a(L, {
                    label: n(e)("全部"),
                    name: ""
                  }, null, 8, ["label"]),
                  (r(!0), u(z, null, Re(R.value, (t, v) => (r(), y(L, {
                    key: v,
                    label: t,
                    name: v
                  }, null, 8, ["label", "name"]))), 128))
                ]),
                _: 1
              }, 8, ["modelValue"]),
              p("div", He, [
                a(oe, {
                  modelValue: k.value,
                  "onUpdate:modelValue": c[4] || (c[4] = (t) => k.value = t),
                  size: "large",
                  class: "px-[14px]",
                  onChange: M,
                  indeterminate: C.value
                }, null, 8, ["modelValue", "indeterminate"]),
                o.searchParam.status !== 1 || o.searchParam.status === "" || o.searchParam.status === null ? (r(), y(d, {
                  key: 0,
                  onClick: X,
                  size: "small"
                }, {
                  default: s(() => [
                    m(l(n(e)("batchDelete")), 1)
                  ]),
                  _: 1
                })) : b("", !0),
                o.searchParam.status === 1 || o.searchParam.status === "" || o.searchParam.status === null ? (r(), y(d, {
                  key: 1,
                  onClick: Y,
                  size: "small"
                }, {
                  default: s(() => [
                    m(l(n(e)("batchClose")), 1)
                  ]),
                  _: 1
                })) : b("", !0)
              ]),
              Se((r(), y(se, {
                data: o.data,
                size: "large",
                ref_key: "couponsListTableRef",
                ref: $,
                onSelectionChange: G
              }, {
                empty: s(() => [
                  p("span", null, l(o.loading ? "" : n(e)("emptyData")), 1)
                ]),
                default: s(() => [
                  a(_, {
                    type: "selection",
                    width: "55"
                  }),
                  a(_, {
                    prop: "title",
                    label: n(e)("title"),
                    "min-width": "130"
                  }, null, 8, ["label"]),
                  a(_, {
                    prop: "type_name",
                    label: n(e)("type"),
                    "min-width": "98"
                  }, null, 8, ["label"]),
                  a(_, {
                    prop: "price",
                    label: n(e)("price"),
                    "min-width": "100"
                  }, {
                    default: s(({ row: t }) => [
                      p("span", null, "¥" + l(t.price), 1)
                    ]),
                    _: 1
                  }, 8, ["label"]),
                  a(_, {
                    label: n(e)("receiveType"),
                    "min-width": "130"
                  }, {
                    default: s(({ row: t }) => [
                      t.receive_type == 1 ? (r(), u("span", qe, "是")) : (r(), u("span", Je, "否"))
                    ]),
                    _: 1
                  }, 8, ["label"]),
                  a(_, {
                    label: n(e)("count"),
                    "min-width": "240",
                    "show-overflow-tooltip": !0
                  }, {
                    header: s(() => [
                      p("div", Ke, [
                        p("span", Oe, l(n(e)("count")), 1),
                        a(ie, {
                          class: "box-item",
                          effect: "light",
                          placement: "top"
                        }, {
                          content: s(() => [
                            m(l(n(e)("countTips1")), 1),
                            We,
                            m(l(n(e)("countTips2")), 1),
                            Xe,
                            m(l(n(e)("countTips3")), 1),
                            Ye,
                            m(l(n(e)("countTips4")), 1)
                          ]),
                          default: s(() => [
                            a(ae, { color: "#666" }, {
                              default: s(() => [
                                a(le)
                              ]),
                              _: 1
                            })
                          ]),
                          _: 1
                        })
                      ])
                    ]),
                    default: s(({ row: t }) => [
                      p("div", Ze, [
                        t.receive_type == 1 && t.sum_count != "-1" ? (r(), u("div", et, l(n(e)("sumCount")) + "：" + l(t.remain_count || 0) + " / " + l(t.sum_count || 0) + " 张", 1)) : (r(), u("div", tt, l(n(e)("sumCount")) + "：" + l(n(e)("noLimit")), 1)),
                        p("div", null, l(n(e)("receiveCount")) + "：" + l(t.receive_count || 0) + " 张", 1),
                        p("div", null, l(n(e)("giveCount")) + "：" + l(t.give_count || 0) + " 张", 1),
                        p("div", null, l(n(e)("receiveUseCount")) + "：" + l(t.receive_use_count || 0) + " 张", 1)
                      ])
                    ]),
                    _: 1
                  }, 8, ["label"]),
                  a(_, {
                    label: n(e)("threshold"),
                    "min-width": "130"
                  }, {
                    default: s(({ row: t }) => [
                      t.min_condition_money == "0.00" ? (r(), u("span", nt, "无门槛")) : (r(), u("span", ot, "满" + l(t.min_condition_money) + "元可用", 1))
                    ]),
                    _: 1
                  }, 8, ["label"]),
                  a(_, {
                    label: n(e)("validType"),
                    "min-width": "190"
                  }, {
                    default: s(({ row: t }) => [
                      t.receive_type == 1 ? (r(), u(z, { key: 0 }, [
                        t.valid_type == 1 ? (r(), u("span", lt, " 领取之日起" + l(t.length || "") + " 天内有效", 1)) : (r(), u("span", at, " 使用截止时间至" + l(t.valid_end_time || ""), 1))
                      ], 64)) : (r(), u("span", it, "--"))
                    ]),
                    _: 1
                  }, 8, ["label"]),
                  a(_, {
                    label: n(e)("receiveTypeTime"),
                    "min-width": "210"
                  }, {
                    default: s(({ row: t }) => [
                      t.receive_type == 1 ? (r(), u("div", st, [
                        parseInt(t.start_time) != 0 && parseInt(t.end_time) != 0 ? (r(), u("div", ct, [
                          p("span", null, "开始时间：" + l(t.start_time), 1),
                          p("span", null, "结束时间：" + l(t.end_time), 1)
                        ])) : (r(), u("div", rt, "不限时"))
                      ])) : (r(), u("span", pt, "--"))
                    ]),
                    _: 1
                  }, 8, ["label"]),
                  a(_, {
                    prop: "status_name",
                    label: n(e)("statusName"),
                    "min-width": "98"
                  }, null, 8, ["label"]),
                  a(_, {
                    label: n(e)("operation"),
                    fixed: "right",
                    align: "right",
                    "min-width": "320"
                  }, {
                    default: s(({ row: t }) => [
                      t.status == 0 || t.status == 1 ? (r(), y(d, {
                        key: 0,
                        type: "primary",
                        link: "",
                        onClick: (v) => H(t)
                      }, {
                        default: s(() => [
                          m(l(n(e)("edit")), 1)
                        ]),
                        _: 2
                      }, 1032, ["onClick"])) : b("", !0),
                      t.status != 1 ? (r(), y(d, {
                        key: 1,
                        type: "danger",
                        link: "",
                        onClick: (v) => O(t)
                      }, {
                        default: s(() => [
                          m(l(n(e)("delete")), 1)
                        ]),
                        _: 2
                      }, 1032, ["onClick"])) : b("", !0),
                      t.status == 1 ? (r(), y(d, {
                        key: 2,
                        type: "primary",
                        link: "",
                        onClick: (v) => W(t)
                      }, {
                        default: s(() => [
                          m(l(n(e)("close")), 1)
                        ]),
                        _: 2
                      }, 1032, ["onClick"])) : b("", !0),
                      a(d, {
                        type: "primary",
                        link: "",
                        onClick: (v) => J(t)
                      }, {
                        default: s(() => [
                          m(l(n(e)("receive")), 1)
                        ]),
                        _: 2
                      }, 1032, ["onClick"]),
                      t.status == 1 ? (r(), y(d, {
                        key: 3,
                        type: "primary",
                        link: "",
                        onClick: (v) => q(t)
                      }, {
                        default: s(() => [
                          m(l(n(e)("send")), 1)
                        ]),
                        _: 2
                      }, 1032, ["onClick"])) : b("", !0),
                      a(d, {
                        type: "primary",
                        link: "",
                        onClick: (v) => K(t)
                      }, {
                        default: s(() => [
                          m(l(n(e)("sendRecord")), 1)
                        ]),
                        _: 2
                      }, 1032, ["onClick"])
                    ]),
                    _: 1
                  }, 8, ["label"])
                ]),
                _: 1
              }, 8, ["data"])), [
                [re, o.loading]
              ]),
              p("div", ut, [
                a(ce, {
                  "current-page": o.page,
                  "onUpdate:currentPage": c[5] || (c[5] = (t) => o.page = t),
                  "page-size": o.limit,
                  "onUpdate:pageSize": c[6] || (c[6] = (t) => o.limit = t),
                  layout: "total, sizes, prev, pager, next, jumper",
                  total: o.total,
                  onSizeChange: c[7] || (c[7] = (t) => h()),
                  onCurrentChange: h
                }, null, 8, ["current-page", "page-size", "total"])
              ])
            ])
          ]),
          _: 1
        }),
        a(Ne, {
          ref_key: "spreadPopupRef",
          ref: Q
        }, null, 512),
        a(we, {
          ref_key: "couponCollectionRef",
          ref: T
        }, null, 512),
        a(ze, {
          ref_key: "couponSendRecordRef",
          ref: E
        }, null, 512),
        a(Ie, {
          ref_key: "couponSendPopupRef",
          ref: B,
          onCallback: D
        }, null, 512)
      ]);
    };
  }
});
export {
  nn as default
};
