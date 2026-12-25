import { ElImage as F, ElHeader as N, ElMenu as U, ElScrollbar as q, ElMain as D, ElContainer as H } from "element-plus/es";
import { defineComponent as z, ref as _, computed as G, onMounted as J, openBlock as l, createBlock as v, withCtx as r, createVNode as c, unref as p, createElementBlock as f, Fragment as K, renderList as O, pushScopeId as P, popScopeId as Q, createElementVNode as d } from "vue";
import T from "/admin/assets/shared/core-shared.js";
import { useRoute as W } from "vue-router";
import { u as X } from "./system-de3a04b7.js";
import { u as Y, f as y } from "./user-bc2a69c4.js";
import Z from "./menu-item-e0e4292c.js";
import { img as $ } from "/admin/assets/shared/core-shared.js";
import { getShowApp as ee, getShowSpecialMenu as te } from "/admin/assets/shared/core-shared.js";
import { storage as w } from "/admin/assets/shared/core-shared.js";
import { _ as oe } from "./_plugin-vue_export-helper-dad06003.js";
import "pinia";
import "./index-e324f98a.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "./tabbar-f7972123.js";
import "/admin/assets/shared/core-shared.js";
import "./addon-loader-1314e70d.js";
import "./index.vue_vue_type_script_setup_true_lang-5a5a43e9.js";
const h = (u) => (P("data-v-dd3e2b5e"), u = u(), Q(), u), se = {
  key: 0,
  class: "logo flex items-center m-auto h-[64px]"
}, ne = /* @__PURE__ */ h(() => /* @__PURE__ */ d("div", { class: "flex justify-center items-center w-full h-[40px]" }, [
  /* @__PURE__ */ d("img", {
    class: "max-w-[40px]",
    src: T,
    alt: "",
    "object-fit": "contain"
  })
], -1)), re = {
  key: 1,
  class: "logo flex items-center justify-center h-[64px]"
}, ae = /* @__PURE__ */ h(() => /* @__PURE__ */ d("i", { class: "text-3xl iconfont iconyunkongjian" }, null, -1)), le = [
  ae
], ce = /* @__PURE__ */ h(() => /* @__PURE__ */ d("div", { class: "h-[48px]" }, null, -1)), ue = /* @__PURE__ */ z({
  __name: "side",
  setup(u) {
    const m = X(), a = Y(), k = W(), o = a.siteInfo, S = a.routers, E = a.addonIndexRoute, n = _([]), i = {}, L = G(() => a.siteInfo.logo ? a.siteInfo.logo : m.website.logo), g = _([]), I = async () => {
      const e = await ee();
      g.value = e.data, w.set({ key: "defaultAppList", data: g.value });
    }, x = _([]), j = async () => {
      const e = await te();
      x.value = e.data.list, w.set({ key: "specialAppList", data: x.value });
    };
    if (J(() => {
      I(), j();
    }), S.forEach((e) => {
      e.original_name = e.name, e.meta.addon == "" ? e.meta.attr == "" && e.name != "sign" && e.name != "verify" && (e.children && e.children.length && (e.name = y(e.children)), n.value.push(e)) : e.meta.addon != "" && (o == null ? void 0 : o.apps.length) == 1 && (o == null ? void 0 : o.apps[0].key) == e.meta.addon && e.meta.show ? e.children ? (e.children.forEach((t) => {
        t.original_name = t.name, t.children && t.children.length && (t.name = y(t.children));
      }), n.value.unshift(...e.children)) : n.value.unshift(e) : i[e.meta.addon] = e, n.value.sort((t, s) => t.meta.sort && s.meta.sort ? s.meta.sort - t.meta.sort : t.meta.sort ? -1 : s.meta.sort ? 1 : 0);
    }), (o == null ? void 0 : o.apps.length) > 1) {
      const e = [];
      o == null || o.apps.forEach((t) => {
        i[t.key] && (i[t.key].name = E[t.key], e.push(i[t.key]));
      }), n.value.unshift(...e), n.value.sort((t, s) => t.meta.sort && s.meta.sort ? s.meta.sort - t.meta.sort : t.meta.sort ? -1 : s.meta.sort ? 1 : 0);
    }
    return (e, t) => {
      const s = F, C = N, M = U, R = q, A = D, b = H;
      return l(), v(b, { class: "w-[200px] h-screen layout-aside flex flex-col" }, {
        default: r(() => [
          c(C, { class: "logo-wrap flex items-center justify-center h-[64px]" }, {
            default: r(() => [
              p(m).menuIsCollapse ? (l(), f("div", re, le)) : (l(), f("div", se, [
                c(s, {
                  style: { width: "40px", height: "40px" },
                  src: p($)(L.value),
                  fit: "contain"
                }, {
                  error: r(() => [
                    ne
                  ]),
                  _: 1
                }, 8, ["src"])
              ]))
            ]),
            _: 1
          }),
          c(A, { class: "menu-wrap" }, {
            default: r(() => [
              c(R, null, {
                default: r(() => [
                  c(M, {
                    "default-active": p(k).name,
                    router: !0,
                    class: "aside-menu h-full",
                    "unique-opened": !0,
                    collapse: p(m).menuIsCollapse
                  }, {
                    default: r(() => [
                      (l(!0), f(K, null, O(n.value, (B, V) => (l(), v(Z, {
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
const Me = /* @__PURE__ */ oe(ue, [["__scopeId", "data-v-dd3e2b5e"]]);
export {
  Me as default
};
