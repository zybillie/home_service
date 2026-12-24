import { ElAlert as oe, ElButton as ne, ElInput as se, ElOption as ie, ElSelect as re, ElFormItem as de, ElDatePicker as ce, ElForm as me, ElCard as _e, ElTableColumn as pe, ElAvatar as ue, ElTag as ge, ElTable as fe, ElPagination as ve, ElIcon as he, ElDialog as be, ElLoadingDirective as ke } from "element-plus/es";
import { defineComponent as ye, ref as m, reactive as we, resolveComponent as $, openBlock as r, createElementBlock as f, Fragment as w, createElementVNode as s, createVNode as a, withCtx as l, createTextVNode as _, toDisplayString as c, unref as t, renderList as P, createBlock as p, withDirectives as Ce, createCommentVNode as D, normalizeClass as xe, pushScopeId as Ee, popScopeId as Pe } from "vue";
import { t as i } from "/admin/assets/shared/admin-lang.js";
import { _ as De, g as Ve, a as Ie, b as Ae } from "./packageagent-edit.vue_vue_type_style_index_0_lang-1c4075c4.js";
import { b as Fe } from "./project-31c931ea.js";
import { img as Le } from "/admin/assets/shared/core-shared.js";

import { useRoute as Se } from "vue-router";
import { _ as Ue } from "./_plugin-vue_export-helper-dad06003.js";
import "/admin/assets/shared/core-shared.js";
const V = (b) => (Ee("data-v-535b7771"), b = b(), Pe(), b), ze = { class: "main-container" }, Te = { class: "flex justify-between items-center" }, je = { style: { width: "640px" } }, Ne = { class: "mt-2 mb-2 ml-4" }, $e = { class: "mt-[10px]" }, Be = { class: "mt-[16px] flex justify-end" }, Ye = { class: "my-header mb-2" }, Re = ["id"], Me = { class: "flex justify-between" }, Oe = { class: "flex" }, We = { class: "flex mr-8" }, Je = /* @__PURE__ */ V(() => /* @__PURE__ */ s("div", null, "合计:", -1)), qe = /* @__PURE__ */ V(() => /* @__PURE__ */ s("div", null, "单位", -1)), Ge = { key: 0 }, He = /* @__PURE__ */ V(() => /* @__PURE__ */ s("div", { class: "border-b border-dashed border-gray-400 mb-4 mt-2" }, null, -1)), Ke = /* @__PURE__ */ ye({
  __name: "packageagent",
  setup(b) {
    const I = (d) => new Date(d).getTime();
    Se().meta.title;
    const A = m();
    (async () => {
      const d = await Fe();
      A.value = d.data;
    })();
    const C = m(!1), F = m(), B = (d) => {
      F.value = JSON.parse(d.value), C.value = !0;
    };
    let o = we({
      page: 1,
      limit: 10,
      total: 0,
      loading: !0,
      data: [],
      searchParam: {
        site_id: "",
        name: "",
        over_time: []
      }
    });
    const L = m();
    m([]);
    const u = (d = 1) => {
      o.loading = !0, o.page = d, Ve({
        page: o.page,
        limit: o.limit,
        ...o.searchParam
      }).then((n) => {
        o.loading = !1, o.data = n.data.data, o.total = n.data.total;
      }).catch(() => {
        o.loading = !1;
      });
    };
    u();
    const x = m(null), Y = () => {
      x.value.setFormData(), x.value.showDialog = !0;
    }, E = m(), S = m([]), U = async () => {
      S.value = await (await Ie({ mobile: E.value })).data.data;
    };
    U();
    const R = () => {
      U();
    }, M = m([]);
    (async () => {
      M.value = await (await Ae({})).data;
    })();
    const O = (d) => {
      d && (d.resetFields(), u());
    };
    return (d, n) => {
      const W = oe, v = ne, z = se, J = ie, q = re, k = de, G = ce, H = me, T = _e, h = pe, j = ue, N = ge, K = fe, Q = ve, X = $("CircleCloseFilled"), Z = he, ee = $("block"), te = be, ae = ke;
      return r(), f(w, null, [
        s("div", ze, [
          a(T, {
            class: "box-card !border-none",
            shadow: "never"
          }, {
            default: l(() => [
              s("div", Te, [
                s("div", je, [
                  a(W, {
                    type: "info",
                    title: "代理可以关联多个套餐,将会优先抵扣套餐内数量，系统SAAS如存在将是最先优先级",
                    closable: !1,
                    "show-icon": ""
                  })
                ]),
                a(v, {
                  type: "primary",
                  onClick: Y
                }, {
                  default: l(() => [
                    _(c(t(i)("addPackageAgent")), 1)
                  ]),
                  _: 1
                })
              ]),
              a(T, {
                class: "box-card !border-none my-[10px] table-search-wrap",
                shadow: "never"
              }, {
                default: l(() => [
                  a(H, {
                    inline: !0,
                    model: t(o).searchParam,
                    ref_key: "searchFormRef",
                    ref: L
                  }, {
                    default: l(() => [
                      a(k, {
                        label: t(i)("siteId"),
                        prop: "site_id"
                      }, {
                        default: l(() => [
                          a(q, {
                            class: "w-[280px]",
                            modelValue: t(o).searchParam.site_id,
                            "onUpdate:modelValue": n[1] || (n[1] = (e) => t(o).searchParam.site_id = e),
                            clearable: "",
                            placeholder: t(i)("siteIdPlaceholder")
                          }, {
                            default: l(() => [
                              s("div", Ne, [
                                a(z, {
                                  onChange: R,
                                  modelValue: E.value,
                                  "onUpdate:modelValue": n[0] || (n[0] = (e) => E.value = e),
                                  style: { width: "200px" },
                                  placeholder: "搜索手机号码"
                                }, {
                                  append: l(() => [
                                    _("搜索 ")
                                  ]),
                                  _: 1
                                }, 8, ["modelValue"])
                              ]),
                              (r(!0), f(w, null, P(S.value, (e, g) => (r(), p(J, {
                                key: g,
                                label: e.mobile,
                                value: e.site_id
                              }, null, 8, ["label", "value"]))), 128))
                            ]),
                            _: 1
                          }, 8, ["modelValue", "placeholder"])
                        ]),
                        _: 1
                      }, 8, ["label"]),
                      a(k, {
                        label: t(i)("name"),
                        prop: "name"
                      }, {
                        default: l(() => [
                          a(z, {
                            modelValue: t(o).searchParam.name,
                            "onUpdate:modelValue": n[2] || (n[2] = (e) => t(o).searchParam.name = e),
                            placeholder: t(i)("namePlaceholder")
                          }, null, 8, ["modelValue", "placeholder"])
                        ]),
                        _: 1
                      }, 8, ["label"]),
                      a(k, {
                        label: t(i)("overTime"),
                        prop: "over_time"
                      }, {
                        default: l(() => [
                          a(G, {
                            modelValue: t(o).searchParam.over_time,
                            "onUpdate:modelValue": n[3] || (n[3] = (e) => t(o).searchParam.over_time = e),
                            type: "datetimerange",
                            format: "YYYY-MM-DD hh:mm:ss",
                            "start-placeholder": t(i)("startDate"),
                            "end-placeholder": t(i)("endDate")
                          }, null, 8, ["modelValue", "start-placeholder", "end-placeholder"])
                        ]),
                        _: 1
                      }, 8, ["label"]),
                      a(k, null, {
                        default: l(() => [
                          a(v, {
                            type: "primary",
                            onClick: n[4] || (n[4] = (e) => u())
                          }, {
                            default: l(() => [
                              _(c(t(i)("search")), 1)
                            ]),
                            _: 1
                          }),
                          a(v, {
                            onClick: n[5] || (n[5] = (e) => O(L.value))
                          }, {
                            default: l(() => [
                              _(c(t(i)("reset")), 1)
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
              s("div", $e, [
                Ce((r(), p(K, {
                  data: t(o).data,
                  size: "large"
                }, {
                  empty: l(() => [
                    s("span", null, c(t(o).loading ? "" : t(i)("emptyData")), 1)
                  ]),
                  default: l(() => [
                    a(h, {
                      prop: "name",
                      label: t(i)("name"),
                      "min-width": "180",
                      "show-overflow-tooltip": !0
                    }, {
                      default: l(({ row: e }) => [
                        s("div", null, c(e.name) + "x" + c(e.num), 1)
                      ]),
                      _: 1
                    }, 8, ["label"]),
                    a(h, {
                      prop: "desc",
                      label: t(i)("desc"),
                      "min-width": "180",
                      "show-overflow-tooltip": !0
                    }, null, 8, ["label"]),
                    a(h, {
                      label: t(i)("image"),
                      width: "180",
                      align: "left"
                    }, {
                      default: l(({ row: e }) => [
                        e.image ? (r(), p(j, {
                          key: 0,
                          src: t(Le)(e.image)
                        }, null, 8, ["src"])) : (r(), p(j, {
                          key: 1,
                          icon: "UserFilled"
                        }))
                      ]),
                      _: 1
                    }, 8, ["label"]),
                    a(h, {
                      prop: "over_time",
                      label: t(i)("overTime"),
                      "min-width": "120",
                      "show-overflow-tooltip": !0
                    }, {
                      default: l(({ row: e }) => [
                        I(e.over_time) < Date.now() ? (r(), p(N, {
                          key: 0,
                          type: "danger"
                        }, {
                          default: l(() => [
                            _("已到期")
                          ]),
                          _: 1
                        })) : D("", !0),
                        I(e.over_time) > Date.now() ? (r(), p(N, {
                          key: 1,
                          type: "success",
                          class: "font-bold",
                          effect: "plain"
                        }, {
                          default: l(() => [
                            _(c(e.over_time), 1)
                          ]),
                          _: 2
                        }, 1024)) : D("", !0)
                      ]),
                      _: 1
                    }, 8, ["label"]),
                    a(h, {
                      label: t(i)("operation"),
                      fixed: "right",
                      "min-width": "120"
                    }, {
                      default: l(({ row: e }) => [
                        a(v, {
                          type: "primary",
                          link: "",
                          onClick: (g) => B(e)
                        }, {
                          default: l(() => [
                            _("项目详情")
                          ]),
                          _: 2
                        }, 1032, ["onClick"])
                      ]),
                      _: 1
                    }, 8, ["label"])
                  ]),
                  _: 1
                }, 8, ["data"])), [
                  [ae, t(o).loading]
                ]),
                s("div", Be, [
                  a(Q, {
                    "current-page": t(o).page,
                    "onUpdate:currentPage": n[6] || (n[6] = (e) => t(o).page = e),
                    "page-size": t(o).limit,
                    "onUpdate:pageSize": n[7] || (n[7] = (e) => t(o).limit = e),
                    layout: "total, sizes, prev, pager, next, jumper",
                    total: t(o).total,
                    onSizeChange: n[8] || (n[8] = (e) => u()),
                    onCurrentChange: u
                  }, null, 8, ["current-page", "page-size", "total"])
                ])
              ]),
              a(De, {
                ref_key: "editPackageAgentDialog",
                ref: x,
                onComplete: u
              }, null, 512)
            ]),
            _: 1
          })
        ]),
        a(te, {
          modelValue: C.value,
          "onUpdate:modelValue": n[9] || (n[9] = (e) => C.value = e),
          "show-close": !1,
          width: "500"
        }, {
          header: l(({ close: e, titleId: g, titleClass: y }) => [
            s("div", Ye, [
              s("h4", {
                id: g,
                class: xe(y)
              }, "套餐项目明细", 10, Re),
              a(v, {
                type: "info",
                size: "small",
                plain: "",
                onClick: e
              }, {
                default: l(() => [
                  a(Z, {
                    class: "el-icon--left",
                    size: "12"
                  }, {
                    default: l(() => [
                      a(X)
                    ]),
                    _: 1
                  }),
                  _(" 关闭 ")
                ]),
                _: 2
              }, 1032, ["onClick"])
            ])
          ]),
          default: l(() => [
            (r(!0), f(w, null, P(F.value, (e, g) => (r(), p(ee, { key: g }, {
              default: l(() => [
                s("div", Me, [
                  s("div", null, c(e.project_name), 1),
                  s("div", Oe, [
                    s("div", We, [
                      Je,
                      s("div", null, c(e.num), 1)
                    ]),
                    qe,
                    (r(!0), f(w, null, P(A.value, (y, le) => (r(), f("div", { key: le }, [
                      y.unit == e.unit ? (r(), f("div", Ge, c(y.name), 1)) : D("", !0)
                    ]))), 128))
                  ])
                ]),
                He
              ]),
              _: 2
            }, 1024))), 128))
          ]),
          _: 1
        }, 8, ["modelValue"])
      ], 64);
    };
  }
});
const ct = /* @__PURE__ */ Ue(Ke, [["__scopeId", "data-v-535b7771"]]);
export {
  ct as default
};
