import { ElImage as N, ElHeader as U, ElMenu as b, ElScrollbar as q, ElMain as D, ElContainer as H } from "element-plus/es";
import { defineComponent as z, ref as _, computed as G, onMounted as J, openBlock as c, createBlock as y, withCtx as n, createVNode as i, unref as d, createElementBlock as h, Fragment as K, renderList as O, pushScopeId as P, popScopeId as Q, createElementVNode as m } from "vue";
import T from "/admin/assets/shared/core-shared.js";
import { useRoute as W } from "vue-router";
import { u as X } from "./system-e8d93e22.js";
import { u as Y, f as k } from "./user-28cbf7e7.js";
import Z from "./menu-item-952eba87.js";
import { img as $ } from "/admin/assets/shared/core-shared.js";
import { storage as w } from "/admin/assets/shared/core-shared.js";
import { getShowApp as ee, getShowSpecialMenu as te } from "/admin/assets/shared/core-shared.js";
import { _ as oe } from "./_plugin-vue_export-helper-dad06003.js";
import "pinia";
import "./index-a8ef9e07.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "./tabbar-10263a45.js";
import "/admin/assets/shared/core-shared.js";
import "./addon-loader-69df6b64.js";
import "./index.vue_vue_type_style_index_0_lang-18dc23a0.js";
import "/admin/assets/shared/admin-lang.js";

import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
const g = (u) => (P("data-v-6906f374"), u = u(), Q(), u), re = {
  key: 0,
  class: "logo flex items-center m-auto h-[64px]"
}, se = /* @__PURE__ */ g(() => /* @__PURE__ */ m("div", { class: "flex justify-center items-center w-full h-[40px]" }, [
  /* @__PURE__ */ m("img", {
    class: "max-w-[40px]",
    src: T,
    alt: "",
    "object-fit": "contain"
  })
], -1)), ne = {
  key: 1,
  class: "logo flex items-center justify-center h-[64px]"
}, ae = /* @__PURE__ */ g(() => /* @__PURE__ */ m("i", { class: "text-3xl iconfont iconyunkongjian" }, null, -1)), le = [
  ae
], ce = /* @__PURE__ */ g(() => /* @__PURE__ */ m("div", { class: "h-[48px]" }, null, -1)), ie = /* @__PURE__ */ z({
  __name: "side",
  setup(u) {
    const f = X(), a = Y(), S = W(), o = a.siteInfo, E = a.routers, L = a.addonIndexRoute, s = _([]), p = {}, I = G(() => a.siteInfo.logo ? a.siteInfo.logo : f.website.logo), x = _([]), j = async () => {
      const e = await ee();
      x.value = e.data, w.set({ key: "defaultAppList", data: x.value });
    }, v = _([]), C = async () => {
      const e = await te();
      v.value = e.data.list, w.set({ key: "specialAppList", data: v.value });
    };
    if (J(() => {
      j(), C();
    }), E.forEach((e, r) => {
      e.original_name = e.name, e.meta.addon == "" ? e.meta.attr == "" && e.name != "sign" && e.name != "verify" && (e.children && e.children.length && (e.name = k(e.children)), s.value.push(e)) : e.meta.addon != "" && (o == null ? void 0 : o.apps.length) == 1 && (o == null ? void 0 : o.apps[0].key) == e.meta.addon && e.meta.show ? e.children ? (e.children.forEach((t) => {
        t.original_name = t.name, t.children && t.children.length && (t.name = k(t.children));
      }), s.value.unshift(...e.children)) : s.value.unshift(e) : p[e.meta.addon] = e, s.value.sort((t, l) => t.meta.sort && l.meta.sort ? l.meta.sort - t.meta.sort : t.meta.sort ? -1 : l.meta.sort ? 1 : 0);
    }), (o == null ? void 0 : o.apps.length) > 1) {
      const e = [];
      o == null || o.apps.forEach((r) => {
        p[r.key] && (p[r.key].name = L[r.key], e.push(p[r.key]));
      }), s.value.unshift(...e), s.value.sort((r, t) => r.meta.sort && t.meta.sort ? t.meta.sort - r.meta.sort : r.meta.sort ? -1 : t.meta.sort ? 1 : 0);
    }
    return (e, r) => {
      const t = N, l = U, M = b, R = q, A = D, B = H;
      return c(), y(B, { class: "w-[200px] h-screen flex flex-col" }, {
        default: n(() => [
          i(l, { class: "logo-wrap flex items-center justify-center h-[64px]" }, {
            default: n(() => [
              d(f).menuIsCollapse ? (c(), h("div", ne, le)) : (c(), h("div", re, [
                i(t, {
                  style: { width: "40px", height: "40px" },
                  src: d($)(I.value),
                  fit: "contain"
                }, {
                  error: n(() => [
                    se
                  ]),
                  _: 1
                }, 8, ["src"])
              ]))
            ]),
            _: 1
          }),
          i(A, { class: "menu-wrap" }, {
            default: n(() => [
              i(R, null, {
                default: n(() => [
                  i(M, {
                    "default-active": d(S).name,
                    router: !0,
                    "background-color": "--side-dark-color",
                    "text-color": "#fff",
                    "active-text-color": "#fff",
                    "unique-opened": !0,
                    collapse: d(f).menuIsCollapse
                  }, {
                    default: n(() => [
                      (c(!0), h(K, null, O(s.value, (V, F) => (c(), y(Z, {
                        routes: V,
                        key: F
                      }, null, 8, ["routes"]))), 128))
                    ]),
                    _: 1
                  }, 8, ["default-active", "collapse"]),
                  ce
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
const Ve = /* @__PURE__ */ oe(ie, [["__scopeId", "data-v-6906f374"]]);
export {
  Ve as default
};
