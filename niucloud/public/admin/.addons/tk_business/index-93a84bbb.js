import { ElBreadcrumbItem as re, ElBreadcrumb as ae, ElCol as ce, ElDropdownItem as pe, ElDropdownMenu as ue, ElDropdown as de, ElOption as me, ElSelect as fe, ElButton as _e, ElPopover as he, ElRow as ve, ElDialog as xe, ElContainer as ge } from "element-plus/es";
import { _ as we } from "./index.vue_vue_type_script_setup_true_lang-5a5a43e9.js";
import { defineComponent as ye, ref as f, computed as D, onMounted as be, openBlock as r, createBlock as g, normalizeClass as P, withCtx as n, createVNode as s, createElementVNode as t, unref as a, createElementBlock as w, Fragment as z, renderList as O, createTextVNode as W, toDisplayString as c, createCommentVNode as ke, withDirectives as q, vModelText as A, pushScopeId as Se, popScopeId as Ce } from "vue";
import Ee from "./layout-setting-12f02936.js";
import Ie from "./user-info-66f5ec65.js";
import { c as Ve } from "./index-5a4bd000.js";
import { u as Re } from "./system-a592d76c.js";
import { u as Te } from "./user-59ce33de.js";
import { u as Le } from "./app-5b9ee864.js";
import { useRoute as De, useRouter as We } from "vue-router";
import { t as _ } from "/admin/assets/shared/admin-lang.js";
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
const Me = (y) => (Se("data-v-61f5f31f"), y = y(), Ce(), y), Ue = { class: "left-panel h-full flex items-center" }, $e = { class: "flex items-center h-full pl-[10px]" }, Fe = { class: "right-panel h-full flex items-center justify-end" }, Ne = { class: "flex items-center flex-shrink-0 hidden-xs-only" }, je = { class: "mx-[8px] bg-[#f6f6f6] border-[1px] border-solid border-[#eee] rounded-[4px] px-[9px] py-[6px] flex items-center" }, Pe = { class: "mr-[6px] text-[12px] !text-[#333]" }, ze = { class: "text-[14px]" }, Oe = {
  key: 0,
  class: "text-[14px]"
}, qe = {
  key: 1,
  class: "text-[14px]"
}, Ae = { class: "flex items-center flex-shrink-0 hidden-xs-only" }, He = /* @__PURE__ */ Me(() => /* @__PURE__ */ t("i", { class: "iconfont icona-sousuoV6xx-36 cursor-pointer px-[8px] !text-[14px]" }, null, -1)), Ge = { class: "flex items-center" }, Je = ["title"], Ke = ["title"], Qe = { class: "navbar-item flex items-center h-full cursor-pointer" }, Xe = { class: "navbar-item flex items-center h-full cursor-pointer" }, Ye = { class: "dialog-footer" }, Ze = /* @__PURE__ */ ye({
  __name: "index",
  setup(y) {
    const H = d.get("app_type");
    Ve();
    const h = Re(), B = Le(), G = De(), M = We(), U = f(window.innerWidth || document.documentElement.clientWidth || document.body.clientWidth), $ = Te(), p = D(() => $.siteInfo), J = D(() => h.dark), b = f(!1), K = $.routers, Q = (e) => {
      let o = [], i = e == null ? void 0 : e.parent_route;
      for (; i; )
        i.short_title && o.unshift(i.short_title), i = i.parent_route;
      return o.join(" - ");
    }, F = (e, o = null) => {
      let i = [];
      return e.forEach((E) => {
        const { path: V, name: I, meta: u = {}, short_title: R, children: v } = E;
        if (u.type == 1 && u.show == 1) {
          const x = u.title || R || "", m = Q(u), T = m ? `${m} - ${x}` : x, L = {
            path: V,
            name: I,
            title: x,
            parent_title: m,
            full_title: T
          };
          i.push(L);
        }
        v && v.length > 0 && (i = i.concat(F(v, E)));
      }), i;
    }, X = F(K), N = f(""), Y = (e) => {
      e && (M.push({ name: e }), b.value = !1);
    }, k = f(!1), S = f(""), C = f("");
    d.get("comparisonTokenStorage") && (S.value = d.get("comparisonTokenStorage")), d.get("comparisonSiteIdStorage") && (C.value = d.get("comparisonSiteIdStorage")), document.addEventListener("visibilitychange", (e) => {
      document.visibilityState === "visible" && (C.value != d.get("siteId") || S.value != d.get("token")) && (k.value = !0);
    });
    const Z = () => {
      k.value = !1, location.href = `${location.origin}/site/`;
    };
    be(() => {
      window.onresize = () => (() => {
        U.value = window.innerWidth || document.documentElement.clientWidth || document.body.clientWidth;
      })();
    });
    const ee = () => {
      h.$patch((e) => {
        U.value < 768 ? (e.menuDrawer = !0, e.menuIsCollapse = !1) : h.toggleMenuCollapse(!h.menuIsCollapse);
      });
    }, te = () => {
      B.routeRefreshTag && B.refreshRouterView();
    }, oe = D(() => {
      const e = G.matched.filter((o) => o.meta.title);
      return e[0] && e[0].path == "/" && e.splice(0, 1), e;
    }), ne = () => {
      const e = M.resolve({
        path: "/preview/wap",
        query: {
          page: "/"
        }
      });
      window.open(e.href);
    };
    return (e, o) => {
      const i = we, E = re, V = ae, I = ce, u = pe, R = ue, v = de, j = me, x = fe, m = _e, T = he, L = ve, le = xe, se = ge;
      return r(), g(se, {
        class: P(["h-full px-[10px]", { "layout-header border-b border-color": !J.value }])
      }, {
        default: n(() => [
          s(L, { class: "w-100 h-full w-full" }, {
            default: n(() => [
              s(I, { span: 10 }, {
                default: n(() => [
                  t("div", Ue, [
                    t("div", {
                      class: "hidden-sm-and-up navbar-item flex items-center h-full cursor-pointer",
                      onClick: ee
                    }, [
                      a(h).menuIsCollapse ? (r(), g(i, {
                        key: 0,
                        name: "element Expand"
                      })) : (r(), g(i, {
                        key: 1,
                        name: "element Fold"
                      }))
                    ]),
                    t("div", {
                      class: "navbar-item flex items-center h-full cursor-pointer",
                      onClick: te
                    }, [
                      s(i, { name: "element Refresh" })
                    ]),
                    t("div", $e, [
                      s(V, { separator: "/" }, {
                        default: n(() => [
                          (r(!0), w(z, null, O(oe.value, (l, ie) => (r(), g(E, {
                            key: ie,
                            to: l.path,
                            class: "inter"
                          }, {
                            default: n(() => [
                              W(c(l.meta.title), 1)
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
              s(I, { span: 14 }, {
                default: n(() => [
                  t("div", Fe, [
                    t("div", Ne, [
                      s(v, {
                        trigger: "hover",
                        "hide-on-click": !1,
                        "popper-class": "site-info-wrap",
                        class: "mr-[8px]"
                      }, {
                        dropdown: n(() => [
                          s(R, null, {
                            default: n(() => [
                              s(u, null, {
                                default: n(() => [
                                  t("div", ze, "站点编号：" + c(p.value.site_id), 1)
                                ]),
                                _: 1
                              }),
                              s(u, null, {
                                default: n(() => [
                                  p.value.expire_time == 0 ? (r(), w("div", Oe, "到期时间：永久")) : (r(), w("div", qe, "到期时间：" + c(p.value.expire_time), 1))
                                ]),
                                _: 1
                              })
                            ]),
                            _: 1
                          })
                        ]),
                        default: n(() => [
                          t("div", je, [
                            t("span", Pe, c(p.value.site_name), 1),
                            t("span", {
                              class: P(["!text-[10px] text-[#f56c6c]", { "!text-[#67c23a]": p.value.status == 1, "!text-[#f56c6c]": p.value.status == 3 }])
                            }, c(p.value.status_name), 3)
                          ])
                        ]),
                        _: 1
                      })
                    ]),
                    t("div", Ae, [
                      s(T, {
                        placement: "bottom",
                        width: 330,
                        trigger: "click",
                        visible: b.value,
                        "onUpdate:visible": o[2] || (o[2] = (l) => b.value = l)
                      }, {
                        reference: n(() => [
                          He
                        ]),
                        default: n(() => [
                          t("div", Ge, [
                            s(x, {
                              modelValue: N.value,
                              "onUpdate:modelValue": o[0] || (o[0] = (l) => N.value = l),
                              filterable: "",
                              class: "!w-[250px] mr-[20px] menu-select",
                              teleported: !1,
                              clearable: "",
                              onChange: Y
                            }, {
                              default: n(() => [
                                (r(!0), w(z, null, O(a(X), (l) => (r(), g(j, {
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
                              onClick: o[1] || (o[1] = (l) => b.value = !1)
                            }, {
                              default: n(() => [
                                W(c(a(_)("取消")), 1)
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
                      title: a(_)("visitWap"),
                      onClick: ne
                    }, null, 8, Je),
                    a(H) == "site" ? (r(), w("i", {
                      key: 0,
                      class: "iconfont iconlingdang-xianxing cursor-pointer px-[8px]",
                      title: a(_)("newInfo")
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
          q(t("input", {
            type: "hidden",
            "onUpdate:modelValue": o[3] || (o[3] = (l) => S.value = l)
          }, null, 512), [
            [A, S.value]
          ]),
          q(t("input", {
            type: "hidden",
            "onUpdate:modelValue": o[4] || (o[4] = (l) => C.value = l)
          }, null, 512), [
            [A, C.value]
          ]),
          s(le, {
            modelValue: k.value,
            "onUpdate:modelValue": o[5] || (o[5] = (l) => k.value = l),
            title: a(_)("layout.detectionLoginTip"),
            width: "30%",
            "close-on-click-modal": !1,
            "close-on-press-escape": !1,
            "show-close": !1,
            "append-to-body": !0
          }, {
            footer: n(() => [
              t("span", Ye, [
                s(m, { onClick: Z }, {
                  default: n(() => [
                    W(c(a(_)("layout.detectionLoginOperation")), 1)
                  ]),
                  _: 1
                })
              ])
            ]),
            default: n(() => [
              t("span", null, c(a(_)("layout.detectionLoginContent")), 1)
            ]),
            _: 1
          }, 8, ["modelValue", "title"])
        ]),
        _: 1
      }, 8, ["class"]);
    };
  }
});
const Bt = /* @__PURE__ */ Be(Ze, [["__scopeId", "data-v-61f5f31f"]]);
export {
  Bt as default
};
