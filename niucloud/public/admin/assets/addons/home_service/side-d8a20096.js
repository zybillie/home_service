import { ElImage as F, ElHeader as N, ElMenu as U, ElScrollbar as q, ElMain as D, ElContainer as H } from "element-plus/es";
import { defineComponent as z, ref as _, computed as G, onMounted as J, openBlock as l, createBlock as v, withCtx as n, createVNode as c, unref as p, createElementBlock as f, Fragment as K, renderList as O, pushScopeId as P, popScopeId as Q, createElementVNode as d } from "vue";
import T from "/admin/assets/shared/core-shared.js";
import { useRoute as W } from "vue-router";
import { u as X } from "./system-749914b1.js";
import { u as Y, f as y } from "./user-5949b659.js";
import Z from "./menu-item-78f3bbc7.js";
import { img as $ } from "/admin/assets/shared/core-shared.js";
import { getShowApp as ee, getShowSpecialMenu as te } from "/admin/assets/shared/core-shared.js";
import { storage as w } from "/admin/assets/shared/core-shared.js";
import { _ as oe } from "./_plugin-vue_export-helper-dad06003.js";
import "pinia";
import "./index-271a705a.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "./tabbar-71f571a2.js";
import "/admin/assets/shared/core-shared.js";
import "./addon-loader-3f544e6b.js";
import "./index.vue_vue_type_style_index_0_lang-18dc23a0.js";
import "/admin/assets/shared/admin-lang.js";

import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
const h = (u) => (P("data-v-dd3e2b5e"), u = u(), Q(), u), se = {
  key: 0,
  class: "logo flex items-center m-auto h-[64px]"
}, re = /* @__PURE__ */ h(() => /* @__PURE__ */ d("div", { class: "flex justify-center items-center w-full h-[40px]" }, [
  /* @__PURE__ */ d("img", {
    class: "max-w-[40px]",
    src: T,
    alt: "",
    "object-fit": "contain"
  })
], -1)), ne = {
  key: 1,
  class: "logo flex items-center justify-center h-[64px]"
}, ae = /* @__PURE__ */ h(() => /* @__PURE__ */ d("i", { class: "text-3xl iconfont iconyunkongjian" }, null, -1)), le = [
  ae
], ce = /* @__PURE__ */ h(() => /* @__PURE__ */ d("div", { class: "h-[48px]" }, null, -1)), ue = /* @__PURE__ */ z({
  __name: "side",
  setup(u) {
    const m = X(), a = Y(), k = W(), o = a.siteInfo, S = a.routers, E = a.addonIndexRoute, r = _([]), i = {}, L = G(() => a.siteInfo.logo ? a.siteInfo.logo : m.website.logo), g = _([]), I = async () => {
      const e = await ee();
      g.value = e.data, w.set({ key: "defaultAppList", data: g.value });
    }, x = _([]), j = async () => {
      const e = await te();
      x.value = e.data.list, w.set({ key: "specialAppList", data: x.value });
    };
    if (J(() => {
      I(), j();
    }), S.forEach((e) => {
      e.original_name = e.name, e.meta.addon == "" ? e.meta.attr == "" && e.name != "sign" && e.name != "verify" && (e.children && e.children.length && (e.name = y(e.children)), r.value.push(e)) : e.meta.addon != "" && (o == null ? void 0 : o.apps.length) == 1 && (o == null ? void 0 : o.apps[0].key) == e.meta.addon && e.meta.show ? e.children ? (e.children.forEach((t) => {
        t.original_name = t.name, t.children && t.children.length && (t.name = y(t.children));
      }), r.value.unshift(...e.children)) : r.value.unshift(e) : i[e.meta.addon] = e, r.value.sort((t, s) => t.meta.sort && s.meta.sort ? s.meta.sort - t.meta.sort : t.meta.sort ? -1 : s.meta.sort ? 1 : 0);
    }), (o == null ? void 0 : o.apps.length) > 1) {
      const e = [];
      o == null || o.apps.forEach((t) => {
        i[t.key] && (i[t.key].name = E[t.key], e.push(i[t.key]));
      }), r.value.unshift(...e), r.value.sort((t, s) => t.meta.sort && s.meta.sort ? s.meta.sort - t.meta.sort : t.meta.sort ? -1 : s.meta.sort ? 1 : 0);
    }
    return (e, t) => {
      const s = F, C = N, M = U, R = q, A = D, b = H;
      return l(), v(b, { class: "w-[200px] h-screen layout-aside flex flex-col" }, {
        default: n(() => [
          c(C, { class: "logo-wrap flex items-center justify-center h-[64px]" }, {
            default: n(() => [
              p(m).menuIsCollapse ? (l(), f("div", ne, le)) : (l(), f("div", se, [
                c(s, {
                  style: { width: "40px", height: "40px" },
                  src: p($)(L.value),
                  fit: "contain"
                }, {
                  error: n(() => [
                    re
                  ]),
                  _: 1
                }, 8, ["src"])
              ]))
            ]),
            _: 1
          }),
          c(A, { class: "menu-wrap" }, {
            default: n(() => [
              c(R, null, {
                default: n(() => [
                  c(M, {
                    "default-active": p(k).name,
                    router: !0,
                    class: "aside-menu h-full",
                    "unique-opened": !0,
                    collapse: p(m).menuIsCollapse
                  }, {
                    default: n(() => [
                      (l(!0), f(K, null, O(r.value, (B, V) => (l(), v(Z, {
                        routes: B,
                        key: V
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
const Be = /* @__PURE__ */ oe(ue, [["__scopeId", "data-v-dd3e2b5e"]]);
export {
  Be as default
};
