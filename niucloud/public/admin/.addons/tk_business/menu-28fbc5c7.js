import { ElButton as $, ElTableColumn as L, ElTag as F, ElTable as R, ElCard as j, ElLoadingDirective as I } from "element-plus/es";
import { _ as O } from "./index.vue_vue_type_script_setup_true_lang-5a5a43e9.js";
import { defineComponent as S, reactive as q, ref as k, openBlock as i, createElementBlock as _, createVNode as n, withCtx as a, createElementVNode as f, toDisplayString as o, unref as t, createTextVNode as m, withDirectives as A, createBlock as h, createCommentVNode as g, h as v } from "vue";
import { getMenus as G, menuRefresh as H, deleteMenu as J } from "/admin/assets/shared/core-shared.js";
import { t as e } from "/admin/assets/shared/admin-lang.js";
import { ElMessageBox as x } from "element-plus";
import { _ as K } from "./edit-menu.vue_vue_type_script_setup_true_lang-7097ab87.js";
import { useRoute as P } from "vue-router";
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
const Q = { class: "main-container" }, U = { class: "flex justify-between items-center" }, W = { class: "text-page-title" }, X = { class: "flex items-center" }, Y = { key: 0 }, Z = { key: 1 }, ee = { key: 2 }, we = /* @__PURE__ */ S({
  __name: "menu",
  setup(te) {
    const w = P().meta.title, r = q({
      loading: !0,
      data: []
    }), y = () => {
      r.loading = !0, G("admin").then((s) => {
        r.loading = !1, r.data = s.data;
      }).catch(() => {
      });
    };
    y();
    const d = k(!1), T = () => {
      x.confirm(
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
        d.value = !0, H({}).then((s) => {
          d.value = !1;
        }).catch(() => {
          d.value = !1;
        });
      }).catch(() => {
      });
    }, u = k(null), D = () => {
      u.value.setFormData({ app_type: "admin" }), u.value.showDialog = !0;
    }, C = (s) => {
      u.value.setFormData(s), u.value.showDialog = !0;
    }, E = (s) => {
      x.confirm(
        e("menuDeleteTips"),
        e("warning"),
        {
          confirmButtonText: e("confirm"),
          cancelButtonText: e("cancel"),
          type: "warning"
        }
      ).then(() => {
        J("admin", s).then(() => {
          y();
        }).catch(() => {
        });
      });
    };
    return (s, ae) => {
      const p = $, c = L, M = O, b = F, B = R, N = j, z = I;
      return i(), _("div", Q, [
        n(N, {
          class: "box-card !border-none",
          shadow: "never"
        }, {
          default: a(() => [
            f("div", U, [
              f("span", W, o(t(w)), 1),
              f("div", X, [
                n(p, {
                  type: "primary",
                  class: "w-[100px]",
                  onClick: D
                }, {
                  default: a(() => [
                    m(o(t(e)("addMenu")), 1)
                  ]),
                  _: 1
                }),
                n(p, {
                  class: "w-[100px]",
                  loading: d.value,
                  onClick: T
                }, {
                  default: a(() => [
                    m(o(t(e)("initializeMenu")), 1)
                  ]),
                  _: 1
                }, 8, ["loading"])
              ])
            ]),
            A((i(), h(B, {
              class: "mt-[20px]",
              data: r.data,
              "row-key": "menu_key",
              size: "large"
            }, {
              empty: a(() => [
                f("span", null, o(r.loading ? "" : t(e)("emptyData")), 1)
              ]),
              default: a(() => [
                n(c, {
                  prop: "menu_name",
                  "show-overflow-tooltip": !0,
                  label: t(e)("menuName"),
                  "min-width": "150"
                }, null, 8, ["label"]),
                n(c, {
                  label: t(e)("icon"),
                  width: "100",
                  align: "center"
                }, {
                  default: a(({ row: l }) => [
                    l.icon ? (i(), h(M, {
                      key: 0,
                      name: l.icon,
                      size: "18px"
                    }, null, 8, ["name"])) : g("", !0)
                  ]),
                  _: 1
                }, 8, ["label"]),
                n(c, {
                  label: t(e)("menuType"),
                  width: "80"
                }, {
                  default: a(({ row: l }) => [
                    l.menu_type == 0 ? (i(), _("div", Y, o(t(e)("menuTypeDir")), 1)) : l.menu_type == 1 ? (i(), _("div", Z, o(t(e)("menuTypeMenu")), 1)) : l.menu_type == 2 ? (i(), _("div", ee, o(t(e)("menuTypeButton")), 1)) : g("", !0)
                  ]),
                  _: 1
                }, 8, ["label"]),
                n(c, {
                  prop: "api_url",
                  label: t(e)("authId"),
                  "min-width": "150",
                  align: "left"
                }, null, 8, ["label"]),
                n(c, {
                  label: t(e)("status"),
                  "min-width": "120",
                  align: "center"
                }, {
                  default: a(({ row: l }) => [
                    l.status == 1 ? (i(), h(b, {
                      key: 0,
                      class: "ml-2",
                      type: "success"
                    }, {
                      default: a(() => [
                        m(o(t(e)("statusNormal")), 1)
                      ]),
                      _: 1
                    })) : g("", !0),
                    l.status == 0 ? (i(), h(b, {
                      key: 1,
                      class: "ml-2",
                      type: "error"
                    }, {
                      default: a(() => [
                        m(o(t(e)("statusDeactivate")), 1)
                      ]),
                      _: 1
                    })) : g("", !0)
                  ]),
                  _: 1
                }, 8, ["label"]),
                n(c, {
                  prop: "sort",
                  label: t(e)("sort"),
                  "min-width": "100"
                }, null, 8, ["label"]),
                n(c, {
                  label: t(e)("operation"),
                  align: "right",
                  fixed: "right",
                  width: "130"
                }, {
                  default: a(({ row: l }) => [
                    n(p, {
                      type: "primary",
                      link: "",
                      onClick: (V) => C(l)
                    }, {
                      default: a(() => [
                        m(o(t(e)("edit")), 1)
                      ]),
                      _: 2
                    }, 1032, ["onClick"]),
                    n(p, {
                      type: "primary",
                      link: "",
                      onClick: (V) => E(l.menu_key)
                    }, {
                      default: a(() => [
                        m(o(t(e)("delete")), 1)
                      ]),
                      _: 2
                    }, 1032, ["onClick"])
                  ]),
                  _: 1
                }, 8, ["label"])
              ]),
              _: 1
            }, 8, ["data"])), [
              [z, r.loading]
            ]),
            n(K, {
              ref_key: "editMenuDialog",
              ref: u,
              "menu-tree": r.data,
              onComplete: y,
              "app-type": "admin"
            }, null, 8, ["menu-tree"])
          ]),
          _: 1
        })
      ]);
    };
  }
});
export {
  we as default
};
