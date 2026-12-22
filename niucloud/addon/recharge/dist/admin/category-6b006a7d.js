import { ElButton as M, ElInput as R, ElFormItem as j, ElForm as I, ElCard as O, ElTableColumn as q, ElTag as A, ElTable as G, ElPagination as H, ElLoadingDirective as J } from "element-plus/es";
import { defineComponent as K, reactive as Q, ref as v, openBlock as f, createElementBlock as W, createVNode as r, withCtx as n, createElementVNode as u, toDisplayString as i, unref as s, createTextVNode as m, withDirectives as X, createBlock as b } from "vue";
import { t as l } from "/admin/assets/shared/admin-lang.js";
import { m as Y, a as Z, d as ee, b as te } from "./category-24d39fb4.js";
import { ElMessage as ae, ElMessageBox as oe } from "element-plus";
import { _ as le } from "./category-edit.vue_vue_type_style_index_0_lang-2eaee091.js";
import { useRoute as re } from "vue-router";
import { getTablePageStorage as y, debounce as ne, setTablePageStorage as se } from "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
const ie = { class: "main-container" }, ce = { class: "flex justify-between items-center" }, de = { class: "text-lg" }, me = { class: "mt-[10px]" }, pe = { class: "mt-[16px] flex justify-end" }, Pe = /* @__PURE__ */ K({
  __name: "category",
  setup(ue) {
    const T = re().meta.title, e = Q({
      page: 1,
      limit: 10,
      total: 0,
      loading: !0,
      data: [],
      searchParam: {
        category_name: "",
        order: "",
        sort: ""
      }
    }), C = v(), c = (o = 1) => {
      e.loading = !0, e.page = o, Z({
        page: e.page,
        limit: e.limit,
        ...e.searchParam
      }).then((t) => {
        e.loading = !1, e.data = t.data.data, e.total = t.data.total, se(e.page, e.limit, e.searchParam);
      }).catch(() => {
        e.loading = !1;
      });
    };
    c(y(e.searchParam).page);
    const g = v(null), $ = () => {
      g.value.setFormData(), g.value.showDialog = !0;
    }, D = (o) => {
      g.value.setFormData(o), g.value.showDialog = !0;
    }, V = (o) => {
      oe.confirm(
        l("categoryDeleteTips"),
        l("warning"),
        {
          confirmButtonText: l("confirm"),
          cancelButtonText: l("cancel"),
          type: "warning"
        }
      ).then(() => {
        ee(o).then(() => {
          c(y(e.searchParam).page);
        }).catch(() => {
        });
      });
    }, B = ne((o, t) => {
      if (isNaN(o) || !/^\d{0,10}$/.test(o)) {
        ae({
          type: "warning",
          message: `${l("sortTips")}`
        });
        return;
      }
      o > 99999999 && (t.sort = 99999999), Y({
        category_id: t.category_id,
        sort: o
      }).then((d) => {
      });
    }), h = v(!1), k = (o, t) => {
      h.value || (h.value = !0, te({
        category_id: o,
        status: t
      }).then((d) => {
        c(y(e.searchParam).page), h.value = !1;
      }));
    }, N = (o) => {
      o && (o.resetFields(), c());
    }, S = (o) => {
      let t = "";
      o.order == "ascending" ? t = "asc" : o.order == "descending" && (t = "desc"), t && (e.searchParam.order = o.prop, e.searchParam.sort = t), c();
    };
    return (o, t) => {
      const d = M, x = R, P = j, F = I, E = O, _ = q, w = A, z = G, U = H, L = J;
      return f(), W("div", ie, [
        r(E, {
          class: "box-card !border-none",
          shadow: "never"
        }, {
          default: n(() => [
            u("div", ce, [
              u("span", de, i(s(T)), 1),
              r(d, {
                type: "primary",
                onClick: $
              }, {
                default: n(() => [
                  m(i(s(l)("addCategory")), 1)
                ]),
                _: 1
              })
            ]),
            r(E, {
              class: "box-card !border-none my-[10px] table-search-wrap",
              shadow: "never"
            }, {
              default: n(() => [
                r(F, {
                  inline: !0,
                  model: e.searchParam,
                  ref_key: "searchFormRef",
                  ref: C
                }, {
                  default: n(() => [
                    r(P, {
                      label: s(l)("categoryName"),
                      prop: "category_name"
                    }, {
                      default: n(() => [
                        r(x, {
                          modelValue: e.searchParam.category_name,
                          "onUpdate:modelValue": t[0] || (t[0] = (a) => e.searchParam.category_name = a),
                          modelModifiers: { trim: !0 },
                          placeholder: s(l)("categoryNamePlaceholder"),
                          maxlength: "20"
                        }, null, 8, ["modelValue", "placeholder"])
                      ]),
                      _: 1
                    }, 8, ["label"]),
                    r(P, null, {
                      default: n(() => [
                        r(d, {
                          type: "primary",
                          onClick: t[1] || (t[1] = (a) => c())
                        }, {
                          default: n(() => [
                            m(i(s(l)("search")), 1)
                          ]),
                          _: 1
                        }),
                        r(d, {
                          onClick: t[2] || (t[2] = (a) => N(C.value))
                        }, {
                          default: n(() => [
                            m(i(s(l)("reset")), 1)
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
            u("div", me, [
              X((f(), b(z, {
                data: e.data,
                size: "large",
                onSortChange: S
              }, {
                empty: n(() => [
                  u("span", null, i(e.loading ? "" : s(l)("emptyData")), 1)
                ]),
                default: n(() => [
                  r(_, {
                    prop: "category_name",
                    label: s(l)("categoryName"),
                    "min-width": "300",
                    "show-overflow-tooltip": !0
                  }, null, 8, ["label"]),
                  r(_, {
                    prop: "status",
                    label: s(l)("status"),
                    width: "200",
                    "show-overflow-tooltip": !0
                  }, {
                    default: n(({ row: a }) => [
                      a.status == 1 ? (f(), b(w, {
                        key: 0,
                        type: "success",
                        onClick: (p) => k(a.category_id, 0),
                        class: "cursor-pointer"
                      }, {
                        default: n(() => [
                          m(i(s(l)("statusOn")), 1)
                        ]),
                        _: 2
                      }, 1032, ["onClick"])) : (f(), b(w, {
                        key: 1,
                        type: "info",
                        onClick: (p) => k(a.category_id, 1),
                        class: "cursor-pointer"
                      }, {
                        default: n(() => [
                          m(i(s(l)("statusOff")), 1)
                        ]),
                        _: 2
                      }, 1032, ["onClick"]))
                    ]),
                    _: 1
                  }, 8, ["label"]),
                  r(_, {
                    prop: "sort",
                    label: s(l)("sort"),
                    "min-width": "200",
                    sortable: "custom"
                  }, {
                    default: n(({ row: a }) => [
                      r(x, {
                        modelValue: a.sort,
                        "onUpdate:modelValue": (p) => a.sort = p,
                        modelModifiers: { trim: !0 },
                        class: "!w-[120px]",
                        maxlength: "8",
                        onBlur: (p) => s(B)(a.sort, a)
                      }, null, 8, ["modelValue", "onUpdate:modelValue", "onBlur"])
                    ]),
                    _: 1
                  }, 8, ["label"]),
                  r(_, {
                    prop: "create_time",
                    label: s(l)("createTime"),
                    "min-width": "200",
                    sortable: "custom"
                  }, {
                    default: n(({ row: a }) => [
                      u("div", null, i(a.create_time), 1)
                    ]),
                    _: 1
                  }, 8, ["label"]),
                  r(_, {
                    label: s(l)("operation"),
                    fixed: "right",
                    align: "right",
                    width: "150"
                  }, {
                    default: n(({ row: a }) => [
                      r(d, {
                        type: "primary",
                        link: "",
                        onClick: (p) => D(a)
                      }, {
                        default: n(() => [
                          m(i(s(l)("edit")), 1)
                        ]),
                        _: 2
                      }, 1032, ["onClick"]),
                      r(d, {
                        type: "primary",
                        link: "",
                        onClick: (p) => V(a.category_id)
                      }, {
                        default: n(() => [
                          m(i(s(l)("delete")), 1)
                        ]),
                        _: 2
                      }, 1032, ["onClick"])
                    ]),
                    _: 1
                  }, 8, ["label"])
                ]),
                _: 1
              }, 8, ["data"])), [
                [L, e.loading]
              ]),
              u("div", pe, [
                r(U, {
                  "current-page": e.page,
                  "onUpdate:currentPage": t[3] || (t[3] = (a) => e.page = a),
                  "page-size": e.limit,
                  "onUpdate:pageSize": t[4] || (t[4] = (a) => e.limit = a),
                  layout: "total, sizes, prev, pager, next, jumper",
                  total: e.total,
                  onSizeChange: t[5] || (t[5] = (a) => c()),
                  onCurrentChange: c
                }, null, 8, ["current-page", "page-size", "total"])
              ])
            ]),
            r(le, {
              ref_key: "editCategoryDialog",
              ref: g,
              onComplete: t[6] || (t[6] = (a) => c(s(y)(e.searchParam).page))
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
