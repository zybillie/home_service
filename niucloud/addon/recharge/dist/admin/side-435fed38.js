import { ElImage as A, ElHeader as H, ElMenuItem as L, ElMenu as z, ElScrollbar as G, ElMain as J, ElContainer as K } from "element-plus/es";
import { _ as O } from "./index.vue_vue_type_script_setup_true_lang-5a5a43e9.js";
import { defineComponent as P, ref as w, computed as Q, watch as T, openBlock as a, createBlock as u, withCtx as l, createVNode as i, createElementVNode as c, unref as r, createElementBlock as p, Fragment as E, renderList as j, toDisplayString as M, createCommentVNode as b, pushScopeId as W, popScopeId as X } from "vue";
import Y from "/admin/assets/shared/core-shared.js";
import { useRoute as Z, useRouter as ee } from "vue-router";
import { u as te } from "./system-d3ab3230.js";
import { u as oe, f as R } from "./user-a8d64d09.js";
import ne from "./menu-item-626694cb.js";
import { img as ae, isUrl as se } from "/admin/assets/shared/core-shared.js";
import { _ as le } from "./_plugin-vue_export-helper-dad06003.js";
import "pinia";
import "/admin/assets/shared/core-shared.js";
import "./index-55dd8168.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "./tabbar-70a66414.js";
import "/admin/assets/shared/core-shared.js";
import "./addon-loader-7d845d44.js";
const g = (x) => (W("data-v-e769c324"), x = x(), X(), x), ce = { class: "w-[124px] px-[8px] bg-[#282c34] h-screen one-menu" }, re = {
  key: 0,
  class: "logo flex items-center m-auto h-[64px]"
}, de = /* @__PURE__ */ g(() => /* @__PURE__ */ c("div", { class: "flex justify-center items-center w-full h-[40px]" }, [
  /* @__PURE__ */ c("img", {
    class: "max-w-[40px]",
    src: Y,
    alt: "",
    "object-fit": "contain"
  })
], -1)), ue = {
  key: 1,
  class: "logo flex items-center justify-center h-[64px]"
}, ie = /* @__PURE__ */ g(() => /* @__PURE__ */ c("i", { class: "text-3xl iconfont iconyunkongjian" }, null, -1)), pe = [
  ie
], _e = {
  key: 0,
  class: "w-[16px] h-[16px] relative flex justify-center"
}, me = { class: "relative flex-1 w-0" }, he = { class: "ml-[10px] w-full truncate" }, fe = /* @__PURE__ */ g(() => /* @__PURE__ */ c("div", { class: "h-[48px]" }, null, -1)), xe = { class: "w-[140px] h-[64px] flex items-center justify-center text-[16px] border-0 border-b-[1px] border-solid border-[#eee]" }, ve = /* @__PURE__ */ g(() => /* @__PURE__ */ c("div", { class: "h-[48px]" }, null, -1)), ye = /* @__PURE__ */ P({
  __name: "side",
  setup(x) {
    const v = te(), _ = oe(), n = Z(), I = ee(), t = _.siteInfo, V = _.routers, B = _.addonIndexRoute, m = w([]), d = w([]), y = {}, D = Q(() => _.siteInfo.icon ? _.siteInfo.icon : v.website.icon);
    if (V.forEach((e) => {
      e.original_name = e.name, e.meta.addon == "" ? (e.children && e.children.length && (e.name = R(e.children)), m.value.push(e)) : e.meta.addon != "" && (t == null ? void 0 : t.apps.length) <= 1 && (t == null ? void 0 : t.apps[0].key) == e.meta.addon ? e.children ? (e.children.forEach((o) => {
        o.original_name = o.name, o.children && o.children.length && (o.name = R(o.children));
      }), m.value.unshift(...e.children)) : m.value.unshift(e) : y[e.meta.addon] = e;
    }), (t == null ? void 0 : t.apps.length) > 1) {
      const e = [];
      t == null || t.apps.forEach((o) => {
        var f;
        e.push({
          path: y[o.key] ? y[o.key].path : "",
          meta: {
            icon: ((f = y[o.key]) == null ? void 0 : f.meta.icon) || "element Setting",
            addon: o.key,
            title: o.title,
            app: o.app,
            show: !0
          },
          original_name: o.key,
          name: B[o.key]
        });
      }), m.value.unshift(...e);
    }
    const h = w(n.matched[1].name);
    return T(n, () => {
      (t == null ? void 0 : t.apps.length) > 1 ? (d.value = n.matched[1].children, h.value = n.matched[1].name) : n.meta.addon == "" ? (h.value = n.matched[1].name, d.value = n.matched[1].children ?? []) : n.meta.addon && n.meta.addon != (t == null ? void 0 : t.apps[0].key) ? (h.value = "/site/app", d.value = n.matched[1].children ?? []) : (h.value = n.matched[2].name, d.value = n.matched[2].children ?? []);
    }, { immediate: !0 }), (e, o) => {
      const f = A, N = H, U = O, F = L, S = z, C = G, $ = J, q = K;
      return a(), u(q, { class: "w-100 h-screen" }, {
        default: l(() => [
          i($, { class: "p-0 flex" }, {
            default: l(() => [
              c("div", ce, [
                i(N, { class: "logo-wrap" }, {
                  default: l(() => [
                    r(v).menuIsCollapse ? (a(), p("div", ue, pe)) : (a(), p("div", re, [
                      i(f, {
                        style: { width: "40px", height: "40px" },
                        src: r(ae)(D.value),
                        fit: "contain"
                      }, {
                        error: l(() => [
                          de
                        ]),
                        _: 1
                      }, 8, ["src"])
                    ]))
                  ]),
                  _: 1
                }),
                i(C, { class: "h-[calc( 100vh - 64px )]" }, {
                  default: l(() => [
                    i(S, {
                      "default-active": h.value,
                      router: !0,
                      class: "aside-menu",
                      "unique-opened": !0,
                      collapse: r(v).menuIsCollapse
                    }, {
                      default: l(() => [
                        (a(!0), p(E, null, j(m.value, (s, k) => (a(), p(E, { key: k }, [
                          s.meta.show ? (a(), u(F, {
                            key: 0,
                            index: s.original_name,
                            onClick: (ge) => r(I).push({ name: s.name })
                          }, {
                            title: l(() => [
                              c("div", me, [
                                c("span", he, M(s.meta.short_title || s.meta.title), 1)
                              ])
                            ]),
                            default: l(() => [
                              s.meta.icon ? (a(), p("div", _e, [
                                r(se)(s.meta.icon) ? (a(), u(f, {
                                  key: 0,
                                  class: "w-[16px] h-[16px] rounded-[50%] overflow-hidden",
                                  src: s.meta.icon,
                                  fit: "fill"
                                }, null, 8, ["src"])) : (a(), u(U, {
                                  key: 1,
                                  name: s.meta.icon,
                                  class: "absolute top-[50%] -translate-y-[50%]"
                                }, null, 8, ["name"]))
                              ])) : b("", !0)
                            ]),
                            _: 2
                          }, 1032, ["index", "onClick"])) : b("", !0)
                        ], 64))), 128))
                      ]),
                      _: 1
                    }, 8, ["default-active", "collapse"]),
                    fe
                  ]),
                  _: 1
                })
              ]),
              d.value.length ? (a(), u(C, {
                key: 0,
                class: "two-menu w-[140px]"
              }, {
                default: l(() => [
                  c("div", xe, M(r(n).matched[1].meta.title), 1),
                  i(S, {
                    "default-active": r(n).name,
                    router: !0,
                    class: "aside-menu",
                    collapse: r(v).menuIsCollapse
                  }, {
                    default: l(() => [
                      (a(!0), p(E, null, j(d.value, (s, k) => (a(), u(ne, {
                        routes: s,
                        key: k
                      }, null, 8, ["routes"]))), 128))
                    ]),
                    _: 1
                  }, 8, ["default-active", "collapse"]),
                  ve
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
const Ae = /* @__PURE__ */ le(ye, [["__scopeId", "data-v-e769c324"]]);
export {
  Ae as default
};
