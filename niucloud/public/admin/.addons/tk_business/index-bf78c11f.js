import { ElImage as Y, ElBreadcrumbItem as Z, ElBreadcrumb as ee, ElButton as te, ElDialog as oe, ElContainer as ie } from "element-plus/es";
import { _ as ne } from "./index.vue_vue_type_script_setup_true_lang-5a5a43e9.js";
import { defineComponent as re, ref as y, computed as k, openBlock as n, createBlock as m, withCtx as r, createElementVNode as e, normalizeClass as I, unref as s, createVNode as a, createElementBlock as u, Fragment as S, renderList as C, createTextVNode as V, toDisplayString as c, withDirectives as B, vModelText as R, pushScopeId as se, popScopeId as le } from "vue";
import $ from "/admin/assets/shared/core-shared.js";
import { u as D } from "./user-fcc1c0b5.js";
import { u as ae } from "./app-5b9ee864.js";
import { u as pe } from "./system-a592d76c.js";
import { useRoute as me, useRouter as ce } from "vue-router";
import { img as M, getToken as N } from "/admin/assets/shared/core-shared.js";
import { t as f } from "/admin/assets/shared/admin-lang.js";
import { storage as p } from "/admin/assets/shared/core-shared.js";
import de from "./user-info-9a97462d.js";
import ue from "./layout-setting-faa63d49.js";
import fe from "./message-5d60df4f.js";
import { _ as _e } from "./_plugin-vue_export-helper-dad06003.js";
import "pinia";
import "/admin/assets/shared/core-shared.js";
import "./tabbar-2fd18b1b.js";
import "/admin/assets/shared/core-shared.js";
import "./addon-loader-81fcfa6d.js";
import "./_commonjsHelpers-e7ea1525.js";
import "./index-5a4bd000.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "@element-plus/icons-vue";
import "/admin/assets/shared/core-shared.js";
import "./index.vue_vue_type_script_setup_true_lang-998e9574.js";
import "./index-86e9d9b0.js";
import "./index.vue_vue_type_style_index_0_lang-56926009.js";
import "./attachment-42108ec9.js";
import "./index.vue_vue_type_script_setup_true_lang-ae963a3b.js";
import "./index.vue_vue_type_script_setup_true_lang-5de6e358.js";

import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "./sortable.esm-fc069a97.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "./index-b50bf93f.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "./dark-eb307d84.js";
const w = (_) => (se("data-v-095397ab"), _ = _(), le(), _), xe = { class: "flex items-center" }, ge = { class: "w-full h-[40px] overflow-hidden" }, he = /* @__PURE__ */ w(() => /* @__PURE__ */ e("div", { class: "flex justify-center items-center w-full h-full" }, [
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
], Ce = { class: "navbar-item flex items-center h-full cursor-pointer" }, Ve = { class: "navbar-item flex items-center h-full cursor-pointer" }, Ee = { class: "navbar-item flex items-center h-full cursor-pointer" }, Le = { class: "dialog-footer" }, Te = { class: "flex flex-wrap" }, je = ["onClick"], Ue = ["onClick"], Be = { class: "dialog-footer" }, Re = /* @__PURE__ */ re({
  __name: "index",
  setup(_) {
    const E = y(!1), l = pe(), F = me(), H = ce(), L = ae(), x = D(), O = k(() => x.siteInfo.icon ? x.siteInfo.icon : l.website.icon), z = k(() => x.siteInfo.logo ? x.siteInfo.logo : l.website.logo), g = y(!1), h = y(""), v = y("");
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
      return n(), m(W, { class: "h-[64px] w-full layout-admin flex items-center justify-between pr-[15px] border-b-[1px] border-solid border-[var(--el-color-info-light-8)]" }, {
        default: r(() => [
          e("div", xe, [
            e("div", {
              class: I(["flex justify-center items-center flex-shrink-0", { "w-[185px]": s(l).menuIsCollapse, "w-[78px]": !s(l).menuIsCollapse }])
            }, [
              e("div", ge, [
                s(l).menuIsCollapse ? (n(), m(T, {
                  key: 1,
                  style: { width: "100%", height: "100%" },
                  src: s(M)(z.value),
                  fit: "contain"
                }, {
                  error: r(() => [
                    ve
                  ]),
                  _: 1
                }, 8, ["src"])) : (n(), m(T, {
                  key: 0,
                  style: { width: "100%", height: "100%" },
                  src: s(M)(O.value),
                  fit: "contain"
                }, {
                  error: r(() => [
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
                s(l).menuIsCollapse ? (n(), m(b, {
                  key: 0,
                  name: "element Fold"
                })) : (n(), m(b, {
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
                  default: r(() => [
                    (n(!0), u(S, null, C(q.value, (t, d) => (n(), m(P, {
                      key: d,
                      to: t.path,
                      class: "inter"
                    }, {
                      default: r(() => [
                        V(c(t.meta.title), 1)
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
            title: s(f)("layout.detectionLoginTip"),
            width: "30%",
            "close-on-click-modal": !1,
            "close-on-press-escape": !1,
            "show-close": !1
          }, {
            footer: r(() => [
              e("span", Le, [
                a(j, { onClick: A }, {
                  default: r(() => [
                    V(c(s(f)("layout.detectionLoginOperation")), 1)
                  ]),
                  _: 1
                })
              ])
            ]),
            default: r(() => [
              e("span", null, c(s(f)("layout.detectionLoginContent")), 1)
            ]),
            _: 1
          }, 8, ["modelValue", "title"]),
          a(U, {
            modelValue: E.value,
            "onUpdate:modelValue": i[4] || (i[4] = (t) => E.value = t),
            title: s(f)("indexTemplate"),
            width: "550px",
            "destroy-on-close": !0
          }, {
            footer: r(() => [
              e("span", Be, [
                a(j, {
                  type: "primary",
                  onClick: o.submitIndex
                }, {
                  default: r(() => [
                    V(c(s(f)("confirm")), 1)
                  ]),
                  _: 1
                }, 8, ["onClick"])
              ])
            ]),
            default: r(() => [
              e("div", Te, [
                o.index_path == "" ? (n(!0), u(S, { key: 0 }, C(o.indexList, (t, d) => (n(), u("div", { key: d }, [
                  e("div", {
                    onClick: (X) => o.index_path = t.view_path,
                    class: I(["index-item py-[5px] px-[10px] mr-[10px] rounded-[3px] cursor-pointer", t.is_use == 1 ? "bg-primary text-[#fff]" : ""])
                  }, [
                    e("span", null, c(t.name), 1)
                  ], 10, je)
                ]))), 128)) : (n(!0), u(S, { key: 1 }, C(o.indexList, (t, d) => (n(), u("div", { key: d }, [
                  e("div", {
                    onClick: (X) => o.index_path = t.view_path,
                    class: I(["index-item py-[5px] px-[10px] mr-[10px] rounded-[3px] cursor-pointer", o.index_path == t.view_path ? "bg-primary text-[#fff]" : ""])
                  }, [
                    e("span", null, c(t.name), 1)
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
const Ct = /* @__PURE__ */ _e(Re, [["__scopeId", "data-v-095397ab"]]);
export {
  Ct as default
};
