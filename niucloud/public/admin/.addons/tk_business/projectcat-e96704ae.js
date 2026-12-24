import { ElButton as $, ElInput as U, ElFormItem as N, ElDatePicker as Y, ElForm as I, ElCard as L, ElTableColumn as M, ElAvatar as R, ElTable as S, ElPagination as A, ElLoadingDirective as q } from "element-plus/es";
import { defineComponent as G, reactive as H, ref as h, openBlock as f, createElementBlock as J, createVNode as a, withCtx as r, createElementVNode as d, toDisplayString as s, unref as e, createTextVNode as _, withDirectives as K, createBlock as v } from "vue";
import { t as o } from "/admin/assets/shared/admin-lang.js";
import { _ as O, g as Q, d as W } from "./projectcat-edit.vue_vue_type_style_index_0_lang-f2f6cb63.js";
import { img as X } from "/admin/assets/shared/core-shared.js";
import { ElMessageBox as Z } from "element-plus";
import { useRoute as ee } from "vue-router";
import { _ as te } from "./_plugin-vue_export-helper-dad06003.js";
import "./index-86e9d9b0.js";
import "./index.vue_vue_type_style_index_0_lang-56926009.js";
import "./attachment-42108ec9.js";
import "./index.vue_vue_type_script_setup_true_lang-ae963a3b.js";
import "./index.vue_vue_type_script_setup_true_lang-5de6e358.js";
import "./index.vue_vue_type_script_setup_true_lang-5a5a43e9.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "./sortable.esm-fc069a97.js";
import "/admin/assets/shared/core-shared.js";
const ae = { class: "main-container" }, oe = { class: "flex justify-between items-center" }, le = { class: "text-lg" }, ne = { class: "mt-[10px]" }, re = { class: "mt-[16px] flex justify-end" }, ie = /* @__PURE__ */ G({
  __name: "projectcat",
  setup(me) {
    const x = ee().meta.title;
    let t = H({
      page: 1,
      limit: 10,
      total: 0,
      loading: !0,
      data: [],
      searchParam: {
        name: "",
        create_time: []
      }
    });
    const b = h();
    h([]);
    const m = (i = 1) => {
      t.loading = !0, t.page = i, Q({
        page: t.page,
        limit: t.limit,
        ...t.searchParam
      }).then((l) => {
        t.loading = !1, t.data = l.data.data, t.total = l.data.total;
      }).catch(() => {
        t.loading = !1;
      });
    };
    m();
    const c = h(null), k = () => {
      c.value.setFormData(), c.value.showDialog = !0;
    }, P = (i) => {
      c.value.setFormData(i), c.value.showDialog = !0;
    }, w = (i) => {
      Z.confirm(
        o("projectCatDeleteTips"),
        o("warning"),
        {
          confirmButtonText: o("confirm"),
          cancelButtonText: o("cancel"),
          type: "warning"
        }
      ).then(() => {
        W(i).then(() => {
          m();
        }).catch(() => {
        });
      });
    }, D = (i) => {
      i && (i.resetFields(), m());
    };
    return (i, l) => {
      const p = $, E = U, g = N, j = Y, F = I, y = L, u = M, C = R, V = S, T = A, B = q;
      return f(), J("div", ae, [
        a(y, {
          class: "box-card !border-none",
          shadow: "never"
        }, {
          default: r(() => [
            d("div", oe, [
              d("span", le, s(e(x)), 1),
              a(p, {
                type: "primary",
                onClick: k
              }, {
                default: r(() => [
                  _(s(e(o)("addProjectCat")), 1)
                ]),
                _: 1
              })
            ]),
            a(y, {
              class: "box-card !border-none my-[10px] table-search-wrap",
              shadow: "never"
            }, {
              default: r(() => [
                a(F, {
                  inline: !0,
                  model: e(t).searchParam,
                  ref_key: "searchFormRef",
                  ref: b
                }, {
                  default: r(() => [
                    a(g, {
                      label: e(o)("name"),
                      prop: "name"
                    }, {
                      default: r(() => [
                        a(E, {
                          modelValue: e(t).searchParam.name,
                          "onUpdate:modelValue": l[0] || (l[0] = (n) => e(t).searchParam.name = n),
                          placeholder: e(o)("namePlaceholder")
                        }, null, 8, ["modelValue", "placeholder"])
                      ]),
                      _: 1
                    }, 8, ["label"]),
                    a(g, {
                      label: e(o)("createTime"),
                      prop: "create_time"
                    }, {
                      default: r(() => [
                        a(j, {
                          modelValue: e(t).searchParam.create_time,
                          "onUpdate:modelValue": l[1] || (l[1] = (n) => e(t).searchParam.create_time = n),
                          type: "datetimerange",
                          format: "YYYY-MM-DD hh:mm:ss",
                          "start-placeholder": e(o)("startDate"),
                          "end-placeholder": e(o)("endDate")
                        }, null, 8, ["modelValue", "start-placeholder", "end-placeholder"])
                      ]),
                      _: 1
                    }, 8, ["label"]),
                    a(g, null, {
                      default: r(() => [
                        a(p, {
                          type: "primary",
                          onClick: l[2] || (l[2] = (n) => m())
                        }, {
                          default: r(() => [
                            _(s(e(o)("search")), 1)
                          ]),
                          _: 1
                        }),
                        a(p, {
                          onClick: l[3] || (l[3] = (n) => D(b.value))
                        }, {
                          default: r(() => [
                            _(s(e(o)("reset")), 1)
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
            d("div", ne, [
              K((f(), v(V, {
                data: e(t).data,
                size: "large"
              }, {
                empty: r(() => [
                  d("span", null, s(e(t).loading ? "" : e(o)("emptyData")), 1)
                ]),
                default: r(() => [
                  a(u, {
                    prop: "name",
                    label: e(o)("name"),
                    "min-width": "120",
                    "show-overflow-tooltip": !0
                  }, null, 8, ["label"]),
                  a(u, {
                    label: e(o)("image"),
                    width: "100",
                    align: "left"
                  }, {
                    default: r(({ row: n }) => [
                      n.image ? (f(), v(C, {
                        key: 0,
                        src: e(X)(n.image)
                      }, null, 8, ["src"])) : (f(), v(C, {
                        key: 1,
                        icon: "UserFilled"
                      }))
                    ]),
                    _: 1
                  }, 8, ["label"]),
                  a(u, {
                    prop: "sort",
                    label: e(o)("sort"),
                    "min-width": "120",
                    "show-overflow-tooltip": !0
                  }, null, 8, ["label"]),
                  a(u, {
                    label: e(o)("operation"),
                    fixed: "right",
                    "min-width": "120"
                  }, {
                    default: r(({ row: n }) => [
                      a(p, {
                        type: "primary",
                        link: "",
                        onClick: (z) => P(n)
                      }, {
                        default: r(() => [
                          _(s(e(o)("edit")), 1)
                        ]),
                        _: 2
                      }, 1032, ["onClick"]),
                      a(p, {
                        type: "primary",
                        link: "",
                        onClick: (z) => w(n.cat_id)
                      }, {
                        default: r(() => [
                          _(s(e(o)("delete")), 1)
                        ]),
                        _: 2
                      }, 1032, ["onClick"])
                    ]),
                    _: 1
                  }, 8, ["label"])
                ]),
                _: 1
              }, 8, ["data"])), [
                [B, e(t).loading]
              ]),
              d("div", re, [
                a(T, {
                  "current-page": e(t).page,
                  "onUpdate:currentPage": l[4] || (l[4] = (n) => e(t).page = n),
                  "page-size": e(t).limit,
                  "onUpdate:pageSize": l[5] || (l[5] = (n) => e(t).limit = n),
                  layout: "total, sizes, prev, pager, next, jumper",
                  total: e(t).total,
                  onSizeChange: l[6] || (l[6] = (n) => m()),
                  onCurrentChange: m
                }, null, 8, ["current-page", "page-size", "total"])
              ])
            ]),
            a(O, {
              ref_key: "editProjectCatDialog",
              ref: c,
              onComplete: m
            }, null, 512)
          ]),
          _: 1
        })
      ]);
    };
  }
});
const Ve = /* @__PURE__ */ te(ie, [["__scopeId", "data-v-c72101db"]]);
export {
  Ve as default
};
