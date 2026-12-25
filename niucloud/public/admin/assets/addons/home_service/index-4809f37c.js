import { ElImage as Y, ElBreadcrumbItem as Z, ElBreadcrumb as ee, ElButton as te, ElDialog as oe, ElContainer as ie } from "element-plus/es";
import { a as ne } from "./index.vue_vue_type_style_index_0_lang-18dc23a0.js";
import { defineComponent as se, ref as y, computed as k, openBlock as n, createBlock as c, withCtx as s, createElementVNode as e, normalizeClass as I, unref as r, createVNode as a, createElementBlock as u, Fragment as S, renderList as C, createTextVNode as V, toDisplayString as m, withDirectives as B, vModelText as R, pushScopeId as re, popScopeId as le } from "vue";
import $ from "/admin/assets/shared/core-shared.js";
import { u as D } from "./user-66eb5c19.js";
import { u as ae } from "./app-5b9ee864.js";
import { u as pe } from "./system-e8d93e22.js";
import { useRoute as ce, useRouter as me } from "vue-router";
import { img as M, getToken as N } from "/admin/assets/shared/core-shared.js";
import { t as f } from "/admin/assets/shared/admin-lang.js";
import { storage as p } from "/admin/assets/shared/core-shared.js";
import de from "./user-info-8e08581e.js";
import ue from "./layout-setting-08db2aeb.js";
import fe from "./message-05417976.js";
import { _ as _e } from "./_plugin-vue_export-helper-dad06003.js";

