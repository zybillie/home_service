import { ElButton as O, ElTableColumn as P, ElTag as S, ElTable as U, ElTabPane as q, ElTabs as A, ElCard as G, ElLoadingDirective as H } from "element-plus/es";
import { a as J } from "./index.vue_vue_type_style_index_0_lang-ec4b5118.js";
import { defineComponent as K, ref as T, reactive as Q, openBlock as s, createElementBlock as _, createVNode as a, withCtx as n, createElementVNode as h, toDisplayString as i, unref as t, createTextVNode as c, withDirectives as z, createBlock as m, createCommentVNode as p, h as w } from "vue";
import { getMenus as W, menuRefresh as X, deleteMenu as Y } from "/admin/assets/shared/core-shared.js";
import { t as e } from "/admin/assets/shared/admin-lang.js";
import { ElMessageBox as V } from "element-plus";
import { _ as Z } from "./edit-menu.vue_vue_type_script_setup_true_lang-4e04d94a.js";
import { useRoute as ee } from "vue-router";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "./_plugin-vue_export-helper-dad06003.js";
import "./index-2c819486.js";
import "/admin/assets/shared/core-shared.js";
const te = { class: "main-container" }, le = { class: "flex justify-between items-center" }, ne = { class: "text-page-title" }, ae = { class: "flex items-center" }, ie = { key: 0 }, oe = { key: 1 }, se = { key: 2 }, ue = { key: 0 }, ce = { key: 1 }, re = { key: 2 }, Ee = /* @__PURE__ */ K({
  __name: "site_menu",
  setup(me) {
    const $ = ee(), x = T("system"), L = $.meta.title, u = Q({
      loading: !0,
      system: [],
      application: []
    }), v = () => {
      u.loading = !0, W("site").then(({ data: d }) => {
        u.loading = !1;
        const f = [], r = [];
        d.forEach((o) => {
          o.addon == "" ? f.push(o) : r.push(o);
        }), u.system = f, u.application = r;
      }).catch(() => {
      });
    };
    v();
    const b = T(!1), F = () => {
      V.confirm(
        w("div", null, [
          w("p", null, e("initializeMenuTipsOne")),
          w("p", null, e("initializeMenuTipsTwo"))
        ]),
        e("warning"),
        {
          confirmButtonText: e("confirm"),
          cancelButtonText: e("cancel")
          // type: 'warning'
        }
      ).then(() => {
        b.value = !0, X({}).then((d) => {
          b.value = !1;
        }).catch(() => {
          b.value = !1;
        });
      }).catch(() => {
      });
    }, y = T(null), I = () => {
      y.value.setFormData({ app_type: "site" }), y.value.showDialog = !0;
    }, D = (d) => {
      y.value.setFormData(d), y.value.showDialog = !0;
    }, C = (d) => {
      V.confirm(
        e("menuDeleteTips"),
        e("warning"),
        {
          confirmButtonText: e("confirm"),
          cancelButtonText: e("cancel"),
          type: "warning"
        }
      ).then(() => {
        Y("site", d).then((f) => {
          v();
        }).catch(() => {
        });
      });
    };
    return (d, f) => {
      const r = O, o = P, E = J, g = S, M = U, B = q, R = A, j = G, N = H;
      return s(), _("div", te, [
        a(j, {
          class: "box-card !border-none",
          shadow: "never"
        }, {
          default: n(() => [
            h("div", le, [
              h("span", ne, i(t(L)), 1),
              h("div", ae, [
                a(r, {
                  type: "primary",
                  class: "w-[100px]",
                  onClick: I
                }, {
                  default: n(() => [
                    c(i(t(e)("addMenu")), 1)
                  ]),
                  _: 1
                }),
                a(r, {
                  class: "w-[100px]",
                  loading: b.value,
                  onClick: F
                }, {
                  default: n(() => [
                    c(i(t(e)("initializeMenu")), 1)
                  ]),
                  _: 1
                }, 8, ["loading"])
              ])
            ]),
            a(R, {
              modelValue: x.value,
              "onUpdate:modelValue": f[0] || (f[0] = (l) => x.value = l)
            }, {
              default: n(() => [
                a(B, {
                  label: t(e)("system"),
                  name: "system"
                }, {
                  default: n(() => [
                    z((s(), m(M, {
                      data: u.system,
                      "row-key": "menu_key",
                      size: "large"
                    }, {
                      empty: n(() => [
                        h("span", null, i(u.loading ? "" : t(e)("emptyData")), 1)
                      ]),
                      default: n(() => [
                        a(o, {
                          prop: "menu_name",
                          "show-overflow-tooltip": !0,
                          label: t(e)("menuName"),
                          "min-width": "150"
                        }, null, 8, ["label"]),
                        a(o, {
                          label: t(e)("icon"),
                          width: "100",
                          align: "center"
                        }, {
                          default: n(({ row: l }) => [
                            l.icon ? (s(), m(E, {
                              key: 0,
                              name: l.icon,
                              size: "18px"
                            }, null, 8, ["name"])) : p("", !0)
                          ]),
                          _: 1
                        }, 8, ["label"]),
                        a(o, {
                          label: t(e)("menuType"),
                          width: "80"
                        }, {
                          default: n(({ row: l }) => [
                            l.menu_type == 0 ? (s(), _("div", ie, i(t(e)("menuTypeDir")), 1)) : l.menu_type == 1 ? (s(), _("div", oe, i(t(e)("menuTypeMenu")), 1)) : l.menu_type == 2 ? (s(), _("div", se, i(t(e)("menuTypeButton")), 1)) : p("", !0)
                          ]),
                          _: 1
                        }, 8, ["label"]),
                        a(o, {
                          prop: "api_url",
                          label: t(e)("authId"),
                          "min-width": "150",
                          align: "center"
                        }, null, 8, ["label"]),
                        a(o, {
                          label: t(e)("status"),
                          "min-width": "120",
                          align: "center"
                        }, {
                          default: n(({ row: l }) => [
                            l.status == 1 ? (s(), m(g, {
                              key: 0,
                              class: "ml-2",
                              type: "success"
                            }, {
                              default: n(() => [
                                c(i(t(e)("statusNormal")), 1)
                              ]),
                              _: 1
                            })) : p("", !0),
                            l.status == 0 ? (s(), m(g, {
                              key: 1,
                              class: "ml-2",
                              type: "error"
                            }, {
                              default: n(() => [
                                c(i(t(e)("statusDeactivate")), 1)
                              ]),
                              _: 1
                            })) : p("", !0)
                          ]),
                          _: 1
                        }, 8, ["label"]),
                        a(o, {
                          prop: "sort",
                          label: t(e)("sort"),
                          "min-width": "100"
                        }, null, 8, ["label"]),
                        a(o, {
                          label: t(e)("operation"),
                          align: "right",
                          fixed: "right",
                          width: "130"
                        }, {
                          default: n(({ row: l }) => [
                            a(r, {
                              type: "primary",
                              link: "",
                              onClick: (k) => D(l)
                            }, {
                              default: n(() => [
                                c(i(t(e)("edit")), 1)
                              ]),
                              _: 2
                            }, 1032, ["onClick"]),
                            a(r, {
                              type: "primary",
                              link: "",
                              onClick: (k) => C(l.menu_key)
                            }, {
                              default: n(() => [
                                c(i(t(e)("delete")), 1)
                              ]),
                              _: 2
                            }, 1032, ["onClick"])
                          ]),
                          _: 1
                        }, 8, ["label"])
                      ]),
                      _: 1
                    }, 8, ["data"])), [
                      [N, u.loading]
                    ])
                  ]),
                  _: 1
                }, 8, ["label"]),
                a(B, {
                  label: t(e)("application"),
                  name: "application"
                }, {
                  default: n(() => [
                    z((s(), m(M, {
                      data: u.application,
                      "row-key": "menu_key",
                      size: "large"
                    }, {
                      empty: n(() => [
                        h("span", null, i(u.loading ? "" : t(e)("emptyData")), 1)
                      ]),
                      default: n(() => [
                        a(o, {
                          prop: "menu_name",
                          "show-overflow-tooltip": !0,
                          label: t(e)("menuName"),
                          "min-width": "150"
                        }, null, 8, ["label"]),
                        a(o, {
                          label: t(e)("icon"),
                          width: "100",
                          align: "center"
                        }, {
                          default: n(({ row: l }) => [
                            l.icon ? (s(), m(E, {
                              key: 0,
                              name: l.icon,
                              size: "18px"
                            }, null, 8, ["name"])) : p("", !0)
                          ]),
                          _: 1
                        }, 8, ["label"]),
                        a(o, {
                          label: t(e)("menuType"),
                          width: "80"
                        }, {
                          default: n(({ row: l }) => [
                            l.menu_type == 0 ? (s(), _("div", ue, i(t(e)("menuTypeDir")), 1)) : l.menu_type == 1 ? (s(), _("div", ce, i(t(e)("menuTypeMenu")), 1)) : l.menu_type == 2 ? (s(), _("div", re, i(t(e)("menuTypeButton")), 1)) : p("", !0)
                          ]),
                          _: 1
                        }, 8, ["label"]),
                        a(o, {
                          prop: "api_url",
                          label: t(e)("authId"),
                          "min-width": "150",
                          align: "center"
                        }, null, 8, ["label"]),
                        a(o, {
                          label: t(e)("status"),
                          "min-width": "120",
                          align: "center"
                        }, {
                          default: n(({ row: l }) => [
                            l.status == 1 ? (s(), m(g, {
                              key: 0,
                              class: "ml-2",
                              type: "success"
                            }, {
                              default: n(() => [
                                c(i(t(e)("statusNormal")), 1)
                              ]),
                              _: 1
                            })) : p("", !0),
                            l.status == 0 ? (s(), m(g, {
                              key: 1,
                              class: "ml-2",
                              type: "error"
                            }, {
                              default: n(() => [
                                c(i(t(e)("statusDeactivate")), 1)
                              ]),
                              _: 1
                            })) : p("", !0)
                          ]),
                          _: 1
                        }, 8, ["label"]),
                        a(o, {
                          prop: "sort",
                          label: t(e)("sort"),
                          "min-width": "100"
                        }, null, 8, ["label"]),
                        a(o, {
                          label: t(e)("operation"),
                          align: "right",
                          fixed: "right",
                          width: "130"
                        }, {
                          default: n(({ row: l }) => [
                            a(r, {
                              type: "primary",
                              link: "",
                              onClick: (k) => D(l)
                            }, {
                              default: n(() => [
                                c(i(t(e)("edit")), 1)
                              ]),
                              _: 2
                            }, 1032, ["onClick"]),
                            a(r, {
                              type: "primary",
                              link: "",
                              onClick: (k) => C(l.menu_key)
                            }, {
                              default: n(() => [
                                c(i(t(e)("delete")), 1)
                              ]),
                              _: 2
                            }, 1032, ["onClick"])
                          ]),
                          _: 1
                        }, 8, ["label"])
                      ]),
                      _: 1
                    }, 8, ["data"])), [
                      [N, u.loading]
                    ])
                  ]),
                  _: 1
                }, 8, ["label"])
              ]),
              _: 1
            }, 8, ["modelValue"]),
            a(Z, {
              ref_key: "editMenuDialog",
              ref: y,
              "menu-tree": u.data,
              onComplete: v
            }, null, 8, ["menu-tree"])
          ]),
          _: 1
        })
      ]);
    };
  }
});
export {
  Ee as default
};
