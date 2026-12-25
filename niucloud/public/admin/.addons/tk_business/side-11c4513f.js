import { ElImage as N, ElHeader as U, ElMenu as b, ElScrollbar as q, ElMain as D, ElContainer as H } from "element-plus/es";
import { defineComponent as z, ref as _, computed as G, onMounted as J, openBlock as c, createBlock as y, withCtx as n, createVNode as u, unref as d, createElementBlock as h, Fragment as K, renderList as O, pushScopeId as P, popScopeId as Q, createElementVNode as f } from "vue";
import T from "/admin/assets/shared/core-shared.js";
import { useRoute as W } from "vue-router";
import { u as X } from "./system-a592d76c.js";
import { u as Y, f as k } from "./user-66004fc0.js";
import Z from "./menu-item-28a37143.js";
import { img as $ } from "/admin/assets/shared/core-shared.js";
import { storage as w } from "/admin/assets/shared/core-shared.js";
import { getShowApp as ee, getShowSpecialMenu as te } from "/admin/assets/shared/core-shared.js";
import { _ as oe } from "./_plugin-vue_export-helper-dad06003.js";
import "pinia";
import "./index-5a4bd000.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "./tabbar-2fd18b1b.js";
import "/admin/assets/shared/core-shared.js";
import "./addon-loader-e6002783.js";
import "./index.vue_vue_type_script_setup_true_lang-5a5a43e9.js";
const g = (i) => (P("data-v-6906f374"), i = i(), Q(), i), se = {
  key: 0,
  class: "logo flex items-center m-auto h-[64px]"
}, re = /* @__PURE__ */ g(() => /* @__PURE__ */ f("div", { class: "flex justify-center items-center w-full h-[40px]" }, [
  /* @__PURE__ */ f("img", {
    class: "max-w-[40px]",
    src: T,
    alt: "",
    "object-fit": "contain"
  })
], -1)), ne = {
  key: 1,
  class: "logo flex items-center justify-center h-[64px]"
}, ae = /* @__PURE__ */ g(() => /* @__PURE__ */ f("i", { class: "text-3xl iconfont iconyunkongjian" }, null, -1)), le = [
  ae
], ce = /* @__PURE__ */ g(() => /* @__PURE__ */ f("div", { class: "h-[48px]" }, null, -1)), ue = /* @__PURE__ */ z({
  __name: "side",
  setup(i) {
    const m = X(), a = Y(), S = W(), o = a.siteInfo, E = a.routers, L = a.addonIndexRoute, r = _([]), p = {}, I = G(() => a.siteInfo.logo ? a.siteInfo.logo : m.website.logo), x = _([]), j = async () => {
      const e = await ee();
      x.value = e.data, w.set({ key: "defaultAppList", data: x.value });
    }, v = _([]), C = async () => {
      const e = await te();
      v.value = e.data.list, w.set({ key: "specialAppList", data: v.value });
    };
    if (J(() => {
      j(), C();
    }), E.forEach((e, s) => {
      e.original_name = e.name, e.meta.addon == "" ? e.meta.attr == "" && e.name != "sign" && e.name != "verify" && (e.children && e.children.length && (e.name = k(e.children)), r.value.push(e)) : e.meta.addon != "" && (o == null ? void 0 : o.apps.length) == 1 && (o == null ? void 0 : o.apps[0].key) == e.meta.addon && e.meta.show ? e.children ? (e.children.forEach((t) => {
        t.original_name = t.name, t.children && t.children.length && (t.name = k(t.children));
      }), r.value.unshift(...e.children)) : r.value.unshift(e) : p[e.meta.addon] = e, r.value.sort((t, l) => t.meta.sort && l.meta.sort ? l.meta.sort - t.meta.sort : t.meta.sort ? -1 : l.meta.sort ? 1 : 0);
    }), (o == null ? void 0 : o.apps.length) > 1) {
      const e = [];
      o == null || o.apps.forEach((s) => {
        p[s.key] && (p[s.key].name = L[s.key], e.push(p[s.key]));
      }), r.value.unshift(...e), r.value.sort((s, t) => s.meta.sort && t.meta.sort ? t.meta.sort - s.meta.sort : s.meta.sort ? -1 : t.meta.sort ? 1 : 0);
    }
    return (e, s) => {
      const t = N, l = U, M = b, R = q, A = D, B = H;
      return c(), y(B, { class: "w-[200px] h-screen flex flex-col" }, {
        default: n(() => [
          u(l, { class: "logo-wrap flex items-center justify-center h-[64px]" }, {
            default: n(() => [
              d(m).menuIsCollapse ? (c(), h("div", ne, le)) : (c(), h("div", se, [
                u(t, {
                  style: { width: "40px", height: "40px" },
                  src: d($)(I.value),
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
          u(A, { class: "menu-wrap" }, {
            default: n(() => [
              u(R, null, {
                default: n(() => [
                  u(M, {
                    "default-active": d(S).name,
                    router: !0,
                    "background-color": "--side-dark-color",
                    "text-color": "#fff",
                    "active-text-color": "#fff",
                    "unique-opened": !0,
                    collapse: d(m).menuIsCollapse
                  }, {
                    default: n(() => [
                      (c(!0), h(K, null, O(r.value, (V, F) => (c(), y(Z, {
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
const Me = /* @__PURE__ */ oe(ue, [["__scopeId", "data-v-6906f374"]]);
export {
  Me as default
};
