import { ElButton as U, ElInput as L, ElFormItem as M, ElOption as j, ElSelect as I, ElForm as R, ElCard as O, ElTableColumn as q, ElTag as A, ElTable as G, ElPagination as H, ElLoadingDirective as J } from "element-plus/es";
import { defineComponent as K, reactive as Q, ref as C, openBlock as x, createElementBlock as W, createVNode as e, withCtx as s, createElementVNode as _, toDisplayString as i, unref as n, createTextVNode as m, withDirectives as X, createBlock as Y } from "vue";
import { t } from "/admin/assets/shared/admin-lang.js";
import { m as Z, b as ee, d as te, c as ae } from "./category-241d9f10.js";
import { debounce as le } from "/admin/assets/shared/core-shared.js";
import { ElMessage as oe, ElMessageBox as ne } from "element-plus";
import { _ as re } from "./category-edit.vue_vue_type_style_index_0_lang-700a4f9f.js";
import { useRoute as se } from "vue-router";
import "/admin/assets/shared/core-shared.js";
const ie = { class: "main-container" }, de = { class: "flex justify-between items-center" }, ce = { class: "text-page-title" }, me = { class: "mt-[10px]" }, ue = { class: "mt-[16px] flex justify-end" }, ke = /* @__PURE__ */ K({
  __name: "list",
  setup(pe) {
    const E = se().meta.title, a = Q({
      page: 1,
      limit: 10,
      total: 0,
      loading: !0,
      data: [],
      searchParam: {
        category_name: "",
        status: ""
      }
    }), y = C(), d = (r = 1) => {
      a.loading = !0, a.page = r, ee({
        page: a.page,
        limit: a.limit,
        ...a.searchParam
      }).then((o) => {
        a.loading = !1, a.data = o.data.data, a.total = o.data.total;
      }).catch(() => {
        a.loading = !1;
      });
    };
    d();
    const u = C(null), k = () => {
      u.value.setFormData(), u.value.showDialog = !0;
    }, V = (r) => {
      u.value.setFormData(r), u.value.showDialog = !0;
    }, D = (r) => {
      ne.confirm(
        t("categoryDeleteTips"),
        t("warning"),
        {
          confirmButtonText: t("confirm"),
          cancelButtonText: t("cancel"),
          type: "warning"
        }
      ).then(() => {
        te(r).then(() => {
          d();
        }).catch(() => {
        });
      });
    }, P = (r) => {
      r.status = r.status === 1 ? 0 : 1, ae({
        category_id: r.category_id,
        status: r.status
      }).then((o) => {
      });
    }, $ = le((r, o) => {
      if (isNaN(r) || !/^\d{0,8}$/.test(r)) {
        oe({
          type: "warning",
          message: `${t("sortTips")}`
        });
        return;
      }
      r > 99999999 && (o.sort = 99999999), Z({
        category_id: o.category_id,
        sort: r
      }).then((c) => {
      });
    }), B = (r) => {
      r && (r.resetFields(), d());
    };
    return (r, o) => {
      const c = U, h = L, f = M, b = j, N = I, T = R, v = O, g = q, F = A, w = G, z = H, S = J;
      return x(), W("div", ie, [
        e(v, {
          class: "box-card !border-none",
          shadow: "never"
        }, {
          default: s(() => [
            _("div", de, [
              _("span", ce, i(n(E)), 1),
              e(c, {
                type: "primary",
                onClick: k
              }, {
                default: s(() => [
                  m(i(n(t)("addCategory")), 1)
                ]),
                _: 1
              })
            ]),
            e(v, {
              class: "box-card !border-none my-[10px] table-search-wrap",
              shadow: "never"
            }, {
              default: s(() => [
                e(T, {
                  inline: !0,
                  model: a.searchParam,
                  ref_key: "searchFormRef",
                  ref: y
                }, {
                  default: s(() => [
                    e(f, {
                      label: n(t)("categoryName"),
                      prop: "category_name"
                    }, {
                      default: s(() => [
                        e(h, {
                          modelValue: a.searchParam.category_name,
                          "onUpdate:modelValue": o[0] || (o[0] = (l) => a.searchParam.category_name = l),
                          modelModifiers: { trim: !0 },
                          placeholder: n(t)("categoryNamePlaceholder")
                        }, null, 8, ["modelValue", "placeholder"])
                      ]),
                      _: 1
                    }, 8, ["label"]),
                    e(f, {
                      label: n(t)("status"),
                      prop: "status"
                    }, {
                      default: s(() => [
                        e(N, {
                          modelValue: a.searchParam.status,
                          "onUpdate:modelValue": o[1] || (o[1] = (l) => a.searchParam.status = l),
                          placeholder: n(t)("statusPlaceholder"),
                          clearable: ""
                        }, {
                          default: s(() => [
                            e(b, {
                              label: n(t)("open"),
                              value: 1
                            }, null, 8, ["label"]),
                            e(b, {
                              label: n(t)("off"),
                              value: 0
                            }, null, 8, ["label"])
                          ]),
                          _: 1
                        }, 8, ["modelValue", "placeholder"])
                      ]),
                      _: 1
                    }, 8, ["label"]),
                    e(f, null, {
                      default: s(() => [
                        e(c, {
                          type: "primary",
                          onClick: o[2] || (o[2] = (l) => d())
                        }, {
                          default: s(() => [
                            m(i(n(t)("search")), 1)
                          ]),
                          _: 1
                        }),
                        e(c, {
                          onClick: o[3] || (o[3] = (l) => B(y.value))
                        }, {
                          default: s(() => [
                            m(i(n(t)("reset")), 1)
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
            _("div", me, [
              X((x(), Y(w, {
                data: a.data,
                size: "large"
              }, {
                empty: s(() => [
                  _("span", null, i(a.loading ? "" : n(t)("emptyData")), 1)
                ]),
                default: s(() => [
                  e(g, {
                    prop: "category_name",
                    label: n(t)("categoryName"),
                    "min-width": "120"
                  }, null, 8, ["label"]),
                  e(g, {
                    label: n(t)("status"),
                    "min-width": "120"
                  }, {
                    default: s(({ row: l }) => [
                      e(F, {
                        class: "cursor-pointer",
                        type: l.status != 0 ? "success" : "danger",
                        onClick: (p) => P(l)
                      }, {
                        default: s(() => [
                          m(i(l.status != 0 ? n(t)("open") : n(t)("off")), 1)
                        ]),
                        _: 2
                      }, 1032, ["type", "onClick"])
                    ]),
                    _: 1
                  }, 8, ["label"]),
                  e(g, {
                    prop: "sort",
                    label: n(t)("sort"),
                    "min-width": "120"
                  }, {
                    default: s(({ row: l }) => [
                      e(h, {
                        modelValue: l.sort,
                        "onUpdate:modelValue": (p) => l.sort = p,
                        modelModifiers: { trim: !0 },
                        class: "!w-[100px]",
                        maxlength: "8",
                        onBlur: (p) => n($)(l.sort, l)
                      }, null, 8, ["modelValue", "onUpdate:modelValue", "onBlur"])
                    ]),
                    _: 1
                  }, 8, ["label"]),
                  e(g, {
                    label: n(t)("operation"),
                    fixed: "right",
                    align: "right",
                    "min-width": "120"
                  }, {
                    default: s(({ row: l }) => [
                      e(c, {
                        type: "primary",
                        link: "",
                        onClick: (p) => V(l)
                      }, {
                        default: s(() => [
                          m(i(n(t)("edit")), 1)
                        ]),
                        _: 2
                      }, 1032, ["onClick"]),
                      e(c, {
                        type: "primary",
                        link: "",
                        onClick: (p) => D(l.category_id)
                      }, {
                        default: s(() => [
                          m(i(n(t)("delete")), 1)
                        ]),
                        _: 2
                      }, 1032, ["onClick"])
                    ]),
                    _: 1
                  }, 8, ["label"])
                ]),
                _: 1
              }, 8, ["data"])), [
                [S, a.loading]
              ]),
              _("div", ue, [
                e(z, {
                  "current-page": a.page,
                  "onUpdate:currentPage": o[4] || (o[4] = (l) => a.page = l),
                  "page-size": a.limit,
                  "onUpdate:pageSize": o[5] || (o[5] = (l) => a.limit = l),
                  layout: "total, sizes, prev, pager, next, jumper",
                  total: a.total,
                  onSizeChange: o[6] || (o[6] = (l) => d()),
                  onCurrentChange: d
                }, null, 8, ["current-page", "page-size", "total"])
              ])
            ]),
            e(re, {
              ref_key: "editCategoryDialog",
              ref: u,
              onComplete: d
            }, null, 512)
          ]),
          _: 1
        })
      ]);
    };
  }
});
export {
  ke as default
};
