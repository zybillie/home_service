import { ElImage as K, ElBreadcrumbItem as P, ElBreadcrumb as Q, ElButton as W, ElDialog as X, ElContainer as Y } from "element-plus/es";
import { a as Z } from "./index.vue_vue_type_style_index_0_lang-18dc23a0.js";
import { defineComponent as ee, ref as g, computed as L, openBlock as r, createBlock as h, withCtx as n, createElementVNode as e, createVNode as s, unref as a, createElementBlock as d, Fragment as k, renderList as w, createTextVNode as b, toDisplayString as p, withDirectives as T, vModelText as B, normalizeClass as R, pushScopeId as te, popScopeId as oe } from "vue";
import ie from "/admin/assets/shared/core-shared.js";
import { u as ne } from "./user-66eb5c19.js";
import { u as se } from "./app-5b9ee864.js";
import { useRoute as re, useRouter as le } from "vue-router";
import { t as u } from "/admin/assets/shared/admin-lang.js";
import { img as ae, getToken as j } from "/admin/assets/shared/core-shared.js";
import { storage as l } from "/admin/assets/shared/core-shared.js";
import pe from "./user-info-9ef24465.js";
import me from "./layout-setting-44cb417c.js";
import ce from "./message-ac2a7d87.js";
import { u as de } from "./system-e8d93e22.js";
import { _ as ue } from "./_plugin-vue_export-helper-dad06003.js";

