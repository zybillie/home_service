import { ElImage as A, ElHeader as H, ElMenuItem as L, ElMenu as z, ElScrollbar as G, ElMain as J, ElContainer as K } from "element-plus/es";
import { a as O } from "./index.vue_vue_type_style_index_0_lang-ec4b5118.js";
import { defineComponent as P, ref as w, computed as Q, watch as T, openBlock as a, createBlock as x, withCtx as s, createVNode as c, createElementVNode as r, unref as i, createElementBlock as u, Fragment as b, renderList as j, toDisplayString as M, createCommentVNode as E, pushScopeId as W, popScopeId as X } from "vue";
import Y from "/admin/assets/shared/core-shared.js";
import { useRoute as Z, useRouter as ee } from "vue-router";
import { u as te } from "./system-749914b1.js";
import { u as oe, f as R } from "./user-eb49f9a6.js";
import ne from "./menu-item-9174b0e7.js";
import { img as ae } from "/admin/assets/shared/core-shared.js";
import { _ as se } from "./_plugin-vue_export-helper-dad06003.js";
import "/admin/assets/shared/admin-lang.js";

import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "pinia";
import "./index-271a705a.js";
import "/admin/assets/shared/core-shared.js";
import "./tabbar-71f571a2.js";
import "/admin/assets/shared/core-shared.js";
import "./addon-loader-7f4ebfbd.js";
const y = (h) => (W("data-v-694ea52b"), h = h(), X(), h), le = { class: "w-[64px] bg-[#282c34] h-screen one-menu" }, re = {
  key: 0,
  class: "logo flex items-center m-auto h-[64px]"
}, ce = /* @__PURE__ */ y(() => /* @__PURE__ */ r("div", { class: "flex justify-center items-center w-full h-[40px]" }, [
  /* @__PURE__ */ r("img", {
    class: "max-w-[40px]",
    src: Y,
    alt: "",
    "object-fit": "contain"
  })
], -1)), de = {
  key: 1,
  class: "logo flex items-center justify-center h-[64px]"
}, ie = /* @__PURE__ */ y(() => /* @__PURE__ */ r("i", { class: "text-3xl iconfont iconyunkongjian" }, null, -1)), ue = [
  ie
], pe = {
  key: 0,
  class: "w-[16px] h-[16px] relative flex justify-center"
}, me = { class: "relative" }, _e = { class: "ml-[10px] text-[15px]" }, he = /* @__PURE__ */ y(() => /* @__PURE__ */ r("div", { class: "h-[48px]" }, null, -1)), fe = { class: "w-[190px] h-[64px] flex items-center justify-center text-[16px] border-0 border-b-[1px] border-solid border-[#eee]" }, ve = /* @__PURE__ */ y(() => /* @__PURE__ */ r("div", { class: "h-[48px]" }, null, -1)), xe = /* @__PURE__ */ P({
  __name: "side",
  setup(h) {
    const g = te(), p = oe(), n = Z(), V = ee(), t = p.siteInfo, B = p.routers, D = p.addonIndexRoute, m = w([]), d = w([]), f = {}, I = Q(() => p.siteInfo.icon ? p.siteInfo.icon : g.website.icon);
    if (B.forEach((e) => {
      e.original_name = e.name, e.meta.addon == "" ? (e.children && e.children.length && (e.name = R(e.children)), m.value.push(e)) : e.meta.addon != "" && (t == null ? void 0 : t.apps.length) <= 1 && (t == null ? void 0 : t.apps[0].key) == e.meta.addon ? e.children ? (e.children.forEach((o) => {
        o.original_name = o.name, o.children && o.children.length && (o.name = R(o.children));
      }), m.value.unshift(...e.children)) : m.value.unshift(e) : f[e.meta.addon] = e;
    }), (t == null ? void 0 : t.apps.length) > 1) {
      const e = [];
      t == null || t.apps.forEach((o) => {
        var v;
        e.push({
          path: f[o.key] ? f[o.key].path : "",
          meta: {
            icon: ((v = f[o.key]) == null ? void 0 : v.meta.icon) || "element Setting",
            addon: o.key,
            title: o.title,
            app: o.app,
            show: !0
          },
          original_name: o.key,
          name: D[o.key]
        });
      }), m.value.unshift(...e);
    }
    const _ = w(n.matched[1].name);
    return T(n, () => {
      (t == null ? void 0 : t.apps.length) > 1 ? (d.value = n.matched[1].children, _.value = n.matched[1].name) : n.meta.addon == "" ? (_.value = n.matched[1].name, d.value = n.matched[1].children ?? []) : n.meta.addon && n.meta.addon != (t == null ? void 0 : t.apps[0].key) ? (_.value = "/site/app", d.value = n.matched[1].children ?? []) : (_.value = n.matched[2].name, d.value = n.matched[2].children ?? []);
    }, { immediate: !0 }), (e, o) => {
      const v = A, N = H, F = O, U = L, S = z, C = G, $ = J, q = K;
      return a(), x(q, { class: "w-100 h-screen" }, {
        default: s(() => [
          c($, { class: "p-0 flex" }, {
            default: s(() => [
              r("div", le, [
                c(N, { class: "logo-wrap" }, {
                  default: s(() => [
                    i(g).menuIsCollapse ? (a(), u("div", de, ue)) : (a(), u("div", re, [
                      c(v, {
                        style: { width: "40px", height: "40px" },
                        src: i(ae)(I.value),
                        fit: "contain"
                      }, {
                        error: s(() => [
                          ce
                        ]),
                        _: 1
                      }, 8, ["src"])
                    ]))
                  ]),
                  _: 1
                }),
                c(C, { class: "h-[calc( 100vh - 64px )]" }, {
                  default: s(() => [
                    c(S, {
                      "default-active": _.value,
                      router: !0,
                      class: "aside-menu",
                      "unique-opened": !0
                    }, {
                      default: s(() => [
                        (a(!0), u(b, null, j(m.value, (l, k) => (a(), u(b, { key: k }, [
                          l.meta.show ? (a(), x(U, {
                            key: 0,
                            index: l.original_name,
                            onClick: (ye) => i(V).push({ name: l.name })
                          }, {
                            title: s(() => [
                              r("div", me, [
                                r("span", _e, M(l.meta.short_title || l.meta.title), 1)
                              ])
                            ]),
                            default: s(() => [
                              l.meta.icon ? (a(), u("div", pe, [
                                c(F, {
                                  name: l.meta.icon,
                                  class: "absolute top-[50%] -translate-y-[50%]"
                                }, null, 8, ["name"])
                              ])) : E("", !0)
                            ]),
                            _: 2
                          }, 1032, ["index", "onClick"])) : E("", !0)
                        ], 64))), 128))
                      ]),
                      _: 1
                    }, 8, ["default-active"]),
                    he
                  ]),
                  _: 1
                })
              ]),
              d.value.length ? (a(), x(C, {
                key: 0,
                class: "two-menu w-[190px]"
              }, {
                default: s(() => [
                  r("div", fe, M(i(n).matched[1].meta.title), 1),
                  c(S, {
                    "default-active": i(n).name,
                    router: !0,
                    class: "aside-menu",
                    collapse: i(g).menuIsCollapse
                  }, {
                    default: s(() => [
                      (a(!0), u(b, null, j(d.value, (l, k) => (a(), x(ne, {
                        routes: l,
                        key: k
                      }, null, 8, ["routes"]))), 128))
                    ]),
                    _: 1
                  }, 8, ["default-active", "collapse"]),
                  ve
                ]),
                _: 1
              })) : E("", !0)
            ]),
            _: 1
          })
        ]),
        _: 1
      });
    };
  }
});
const ze = /* @__PURE__ */ se(xe, [["__scopeId", "data-v-694ea52b"]]);
export {
  ze as default
};
