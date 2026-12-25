import { ElImage as S, ElEmpty as j, ElCard as A, ElLoadingDirective as D } from "element-plus/es";
import { defineComponent as I, ref as f, withDirectives as N, openBlock as t, createElementBlock as o, createVNode as _, withCtx as v, Fragment as d, renderList as g, createElementVNode as s, toDisplayString as u, createCommentVNode as c, unref as h, pushScopeId as O, popScopeId as R } from "vue";
import V from "/admin/assets/shared/core-shared.js";
import { getShowApp as B } from "/admin/assets/shared/core-shared.js";
import { img as F } from "/admin/assets/shared/core-shared.js";
import { u as K } from "./user-59ce33de.js";
import { useRouter as U } from "vue-router";
import { t as $ } from "/admin/assets/shared/admin-lang.js";
import { storage as q } from "/admin/assets/shared/core-shared.js";
import { _ as z } from "./_plugin-vue_export-helper-dad06003.js";
import "pinia";
import "/admin/assets/shared/core-shared.js";
import "./tabbar-2fd18b1b.js";
import "./system-a592d76c.js";
import "./index-5a4bd000.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "./addon-loader-31d45337.js";
const G = (r) => (O("data-v-9e94e488"), r = r(), R(), r), H = { class: "main-container" }, J = {
  key: 0,
  class: "flex justify-between items-center"
}, M = { class: "text-page-title" }, P = {
  key: 1,
  class: "flex flex-wrap plug-list pb-10 plug-large"
}, Q = ["onClick"], T = { class: "w-[264px] flex py-[20px] px-[17px] app-item relative" }, W = /* @__PURE__ */ G(() => /* @__PURE__ */ s("div", { class: "image-slot" }, [
  /* @__PURE__ */ s("img", {
    class: "w-[40px] h-[40px]",
    src: V
  })
], -1)), X = { class: "flex flex-col justify-between w-[180px]" }, Y = { class: "text-[14px] flex items-center" }, Z = { class: "app-text max-w-[170px]" }, ee = { class: "app-text text-[12px] text-[#999]" }, te = {
  key: 1,
  class: "empty flex items-center justify-center"
}, oe = /* @__PURE__ */ I({
  __name: "index",
  setup(r) {
    const m = K().addonIndexRoute, a = U(), n = f([]), l = f(!0);
    (async () => {
      const e = await B();
      n.value = e.data, l.value = !1;
    })();
    const y = (e) => {
      if (e.url)
        if (e.url.indexOf("is_target=true") != -1) {
          const x = a.resolve(e.url);
          window.open(x.href);
        } else
          a.push(e.url);
      else
        m[e.key] && a.push({ name: m[e.key] });
      q.set({ key: "activeAppKey", data: e.key });
    };
    return (e, x) => {
      const k = S, w = j, b = A, E = D;
      return N((t(), o("div", H, [
        _(b, {
          class: "box-card !border-none",
          shadow: "never"
        }, {
          default: v(() => [
            Object.keys(n.value).length ? (t(!0), o(d, { key: 0 }, g(n.value, (i, C) => (t(), o(d, {
              key: C + "b"
            }, [
              i.list.length ? (t(), o("div", J, [
                s("span", M, u(i.title), 1)
              ])) : c("", !0),
              i.list.length ? (t(), o("div", P, [
                (t(!0), o(d, null, g(i.list, (p, L) => (t(), o("div", {
                  class: "cursor-pointer mt-[20px] mr-4 bg-[#f7f7f7]",
                  key: L,
                  onClick: (re) => y(p)
                }, [
                  s("div", T, [
                    _(k, {
                      class: "w-[40px] h-[40px] mr-[10px]",
                      src: h(F)(p.icon),
                      fit: "contain"
                    }, {
                      error: v(() => [
                        W
                      ]),
                      _: 2
                    }, 1032, ["src"]),
                    s("div", X, [
                      s("div", Y, [
                        s("span", Z, u(p.title), 1)
                      ]),
                      s("p", ee, u(p.desc), 1)
                    ])
                  ])
                ], 8, Q))), 128))
              ])) : c("", !0)
            ], 64))), 128)) : c("", !0),
            !l.value && !Object.keys(n.value).length ? (t(), o("div", te, [
              _(w, {
                description: h($)("emptyAppData")
              }, null, 8, ["description"])
            ])) : c("", !0)
          ]),
          _: 1
        })
      ])), [
        [E, l.value]
      ]);
    };
  }
});
const be = /* @__PURE__ */ z(oe, [["__scopeId", "data-v-9e94e488"]]);
export {
  be as default
};
