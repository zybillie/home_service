import { ElButton as Y, ElInput as j, ElFormItem as I, ElOption as M, ElSelect as R, ElDatePicker as O, ElForm as q, ElCard as G, ElTableColumn as H, ElAvatar as J, ElTag as K, ElTable as Q, ElPagination as W, ElLoadingDirective as X } from "element-plus/es";
import { defineComponent as Z, reactive as ee, ref as w, openBlock as s, createElementBlock as k, createVNode as l, withCtx as o, createElementVNode as c, toDisplayString as i, unref as e, createTextVNode as p, withDirectives as te, createBlock as _, createCommentVNode as f } from "vue";
import { t as n } from "/admin/assets/shared/admin-lang.js";
import { _ as le, g as ae, d as oe } from "./agentlevel-edit.vue_vue_type_style_index_0_lang-90e71a62.js";
import { img as ne } from "/admin/assets/shared/core-shared.js";
import { ElMessageBox as re } from "element-plus";
import { useRoute as se } from "vue-router";
import { _ as ie } from "./_plugin-vue_export-helper-dad06003.js";
import "./index.vue_vue_type_script_setup_true_lang-2f9eac83.js";
import "./index.vue_vue_type_style_index_0_lang-56926009.js";
import "./attachment-42108ec9.js";
import "./index.vue_vue_type_script_setup_true_lang-ae963a3b.js";
import "./index.vue_vue_type_script_setup_true_lang-5de6e358.js";
import "./index.vue_vue_type_script_setup_true_lang-5a5a43e9.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "./index-86e9d9b0.js";
import "./sortable.esm-fc069a97.js";
import "/admin/assets/shared/core-shared.js";
const me = { class: "main-container" }, de = { class: "flex justify-between items-center" }, pe = { class: "text-lg" }, ue = { class: "mt-[10px]" }, _e = { key: 1 }, ce = { key: 1 }, fe = { class: "mt-[16px] flex justify-end" }, ge = /* @__PURE__ */ Z({
  __name: "agentlevel",
  setup(ve) {
    const P = se().meta.title;
    let a = ee({
      page: 1,
      limit: 10,
      total: 0,
      loading: !0,
      data: [],
      searchParam: {
        name: "",
        status: "",
        sort: "",
        is_business: "",
        create_time: []
      }
    });
    const x = w();
    w([]);
    const u = (m = 1) => {
      a.loading = !0, a.page = m, ae({
        page: a.page,
        limit: a.limit,
        ...a.searchParam
      }).then((r) => {
        a.loading = !1, a.data = r.data.data, a.total = r.data.total;
      }).catch(() => {
        a.loading = !1;
      });
    };
    u();
    const g = w(null), V = () => {
      g.value.setFormData(), g.value.showDialog = !0;
    }, L = (m) => {
      g.value.setFormData(m), g.value.showDialog = !0;
    }, A = (m) => {
      re.confirm(n("agentLevelDeleteTips"), n("warning"), {
        confirmButtonText: n("confirm"),
        cancelButtonText: n("cancel"),
        type: "warning"
      }).then(() => {
        oe(m).then(() => {
          u();
        }).catch(() => {
        });
      });
    }, F = (m) => {
      m && (m.resetFields(), u());
    };
    return (m, r) => {
      const v = Y, E = j, b = I, y = M, T = R, B = O, U = q, C = G, d = H, D = J, h = K, z = Q, S = W, $ = X;
      return s(), k("div", me, [
        l(C, {
          class: "box-card !border-none",
          shadow: "never"
        }, {
          default: o(() => [
            c("div", de, [
              c("span", pe, i(e(P)), 1),
              l(v, {
                type: "primary",
                onClick: V
              }, {
                default: o(() => [
                  p(i(e(n)("addAgentLevel")), 1)
                ]),
                _: 1
              })
            ]),
            l(C, {
              class: "box-card !border-none my-[10px] table-search-wrap",
              shadow: "never"
            }, {
              default: o(() => [
                l(U, {
                  inline: !0,
                  model: e(a).searchParam,
                  ref_key: "searchFormRef",
                  ref: x
                }, {
                  default: o(() => [
                    l(b, {
                      label: e(n)("name"),
                      prop: "name"
                    }, {
                      default: o(() => [
                        l(E, {
                          modelValue: e(a).searchParam.name,
                          "onUpdate:modelValue": r[0] || (r[0] = (t) => e(a).searchParam.name = t),
                          placeholder: e(n)("namePlaceholder")
                        }, null, 8, ["modelValue", "placeholder"])
                      ]),
                      _: 1
                    }, 8, ["label"]),
                    l(b, {
                      label: "管理项目",
                      prop: "is_business"
                    }, {
                      default: o(() => [
                        l(T, {
                          class: "w-[280px]",
                          modelValue: e(a).searchParam.is_business,
                          "onUpdate:modelValue": r[1] || (r[1] = (t) => e(a).searchParam.is_business = t),
                          clearable: "",
                          placeholder: "请选择"
                        }, {
                          default: o(() => [
                            l(y, {
                              label: "全部",
                              value: ""
                            }),
                            l(y, {
                              label: "不允许",
                              value: "0"
                            }),
                            l(y, {
                              label: "允许",
                              value: "1"
                            })
                          ]),
                          _: 1
                        }, 8, ["modelValue"])
                      ]),
                      _: 1
                    }),
                    l(b, {
                      label: e(n)("sort"),
                      prop: "sort"
                    }, {
                      default: o(() => [
                        l(E, {
                          modelValue: e(a).searchParam.sort,
                          "onUpdate:modelValue": r[2] || (r[2] = (t) => e(a).searchParam.sort = t),
                          placeholder: e(n)("sortPlaceholder")
                        }, null, 8, ["modelValue", "placeholder"])
                      ]),
                      _: 1
                    }, 8, ["label"]),
                    l(b, {
                      label: e(n)("createTime"),
                      prop: "create_time"
                    }, {
                      default: o(() => [
                        l(B, {
                          modelValue: e(a).searchParam.create_time,
                          "onUpdate:modelValue": r[3] || (r[3] = (t) => e(a).searchParam.create_time = t),
                          type: "datetimerange",
                          format: "YYYY-MM-DD hh:mm:ss",
                          "start-placeholder": e(n)("startDate"),
                          "end-placeholder": e(n)("endDate")
                        }, null, 8, ["modelValue", "start-placeholder", "end-placeholder"])
                      ]),
                      _: 1
                    }, 8, ["label"]),
                    l(b, null, {
                      default: o(() => [
                        l(v, {
                          type: "primary",
                          onClick: r[4] || (r[4] = (t) => u())
                        }, {
                          default: o(() => [
                            p(i(e(n)("search")), 1)
                          ]),
                          _: 1
                        }),
                        l(v, {
                          onClick: r[5] || (r[5] = (t) => F(x.value))
                        }, {
                          default: o(() => [
                            p(i(e(n)("reset")), 1)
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
            c("div", ue, [
              te((s(), _(z, {
                data: e(a).data,
                size: "large"
              }, {
                empty: o(() => [
                  c("span", null, i(e(a).loading ? "" : e(n)("emptyData")), 1)
                ]),
                default: o(() => [
                  l(d, {
                    prop: "name",
                    label: e(n)("name"),
                    "min-width": "120",
                    "show-overflow-tooltip": !0
                  }, null, 8, ["label"]),
                  l(d, {
                    label: e(n)("logo"),
                    width: "100",
                    align: "left"
                  }, {
                    default: o(({ row: t }) => [
                      t.logo ? (s(), _(D, {
                        key: 0,
                        src: e(ne)(t.logo)
                      }, null, 8, ["src"])) : (s(), _(D, {
                        key: 1,
                        icon: "UserFilled"
                      }))
                    ]),
                    _: 1
                  }, 8, ["label"]),
                  l(d, {
                    prop: "desc",
                    label: e(n)("desc"),
                    "min-width": "120",
                    "show-overflow-tooltip": !0
                  }, null, 8, ["label"]),
                  l(d, {
                    prop: "rate",
                    label: e(n)("rate"),
                    "min-width": "120",
                    "show-overflow-tooltip": !0
                  }, {
                    default: o(({ row: t }) => [
                      c("div", null, i(t.rate) + "%", 1)
                    ]),
                    _: 1
                  }, 8, ["label"]),
                  l(d, {
                    prop: "is_business",
                    label: "管理项目",
                    "min-width": "120",
                    "show-overflow-tooltip": !0
                  }, {
                    default: o(({ row: t }) => [
                      t.is_business == 1 ? (s(), _(h, { key: 0 }, {
                        default: o(() => [
                          p("允许")
                        ]),
                        _: 1
                      })) : f("", !0),
                      t.is_business == 0 ? (s(), _(h, {
                        key: 1,
                        type: "warning"
                      }, {
                        default: o(() => [
                          p("不允许")
                        ]),
                        _: 1
                      })) : f("", !0)
                    ]),
                    _: 1
                  }),
                  l(d, {
                    prop: "business_num",
                    label: "管理数量",
                    "min-width": "120",
                    "show-overflow-tooltip": !0
                  }, {
                    default: o(({ row: t }) => [
                      t.business_num == -1 ? (s(), _(h, { key: 0 }, {
                        default: o(() => [
                          p("不限制")
                        ]),
                        _: 1
                      })) : f("", !0),
                      t.business_num >= 0 ? (s(), k("div", _e, i(t.business_num), 1)) : f("", !0)
                    ]),
                    _: 1
                  }),
                  l(d, {
                    prop: "saas_num",
                    label: "SAAS数量",
                    "min-width": "120",
                    "show-overflow-tooltip": !0
                  }, {
                    default: o(({ row: t }) => [
                      t.saas_num == -1 ? (s(), _(h, { key: 0 }, {
                        default: o(() => [
                          p("不限制")
                        ]),
                        _: 1
                      })) : f("", !0),
                      t.saas_num >= 0 ? (s(), k("div", ce, i(t.saas_num), 1)) : f("", !0)
                    ]),
                    _: 1
                  }),
                  l(d, {
                    prop: "sort",
                    label: e(n)("sort"),
                    "min-width": "120",
                    "show-overflow-tooltip": !0
                  }, null, 8, ["label"]),
                  l(d, {
                    label: e(n)("operation"),
                    fixed: "right",
                    "min-width": "120"
                  }, {
                    default: o(({ row: t }) => [
                      l(v, {
                        type: "primary",
                        link: "",
                        onClick: (N) => L(t)
                      }, {
                        default: o(() => [
                          p(i(e(n)("edit")), 1)
                        ]),
                        _: 2
                      }, 1032, ["onClick"]),
                      l(v, {
                        type: "primary",
                        link: "",
                        onClick: (N) => A(t.level_id)
                      }, {
                        default: o(() => [
                          p(i(e(n)("delete")), 1)
                        ]),
                        _: 2
                      }, 1032, ["onClick"])
                    ]),
                    _: 1
                  }, 8, ["label"])
                ]),
                _: 1
              }, 8, ["data"])), [
                [$, e(a).loading]
              ]),
              c("div", fe, [
                l(S, {
                  "current-page": e(a).page,
                  "onUpdate:currentPage": r[6] || (r[6] = (t) => e(a).page = t),
                  "page-size": e(a).limit,
                  "onUpdate:pageSize": r[7] || (r[7] = (t) => e(a).limit = t),
                  layout: "total, sizes, prev, pager, next, jumper",
                  total: e(a).total,
                  onSizeChange: r[8] || (r[8] = (t) => u()),
                  onCurrentChange: u
                }, null, 8, ["current-page", "page-size", "total"])
              ])
            ]),
            l(le, {
              ref_key: "editAgentLevelDialog",
              ref: g,
              onComplete: u
            }, null, 512)
          ]),
          _: 1
        })
      ]);
    };
  }
});
const je = /* @__PURE__ */ ie(ge, [["__scopeId", "data-v-d92db71a"]]);
export {
  je as default
};
