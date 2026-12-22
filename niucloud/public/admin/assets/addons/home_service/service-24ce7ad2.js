import { ElButton as N, ElInput as $, ElFormItem as z, ElForm as V, ElCard as j, ElTableColumn as L, ElTable as R, ElPagination as U, ElLoadingDirective as I } from "element-plus/es";
import { defineComponent as M, reactive as q, ref as b, openBlock as x, createElementBlock as A, createVNode as a, withCtx as l, createElementVNode as c, toDisplayString as m, unref as r, createTextVNode as u, withDirectives as G, createBlock as H } from "vue";
import { t as o } from "/admin/assets/shared/admin-lang.js";
import { aw as J, ax as K } from "./goods-6da654e1.js";
import { ElMessageBox as O } from "element-plus";
import { _ as Q } from "./service-edit.vue_vue_type_style_index_0_lang-37376fbf.js";
import { useRoute as W } from "vue-router";
import { getTablePageStorage as g, setTablePageStorage as X } from "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "./index-8a4c6e7c.js";
import "./index.vue_vue_type_style_index_0_lang-ec4b5118.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "./_plugin-vue_export-helper-dad06003.js";
const Y = { class: "main-container" }, Z = { class: "flex justify-between items-center" }, ee = { class: "text-page-title" }, te = { class: "mt-[10px]" }, ae = { class: "mt-[16px] flex justify-end" }, ye = /* @__PURE__ */ M({
  __name: "service",
  setup(oe) {
    const y = W().meta.title, e = q({
      page: 1,
      limit: 10,
      total: 0,
      loading: !0,
      data: [],
      searchParam: {
        service_name: ""
      }
    }), f = b(), s = (i = 1) => {
      e.loading = !0, e.page = i, J({
        page: e.page,
        limit: e.limit,
        ...e.searchParam
      }).then((t) => {
        e.loading = !1, e.data = t.data.data, e.total = t.data.total, X(e.page, e.limit, e.searchParam);
      }).catch(() => {
        e.loading = !1;
      });
    };
    s(g(e.searchParam).page);
    const d = b(null), C = () => {
      d.value.setFormData(), d.value.showDialog = !0;
    }, P = (i) => {
      d.value.setFormData(i), d.value.showDialog = !0;
    }, k = (i) => {
      O.confirm(
        o("serveDeleteTips"),
        o("warning"),
        {
          confirmButtonText: o("confirm"),
          cancelButtonText: o("cancel"),
          type: "warning"
        }
      ).then(() => {
        K(i).then(() => {
          s(g(e.searchParam).page);
        }).catch(() => {
        });
      });
    }, E = (i) => {
      i && (i.resetFields(), s());
    };
    return (i, t) => {
      const p = N, w = $, v = z, D = V, h = j, _ = L, S = R, T = U, F = I;
      return x(), A("div", Y, [
        a(h, {
          class: "box-card !border-none",
          shadow: "never"
        }, {
          default: l(() => [
            c("div", Z, [
              c("span", ee, m(r(y)), 1),
              a(p, {
                type: "primary",
                onClick: C
              }, {
                default: l(() => [
                  u(m(r(o)("addServe")), 1)
                ]),
                _: 1
              })
            ]),
            a(h, {
              class: "box-card !border-none my-[10px] table-search-wrap",
              shadow: "never"
            }, {
              default: l(() => [
                a(D, {
                  inline: !0,
                  model: e.searchParam,
                  ref_key: "searchFormRef",
                  ref: f
                }, {
                  default: l(() => [
                    a(v, {
                      label: r(o)("serviceName"),
                      prop: "service_name"
                    }, {
                      default: l(() => [
                        a(w, {
                          modelValue: e.searchParam.service_name,
                          "onUpdate:modelValue": t[0] || (t[0] = (n) => e.searchParam.service_name = n),
                          modelModifiers: { trim: !0 },
                          placeholder: r(o)("serviceNamePlaceholder")
                        }, null, 8, ["modelValue", "placeholder"])
                      ]),
                      _: 1
                    }, 8, ["label"]),
                    a(v, null, {
                      default: l(() => [
                        a(p, {
                          type: "primary",
                          onClick: t[1] || (t[1] = (n) => s())
                        }, {
                          default: l(() => [
                            u(m(r(o)("search")), 1)
                          ]),
                          _: 1
                        }),
                        a(p, {
                          onClick: t[2] || (t[2] = (n) => E(f.value))
                        }, {
                          default: l(() => [
                            u(m(r(o)("reset")), 1)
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
            c("div", te, [
              G((x(), H(S, {
                data: e.data,
                size: "large"
              }, {
                empty: l(() => [
                  c("span", null, m(e.loading ? "" : r(o)("emptyData")), 1)
                ]),
                default: l(() => [
                  a(_, {
                    prop: "service_name",
                    label: r(o)("serviceName"),
                    "min-width": "120"
                  }, null, 8, ["label"]),
                  a(_, {
                    prop: "desc",
                    label: r(o)("desc"),
                    "min-width": "120"
                  }, null, 8, ["label"]),
                  a(_, {
                    label: r(o)("operation"),
                    fixed: "right",
                    align: "right",
                    "min-width": "120"
                  }, {
                    default: l(({ row: n }) => [
                      a(p, {
                        type: "primary",
                        link: "",
                        onClick: (B) => P(n)
                      }, {
                        default: l(() => [
                          u(m(r(o)("edit")), 1)
                        ]),
                        _: 2
                      }, 1032, ["onClick"]),
                      a(p, {
                        type: "primary",
                        link: "",
                        onClick: (B) => k(n.service_id)
                      }, {
                        default: l(() => [
                          u(m(r(o)("delete")), 1)
                        ]),
                        _: 2
                      }, 1032, ["onClick"])
                    ]),
                    _: 1
                  }, 8, ["label"])
                ]),
                _: 1
              }, 8, ["data"])), [
                [F, e.loading]
              ]),
              c("div", ae, [
                a(T, {
                  "current-page": e.page,
                  "onUpdate:currentPage": t[3] || (t[3] = (n) => e.page = n),
                  "page-size": e.limit,
                  "onUpdate:pageSize": t[4] || (t[4] = (n) => e.limit = n),
                  layout: "total, sizes, prev, pager, next, jumper",
                  total: e.total,
                  onSizeChange: t[5] || (t[5] = (n) => s()),
                  onCurrentChange: s
                }, null, 8, ["current-page", "page-size", "total"])
              ])
            ]),
            a(Q, {
              ref_key: "editServeDialog",
              ref: d,
              onComplete: t[6] || (t[6] = (n) => s(r(g)(e.searchParam).page))
            }, null, 512)
          ]),
          _: 1
        })
      ]);
    };
  }
});
export {
  ye as default
};
