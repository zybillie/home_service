import { ElBreadcrumbItem as G, ElBreadcrumb as J, ElCol as K, ElDropdownItem as Q, ElDropdownMenu as X, ElDropdown as Y, ElRow as Z, ElButton as ee, ElDialog as te, ElContainer as oe } from "element-plus/es";
import { _ as ne } from "./index.vue_vue_type_script_setup_true_lang-5a5a43e9.js";
import { defineComponent as ie, ref as f, computed as h, onMounted as re, openBlock as c, createBlock as y, normalizeClass as b, withCtx as t, createVNode as o, createElementVNode as e, createElementBlock as x, Fragment as se, renderList as le, createTextVNode as k, toDisplayString as l, unref as d, createCommentVNode as ae, withDirectives as S, vModelText as E } from "vue";
import ce from "./layout-setting-69a5cdbc.js";
import de from "./user-info-ad0fcd33.js";
import { b as pe } from "./index-e324f98a.js";
import { u as ue } from "./system-de3a04b7.js";
import { u as me } from "./user-4c1b5e37.js";
import { u as _e } from "./app-5b9ee864.js";
import { useRoute as fe, useRouter as xe } from "vue-router";
import { t as p } from "/admin/assets/shared/admin-lang.js";
import { storage as a } from "/admin/assets/shared/core-shared.js";
import { _ as he } from "./_plugin-vue_export-helper-dad06003.js";
import "/admin/assets/shared/core-shared.js";
import "@element-plus/icons-vue";
import "/admin/assets/shared/core-shared.js";
import "./index.vue_vue_type_script_setup_true_lang-7c3eae47.js";
import "./index-86e9d9b0.js";
import "./index.vue_vue_type_style_index_0_lang-56926009.js";
import "./attachment-42108ec9.js";
import "./index.vue_vue_type_script_setup_true_lang-ae963a3b.js";
import "./index.vue_vue_type_script_setup_true_lang-5de6e358.js";

