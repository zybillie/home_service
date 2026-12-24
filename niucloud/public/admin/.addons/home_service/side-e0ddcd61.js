import { ElImage as X, ElHeader as Y, ElMenuItem as Z, ElMenu as ee, ElScrollbar as te, ElMain as se, ElContainer as ae } from "element-plus/es";
import { a as ne } from "./index.vue_vue_type_style_index_0_lang-18dc23a0.js";
import { defineComponent as oe, ref as p, computed as re, onMounted as le, watch as ce, openBlock as c, createBlock as M, withCtx as i, createVNode as v, createElementVNode as d, unref as g, createElementBlock as y, Fragment as N, renderList as B, toDisplayString as J, createCommentVNode as b, pushScopeId as ie, popScopeId as ue } from "vue";
import de from "/admin/assets/shared/core-shared.js";
import { useRoute as pe, useRouter as me } from "vue-router";
import { u as he } from "./system-749914b1.js";
import { u as fe, f as O, a as _e } from "./user-5949b659.js";
import ve from "./menu-item-44e97a0d.js";
import { getShowApp as ye, getShowSpecialMenu as xe } from "/admin/assets/shared/core-shared.js";
import { img as ge } from "/admin/assets/shared/core-shared.js";
import { storage as m } from "/admin/assets/shared/core-shared.js";
import { _ as ke } from "./_plugin-vue_export-helper-dad06003.js";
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
const A = (k) => (ie("data-v-8ac61728"), k = k(), ue(), k), Se = { class: "w-[64px] bg-[#282c34] h-screen one-menu" }, we = {
  key: 0,
  class: "logo flex items-center m-auto h-[64px]"
}, Me = /* @__PURE__ */ A(() => /* @__PURE__ */ d("div", { class: "flex justify-center items-center w-full h-[40px]" }, [
  /* @__PURE__ */ d("img", {
    class: "max-w-[40px]",
    src: de,
    alt: "",
    "object-fit": "contain"
  })
], -1)), Ae = {
  key: 1,
  class: "logo flex items-center justify-center h-[64px]"
}, Ee = /* @__PURE__ */ A(() => /* @__PURE__ */ d("i", { class: "text-3xl iconfont iconyunkongjian" }, null, -1)), Le = [
  Ee
], Ce = {
  key: 0,
  class: "w-[16px] h-[16px] relative flex justify-center"
}, Ne = { class: "relative" }, be = { class: "ml-[10px] text-[15px]" }, je = /* @__PURE__ */ A(() => /* @__PURE__ */ d("div", { class: "h-[48px]" }, null, -1)), Ke = { class: "w-[190px] h-[64px] flex items-center justify-center text-[16px] border-0 border-b-[1px] border-solid border-[#eee]" }, Ie = /* @__PURE__ */ A(() => /* @__PURE__ */ d("div", { class: "h-[48px]" }, null, -1)), Re = /* @__PURE__ */ oe({
  __name: "side",
  setup(k) {
    const E = he(), x = fe(), n = pe(), F = me(), a = x.siteInfo, U = x.routers, $ = x.addonIndexRoute, h = p([]), l = p([]), S = {}, q = re(() => x.siteInfo.icon ? x.siteInfo.icon : E.website.icon);
    if (U.forEach((e) => {
      e.original_name = e.name, e.meta.addon == "" ? e.meta.attr == "" && (e.children && e.children.length && (e.name = O(e.children)), h.value.push(e)) : e.meta.addon != "" && (a == null ? void 0 : a.apps.length) <= 1 && (a == null ? void 0 : a.apps[0].key) == e.meta.addon && e.meta.show ? e.children ? (e.children.forEach((t) => {
        t.original_name = t.name, t.children && t.children.length && (t.name = O(t.children));
      }), h.value.unshift(...e.children)) : h.value.unshift(e) : S[e.meta.addon] = e, h.value.sort((t, s) => t.meta.sort && s.meta.sort ? s.meta.sort - t.meta.sort : t.meta.sort ? -1 : s.meta.sort ? 1 : 0);
    }), (a == null ? void 0 : a.apps.length) > 1) {
      const e = [];
      a == null || a.apps.forEach((t) => {
        S[t.key] && (S[t.key].name = $[t.key], e.push(S[t.key]));
      }), h.value.unshift(...e), h.value.sort((t, s) => t.meta.sort && s.meta.sort ? s.meta.sort - t.meta.sort : t.meta.sort ? -1 : s.meta.sort ? 1 : 0);
    }
    const f = p(n.matched[1].name), j = p(null);
    p(null);
    const D = async () => {
      const e = await ye();
      j.value = e.data, m.set({ key: "defaultAppList", data: j.value });
    }, K = p([]), H = async () => {
      const e = await xe();
      K.value = e.data.list, m.set({ key: "specialAppList", data: K.value });
    }, L = p([]), I = p([]);
    le(() => {
      D(), H();
      const e = R();
      I.value = P(e), L.value = G(e), m.set({ key: "specialMenuNames", data: L.value }), m.set({ key: "specialMenuNamesLevel1", data: I.value });
    });
    const z = (e) => {
      if (!e || typeof e != "object")
        return [];
      const t = [];
      return Object.values(e).forEach((s) => {
        Array.isArray(s.list) && s.list.forEach((r) => {
          r.key && t.push(r.key);
        });
      }), t;
    }, R = () => {
      const e = m.get("specialAppList");
      if (Array.isArray(e) && e.length) {
        const t = JSON.parse(JSON.stringify(e)), s = m.get("activeAppKey");
        t.forEach((o) => {
          o.children && Array.isArray(o.children) && ((w) => {
            w.forEach((_) => {
              _ && _.is_show !== void 0 && (_.is_show = _.menu_key === s ? 1 : 0);
            });
          })(o.children);
        });
        const r = t.filter((o) => o.children && o.children.length > 0);
        return _e(r);
      }
      return [];
    }, G = (e) => {
      const t = [], s = (r) => {
        r.forEach((o) => {
          o.name && t.push(o.name), o.children && Array.isArray(o.children) && s(o.children);
        });
      };
      return e.forEach((r) => {
        r.children && Array.isArray(r.children) && s(r.children);
      }), t;
    }, P = (e) => {
      const t = [];
      return e.forEach((s) => {
        s.name && t.push(s.name);
      }), t;
    }, Q = (e) => {
      L.value.includes(e) || m.remove("activeAppKey"), F.push({ name: e });
    };
    return ce(n, () => {
      if (n.meta.attr != "")
        f.value = n.matched[1].name, l.value = n.matched[1].children ?? [];
      else if ((a == null ? void 0 : a.apps.length) > 1)
        l.value = n.matched[2].children, f.value = n.matched[2].name;
      else {
        const s = n.matched[2];
        s.meta.addon == "" ? (f.value = n.matched[2].name, l.value = n.matched[2].children ?? []) : s.meta.addon == (a == null ? void 0 : a.apps[0].key) ? (f.value = n.matched[3].name, l.value = n.matched[3].children ?? []) : (f.value = n.matched[2].name, l.value = n.matched[2].children ?? []);
      }
      const e = m.get("defaultAppList"), t = z(e);
      if (l.value = l.value.filter((s) => !s.name || !t.includes(s.name)), f.value == "addon") {
        const s = R();
        if (s.length) {
          const r = l.value.findIndex(
            (o) => o.name === "addon_list"
          );
          r !== -1 ? l.value.splice(
            r + 1,
            0,
            ...s
          ) : l.value.push(...s);
        }
      }
    }, { immediate: !0 }), (e, t) => {
      const s = X, r = Y, o = ne, V = Z, w = ee, _ = te, T = se, W = ae;
      return c(), M(W, { class: "w-100 h-screen" }, {
        default: i(() => [
          v(T, { class: "p-0 flex" }, {
            default: i(() => [
              d("div", Se, [
                v(r, { class: "logo-wrap" }, {
                  default: i(() => [
                    g(E).menuIsCollapse ? (c(), y("div", Ae, Le)) : (c(), y("div", we, [
                      v(s, {
                        style: { width: "40px", height: "40px" },
                        src: g(ge)(q.value),
                        fit: "contain"
                      }, {
                        error: i(() => [
                          Me
                        ]),
                        _: 1
                      }, 8, ["src"])
                    ]))
                  ]),
                  _: 1
                }),
                v(_, { class: "h-[calc( 100vh - 64px )]" }, {
                  default: i(() => [
                    v(w, {
                      "default-active": f.value,
                      router: !0,
                      class: "aside-menu",
                      "unique-opened": !0
                    }, {
                      default: i(() => [
                        (c(!0), y(N, null, B(h.value, (u, C) => (c(), y(N, { key: C }, [
                          u.meta.show ? (c(), M(V, {
                            key: 0,
                            index: u.original_name,
                            onClick: (Ve) => Q(u.name)
                          }, {
                            title: i(() => [
                              d("div", Ne, [
                                d("span", be, J(u.meta.short_title || u.meta.title), 1)
                              ])
                            ]),
                            default: i(() => [
                              u.meta.icon ? (c(), y("div", Ce, [
                                v(o, {
                                  name: u.meta.icon,
                                  class: "absolute top-[50%] -translate-y-[50%]"
                                }, null, 8, ["name"])
                              ])) : b("", !0)
                            ]),
                            _: 2
                          }, 1032, ["index", "onClick"])) : b("", !0)
                        ], 64))), 128))
                      ]),
                      _: 1
                    }, 8, ["default-active"]),
                    je
                  ]),
                  _: 1
                })
              ]),
              l.value.length ? (c(), M(_, {
                key: 0,
                class: "two-menu w-[190px]"
              }, {
                default: i(() => [
                  d("div", Ke, J(g(n).matched[2].meta.title), 1),
                  v(w, {
                    "default-active": g(n).name,
                    router: !0,
                    class: "aside-menu",
                    collapse: g(E).menuIsCollapse
                  }, {
                    default: i(() => [
                      (c(!0), y(N, null, B(l.value, (u, C) => (c(), M(ve, {
                        routes: u,
                        key: C
                      }, null, 8, ["routes"]))), 128))
                    ]),
                    _: 1
                  }, 8, ["default-active", "collapse"]),
                  Ie
                ]),
                _: 1
              })) : b("", !0)
            ]),
            _: 1
          })
        ]),
        _: 1
      });
    };
  }
});
const ot = /* @__PURE__ */ ke(Re, [["__scopeId", "data-v-8ac61728"]]);
export {
  ot as default
};
