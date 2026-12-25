import { ElBreadcrumbItem as ie, ElBreadcrumb as re, ElCol as ae, ElDropdownItem as ce, ElDropdownMenu as pe, ElDropdown as ue, ElOption as de, ElSelect as me, ElButton as _e, ElPopover as fe, ElRow as he, ElDialog as ve, ElContainer as xe } from "element-plus/es";
import { _ as ge } from "./index.vue_vue_type_script_setup_true_lang-5a5a43e9.js";
import { defineComponent as be, ref as _, computed as T, onMounted as we, openBlock as r, createBlock as L, normalizeClass as j, withCtx as o, createVNode as s, createElementVNode as e, createElementBlock as x, Fragment as F, renderList as P, createTextVNode as W, toDisplayString as a, unref as c, createCommentVNode as ye, withDirectives as z, vModelText as O, pushScopeId as ke, popScopeId as Se } from "vue";
import Ee from "./layout-setting-c020ec16.js";
import Ce from "./user-info-7f53d0da.js";
import { b as Ie } from "./index-e324f98a.js";
import { u as Ve } from "./system-de3a04b7.js";
import { u as Re } from "./user-4c1b5e37.js";
import { u as Te } from "./app-5b9ee864.js";
import { useRoute as Le, useRouter as We } from "vue-router";
import { t as f } from "/admin/assets/shared/admin-lang.js";
import { storage as d } from "/admin/assets/shared/core-shared.js";
import { _ as De } from "./_plugin-vue_export-helper-dad06003.js";
import "/admin/assets/shared/core-shared.js";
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
const Be = (g) => (ke("data-v-65974e8a"), g = g(), Se(), g), Ue = { class: "left-panel h-full flex items-center" }, $e = { class: "flex items-center h-full pl-[10px] hidden-xs-only" }, Me = { class: "right-panel h-full flex items-center justify-end" }, Ne = { class: "flex items-center flex-shrink-0 hidden-xs-only" }, je = { class: "mx-[8px] bg-[#f6f6f6] border-[1px] border-solid border-[#eee] rounded-[4px] px-[9px] py-[6px] flex items-center" }, Fe = { class: "mr-[6px] text-[12px] !text-[#333]" }, Pe = { class: "text-[14px]" }, ze = {
  key: 0,
  class: "text-[14px]"
}, Oe = {
  key: 1,
  class: "text-[14px]"
}, qe = { class: "flex items-center flex-shrink-0 hidden-xs-only" }, Ae = /* @__PURE__ */ Be(() => /* @__PURE__ */ e("i", { class: "iconfont icona-sousuoV6xx-36 cursor-pointer px-[8px] !text-[14px]" }, null, -1)), He = { class: "flex items-center" }, Ge = ["title"], Je = ["title"], Ke = { class: "navbar-item flex items-center h-full cursor-pointer" }, Qe = { class: "navbar-item flex items-center h-full cursor-pointer" }, Xe = { class: "dialog-footer" }, Ye = /* @__PURE__ */ be({
  __name: "index",
  setup(g) {
    const q = d.get("app_type");
    Ie();
    const A = Ve(), D = Te(), H = Le(), B = We(), G = _(window.innerWidth || document.documentElement.clientWidth || document.body.clientWidth), U = Re(), p = T(() => U.siteInfo), J = T(() => A.dark), b = _(!1), K = U.routers, Q = (n) => {
      let t = [], i = n == null ? void 0 : n.parent_route;
      for (; i; )
        i.short_title && t.unshift(i.short_title), i = i.parent_route;
      return t.join(" - ");
    }, $ = (n, t = null) => {
      let i = [];
      return n.forEach((S) => {
        const { path: C, name: E, meta: u = {}, short_title: I, children: h } = S;
        if (u.type == 1 && u.show == 1) {
          const v = u.title || I || "", m = Q(u), V = m ? `${m} - ${v}` : v, R = {
            path: C,
            name: E,
            title: v,
            parent_title: m,
            full_title: V
          };
          i.push(R);
        }
        h && h.length > 0 && (i = i.concat($(h, S)));
      }), i;
    }, X = $(K), M = _(""), Y = (n) => {
      n && (B.push({ name: n }), b.value = !1);
    }, w = _(!1), y = _(""), k = _("");
    d.get("comparisonTokenStorage") && (y.value = d.get("comparisonTokenStorage")), d.get("comparisonSiteIdStorage") && (k.value = d.get("comparisonSiteIdStorage")), document.addEventListener("visibilitychange", (n) => {
      document.visibilityState === "visible" && (k.value != d.get("siteId") || y.value != d.get("token")) && (w.value = !0);
    });
    const Z = () => {
      w.value = !1, location.href = `${location.origin}/site/`;
    };
    we(() => {
      window.onresize = () => (() => {
        G.value = window.innerWidth || document.documentElement.clientWidth || document.body.clientWidth;
      })();
    });
    const ee = () => {
      D.routeRefreshTag && D.refreshRouterView();
    }, te = T(() => {
      const n = H.matched.filter((t) => t.meta.title);
      return n[0] && n[0].path == "/" && n.splice(0, 1), n;
    }), oe = () => {
      const n = B.resolve({
        path: "/preview/wap",
        query: {
          page: "/"
        }
      });
      window.open(n.href);
    };
    return (n, t) => {
      const i = ge, S = ie, C = re, E = ae, u = ce, I = pe, h = ue, N = de, v = me, m = _e, V = fe, R = he, ne = ve, le = xe;
      return r(), L(le, {
        class: j(["h-full px-[10px]", { "layout-header border-b border-color": !J.value }])
      }, {
        default: o(() => [
          s(R, { class: "w-100 h-full w-full" }, {
            default: o(() => [
              s(E, { span: 10 }, {
                default: o(() => [
                  e("div", Ue, [
                    e("div", {
                      class: "navbar-item flex items-center h-full cursor-pointer",
                      onClick: ee
                    }, [
                      s(i, { name: "element Refresh" })
                    ]),
                    e("div", $e, [
                      s(C, { separator: "/" }, {
                        default: o(() => [
                          (r(!0), x(F, null, P(te.value, (l, se) => (r(), L(S, {
                            key: se,
                            to: l.path,
                            class: "inter"
                          }, {
                            default: o(() => [
                              W(a(l.meta.title), 1)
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
              s(E, { span: 14 }, {
                default: o(() => [
                  e("div", Me, [
                    e("div", Ne, [
                      s(h, {
                        trigger: "hover",
                        "hide-on-click": !1,
                        "popper-class": "site-info-wrap",
                        class: "mr-[8px]"
                      }, {
                        dropdown: o(() => [
                          s(I, null, {
                            default: o(() => [
                              s(u, null, {
                                default: o(() => [
                                  e("div", Pe, "站点编号：" + a(p.value.site_id), 1)
                                ]),
                                _: 1
                              }),
                              s(u, null, {
                                default: o(() => [
                                  p.value.expire_time == 0 ? (r(), x("div", ze, "到期时间：永久")) : (r(), x("div", Oe, "到期时间：" + a(p.value.expire_time), 1))
                                ]),
                                _: 1
                              })
                            ]),
                            _: 1
                          })
                        ]),
                        default: o(() => [
                          e("div", je, [
                            e("span", Fe, a(p.value.site_name), 1),
                            e("span", {
                              class: j(["!text-[10px] text-[#f56c6c]", { "!text-[#67c23a]": p.value.status == 1, "!text-[#f56c6c]": p.value.status == 3 }])
                            }, a(p.value.status_name), 3)
                          ])
                        ]),
                        _: 1
                      })
                    ]),
                    e("div", qe, [
                      s(V, {
                        placement: "bottom",
                        width: 330,
                        trigger: "click",
                        visible: b.value,
                        "onUpdate:visible": t[2] || (t[2] = (l) => b.value = l)
                      }, {
                        reference: o(() => [
                          Ae
                        ]),
                        default: o(() => [
                          e("div", He, [
                            s(v, {
                              modelValue: M.value,
                              "onUpdate:modelValue": t[0] || (t[0] = (l) => M.value = l),
                              filterable: "",
                              class: "!w-[250px] mr-[20px] menu-select",
                              teleported: !1,
                              clearable: "",
                              onChange: Y
                            }, {
                              default: o(() => [
                                (r(!0), x(F, null, P(c(X), (l) => (r(), L(N, {
                                  key: l.name,
                                  label: l.full_title,
                                  value: l.name
                                }, null, 8, ["label", "value"]))), 128))
                              ]),
                              _: 1
                            }, 8, ["modelValue"]),
                            s(m, {
                              type: "primary",
                              link: "",
                              onClick: t[1] || (t[1] = (l) => b.value = !1)
                            }, {
                              default: o(() => [
                                W(a(c(f)("取消")), 1)
                              ]),
                              _: 1
                            })
                          ])
                        ]),
                        _: 1
                      }, 8, ["visible"])
                    ]),
                    e("i", {
                      class: "iconfont iconicon_huojian1 cursor-pointer px-[8px]",
                      title: c(f)("visitWap"),
                      onClick: oe
                    }, null, 8, Ge),
                    c(q) == "site" ? (r(), x("i", {
                      key: 0,
                      class: "iconfont iconlingdang-xianxing cursor-pointer px-[8px]",
                      title: c(f)("newInfo")
                    }, null, 8, Je)) : ye("", !0),
                    e("div", Ke, [
                      s(Ee)
                    ]),
                    e("div", Qe, [
                      s(Ce)
                    ])
                  ])
                ]),
                _: 1
              })
            ]),
            _: 1
          }),
          z(e("input", {
            type: "hidden",
            "onUpdate:modelValue": t[3] || (t[3] = (l) => y.value = l)
          }, null, 512), [
            [O, y.value]
          ]),
          z(e("input", {
            type: "hidden",
            "onUpdate:modelValue": t[4] || (t[4] = (l) => k.value = l)
          }, null, 512), [
            [O, k.value]
          ]),
          s(ne, {
            modelValue: w.value,
            "onUpdate:modelValue": t[5] || (t[5] = (l) => w.value = l),
            title: c(f)("layout.detectionLoginTip"),
            width: "30%",
            "close-on-click-modal": !1,
            "close-on-press-escape": !1,
            "show-close": !1,
            "append-to-body": !0
          }, {
            footer: o(() => [
              e("span", Xe, [
                s(m, { onClick: Z }, {
                  default: o(() => [
                    W(a(c(f)("layout.detectionLoginOperation")), 1)
                  ]),
                  _: 1
                })
              ])
            ]),
            default: o(() => [
              e("span", null, a(c(f)("layout.detectionLoginContent")), 1)
            ]),
            _: 1
          }, 8, ["modelValue", "title"])
        ]),
        _: 1
      }, 8, ["class"]);
    };
  }
});
const Dt = /* @__PURE__ */ De(Ye, [["__scopeId", "data-v-65974e8a"]]);
export {
  Dt as default
};