import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "pinia";
import "/admin/assets/shared/core-shared.js";
import "./tabbar-10263a45.js";
import "/admin/assets/shared/core-shared.js";
import "./addon-loader-cc1d8a11.js";
import "./_commonjsHelpers-e7ea1525.js";
import "./index-a8ef9e07.js";
import "/admin/assets/shared/core-shared.js";
import "@element-plus/icons-vue";
import "/admin/assets/shared/core-shared.js";
import "./index.vue_vue_type_script_setup_true_lang-b8e9dfc9.js";
import "./index-677a7bbf.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "./index-b50bf93f.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "./dark-eb307d84.js";
const w = (_) => (re("data-v-095397ab"), _ = _(), le(), _), xe = { class: "flex items-center" }, ge = { class: "w-full h-[40px] overflow-hidden" }, he = /* @__PURE__ */ w(() => /* @__PURE__ */ e("div", { class: "flex justify-center items-center w-full h-full" }, [
  /* @__PURE__ */ e("img", {
    class: "max-w-[70px]",
    src: $,
    alt: "",
    "object-fit": "contain"
  })
], -1)), ve = /* @__PURE__ */ w(() => /* @__PURE__ */ e("div", { class: "flex justify-center items-center w-full h-full" }, [
  /* @__PURE__ */ e("img", {
    class: "max-w-[180px]",
    src: $,
    alt: "",
    "object-fit": "contain"
  })
], -1)), ye = { class: "left-panel flex items-center text-[14px] leading-[1]" }, we = { class: "flex items-center h-full pl-[10px] hidden-xs-only" }, be = { class: "right-panel h-full flex items-center justify-end" }, ke = /* @__PURE__ */ w(() => /* @__PURE__ */ e("span", { class: "iconfont iconguanliduan !text-primary mr-1" }, null, -1)), Ie = /* @__PURE__ */ w(() => /* @__PURE__ */ e("span", { class: "text-[14px] text-primary" }, "客户端", -1)), Se = [
  ke,
  Ie
], Ce = { class: "navbar-item flex items-center h-full cursor-pointer" }, Ve = { class: "navbar-item flex items-center h-full cursor-pointer" }, Ee = { class: "navbar-item flex items-center h-full cursor-pointer" }, Le = { class: "dialog-footer" }, Te = { class: "flex flex-wrap" }, je = ["onClick"], Ue = ["onClick"], Be = { class: "dialog-footer" }, Re = /* @__PURE__ */ se({
  __name: "index",
  setup(_) {
    const E = y(!1), l = pe(), F = ce(), H = me(), L = ae(), x = D(), O = k(() => x.siteInfo.icon ? x.siteInfo.icon : l.website.icon), z = k(() => x.siteInfo.logo ? x.siteInfo.logo : l.website.logo), g = y(!1), h = y(""), v = y("");
    p.get("comparisonTokenStorage") && (h.value = p.get("comparisonTokenStorage")), p.get("comparisonSiteIdStorage") && (v.value = p.get("comparisonSiteIdStorage")), document.addEventListener("visibilitychange", (o) => {
      document.visibilityState === "visible" && (v.value != p.get("siteId") || h.value != p.get("token")) && (g.value = !0);
    });
    const A = () => {
      g.value = !1, location.reload();
    }, J = () => {
      L.routeRefreshTag && L.refreshRouterView();
    }, q = k(() => {
      const o = F.matched.filter((i) => i.meta.title);
      return o[0] && o[0].path == "/" && o.splice(0, 1), o;
    });
    p.set({ key: "currHeadMenuName", data: "" }), l.toggleMenuCollapse(p.get("menuiscollapse") || !1);
    const G = () => {
      l.toggleMenuCollapse(!l.menuIsCollapse);
    }, K = () => {
      window.localStorage.getItem("site.token") || (window.localStorage.setItem("site.token", N()), window.localStorage.setItem("site.comparisonTokenStorage", N())), window.localStorage.getItem("site.userinfo") || window.localStorage.setItem("site.userinfo", JSON.stringify(D().userInfo)), H.push({ path: "/home/index" });
    };
    return (o, i) => {
      const T = Y, b = ne, P = Z, Q = ee, j = te, U = oe, W = ie;
      return n(), c(W, { class: "h-[64px] w-full layout-admin flex items-center justify-between pr-[15px] border-b-[1px] border-solid border-[var(--el-color-info-light-8)]" }, {
        default: s(() => [
          e("div", xe, [
            e("div", {
              class: I(["flex justify-center items-center flex-shrink-0", { "w-[185px]": r(l).menuIsCollapse, "w-[78px]": !r(l).menuIsCollapse }])
            }, [
              e("div", ge, [
                r(l).menuIsCollapse ? (n(), c(T, {
                  key: 1,
                  style: { width: "100%", height: "100%" },
                  src: r(M)(z.value),
                  fit: "contain"
                }, {
                  error: s(() => [
                    ve
                  ]),
                  _: 1
                }, 8, ["src"])) : (n(), c(T, {
                  key: 0,
                  style: { width: "100%", height: "100%" },
                  src: r(M)(O.value),
                  fit: "contain"
                }, {
                  error: s(() => [
                    he
                  ]),
                  _: 1
                }, 8, ["src"]))
              ])
            ], 2),
            e("div", ye, [
              e("div", {
                class: "navbar-item flex items-center h-full cursor-pointer",
                onClick: G
              }, [
                r(l).menuIsCollapse ? (n(), c(b, {
                  key: 0,
                  name: "element Fold"
                })) : (n(), c(b, {
                  key: 1,
                  name: "element Expand"
                }))
              ]),
              e("div", {
                class: "navbar-item flex items-center h-full cursor-pointer",
                onClick: J
              }, [
                a(b, { name: "element Refresh" })
              ]),
              e("div", we, [
                a(Q, { separator: "/" }, {
                  default: s(() => [
                    (n(!0), u(S, null, C(q.value, (t, d) => (n(), c(P, {
                      key: d,
                      to: t.path,
                      class: "inter"
                    }, {
                      default: s(() => [
                        V(m(t.meta.title), 1)
                      ]),
                      _: 2
                    }, 1032, ["to"]))), 128))
                  ]),
                  _: 1
                })
              ])
            ])
          ]),
          e("div", null, [
            e("div", be, [
              e("div", {
                class: "border-primary border-[1px] h-[30px] px-[15px] flex items-center rounded-[6px] mr-[10px] cursor-pointer",
                onClick: i[0] || (i[0] = (t) => K())
              }, Se),
              e("div", Ce, [
                a(fe)
              ]),
              e("div", Ve, [
                a(ue)
              ]),
              e("div", Ee, [
                a(de)
              ])
            ])
          ]),
          B(e("input", {
            type: "hidden",
            "onUpdate:modelValue": i[1] || (i[1] = (t) => h.value = t)
          }, null, 512), [
            [R, h.value]
          ]),
          B(e("input", {
            type: "hidden",
            "onUpdate:modelValue": i[2] || (i[2] = (t) => v.value = t)
          }, null, 512), [
            [R, v.value]
          ]),
          a(U, {
            modelValue: g.value,
            "onUpdate:modelValue": i[3] || (i[3] = (t) => g.value = t),
            title: r(f)("layout.detectionLoginTip"),
            width: "30%",
            "close-on-click-modal": !1,
            "close-on-press-escape": !1,
            "show-close": !1
          }, {
            footer: s(() => [
              e("span", Le, [
                a(j, { onClick: A }, {
                  default: s(() => [
                    V(m(r(f)("layout.detectionLoginOperation")), 1)
                  ]),
                  _: 1
                })
              ])
            ]),
            default: s(() => [
              e("span", null, m(r(f)("layout.detectionLoginContent")), 1)
            ]),
            _: 1
          }, 8, ["modelValue", "title"]),
          a(U, {
            modelValue: E.value,
            "onUpdate:modelValue": i[4] || (i[4] = (t) => E.value = t),
            title: r(f)("indexTemplate"),
            width: "550px",
            "destroy-on-close": !0
          }, {
            footer: s(() => [
              e("span", Be, [
                a(j, {
                  type: "primary",
                  onClick: o.submitIndex
                }, {
                  default: s(() => [
                    V(m(r(f)("confirm")), 1)
                  ]),
                  _: 1
                }, 8, ["onClick"])
              ])
            ]),
            default: s(() => [
              e("div", Te, [
                o.index_path == "" ? (n(!0), u(S, { key: 0 }, C(o.indexList, (t, d) => (n(), u("div", { key: d }, [
                  e("div", {
                    onClick: (X) => o.index_path = t.view_path,
                    class: I(["index-item py-[5px] px-[10px] mr-[10px] rounded-[3px] cursor-pointer", t.is_use == 1 ? "bg-primary text-[#fff]" : ""])
                  }, [
                    e("span", null, m(t.name), 1)
                  ], 10, je)
                ]))), 128)) : (n(!0), u(S, { key: 1 }, C(o.indexList, (t, d) => (n(), u("div", { key: d }, [
                  e("div", {
                    onClick: (X) => o.index_path = t.view_path,
                    class: I(["index-item py-[5px] px-[10px] mr-[10px] rounded-[3px] cursor-pointer", o.index_path == t.view_path ? "bg-primary text-[#fff]" : ""])
                  }, [
                    e("span", null, m(t.name), 1)
                  ], 10, Ue)
                ]))), 128))
              ])
            ]),
            _: 1
          }, 8, ["modelValue", "title"])
        ]),
        _: 1
      });
    };
  }
});
const wt = /* @__PURE__ */ _e(Re, [["__scopeId", "data-v-095397ab"]]);
export {
  wt as default
};
