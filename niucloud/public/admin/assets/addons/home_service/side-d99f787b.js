import { ElMenu as O, ElScrollbar as j, ElMain as B, ElContainer as V } from "element-plus/es";
import { defineComponent as F, ref as c, onMounted as J, watch as R, openBlock as m, createBlock as h, withCtx as f, createVNode as k, unref as E, createElementBlock as U, Fragment as W, renderList as $, createCommentVNode as q, pushScopeId as z, popScopeId as D, createElementVNode as G } from "vue";
import { useRoute as H } from "vue-router";
import { _ as P } from "./menu-item.vue_vue_type_script_setup_true_lang-ded23303.js";
import { u as Q } from "./system-749914b1.js";
import { u as T, a as X } from "./user-5949b659.js";
import { storage as i } from "/admin/assets/shared/core-shared.js";
import { getShowApp as Y, getShowSpecialMenu as Z } from "/admin/assets/shared/core-shared.js";
import { c as ee } from "./cloneDeep-506ebb89.js";
import { _ as te } from "./_plugin-vue_export-helper-dad06003.js";
import "./index.vue_vue_type_style_index_0_lang-18dc23a0.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/admin-lang.js";

import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "pinia";
import "./index-271a705a.js";
import "/admin/assets/shared/core-shared.js";
import "./tabbar-71f571a2.js";
import "/admin/assets/shared/core-shared.js";
import "./addon-loader-3f544e6b.js";
const ae = (d) => (z("data-v-d15d3d11"), d = d(), D(), d), se = /* @__PURE__ */ ae(() => /* @__PURE__ */ G("div", { class: "h-[48px]" }, null, -1)), ne = /* @__PURE__ */ F({
  __name: "side",
  setup(d) {
    const n = H(), L = Q(), u = T().siteInfo, y = c(null), o = c([]), l = c(n.matched[1].name), x = async () => {
      const e = await Y();
      y.value = e.data, i.set({ key: "defaultAppList", data: y.value });
    }, S = c([]), N = async () => {
      const e = await Z();
      S.value = e.data.list, i.set({ key: "specialAppList", data: S.value });
    }, A = c([]), M = c([]);
    J(() => {
      x(), N();
      const e = g();
      A.value = b(e), M.value = I(e), i.set({ key: "specialMenuNames", data: A.value }), i.set({ key: "specialMenuNamesLevel1", data: M.value });
    });
    const _ = c([]), C = () => {
      if (_.value = [], l.value !== "active" && l.value !== "addon" && o.value && Object.values(o.value).length) {
        const e = ee(o.value);
        for (const a in e)
          _.value.push(e[a].name);
      }
    }, K = (e) => {
      if (!e || typeof e != "object")
        return [];
      const a = [];
      return Object.values(e).forEach((t) => {
        Array.isArray(t.list) && t.list.forEach((r) => {
          r.key && a.push(r.key);
        });
      }), a;
    }, g = () => {
      const e = i.get("specialAppList");
      if (Array.isArray(e) && e.length) {
        const a = JSON.parse(JSON.stringify(e)), t = i.get("activeAppKey");
        a.forEach((s) => {
          s.children && Array.isArray(s.children) && ((v) => {
            v.forEach((p) => {
              p && p.is_show !== void 0 && (p.is_show = p.menu_key === t ? 1 : 0);
            });
          })(s.children);
        });
        const r = a.filter((s) => s.children && s.children.length > 0);
        return X(r);
      }
      return [];
    };
    R(n, () => {
      if (n.meta.attr != "")
        l.value = n.matched[1].name, o.value = n.matched[1].children ?? [];
      else if ((u == null ? void 0 : u.apps.length) > 1)
        o.value = n.matched[2].children, l.value = n.matched[2].name;
      else {
        const t = n.matched[2];
        t.meta.addon == "" ? (l.value = n.matched[2].name, o.value = n.matched[2].children ?? []) : t.meta.addon == (u == null ? void 0 : u.apps[0].key) ? (l.value = n.matched[3].name, o.value = n.matched[3].children ?? []) : (l.value = n.matched[2].name, o.value = n.matched[2].children ?? []);
      }
      C();
      const e = i.get("defaultAppList"), a = K(e);
      if (o.value = o.value.filter((t) => !t.name || !a.includes(t.name)), l.value == "addon") {
        const t = g();
        if (t.length) {
          const r = o.value.findIndex(
            (s) => s.name === "addon_list"
          );
          r !== -1 ? o.value.splice(
            r + 1,
            0,
            ...t
          ) : o.value.push(...t);
        }
      }
    }, { immediate: !0 });
    const b = (e) => {
      const a = [], t = (r) => {
        r.forEach((s) => {
          s.name && a.push(s.name), s.children && Array.isArray(s.children) && t(s.children);
        });
      };
      return e.forEach((r) => {
        r.children && Array.isArray(r.children) && t(r.children);
      }), a;
    }, I = (e) => {
      const a = [];
      return e.forEach((t) => {
        t.name && a.push(t.name);
      }), a;
    };
    return (e, a) => {
      const t = O, r = j, s = B, w = V;
      return m(), h(w, { class: "w-100 h-[100%]" }, {
        default: f(() => [
          k(s, { class: "p-0 flex" }, {
            default: f(() => [
              o.value.length ? (m(), h(r, {
                key: 0,
                class: "two-menu w-[200px]"
              }, {
                default: f(() => [
                  k(t, {
                    class: "aside-menu",
                    "default-active": E(n).name,
                    "default-openeds": _.value,
                    router: !0,
                    collapse: E(L).menuIsCollapse
                  }, {
                    default: f(() => [
                      (m(!0), U(W, null, $(o.value, (v, p) => (m(), h(P, {
                        routes: v,
                        key: p
                      }, null, 8, ["routes"]))), 128))
                    ]),
                    _: 1
                  }, 8, ["default-active", "default-openeds", "collapse"]),
                  se
                ]),
                _: 1
              })) : q("", !0)
            ]),
            _: 1
          })
        ]),
        _: 1
      });
    };
  }
});
const Ce = /* @__PURE__ */ te(ne, [["__scopeId", "data-v-d15d3d11"]]);
export {
  Ce as default
};
