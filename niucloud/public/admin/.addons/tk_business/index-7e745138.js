import { ElBreadcrumbItem as re, ElBreadcrumb as ae, ElCol as ce, ElDropdownItem as pe, ElDropdownMenu as ue, ElDropdown as de, ElOption as me, ElSelect as _e, ElButton as fe, ElPopover as he, ElRow as ve, ElDialog as xe, ElContainer as ge } from "element-plus/es";
import { _ as we } from "./index.vue_vue_type_script_setup_true_lang-5a5a43e9.js";
import { defineComponent as ye, ref as _, computed as W, onMounted as be, openBlock as r, createBlock as y, normalizeClass as O, withCtx as l, createVNode as s, createElementVNode as t, unref as a, createElementBlock as b, Fragment as q, renderList as A, createTextVNode as B, toDisplayString as c, createCommentVNode as ke, withDirectives as H, vModelText as G, pushScopeId as Se, popScopeId as Ce } from "vue";
import Ee from "./layout-setting-c5ee49c8.js";
import Ie from "./user-info-6f9dfdd4.js";
import { c as Ve } from "./index-5a4bd000.js";
import { u as Re } from "./system-a592d76c.js";
import { u as Te } from "./user-59ce33de.js";
import { u as Le } from "./app-5b9ee864.js";
import { useRoute as De, useRouter as We } from "vue-router";
import { t as f } from "/admin/assets/shared/admin-lang.js";
import { storage as d } from "/admin/assets/shared/core-shared.js";
import { _ as Be } from "./_plugin-vue_export-helper-dad06003.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "@element-plus/icons-vue";
import "/admin/assets/shared/core-shared.js";
import "./index.vue_vue_type_script_setup_true_lang-e188a62f.js";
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
import "./tabbar-2fd18b1b.js";
import "/admin/assets/shared/core-shared.js";
import "./addon-loader-31d45337.js";
import "./_commonjsHelpers-e7ea1525.js";
const Me = (k) => (Se("data-v-2460e155"), k = k(), Ce(), k), Ue = { class: "left-panel h-full flex items-center" }, $e = { class: "flex items-center h-full pl-[10px]" }, Fe = { class: "right-panel h-full flex items-center justify-end" }, Ne = { class: "flex items-center flex-shrink-0 hidden-xs-only" }, je = { class: "mx-[8px] bg-[#f6f6f6] border-[1px] border-solid border-[#eee] rounded-[4px] px-[9px] py-[6px] flex items-center" }, Pe = { class: "mr-[6px] text-[12px] !text-[#333]" }, ze = { class: "text-[14px]" }, Oe = {
  key: 0,
  class: "text-[14px]"
}, qe = {
  key: 1,
  class: "text-[14px]"
}, Ae = { class: "flex items-center flex-shrink-0 hidden-xs-only" }, He = /* @__PURE__ */ Me(() => /* @__PURE__ */ t("i", { class: "iconfont icona-sousuoV6xx-36 cursor-pointer px-[8px] !text-[14px]" }, null, -1)), Ge = { class: "flex items-center" }, Je = ["title"], Ke = ["title"], Qe = { class: "navbar-item flex items-center h-full cursor-pointer" }, Xe = { class: "navbar-item flex items-center h-full cursor-pointer" }, Ye = { class: "dialog-footer" }, Ze = /* @__PURE__ */ ye({
  __name: "index",
  setup(k) {
    const J = d.get("app_type");
    Ve();
    const h = Re(), M = Le(), K = De(), U = We(), $ = _(window.innerWidth || document.documentElement.clientWidth || document.body.clientWidth), F = Te(), p = W(() => F.siteInfo), Q = W(() => h.dark), S = _(!1), X = F.routers, Y = (e) => {
      let n = [], i = e == null ? void 0 : e.parent_route;
      for (; i; )
        i.short_title && n.unshift(i.short_title), i = i.parent_route;
      return n.join(" - ");
    }, N = (e, n = null, i = 1) => {
      let m = [];
      return e.forEach((V) => {
        const { path: R, name: T, meta: u = {}, short_title: L, children: v } = V, x = (u.show === void 0 ? 1 : u.show) && i;
        if (u.type === 1 && x === 1) {
          const g = u.title || L || "", w = Y(u), D = w ? `${w} - ${g}` : g, o = {
            path: R,
            name: T,
            title: g,
            parent_title: w,
            full_title: D
          };
          m.push(o);
        }
        v && v.length > 0 && (m = m.concat(N(v, V, x)));
      }), m;
    }, Z = N(X), j = _(""), ee = (e) => {
      e && (U.push({ name: e }), S.value = !1);
    }, C = _(!1), E = _(""), I = _("");
    d.get("comparisonTokenStorage") && (E.value = d.get("comparisonTokenStorage")), d.get("comparisonSiteIdStorage") && (I.value = d.get("comparisonSiteIdStorage")), document.addEventListener("visibilitychange", (e) => {
      document.visibilityState === "visible" && (I.value != d.get("siteId") || E.value != d.get("token")) && (C.value = !0);
    });
    const te = () => {
      C.value = !1, location.href = `${location.origin}/site/`;
    };
    be(() => {
      window.onresize = () => (() => {
        $.value = window.innerWidth || document.documentElement.clientWidth || document.body.clientWidth;
      })();
    });
    const oe = () => {
      h.$patch((e) => {
        $.value < 768 ? (e.menuDrawer = !0, e.menuIsCollapse = !1) : h.toggleMenuCollapse(!h.menuIsCollapse);
      });
    }, ne = () => {
      M.routeRefreshTag && M.refreshRouterView();
    }, le = W(() => {
      const e = K.matched.filter((n) => n.meta.title);
      return e[0] && e[0].path == "/" && e.splice(0, 1), e;
    }), se = () => {
      const e = U.resolve({
        path: "/preview/wap",
        query: {
          page: "/"
        }
      });
      window.open(e.href);
    };
    return (e, n) => {
      const i = we, m = re, V = ae, R = ce, T = pe, u = ue, L = de, v = me, P = _e, x = fe, z = he, g = ve, w = xe, D = ge;
      return r(), y(D, {
        class: O(["h-full px-[10px]", { "layout-header border-b border-color": !Q.value }])
      }, {
        default: l(() => [
          s(g, { class: "w-100 h-full w-full" }, {
            default: l(() => [
              s(R, { span: 10 }, {
                default: l(() => [
                  t("div", Ue, [
                    t("div", {
                      class: "hidden-sm-and-up navbar-item flex items-center h-full cursor-pointer",
                      onClick: oe
                    }, [
                      a(h).menuIsCollapse ? (r(), y(i, {
                        key: 0,
                        name: "element Expand"
                      })) : (r(), y(i, {
                        key: 1,
                        name: "element Fold"
                      }))
                    ]),
                    t("div", {
                      class: "navbar-item flex items-center h-full cursor-pointer",
                      onClick: ne
                    }, [
                      s(i, { name: "element Refresh" })
                    ]),
                    t("div", $e, [
                      s(V, { separator: "/" }, {
                        default: l(() => [
                          (r(!0), b(q, null, A(le.value, (o, ie) => (r(), y(m, {
                            to: o.path,
                            class: "inter",
                            key: ie
                          }, {
                            default: l(() => [
                              B(c(o.meta.title), 1)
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
              s(R, { span: 14 }, {
                default: l(() => [
                  t("div", Fe, [
                    t("div", Ne, [
                      s(L, {
                        trigger: "hover",
                        "hide-on-click": !1,
                        "popper-class": "site-info-wrap",
                        class: "mr-[8px]"
                      }, {
                        dropdown: l(() => [
                          s(u, null, {
                            default: l(() => [
                              s(T, null, {
                                default: l(() => [
                                  t("div", ze, "站点编号：" + c(p.value.site_id), 1)
                                ]),
                                _: 1
                              }),
                              s(T, null, {
                                default: l(() => [
                                  p.value.expire_time == 0 ? (r(), b("div", Oe, "到期时间：永久")) : (r(), b("div", qe, "到期时间：" + c(p.value.expire_time), 1))
                                ]),
                                _: 1
                              })
                            ]),
                            _: 1
                          })
                        ]),
                        default: l(() => [
                          t("div", je, [
                            t("span", Pe, c(p.value.site_name), 1),
                            t("span", {
                              class: O(["!text-[10px] text-[#f56c6c]", { "!text-[#67c23a]": p.value.status == 1, "!text-[#f56c6c]": p.value.status == 3 }])
                            }, c(p.value.status_name), 3)
                          ])
                        ]),
                        _: 1
                      })
                    ]),
                    t("div", Ae, [
                      s(z, {
                        placement: "bottom",
                        width: 330,
                        trigger: "click",
                        visible: S.value,
                        "onUpdate:visible": n[2] || (n[2] = (o) => S.value = o)
                      }, {
                        reference: l(() => [
                          He
                        ]),
                        default: l(() => [
                          t("div", Ge, [
                            s(P, {
                              modelValue: j.value,
                              "onUpdate:modelValue": n[0] || (n[0] = (o) => j.value = o),
                              filterable: "",
                              class: "!w-[250px] mr-[20px] menu-select",
                              teleported: !1,
                              clearable: "",
                              onChange: ee
                            }, {
                              default: l(() => [
                                (r(!0), b(q, null, A(a(Z), (o) => (r(), y(v, {
                                  key: o.name,
                                  label: o.full_title,
                                  value: o.name
                                }, null, 8, ["label", "value"]))), 128))
                              ]),
                              _: 1
                            }, 8, ["modelValue"]),
                            s(x, {
                              type: "primary",
                              link: "",
                              onClick: n[1] || (n[1] = (o) => S.value = !1)
                            }, {
                              default: l(() => [
                                B(c(a(f)("取消")), 1)
                              ]),
                              _: 1
                            })
                          ])
                        ]),
                        _: 1
                      }, 8, ["visible"])
                    ]),
                    t("i", {
                      class: "iconfont iconicon_huojian1 cursor-pointer px-[8px]",
                      title: a(f)("visitWap"),
                      onClick: se
                    }, null, 8, Je),
                    a(J) == "site" ? (r(), b("i", {
                      key: 0,
                      class: "iconfont iconlingdang-xianxing cursor-pointer px-[8px]",
                      title: a(f)("newInfo")
                    }, null, 8, Ke)) : ke("", !0),
                    t("div", Qe, [
                      s(Ee)
                    ]),
                    t("div", Xe, [
                      s(Ie)
                    ])
                  ])
                ]),
                _: 1
              })
            ]),
            _: 1
          }),
          H(t("input", {
            type: "hidden",
            "onUpdate:modelValue": n[3] || (n[3] = (o) => E.value = o)
          }, null, 512), [
            [G, E.value]
          ]),
          H(t("input", {
            type: "hidden",
            "onUpdate:modelValue": n[4] || (n[4] = (o) => I.value = o)
          }, null, 512), [
            [G, I.value]
          ]),
          s(w, {
            modelValue: C.value,
            "onUpdate:modelValue": n[5] || (n[5] = (o) => C.value = o),
            title: a(f)("layout.detectionLoginTip"),
            width: "30%",
            "close-on-click-modal": !1,
            "close-on-press-escape": !1,
            "show-close": !1,
            "append-to-body": !0
          }, {
            footer: l(() => [
              t("span", Ye, [
                s(x, { onClick: te }, {
                  default: l(() => [
                    B(c(a(f)("layout.detectionLoginOperation")), 1)
                  ]),
                  _: 1
                })
              ])
            ]),
            default: l(() => [
              t("span", null, c(a(f)("layout.detectionLoginContent")), 1)
            ]),
            _: 1
          }, 8, ["modelValue", "title"])
        ]),
        _: 1
      }, 8, ["class"]);
    };
  }
});
const Bt = /* @__PURE__ */ Be(Ze, [["__scopeId", "data-v-2460e155"]]);
export {
  Bt as default
};
