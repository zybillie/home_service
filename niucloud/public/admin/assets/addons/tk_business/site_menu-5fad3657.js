import { ElButton as j, ElTableColumn as O, ElTag as P, ElTable as S, ElTabPane as U, ElTabs as q, ElCard as A, ElLoadingDirective as G } from "element-plus/es";
import { _ as H } from "./index.vue_vue_type_script_setup_true_lang-5a5a43e9.js";
import { defineComponent as J, ref as B, reactive as K, openBlock as s, createElementBlock as _, createVNode as a, withCtx as l, createElementVNode as h, toDisplayString as i, unref as t, createTextVNode as c, withDirectives as N, createBlock as m, createCommentVNode as p, h as v } from "vue";
import { getMenus as Q, menuRefresh as W, deleteMenu as X } from "/admin/assets/shared/core-shared.js";
import { t as e } from "/admin/assets/shared/admin-lang.js";
import { ElMessageBox as z } from "element-plus";
import { _ as Y } from "./edit-menu.vue_vue_type_script_setup_true_lang-7097ab87.js";
import { useRoute as Z } from "vue-router";
import "./index-37988bbe.js";
import "./index.vue_vue_type_style_index_0_lang-56926009.js";
import "/admin/assets/shared/core-shared.js";
import "./attachment-42108ec9.js";
import "./index.vue_vue_type_script_setup_true_lang-ae963a3b.js";
import "./index.vue_vue_type_script_setup_true_lang-5de6e358.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "./_plugin-vue_export-helper-dad06003.js";
import "/admin/assets/shared/core-shared.js";
const ee = { class: "main-container" }, te = { class: "flex justify-between items-center" }, ne = { class: "text-page-title" }, le = { class: "flex items-center" }, ae = { key: 0 }, ie = { key: 1 }, oe = { key: 2 }, se = { key: 0 }, ue = { key: 1 }, ce = { key: 2 }, Ne = /* @__PURE__ */ J({
  __name: "site_menu",
  setup(re) {
    const V = Z(), T = B("system"), $ = V.meta.title, u = K({
      loading: !0,
      system: [],
      application: []
    }), g = () => {
      u.loading = !0, Q("site").then(({ data: d }) => {
        u.loading = !1;
        const y = [], r = [];
        d.forEach((o) => {
          o.addon == "" ? y.push(o) : r.push(o);
        }), u.system = y, u.application = r;
      }).catch(() => {
      });
    };
    g();
    const F = () => {
      z.confirm(
        v("div", null, [
          v("p", null, e("initializeMenuTipsOne")),
          v("p", null, e("initializeMenuTipsTwo"))
        ]),
        e("warning"),
        {
          confirmButtonText: e("confirm"),
          cancelButtonText: e("cancel")
          // type: 'warning'
        }
      ).then(() => {
        W({}).then((d) => {
          location.reload();
        }).catch(() => {
        });
      }).catch(() => {
      });
    }, f = B(null), I = () => {
      f.value.setFormData({ app_type: "site" }), f.value.showDialog = !0;
    }, w = (d) => {
      f.value.setFormData(d), f.value.showDialog = !0;
    }, x = (d) => {
      z.confirm(
        e("menuDeleteTips"),
        e("warning"),
        {
          confirmButtonText: e("confirm"),
          cancelButtonText: e("cancel"),
          type: "warning"
        }
      ).then(() => {
        X("site", d).then((y) => {
          g();
        }).catch(() => {
        });
      });
    };
    return (d, y) => {
      const r = j, o = O, D = H, b = P, C = S, E = U, L = q, R = A, M = G;
      return s(), _("div", ee, [
        a(R, {
          class: "box-card !border-none",
          shadow: "never"
        }, {
          default: l(() => [
            h("div", te, [
              h("span", ne, i(t($)), 1),
              h("div", le, [
                a(r, {
                  type: "primary",
                  class: "w-[100px]",
                  onClick: I
                }, {
                  default: l(() => [
                    c(i(t(e)("addMenu")), 1)
                  ]),
                  _: 1
                }),
                a(r, {
                  class: "w-[100px]",
                  onClick: F
                }, {
                  default: l(() => [
                    c(i(t(e)("initializeMenu")), 1)
                  ]),
                  _: 1
                })
              ])
            ]),
            a(L, {
              modelValue: T.value,
              "onUpdate:modelValue": y[0] || (y[0] = (n) => T.value = n)
            }, {
              default: l(() => [
                a(E, {
                  label: t(e)("system"),
                  name: "system"
                }, {
                  default: l(() => [
                    N((s(), m(C, {
                      data: u.system,
                      "row-key": "menu_key",
                      size: "large"
                    }, {
                      empty: l(() => [
                        h("span", null, i(u.loading ? "" : t(e)("emptyData")), 1)
                      ]),
                      default: l(() => [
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
                          default: l(({ row: n }) => [
                            n.icon ? (s(), m(D, {
                              key: 0,
                              name: n.icon,
                              size: "18px"
                            }, null, 8, ["name"])) : p("", !0)
                          ]),
                          _: 1
                        }, 8, ["label"]),
                        a(o, {
                          label: t(e)("menuType"),
                          width: "80"
                        }, {
                          default: l(({ row: n }) => [
                            n.menu_type == 0 ? (s(), _("div", ae, i(t(e)("menuTypeDir")), 1)) : n.menu_type == 1 ? (s(), _("div", ie, i(t(e)("menuTypeMenu")), 1)) : n.menu_type == 2 ? (s(), _("div", oe, i(t(e)("menuTypeButton")), 1)) : p("", !0)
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
                          default: l(({ row: n }) => [
                            n.status == 1 ? (s(), m(b, {
                              key: 0,
                              class: "ml-2",
                              type: "success"
                            }, {
                              default: l(() => [
                                c(i(t(e)("statusNormal")), 1)
                              ]),
                              _: 1
                            })) : p("", !0),
                            n.status == 0 ? (s(), m(b, {
                              key: 1,
                              class: "ml-2",
                              type: "error"
                            }, {
                              default: l(() => [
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
                          default: l(({ row: n }) => [
                            a(r, {
                              type: "primary",
                              link: "",
                              onClick: (k) => w(n)
                            }, {
                              default: l(() => [
                                c(i(t(e)("edit")), 1)
                              ]),
                              _: 2
                            }, 1032, ["onClick"]),
                            a(r, {
                              type: "primary",
                              link: "",
                              onClick: (k) => x(n.menu_key)
                            }, {
                              default: l(() => [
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
                      [M, u.loading]
                    ])
                  ]),
                  _: 1
                }, 8, ["label"]),
                a(E, {
                  label: t(e)("application"),
                  name: "application"
                }, {
                  default: l(() => [
                    N((s(), m(C, {
                      data: u.application,
                      "row-key": "menu_key",
                      size: "large"
                    }, {
                      empty: l(() => [
                        h("span", null, i(u.loading ? "" : t(e)("emptyData")), 1)
                      ]),
                      default: l(() => [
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
                          default: l(({ row: n }) => [
                            n.icon ? (s(), m(D, {
                              key: 0,
                              name: n.icon,
                              size: "18px"
                            }, null, 8, ["name"])) : p("", !0)
                          ]),
                          _: 1
                        }, 8, ["label"]),
                        a(o, {
                          label: t(e)("menuType"),
                          width: "80"
                        }, {
                          default: l(({ row: n }) => [
                            n.menu_type == 0 ? (s(), _("div", se, i(t(e)("menuTypeDir")), 1)) : n.menu_type == 1 ? (s(), _("div", ue, i(t(e)("menuTypeMenu")), 1)) : n.menu_type == 2 ? (s(), _("div", ce, i(t(e)("menuTypeButton")), 1)) : p("", !0)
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
                          default: l(({ row: n }) => [
                            n.status == 1 ? (s(), m(b, {
                              key: 0,
                              class: "ml-2",
                              type: "success"
                            }, {
                              default: l(() => [
                                c(i(t(e)("statusNormal")), 1)
                              ]),
                              _: 1
                            })) : p("", !0),
                            n.status == 0 ? (s(), m(b, {
                              key: 1,
                              class: "ml-2",
                              type: "error"
                            }, {
                              default: l(() => [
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
                          default: l(({ row: n }) => [
                            a(r, {
                              type: "primary",
                              link: "",
                              onClick: (k) => w(n)
                            }, {
                              default: l(() => [
                                c(i(t(e)("edit")), 1)
                              ]),
                              _: 2
                            }, 1032, ["onClick"]),
                            a(r, {
                              type: "primary",
                              link: "",
                              onClick: (k) => x(n.menu_key)
                            }, {
                              default: l(() => [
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
                      [M, u.loading]
                    ])
                  ]),
                  _: 1
                }, 8, ["label"])
              ]),
              _: 1
            }, 8, ["modelValue"]),
            a(Y, {
              ref_key: "editMenuDialog",
              ref: f,
              "menu-tree": u.data,
              onComplete: g
            }, null, 8, ["menu-tree"])
          ]),
          _: 1
        })
      ]);
    };
  }
});
export {
  Ne as default
};
