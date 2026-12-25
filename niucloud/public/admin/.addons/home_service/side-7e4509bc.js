import { ElMenu as b, ElScrollbar as w, ElMain as C, ElContainer as B } from "element-plus/es";
import { defineComponent as M, ref as _, computed as V, onMounted as F, openBlock as u, createBlock as m, withCtx as l, createVNode as p, unref as i, createElementBlock as I, Fragment as N, renderList as q, pushScopeId as D, popScopeId as L, createElementVNode as O } from "vue";
import { useRoute as U } from "vue-router";
import { u as j } from "./system-e8d93e22.js";
import { u as z, f } from "./user-28cbf7e7.js";
import A from "./menu-item-a2e2b36f.js";
import { _ as G } from "./_plugin-vue_export-helper-dad06003.js";
import "pinia";
import "/admin/assets/shared/core-shared.js";
import "./index-a8ef9e07.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "./tabbar-10263a45.js";
import "/admin/assets/shared/core-shared.js";
import "./addon-loader-69df6b64.js";
import "./index.vue_vue_type_style_index_0_lang-18dc23a0.js";
import "/admin/assets/shared/admin-lang.js";

import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
const H = (t) => (D("data-v-28367514"), t = t(), L(), t), J = /* @__PURE__ */ H(() => /* @__PURE__ */ O("div", { class: "h-[48px]" }, null, -1)), K = /* @__PURE__ */ M({
  __name: "side",
  setup(t) {
    const c = j(), s = z(), h = U(), o = s.siteInfo, v = s.routers, x = s.addonIndexRoute, r = _([]), a = {};
    V(() => c.website);
    const d = _([]);
    if (F(() => {
    }), v.forEach((e) => {
      e.original_name = e.name, e.meta.addon == "" ? (e.children && e.children.length && (e.name = f(e.children)), r.value.push(e)) : e.meta.addon != "" && (o == null ? void 0 : o.apps.length) == 1 && (o == null ? void 0 : o.apps[0].key) == e.meta.addon ? e.children ? (e.children.forEach((n) => {
        n.original_name = n.name, n.children && n.children.length && (n.name = f(n.children));
      }), r.value.unshift(...e.children)) : r.value.unshift(e) : a[e.meta.addon] = e;
    }), (o == null ? void 0 : o.apps.length) > 1) {
      const e = [];
      o == null || o.apps.forEach((n) => {
        a[n.key] && (a[n.key].name = x[n.key], e.push(a[n.key]));
      }), r.value.unshift(...e);
    }
    return d.value = r.value.map((e) => e.name), (e, n) => {
      const y = b, k = w, E = C, S = B;
      return u(), m(S, { class: "flex flex-col" }, {
        default: l(() => [
          p(E, { class: "menu-wrap" }, {
            default: l(() => [
              p(k, { class: "menu-scrollbar flex-1 h-0" }, {
                default: l(() => [
                  p(y, {
                    "default-active": i(h).name,
                    "default-openeds": d.value,
                    router: !0,
                    "unique-opened": !1,
                    collapse: i(c).menuIsCollapse
                  }, {
                    default: l(() => [
                      (u(!0), I(N, null, q(r.value, (g, R) => (u(), m(A, {
                        routes: g,
                        key: R
                      }, null, 8, ["routes"]))), 128))
                    ]),
                    _: 1
                  }, 8, ["default-active", "default-openeds", "collapse"]),
                  J
                ]),
                _: 1
              })
            ]),
            _: 1
          })
        ]),
        _: 1
      });
    };
  }
});
const me = /* @__PURE__ */ G(K, [["__scopeId", "data-v-28367514"]]);
export {
  me as default
};
