import { ElButton as V, ElImage as B, ElTooltip as D, ElLink as M, ElEmpty as N, ElLoadingDirective as R } from "element-plus/es";
import { defineComponent as T, ref as y, reactive as j, withDirectives as z, openBlock as l, createElementBlock as m, createElementVNode as t, toDisplayString as o, unref as s, createVNode as x, withCtx as i, Fragment as O, renderList as P, createBlock as U, createTextVNode as $, createCommentVNode as k, pushScopeId as q, popScopeId as G } from "vue";
import H from "/admin/assets/shared/core-shared.js";
import J from "/admin/assets/shared/core-shared.js";
import { t as p } from "/admin/assets/shared/admin-lang.js";
import { getInstalledAddonList as K } from "/admin/assets/shared/core-shared.js";
import { img as Q } from "/admin/assets/shared/core-shared.js";
import { useRouter as W } from "vue-router";
import { storage as b } from "/admin/assets/shared/core-shared.js";
import { u as X, f as L } from "./user-bc2a69c4.js";
import { _ as Y } from "./_plugin-vue_export-helper-dad06003.js";
import "pinia";
import "/admin/assets/shared/core-shared.js";
import "./tabbar-f7972123.js";
import "./system-de3a04b7.js";
import "./index-e324f98a.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "./addon-loader-1314e70d.js";
const h = (_) => (q("data-v-b1203c47"), _ = _(), G(), _), Z = { class: "box-border pt-[68px] px-[76px] overview-top" }, tt = { key: 0 }, et = { class: "flex justify-between items-center" }, ot = { class: "font-[600] text-[26px] text-[#222] leading-[37px]" }, st = { class: "font-[500] text-[14px] text-[#222] leading-[20px] mt-[12px]" }, pt = /* @__PURE__ */ h(() => /* @__PURE__ */ t("div", { class: "mr-[9px] text-[#3F3F3F] iconfont iconxiazai01" }, null, -1)), nt = { class: "font-[600] text-[14px] text-[#222] leading-[20px]" }, at = { class: "flex flex-wrap mt-[40px]" }, it = ["onClick"], ct = { class: "bg-[#F7FAFB] py-[18px] px-[24px] flex items-center app-item-head" }, rt = /* @__PURE__ */ h(() => /* @__PURE__ */ t("div", { class: "image-slot" }, [
  /* @__PURE__ */ t("img", {
    class: "w-[40px] h-[40px] rounded-[8px]",
    src: H
  })
], -1)), lt = { class: "py-[18px] px-[24px]" }, _t = { class: "font-[600] leading-[1] text-[14px] text-[#222]" }, dt = { class: "text-[13px] text-[#6D7278] leading-[18px] mt-[6px] truncate" }, mt = /* @__PURE__ */ h(() => /* @__PURE__ */ t("div", { class: "w-[230px] mx-auto" }, [
  /* @__PURE__ */ t("img", {
    src: J,
    class: "max-w-full",
    alt: ""
  })
], -1)), xt = { class: "flex items-center" }, ut = /* @__PURE__ */ T({
  __name: "app_manage",
  setup(_) {
    const v = W(), u = X(), n = y(!0), d = j({
      appList: []
    }), f = y({});
    (() => {
      n.value = !0, K().then((a) => {
        Object.values(a.data).forEach((e, c) => {
          e.type == "app" && d.appList.push(e);
        }), u.routers.forEach((e, c) => {
          e.children && e.children.length ? (e.name = L(e.children), f.value[e.meta.app] = L(e.children)) : f.value[e.meta.app] = e.name;
        }), n.value = !1;
      }).catch(() => {
        n.value = !1;
      });
    })();
    const w = (a) => {
      b.set({ key: "menuAppStorage", data: a.key }), b.set({ key: "plugMenuTypeStorage", data: "" });
      const e = u.appMenuList;
      e.push(a.key), u.setAppMenuList(e);
      const c = f.value[a.key];
      v.push({ name: c });
    }, g = () => {
      v.push("/app_manage/app_store");
    };
    return (a, e) => {
      const c = V, E = B, F = D, S = M, A = N, C = R;
      return z((l(), m("div", Z, [
        d.appList && !n.value ? (l(), m("div", tt, [
          t("div", et, [
            t("div", null, [
              t("div", ot, o(s(p)("app")), 1),
              t("div", st, o(s(p)("versionInfo")) + " " + o(s(p)("currentVersion")), 1)
            ]),
            x(c, {
              onClick: g,
              class: "px-[15px]"
            }, {
              default: i(() => [
                pt,
                t("span", nt, o(s(p)("appStore")), 1)
              ]),
              _: 1
            })
          ]),
          t("div", at, [
            (l(!0), m(O, null, P(d.appList, (r, I) => (l(), m("div", {
              key: I,
              class: "app-item w-[280px] box-border !bg-[#fff] rounded-[6px] cursor-pointer mr-[20px] mb-[20px] overflow-hidden",
              onClick: (ht) => w(r)
            }, [
              t("div", ct, [
                x(E, {
                  class: "w-[44px] h-[44px] rounded-[8px]",
                  src: s(Q)(r.icon),
                  fit: "contain"
                }, {
                  error: i(() => [
                    rt
                  ]),
                  _: 2
                }, 1032, ["src"])
              ]),
              t("div", lt, [
                t("div", _t, o(r.title), 1),
                x(F, {
                  class: "box-item",
                  effect: "light",
                  content: r.desc,
                  placement: "bottom-start"
                }, {
                  default: i(() => [
                    t("div", dt, o(r.desc), 1)
                  ]),
                  _: 2
                }, 1032, ["content"])
              ])
            ], 8, it))), 128)),
            !d.appList.length && !n.value ? (l(), U(A, {
              key: 0,
              class: "mx-auto overview-empty"
            }, {
              image: i(() => [
                mt
              ]),
              description: i(() => [
                t("p", xt, [
                  t("span", null, o(s(p)("descriptionLeft")), 1),
                  x(S, {
                    type: "primary",
                    onClick: g,
                    class: "mx-[5px]"
                  }, {
                    default: i(() => [
                      $(o(s(p)("link")), 1)
                    ]),
                    _: 1
                  }),
                  t("span", null, o(s(p)("descriptionRight")), 1)
                ])
              ]),
              _: 1
            })) : k("", !0)
          ])
        ])) : k("", !0)
      ])), [
        [C, n.value]
      ]);
    };
  }
});
const Tt = /* @__PURE__ */ Y(ut, [["__scopeId", "data-v-b1203c47"]]);
export {
  Tt as default
};