import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "pinia";
import "/admin/assets/shared/core-shared.js";
import "./tabbar-10263a45.js";
import "/admin/assets/shared/core-shared.js";
import "./addon-loader-cc1d8a11.js";
import "./_commonjsHelpers-e7ea1525.js";
import "/admin/assets/shared/core-shared.js";
import "@element-plus/icons-vue";
import "/admin/assets/shared/core-shared.js";
import "./index.vue_vue_type_script_setup_true_lang-b8e9dfc9.js";
import "./index-677a7bbf.js";
import "./index-a8ef9e07.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "./index-b50bf93f.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "./dark-eb307d84.js";
const S = (f) => (te("data-v-66a1ff6a"), f = f(), oe(), f), fe = { class: "flex items-center" }, _e = { class: "max-w-[120px] flex justify-center items-center flex-shrink-0" }, xe = { class: "max-w-[120px] h-[40px] overflow-hidden" }, ve = /* @__PURE__ */ S(() => /* @__PURE__ */ e("div", { class: "flex justify-center items-center w-full h-full" }, [
  /* @__PURE__ */ e("img", {
    class: "max-w-[120px]",
    src: ie,
    alt: "",
    "object-fit": "contain"
  })
], -1)), ge = { class: "left-panel flex items-center text-[14px] leading-[1]" }, he = { class: "flex items-center h-full pl-[10px] hidden-xs-only" }, ye = { class: "right-panel h-full flex items-center justify-end" }, ke = /* @__PURE__ */ S(() => /* @__PURE__ */ e("span", { class: "iconfont iconguanliduan !text-primary mr-1" }, null, -1)), we = /* @__PURE__ */ S(() => /* @__PURE__ */ e("span", { class: "text-[14px] text-primary" }, "客户端", -1)), be = [
  ke,
  we
], Se = { class: "navbar-item flex items-center h-full cursor-pointer" }, Ce = { class: "navbar-item flex items-center h-full cursor-pointer" }, Ie = { class: "navbar-item flex items-center h-full cursor-pointer" }, Ve = { class: "dialog-footer" }, Ee = { class: "flex flex-wrap" }, Le = ["onClick"], Te = ["onClick"], Be = { class: "dialog-footer" }, Re = /* @__PURE__ */ ee({
  __name: "index",
  setup(f) {
    const C = g(!1), D = re(), M = le(), I = se(), m = de(), N = L(() => m.website), _ = g(!1), x = g(""), v = g("");
    l.get("comparisonTokenStorage") && (x.value = l.get("comparisonTokenStorage")), l.get("comparisonSiteIdStorage") && (v.value = l.get("comparisonSiteIdStorage")), document.addEventListener("visibilitychange", (o) => {
      document.visibilityState === "visible" && (v.value != l.get("siteId") || x.value != l.get("token")) && (_.value = !0);
    }), m.toggleMenuCollapse(l.get("menuiscollapse") || !1);
    const U = () => {
      _.value = !1, location.reload();
    }, $ = () => {
      I.routeRefreshTag && I.refreshRouterView();
    }, F = L(() => {
      const o = D.matched.filter((i) => i.meta.title);
      return o[0] && o[0].path == "/" && o.splice(0, 1), o;
    });
    l.set({ key: "currHeadMenuName", data: "" });
    const H = () => {
      m.toggleMenuCollapse(!m.menuIsCollapse);
    }, O = () => {
      window.localStorage.getItem("site.token") || (window.localStorage.setItem("site.token", j()), window.localStorage.setItem("site.comparisonTokenStorage", j())), window.localStorage.getItem("site.userinfo") || window.localStorage.setItem("site.userinfo", JSON.stringify(ne().userInfo)), M.push({ path: "/home/index" });
    };
    return (o, i) => {
      const z = K, y = Z, A = P, J = Q, V = W, E = X, q = Y;
      return r(), h(q, { class: "h-[64px] layout-admin flex items-center justify-between px-[15px]" }, {
        default: n(() => [
          e("div", fe, [
            e("div", _e, [
              e("div", xe, [
                s(z, {
                  class: "w-full h-full",
                  src: a(ae)(N.value.icon),
                  fit: "contain"
                }, {
                  error: n(() => [
                    ve
                  ]),
                  _: 1
                }, 8, ["src"])
              ])
            ]),
            e("div", ge, [
              e("div", {
                class: "navbar-item flex items-center h-full cursor-pointer",
                onClick: H
              }, [
                a(m).menuIsCollapse ? (r(), h(y, {
                  key: 0,
                  name: "element Expand"
                })) : (r(), h(y, {
                  key: 1,
                  name: "element Fold"
                }))
              ]),
              e("div", {
                class: "navbar-item flex items-center h-full cursor-pointer",
                onClick: $
              }, [
                s(y, { name: "element Refresh" })
              ]),
              e("div", he, [
                s(J, { separator: "/" }, {
                  default: n(() => [
                    (r(!0), d(k, null, w(F.value, (t, c) => (r(), h(A, {
                      key: c,
                      to: t.path,
                      class: "inter"
                    }, {
                      default: n(() => [
                        b(p(t.meta.title), 1)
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
            e("div", ye, [
              e("div", {
                class: "border-primary border-[1px] h-[30px] px-[15px] flex items-center rounded-[6px] mr-[10px] cursor-pointer",
                onClick: i[0] || (i[0] = (t) => O())
              }, be),
              e("div", Se, [
                s(ce)
              ]),
              e("div", Ce, [
                s(me)
              ]),
              e("div", Ie, [
                s(pe)
              ])
            ])
          ]),
          T(e("input", {
            type: "hidden",
            "onUpdate:modelValue": i[1] || (i[1] = (t) => x.value = t)
          }, null, 512), [
            [B, x.value]
          ]),
          T(e("input", {
            type: "hidden",
            "onUpdate:modelValue": i[2] || (i[2] = (t) => v.value = t)
          }, null, 512), [
            [B, v.value]
          ]),
          s(E, {
            modelValue: _.value,
            "onUpdate:modelValue": i[3] || (i[3] = (t) => _.value = t),
            title: a(u)("layout.detectionLoginTip"),
            width: "30%",
            "close-on-click-modal": !1,
            "close-on-press-escape": !1,
            "show-close": !1
          }, {
            footer: n(() => [
              e("span", Ve, [
                s(V, { onClick: U }, {
                  default: n(() => [
                    b(p(a(u)("layout.detectionLoginOperation")), 1)
                  ]),
                  _: 1
                })
              ])
            ]),
            default: n(() => [
              e("span", null, p(a(u)("layout.detectionLoginContent")), 1)
            ]),
            _: 1
          }, 8, ["modelValue", "title"]),
          s(E, {
            modelValue: C.value,
            "onUpdate:modelValue": i[4] || (i[4] = (t) => C.value = t),
            title: a(u)("indexTemplate"),
            width: "550px",
            "destroy-on-close": !0
          }, {
            footer: n(() => [
              e("span", Be, [
                s(V, {
                  type: "primary",
                  onClick: o.submitIndex
                }, {
                  default: n(() => [
                    b(p(a(u)("confirm")), 1)
                  ]),
                  _: 1
                }, 8, ["onClick"])
              ])
            ]),
            default: n(() => [
              e("div", Ee, [
                o.index_path == "" ? (r(!0), d(k, { key: 0 }, w(o.indexList, (t, c) => (r(), d("div", { key: c }, [
                  e("div", {
                    onClick: (G) => o.index_path = t.view_path,
                    class: R(["index-item py-[5px] px-[10px] mr-[10px] rounded-[3px] cursor-pointer", t.is_use == 1 ? "bg-primary text-[#fff]" : ""])
                  }, [
                    e("span", null, p(t.name), 1)
                  ], 10, Le)
                ]))), 128)) : (r(!0), d(k, { key: 1 }, w(o.indexList, (t, c) => (r(), d("div", { key: c }, [
                  e("div", {
                    onClick: (G) => o.index_path = t.view_path,
                    class: R(["index-item py-[5px] px-[10px] mr-[10px] rounded-[3px] cursor-pointer", o.index_path == t.view_path ? "bg-primary text-[#fff]" : ""])
                  }, [
                    e("span", null, p(t.name), 1)
                  ], 10, Te)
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
const ht = /* @__PURE__ */ ue(Re, [["__scopeId", "data-v-66a1ff6a"]]);
export {
  ht as default
};
