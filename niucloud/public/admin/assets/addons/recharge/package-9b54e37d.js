import { ElButton as R, ElInput as Y, ElFormItem as j, ElDatePicker as I, ElForm as M, ElCard as S, ElTableColumn as A, ElAvatar as q, ElTable as G, ElPagination as H, ElLoadingDirective as J } from "element-plus/es";
import { defineComponent as K, ref as v, reactive as O, openBlock as d, createElementBlock as f, createVNode as a, withCtx as r, createElementVNode as c, toDisplayString as s, unref as e, createTextVNode as _, withDirectives as Q, createBlock as k, Fragment as W, renderList as X, createCommentVNode as Z } from "vue";
import { t as l } from "/admin/assets/shared/admin-lang.js";
import { b as ee, d as te } from "./package-791bb9af.js";
import { img as ae } from "/admin/assets/shared/core-shared.js";
import { ElMessageBox as le } from "element-plus";
import { useRoute as oe, useRouter as ne } from "vue-router";
import { b as re } from "./project-31c931ea.js";
import { _ as ie } from "./_plugin-vue_export-helper-dad06003.js";
import "/admin/assets/shared/core-shared.js";
const se = { class: "main-container" }, de = { class: "flex justify-between items-center" }, ce = { class: "text-lg" }, me = { class: "mt-[10px]" }, pe = { class: "flex" }, ue = { key: 0 }, _e = { class: "mt-[16px] flex justify-end" }, ge = /* @__PURE__ */ K({
  __name: "package",
  setup(fe) {
    const C = oe().meta.title, b = v();
    (async () => {
      const i = await re();
      b.value = i.data;
    })();
    let t = O({
      page: 1,
      limit: 10,
      total: 0,
      loading: !0,
      data: [],
      searchParam: {
        name: "",
        unit: "year",
        create_time: []
      }
    });
    const y = v();
    v([]);
    const m = (i = 1) => {
      t.loading = !0, t.page = i, ee({
        page: t.page,
        limit: t.limit,
        ...t.searchParam
      }).then((n) => {
        t.loading = !1, t.data = n.data.data, t.total = n.data.total;
      }).catch(() => {
        t.loading = !1;
      });
    };
    m();
    const w = ne(), P = () => {
      w.push("/tk_business_package/package_edit");
    }, D = (i) => {
      w.push("/tk_business_package/package_edit?id=" + i.package_id);
    }, V = (i) => {
      le.confirm(l("packageDeleteTips"), l("warning"), {
        confirmButtonText: l("confirm"),
        cancelButtonText: l("cancel"),
        type: "warning"
      }).then(() => {
        te(i).then(() => {
          m();
        }).catch(() => {
        });
      });
    }, F = (i) => {
      i && (i.resetFields(), m());
    };
    return (i, n) => {
      const u = R, T = Y, h = j, U = I, B = M, x = S, p = A, E = q, z = G, N = H, $ = J;
      return d(), f("div", se, [
        a(x, {
          class: "box-card !border-none",
          shadow: "never"
        }, {
          default: r(() => [
            c("div", de, [
              c("span", ce, s(e(C)), 1),
              a(u, {
                type: "primary",
                onClick: P
              }, {
                default: r(() => [
                  _(s(e(l)("addPackage")), 1)
                ]),
                _: 1
              })
            ]),
            a(x, {
              class: "box-card !border-none my-[10px] table-search-wrap",
              shadow: "never"
            }, {
              default: r(() => [
                a(B, {
                  inline: !0,
                  model: e(t).searchParam,
                  ref_key: "searchFormRef",
                  ref: y
                }, {
                  default: r(() => [
                    a(h, {
                      label: e(l)("name"),
                      prop: "name"
                    }, {
                      default: r(() => [
                        a(T, {
                          modelValue: e(t).searchParam.name,
                          "onUpdate:modelValue": n[0] || (n[0] = (o) => e(t).searchParam.name = o),
                          placeholder: e(l)("namePlaceholder")
                        }, null, 8, ["modelValue", "placeholder"])
                      ]),
                      _: 1
                    }, 8, ["label"]),
                    a(h, {
                      label: e(l)("createTime"),
                      prop: "create_time"
                    }, {
                      default: r(() => [
                        a(U, {
                          modelValue: e(t).searchParam.create_time,
                          "onUpdate:modelValue": n[1] || (n[1] = (o) => e(t).searchParam.create_time = o),
                          type: "datetimerange",
                          format: "YYYY-MM-DD hh:mm:ss",
                          "start-placeholder": e(l)("startDate"),
                          "end-placeholder": e(l)("endDate")
                        }, null, 8, ["modelValue", "start-placeholder", "end-placeholder"])
                      ]),
                      _: 1
                    }, 8, ["label"]),
                    a(h, null, {
                      default: r(() => [
                        a(u, {
                          type: "primary",
                          onClick: n[2] || (n[2] = (o) => m())
                        }, {
                          default: r(() => [
                            _(s(e(l)("search")), 1)
                          ]),
                          _: 1
                        }),
                        a(u, {
                          onClick: n[3] || (n[3] = (o) => F(y.value))
                        }, {
                          default: r(() => [
                            _(s(e(l)("reset")), 1)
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
            c("div", me, [
              Q((d(), k(z, {
                data: e(t).data,
                size: "large"
              }, {
                empty: r(() => [
                  c("span", null, s(e(t).loading ? "" : e(l)("emptyData")), 1)
                ]),
                default: r(() => [
                  a(p, {
                    prop: "name",
                    label: e(l)("name"),
                    "min-width": "120",
                    "show-overflow-tooltip": !0
                  }, null, 8, ["label"]),
                  a(p, {
                    prop: "desc",
                    label: e(l)("desc"),
                    "min-width": "120",
                    "show-overflow-tooltip": !0
                  }, null, 8, ["label"]),
                  a(p, {
                    label: e(l)("image"),
                    width: "100",
                    align: "left"
                  }, {
                    default: r(({ row: o }) => [
                      o.image ? (d(), k(E, {
                        key: 0,
                        src: e(ae)(o.image)
                      }, null, 8, ["src"])) : (d(), k(E, {
                        key: 1,
                        icon: "UserFilled"
                      }))
                    ]),
                    _: 1
                  }, 8, ["label"]),
                  a(p, {
                    prop: "unit",
                    label: "时长",
                    "min-width": "120",
                    "show-overflow-tooltip": !0
                  }, {
                    default: r(({ row: o }) => [
                      c("div", pe, [
                        c("div", null, s(o.num), 1),
                        (d(!0), f(W, null, X(b.value, (g, L) => (d(), f("div", { key: L }, [
                          o.unit == g.unit ? (d(), f("div", ue, s(g.name), 1)) : Z("", !0)
                        ]))), 128))
                      ])
                    ]),
                    _: 1
                  }),
                  a(p, {
                    prop: "price",
                    label: e(l)("price"),
                    "min-width": "120",
                    "show-overflow-tooltip": !0
                  }, null, 8, ["label"]),
                  a(p, {
                    label: e(l)("operation"),
                    fixed: "right",
                    "min-width": "120"
                  }, {
                    default: r(({ row: o }) => [
                      a(u, {
                        type: "primary",
                        link: "",
                        onClick: (g) => D(o)
                      }, {
                        default: r(() => [
                          _(s(e(l)("edit")), 1)
                        ]),
                        _: 2
                      }, 1032, ["onClick"]),
                      a(u, {
                        type: "primary",
                        link: "",
                        onClick: (g) => V(o.package_id)
                      }, {
                        default: r(() => [
                          _(s(e(l)("delete")), 1)
                        ]),
                        _: 2
                      }, 1032, ["onClick"])
                    ]),
                    _: 1
                  }, 8, ["label"])
                ]),
                _: 1
              }, 8, ["data"])), [
                [$, e(t).loading]
              ]),
              c("div", _e, [
                a(N, {
                  "current-page": e(t).page,
                  "onUpdate:currentPage": n[4] || (n[4] = (o) => e(t).page = o),
                  "page-size": e(t).limit,
                  "onUpdate:pageSize": n[5] || (n[5] = (o) => e(t).limit = o),
                  layout: "total, sizes, prev, pager, next, jumper",
                  total: e(t).total,
                  onSizeChange: n[6] || (n[6] = (o) => m()),
                  onCurrentChange: m
                }, null, 8, ["current-page", "page-size", "total"])
              ])
            ])
          ]),
          _: 1
        })
      ]);
    };
  }
});
const Fe = /* @__PURE__ */ ie(ge, [["__scopeId", "data-v-5977f025"]]);
export {
  Fe as default
};
