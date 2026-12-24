import { ElInput as V, ElFormItem as S, ElButton as j, ElForm as L, ElTableColumn as U, ElTag as I, ElTable as M, ElPagination as q, ElCard as A, ElLoadingDirective as G } from "element-plus/es";
import { defineComponent as H, reactive as J, ref as h, openBlock as g, createElementBlock as K, createVNode as a, withCtx as n, createElementVNode as d, toDisplayString as s, unref as r, createTextVNode as m, withDirectives as O, createBlock as y } from "vue";
import { t as o } from "/admin/assets/shared/admin-lang.js";
import { getRoleList as Q, deleteRole as W, modifyRoleStatus as X } from "/admin/assets/shared/core-shared.js";
import { ElMessageBox as Y } from "element-plus";
import { _ as Z } from "./edit-role.vue_vue_type_script_setup_true_async_true_lang-6a78d348.js";
import { useRoute as ee } from "vue-router";
import "/admin/assets/shared/core-shared.js";
const te = { class: "main-container" }, le = { class: "flex justify-between items-center" }, ae = { class: "text-page-title" }, oe = { class: "flex justify-between items-center mt-[20px]" }, ne = { class: "mt-[16px] flex justify-end" }, ge = /* @__PURE__ */ H({
  __name: "role",
  setup(re) {
    const D = ee().meta.title, e = J({
      page: 1,
      limit: 10,
      total: 0,
      loading: !0,
      data: [],
      searchParam: {
        search: ""
      }
    }), b = h(), R = (i) => {
      i && (i.resetFields(), c());
    }, c = (i = 1) => {
      e.loading = !0, e.page = i, Q({
        page: e.page,
        limit: e.limit,
        role_name: e.searchParam.search
      }).then((t) => {
        e.loading = !1, e.data = t.data.data, e.total = t.data.total;
      }).catch(() => {
        e.loading = !1;
      });
    };
    c();
    const p = h(null), T = () => {
      p.value.setFormData(), p.value.showDialog = !0;
    }, $ = (i) => {
      p.value.setFormData(i), p.value.showDialog = !0;
    }, F = (i) => {
      Y.confirm(
        o("roleDeleteTips"),
        o("warning"),
        {
          confirmButtonText: o("confirm"),
          cancelButtonText: o("cancel"),
          type: "warning"
        }
      ).then(() => {
        W(i).then(() => {
          c();
        }).catch(() => {
        });
      });
    }, _ = h(!1), k = (i, t) => {
      _.value || (_.value = !0, X({
        role_id: i,
        status: t
      }).then((C) => {
        c(), _.value = !1;
      }).catch(() => {
        _.value = !1;
      }));
    };
    return (i, t) => {
      const C = V, x = S, u = j, P = L, f = U, E = I, w = M, B = q, N = A, z = G;
      return g(), K("div", te, [
        a(N, {
          class: "box-card !border-none",
          shadow: "never"
        }, {
          default: n(() => [
            d("div", le, [
              d("span", ae, s(r(D)), 1)
            ]),
            d("div", oe, [
              a(P, {
                inline: !0,
                model: e.searchParam,
                ref_key: "searchFormRef",
                ref: b
              }, {
                default: n(() => [
                  a(x, {
                    label: r(o)("roleName"),
                    prop: "search"
                  }, {
                    default: n(() => [
                      a(C, {
                        modelValue: e.searchParam.search,
                        "onUpdate:modelValue": t[0] || (t[0] = (l) => e.searchParam.search = l),
                        modelModifiers: { trim: !0 },
                        class: "w-[240px]",
                        placeholder: r(o)("roleNamePlaceholder")
                      }, null, 8, ["modelValue", "placeholder"])
                    ]),
                    _: 1
                  }, 8, ["label"]),
                  a(x, null, {
                    default: n(() => [
                      a(u, {
                        type: "primary",
                        onClick: t[1] || (t[1] = (l) => c())
                      }, {
                        default: n(() => [
                          m(s(r(o)("search")), 1)
                        ]),
                        _: 1
                      }),
                      a(u, {
                        onClick: t[2] || (t[2] = (l) => R(b.value))
                      }, {
                        default: n(() => [
                          m(s(r(o)("reset")), 1)
                        ]),
                        _: 1
                      })
                    ]),
                    _: 1
                  })
                ]),
                _: 1
              }, 8, ["model"]),
              a(u, {
                type: "primary",
                class: "w-[100px] self-start",
                onClick: T
              }, {
                default: n(() => [
                  m(s(r(o)("addRole")), 1)
                ]),
                _: 1
              })
            ]),
            d("div", null, [
              O((g(), y(w, {
                data: e.data,
                size: "large"
              }, {
                empty: n(() => [
                  d("span", null, s(e.loading ? "" : r(o)("emptyData")), 1)
                ]),
                default: n(() => [
                  a(f, {
                    prop: "role_name",
                    label: r(o)("roleName")
                  }, null, 8, ["label"]),
                  a(f, {
                    label: r(o)("status")
                  }, {
                    default: n(({ row: l }) => [
                      l.status == 1 ? (g(), y(E, {
                        key: 0,
                        type: "success",
                        onClick: (v) => k(l.role_id, 0),
                        class: "cursor-pointer"
                      }, {
                        default: n(() => [
                          m(s(l.status_name), 1)
                        ]),
                        _: 2
                      }, 1032, ["onClick"])) : (g(), y(E, {
                        key: 1,
                        type: "error",
                        onClick: (v) => k(l.role_id, 1),
                        class: "cursor-pointer"
                      }, {
                        default: n(() => [
                          m(s(l.status_name), 1)
                        ]),
                        _: 2
                      }, 1032, ["onClick"]))
                    ]),
                    _: 1
                  }, 8, ["label"]),
                  a(f, {
                    prop: "create_time",
                    label: r(o)("createTime")
                  }, null, 8, ["label"]),
                  a(f, {
                    label: r(o)("operation"),
                    align: "right",
                    fixed: "right",
                    width: "130"
                  }, {
                    default: n(({ row: l }) => [
                      a(u, {
                        type: "primary",
                        link: "",
                        onClick: (v) => $(l)
                      }, {
                        default: n(() => [
                          m(s(r(o)("edit")), 1)
                        ]),
                        _: 2
                      }, 1032, ["onClick"]),
                      a(u, {
                        type: "primary",
                        link: "",
                        onClick: (v) => F(l.role_id)
                      }, {
                        default: n(() => [
                          m(s(r(o)("delete")), 1)
                        ]),
                        _: 2
                      }, 1032, ["onClick"])
                    ]),
                    _: 1
                  }, 8, ["label"])
                ]),
                _: 1
              }, 8, ["data"])), [
                [z, e.loading]
              ]),
              d("div", ne, [
                a(B, {
                  "current-page": e.page,
                  "onUpdate:currentPage": t[3] || (t[3] = (l) => e.page = l),
                  "page-size": e.limit,
                  "onUpdate:pageSize": t[4] || (t[4] = (l) => e.limit = l),
                  layout: "total, sizes, prev, pager, next, jumper",
                  total: e.total,
                  onSizeChange: t[5] || (t[5] = (l) => c()),
                  onCurrentChange: c
                }, null, 8, ["current-page", "page-size", "total"])
              ])
            ]),
            a(Z, {
              ref_key: "editRoleDialog",
              ref: p,
              onComplete: t[6] || (t[6] = (l) => c())
            }, null, 512)
          ]),
          _: 1
        })
      ]);
    };
  }
});
export {
  ge as default
};