import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "./sortable.esm-fc069a97.js";
import "pinia";
import "/admin/assets/shared/core-shared.js";
import "./tabbar-f7972123.js";
import "/admin/assets/shared/core-shared.js";
import "./addon-loader-5dddf908.js";
import "./_commonjsHelpers-e7ea1525.js";
const ve = { class: "left-panel h-full flex items-center" }, ge = { class: "flex items-center h-full pl-[10px] hidden-xs-only" }, we = { class: "right-panel h-full flex items-center justify-end" }, ye = { class: "flex items-center flex-shrink-0 hidden-xs-only" }, be = { class: "mx-[8px] bg-[#f6f6f6] border-[1px] border-solid border-[#eee] rounded-[4px] px-[9px] py-[6px] flex items-center" }, ke = { class: "mr-[6px] text-[12px] !text-[#333]" }, Se = { class: "text-[14px]" }, Ee = {
  key: 0,
  class: "text-[14px]"
}, Ie = {
  key: 1,
  class: "text-[14px]"
}, Ce = ["title"], Ve = ["title"], Te = { class: "navbar-item flex items-center h-full cursor-pointer" }, We = { class: "navbar-item flex items-center h-full cursor-pointer" }, De = { class: "dialog-footer" }, Le = /* @__PURE__ */ ie({
  __name: "index",
  setup(Re) {
    const I = a.get("app_type");
    pe();
    const C = ue(), v = _e(), V = fe(), T = xe(), W = f(window.innerWidth || document.documentElement.clientWidth || document.body.clientWidth), D = me(), s = h(() => D.siteInfo), L = h(() => C.dark), u = f(!1), m = f(""), _ = f("");
    a.get("comparisonTokenStorage") && (m.value = a.get("comparisonTokenStorage")), a.get("comparisonSiteIdStorage") && (_.value = a.get("comparisonSiteIdStorage")), document.addEventListener("visibilitychange", (n) => {
      document.visibilityState === "visible" && (_.value != a.get("siteId") || m.value != a.get("token")) && (u.value = !0);
    });
    const R = () => {
      u.value = !1, location.href = `${location.origin}/site/`;
    };
    re(() => {
      window.onresize = () => (() => {
        W.value = window.innerWidth || document.documentElement.clientWidth || document.body.clientWidth;
      })();
    });
    const B = () => {
      v.routeRefreshTag && v.refreshRouterView();
    }, N = h(() => {
      const n = V.matched.filter((i) => i.meta.title);
      return n[0] && n[0].path == "/" && n.splice(0, 1), n;
    }), U = () => {
      const n = T.resolve({
        path: "/preview/wap",
        query: {
          page: "/"
        }
      });
      window.open(n.href);
    };
    return (n, i) => {
      const F = ne, M = G, j = J, g = K, w = Q, z = X, $ = Y, q = Z, A = ee, H = te, O = oe;
      return c(), y(O, {
        class: b(["h-full px-[10px]", { "layout-header border-b border-color": !L.value }])
      }, {
        default: t(() => [
          o(q, { class: "w-100 h-full w-full" }, {
            default: t(() => [
              o(g, { span: 10 }, {
                default: t(() => [
                  e("div", ve, [
                    e("div", {
                      class: "navbar-item flex items-center h-full cursor-pointer",
                      onClick: B
                    }, [
                      o(F, { name: "element Refresh" })
                    ]),
                    e("div", ge, [
                      o(j, { separator: "/" }, {
                        default: t(() => [
                          (c(!0), x(se, null, le(N.value, (r, P) => (c(), y(M, {
                            key: P,
                            to: r.path,
                            class: "inter"
                          }, {
                            default: t(() => [
                              k(l(r.meta.title), 1)
                            ]),
                            _: 2
                          }, 1032, ["to"]))), 128))
                        ]),
                        _: 1
                      })
                    ])
                  ])
                ]),
                _: 1
              }),
              o(g, { span: 14 }, {
                default: t(() => [
                  e("div", we, [
                    e("div", ye, [
                      o($, {
                        trigger: "hover",
                        "hide-on-click": !1,
                        "popper-class": "site-info-wrap",
                        class: "mr-[8px]"
                      }, {
                        dropdown: t(() => [
                          o(z, null, {
                            default: t(() => [
                              o(w, null, {
                                default: t(() => [
                                  e("div", Se, "站点编号：" + l(s.value.site_id), 1)
                                ]),
                                _: 1
                              }),
                              o(w, null, {
                                default: t(() => [
                                  s.value.expire_time == 0 ? (c(), x("div", Ee, "到期时间：永久")) : (c(), x("div", Ie, "到期时间：" + l(s.value.expire_time), 1))
                                ]),
                                _: 1
                              })
                            ]),
                            _: 1
                          })
                        ]),
                        default: t(() => [
                          e("div", be, [
                            e("span", ke, l(s.value.site_name), 1),
                            e("span", {
                              class: b(["!text-[10px] text-[#f56c6c]", { "!text-[#67c23a]": s.value.status == 1, "!text-[#f56c6c]": s.value.status == 3 }])
                            }, l(s.value.status_name), 3)
                          ])
                        ]),
                        _: 1
                      })
                    ]),
                    e("i", {
                      class: "iconfont iconicon_huojian1 cursor-pointer px-[8px]",
                      title: d(p)("visitWap"),
                      onClick: U
                    }, null, 8, Ce),
                    d(I) == "site" ? (c(), x("i", {
                      key: 0,
                      class: "iconfont iconlingdang-xianxing cursor-pointer px-[8px]",
                      title: d(p)("newInfo")
                    }, null, 8, Ve)) : ae("", !0),
                    e("div", Te, [
                      o(ce)
                    ]),
                    e("div", We, [
                      o(de)
                    ])
                  ])
                ]),
                _: 1
              })
            ]),
            _: 1
          }),
          S(e("input", {
            type: "hidden",
            "onUpdate:modelValue": i[0] || (i[0] = (r) => m.value = r)
          }, null, 512), [
            [E, m.value]
          ]),
          S(e("input", {
            type: "hidden",
            "onUpdate:modelValue": i[1] || (i[1] = (r) => _.value = r)
          }, null, 512), [
            [E, _.value]
          ]),
          o(H, {
            modelValue: u.value,
            "onUpdate:modelValue": i[2] || (i[2] = (r) => u.value = r),
            title: d(p)("layout.detectionLoginTip"),
            width: "30%",
            "close-on-click-modal": !1,
            "close-on-press-escape": !1,
            "show-close": !1
          }, {
            footer: t(() => [
              e("span", De, [
                o(A, { onClick: R }, {
                  default: t(() => [
                    k(l(d(p)("layout.detectionLoginOperation")), 1)
                  ]),
                  _: 1
                })
              ])
            ]),
            default: t(() => [
              e("span", null, l(d(p)("layout.detectionLoginContent")), 1)
            ]),
            _: 1
          }, 8, ["modelValue", "title"])
        ]),
        _: 1
      }, 8, ["class"]);
    };
  }
});
const mt = /* @__PURE__ */ he(Le, [["__scopeId", "data-v-d5cea0aa"]]);
export {
  mt as default
};
