import { ElInput as B, ElButton as F, ElCard as z, ElTableColumn as N, ElTag as $, ElTable as R, ElPagination as V, ElLoadingDirective as j } from "element-plus/es";
import { defineComponent as L, reactive as I, ref as f, computed as U, openBlock as _, createElementBlock as M, createVNode as o, withCtx as r, createElementVNode as d, toDisplayString as c, unref as a, createTextVNode as g, withDirectives as q, createBlock as b, createCommentVNode as A } from "vue";
import { t } from "/admin/assets/shared/admin-lang.js";
import { g as G, d as H } from "./help-e8a8a9f3.js";
import { ElMessageBox as J } from "element-plus";
import { _ as K } from "./edit-category.vue_vue_type_script_setup_true_lang-9210c81b.js";
import { debounce as O, setTablePageStorage as Q, getTablePageStorage as W } from "/admin/assets/shared/core-shared.js";
import { useRoute as X } from "vue-router";
import Y from "./dynamicCollapseForm-b127da51.js";
import "/admin/assets/shared/core-shared.js";
import "@element-plus/icons-vue";
import "./_plugin-vue_export-helper-dad06003.js";
const Z = { class: "main-container" }, ee = { class: "flex justify-between items-center" }, te = { class: "text-page-title" }, ae = { class: "mt-[10px]" }, oe = { class: "mt-[16px] flex justify-end" }, be = /* @__PURE__ */ L({
  __name: "category",
  setup(le) {
    const y = X().meta.title, e = I({
      page: 1,
      limit: 10,
      total: 0,
      loading: !0,
      data: [],
      searchParam: {
        name: ""
      }
    });
    f();
    const C = () => {
      e.page = 1, i();
    }, i = O((s = 1) => {
      e.loading = !0, e.page = s, G({
        page: e.page,
        limit: e.limit,
        ...e.searchParam
      }).then((n) => {
        e.loading = !1, e.data = n.data.data, e.total = n.data.total, Q(e.page, e.limit, e.searchParam);
      }).catch(() => {
        e.loading = !1;
      });
    });
    i(W(e.searchParam).page);
    const p = f(null), v = () => {
      p.value.setFormData(), p.value.showDialog = !0;
    }, w = U(() => [
      // 名称搜索输入框
      {
        prop: "name",
        label: t("name"),
        component: B,
        placeholder: t("namePlaceholder"),
        props: {
          trim: !0,
          // 自动去除首尾空格
          clearable: !0,
          // 显示清除按钮
          prefixIcon: "Search",
          // 保留搜索前缀图标
          class: "w-[190px]"
          // 保留原宽度样式
        }
      }
    ]), x = (s) => {
      p.value.setFormData(s), p.value.showDialog = !0;
    }, E = (s) => {
      J.confirm(
        t("helpCategoryDeleteTips"),
        t("warning"),
        {
          confirmButtonText: t("confirm"),
          cancelButtonText: t("cancel"),
          type: "warning"
        }
      ).then(() => {
        H(s).then(() => {
          i();
        }).catch(() => {
        });
      });
    };
    return (s, n) => {
      const u = F, h = z, m = N, k = $, D = R, P = V, T = j;
      return _(), M("div", Z, [
        o(h, {
          class: "box-card !border-none",
          shadow: "never"
        }, {
          default: r(() => [
            d("div", ee, [
              d("span", te, c(a(y)), 1),
              o(u, {
                type: "primary",
                onClick: v
              }, {
                default: r(() => [
                  g(c(a(t)("addhelpCategory")), 1)
                ]),
                _: 1
              })
            ]),
            o(h, {
              class: "box-card !border-none table-search-wrap",
              shadow: "never"
            }, {
              default: r(() => [
                o(Y, {
                  fields: w.value,
                  "search-param": e.searchParam,
                  onSearch: a(i),
                  onReset: C,
                  ref: "collapseFormRef"
                }, null, 8, ["fields", "search-param", "onSearch"])
              ]),
              _: 1
            }),
            d("div", ae, [
              q((_(), b(D, {
                data: e.data,
                size: "large"
              }, {
                empty: r(() => [
                  d("span", null, c(e.loading ? "" : a(t)("emptyData")), 1)
                ]),
                default: r(() => [
                  o(m, {
                    prop: "category_name",
                    label: a(t)("name"),
                    "min-width": "150"
                  }, null, 8, ["label"]),
                  o(m, {
                    prop: "help_count",
                    label: a(t)("helpNumber"),
                    "min-width": "140"
                  }, null, 8, ["label"]),
                  o(m, {
                    prop: "is_show",
                    label: a(t)("isShow"),
                    "min-width": "150"
                  }, {
                    default: r(({ row: l }) => [
                      o(k, {
                        type: l.is_show == "1" ? "success" : "",
                        effect: "dark"
                      }, {
                        default: r(() => [
                          g(c(l.is_show == 1 ? a(t)("show") : a(t)("hide")), 1)
                        ]),
                        _: 2
                      }, 1032, ["type"])
                    ]),
                    _: 1
                  }, 8, ["label"]),
                  o(m, {
                    prop: "sort",
                    label: a(t)("sort"),
                    "min-width": "120"
                  }, null, 8, ["label"]),
                  o(m, {
                    label: a(t)("operation"),
                    fixed: "right",
                    width: "130",
                    align: "right"
                  }, {
                    default: r(({ row: l }) => [
                      o(u, {
                        type: "primary",
                        link: "",
                        onClick: (S) => x(l)
                      }, {
                        default: r(() => [
                          g(c(a(t)("edit")), 1)
                        ]),
                        _: 2
                      }, 1032, ["onClick"]),
                      l.is_builtin_data ? A("", !0) : (_(), b(u, {
                        key: 0,
                        type: "danger",
                        link: "",
                        onClick: (S) => E(l.category_id)
                      }, {
                        default: r(() => [
                          g(c(a(t)("delete")), 1)
                        ]),
                        _: 2
                      }, 1032, ["onClick"]))
                    ]),
                    _: 1
                  }, 8, ["label"])
                ]),
                _: 1
              }, 8, ["data"])), [
                [T, e.loading]
              ]),
              d("div", oe, [
                o(P, {
                  "current-page": e.page,
                  "onUpdate:currentPage": n[0] || (n[0] = (l) => e.page = l),
                  "page-size": e.limit,
                  "onUpdate:pageSize": n[1] || (n[1] = (l) => e.limit = l),
                  layout: "total, sizes, prev, pager, next, jumper",
                  total: e.total,
                  onSizeChange: n[2] || (n[2] = (l) => a(i)()),
                  onCurrentChange: a(i)
                }, null, 8, ["current-page", "page-size", "total", "onCurrentChange"])
              ])
            ]),
            o(K, {
              ref_key: "editCategoryDialog",
              ref: p,
              onComplete: n[3] || (n[3] = (l) => a(i)())
            }, null, 512)
          ]),
          _: 1
        })
      ]);
    };
  }
});
export {
  be as default
};
