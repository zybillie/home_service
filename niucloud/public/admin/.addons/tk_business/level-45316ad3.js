import { ElButton as S, ElInput as $, ElFormItem as R, ElForm as j, ElCard as U, ElTableColumn as I, ElTable as q, ElPagination as G, ElLoadingDirective as A } from "element-plus/es";
import { defineComponent as H, reactive as J, ref as K, openBlock as s, createElementBlock as c, createVNode as t, withCtx as o, createElementVNode as p, toDisplayString as m, unref as r, createTextVNode as f, withDirectives as O, createBlock as Q, Fragment as v, renderList as x, createCommentVNode as k } from "vue";
import { t as l } from "/admin/assets/shared/admin-lang.js";
import { getMemberLevelPageList as W, deleteMemberLevel as X } from "/admin/assets/shared/core-shared.js";
import { ElMessageBox as Y } from "element-plus";
import { useRoute as Z, useRouter as ee } from "vue-router";
import { getTablePageStorage as C, setTablePageStorage as te } from "/admin/assets/shared/core-shared.js";
const le = { class: "main-container" }, ae = { class: "flex justify-between items-center" }, ne = { class: "text-page-title" }, oe = { class: "mt-[10px]" }, re = { key: 0 }, ie = { key: 0 }, me = { class: "mt-[16px] flex justify-end" }, ve = /* @__PURE__ */ H({
  __name: "level",
  setup(se) {
    const E = Z(), b = ee(), P = E.meta.title, e = J({
      page: 1,
      limit: 10,
      total: 0,
      loading: !0,
      data: [],
      searchParam: {
        level_name: ""
      }
    }), h = K(), L = (i) => {
      i && (i.resetFields(), u());
    }, u = (i = 1) => {
      e.loading = !0, e.page = i, W({
        page: e.page,
        limit: e.limit,
        ...e.searchParam
      }).then((a) => {
        e.loading = !1, e.data = a.data.data, e.total = a.data.total, te(e.page, e.limit, e.searchParam);
      }).catch(() => {
        e.loading = !1;
      });
    };
    u(C(e.searchParam).page);
    const N = () => {
      b.push({ path: "/member/level_edit" });
    }, T = (i) => {
      b.push({ path: "/member/level_edit", query: { id: i.level_id } });
    }, B = (i) => {
      Y.confirm(
        l("memberLevelDeleteTips"),
        l("warning"),
        {
          confirmButtonText: l("confirm"),
          cancelButtonText: l("cancel"),
          type: "warning"
        }
      ).then(() => {
        X(i).then(() => {
          u(C(e.searchParam).page);
        }).catch(() => {
        });
      });
    };
    return (i, a) => {
      const g = S, F = $, y = R, V = j, w = U, _ = I, z = q, D = G, M = A;
      return s(), c("div", le, [
        t(w, {
          class: "box-card !border-none",
          shadow: "never"
        }, {
          default: o(() => [
            p("div", ae, [
              p("span", ne, m(r(P)), 1),
              t(g, {
                type: "primary",
                onClick: N
              }, {
                default: o(() => [
                  f(m(r(l)("addMemberLevel")), 1)
                ]),
                _: 1
              })
            ]),
            t(w, {
              class: "box-card !border-none my-[10px] table-search-wrap",
              shadow: "never"
            }, {
              default: o(() => [
                t(V, {
                  inline: !0,
                  model: e.searchParam,
                  ref_key: "searchFormRef",
                  ref: h
                }, {
                  default: o(() => [
                    t(y, {
                      label: r(l)("levelName"),
                      prop: "level_name"
                    }, {
                      default: o(() => [
                        t(F, {
                          modelValue: e.searchParam.level_name,
                          "onUpdate:modelValue": a[0] || (a[0] = (n) => e.searchParam.level_name = n),
                          modelModifiers: { trim: !0 },
                          placeholder: r(l)("levelNamePlaceholder")
                        }, null, 8, ["modelValue", "placeholder"])
                      ]),
                      _: 1
                    }, 8, ["label"]),
                    t(y, null, {
                      default: o(() => [
                        t(g, {
                          type: "primary",
                          onClick: a[1] || (a[1] = (n) => u())
                        }, {
                          default: o(() => [
                            f(m(r(l)("search")), 1)
                          ]),
                          _: 1
                        }),
                        t(g, {
                          onClick: a[2] || (a[2] = (n) => L(h.value))
                        }, {
                          default: o(() => [
                            f(m(r(l)("reset")), 1)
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
            p("div", oe, [
              O((s(), Q(z, {
                data: e.data,
                size: "large"
              }, {
                empty: o(() => [
                  p("span", null, m(e.loading ? "" : r(l)("emptyData")), 1)
                ]),
                default: o(() => [
                  t(_, {
                    prop: "level_name",
                    label: r(l)("levelName"),
                    "min-width": "120"
                  }, null, 8, ["label"]),
                  t(_, {
                    prop: "growth",
                    label: r(l)("growth"),
                    "min-width": "120"
                  }, null, 8, ["label"]),
                  t(_, {
                    label: r(l)("levelBenefits"),
                    "min-width": "120",
                    "show-overflow-tooltip": !0
                  }, {
                    default: o(({ row: n }) => [
                      p("div", null, [
                        (s(!0), c(v, null, x(n.level_benefits, (d) => (s(), c(v, null, [
                          d.content ? (s(), c("div", re, m(d.content), 1)) : k("", !0)
                        ], 64))), 256))
                      ])
                    ]),
                    _: 1
                  }, 8, ["label"]),
                  t(_, {
                    label: r(l)("levelGifts"),
                    "min-width": "120"
                  }, {
                    default: o(({ row: n }) => [
                      p("div", null, [
                        (s(!0), c(v, null, x(n.level_gifts, (d) => (s(), c(v, null, [
                          d.content ? (s(), c("div", ie, m(d.content), 1)) : k("", !0)
                        ], 64))), 256))
                      ])
                    ]),
                    _: 1
                  }, 8, ["label"]),
                  t(_, {
                    prop: "member_num",
                    label: r(l)("memberNumber"),
                    "min-width": "120"
                  }, null, 8, ["label"]),
                  t(_, {
                    label: r(l)("operation"),
                    align: "right",
                    fixed: "right",
                    width: "130"
                  }, {
                    default: o(({ row: n }) => [
                      t(g, {
                        type: "primary",
                        link: "",
                        onClick: (d) => T(n)
                      }, {
                        default: o(() => [
                          f(m(r(l)("edit")), 1)
                        ]),
                        _: 2
                      }, 1032, ["onClick"]),
                      t(g, {
                        type: "primary",
                        link: "",
                        onClick: (d) => B(n.level_id)
                      }, {
                        default: o(() => [
                          f(m(r(l)("delete")), 1)
                        ]),
                        _: 2
                      }, 1032, ["onClick"])
                    ]),
                    _: 1
                  }, 8, ["label"])
                ]),
                _: 1
              }, 8, ["data"])), [
                [M, e.loading]
              ]),
              p("div", me, [
                t(D, {
                  "current-page": e.page,
                  "onUpdate:currentPage": a[3] || (a[3] = (n) => e.page = n),
                  "page-size": e.limit,
                  "onUpdate:pageSize": a[4] || (a[4] = (n) => e.limit = n),
                  layout: "total, sizes, prev, pager, next, jumper",
                  total: e.total,
                  onSizeChange: a[5] || (a[5] = (n) => u()),
                  onCurrentChange: u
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
export {
  ve as default
};
