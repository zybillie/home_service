import { ElImage as S, ElEmpty as D, ElCard as I, ElLoadingDirective as L } from "element-plus/es";
import { defineComponent as N, ref as f, withDirectives as O, openBlock as o, createElementBlock as s, createVNode as l, withCtx as v, Fragment as a, renderList as g, createElementVNode as e, toDisplayString as _, createCommentVNode as d, unref as h, pushScopeId as R, popScopeId as V } from "vue";
import B from "/admin/assets/shared/core-shared.js";
import { img as A } from "/admin/assets/shared/core-shared.js";
import { u as F } from "./user-66eb5c19.js";
import { useRouter as U } from "vue-router";
import { t as $ } from "/admin/assets/shared/admin-lang.js";
import { _ as q } from "./_plugin-vue_export-helper-dad06003.js";
import "pinia";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "./tabbar-10263a45.js";
import "./system-e8d93e22.js";
import "./index-a8ef9e07.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "./addon-loader-cc1d8a11.js";
const z = (r) => (R("data-v-5eef5614"), r = r(), V(), r), G = { class: "main-container" }, H = {
  key: 0,
  class: "flex justify-between items-center"
}, J = { class: "text-page-title" }, K = { class: "flex flex-wrap plug-list pb-10 plug-large" }, M = ["onClick"], P = { class: "w-[264px] flex py-[20px] px-[17px] app-item relative" }, Q = /* @__PURE__ */ z(() => /* @__PURE__ */ e("div", { class: "image-slot" }, [
  /* @__PURE__ */ e("img", {
    class: "w-[40px] h-[40px]",
    src: B
  })
], -1)), T = { class: "flex flex-col justify-between w-[180px]" }, W = { class: "text-[14px] flex items-center" }, X = { class: "app-text max-w-[170px]" }, Y = { class: "app-text text-[12px] text-[#999]" }, Z = {
  key: 1,
  class: "empty flex items-center justify-center"
}, ee = /* @__PURE__ */ N({
  __name: "marketing",
  setup(r) {
    const m = F().addonIndexRoute, i = U(), c = f([]), u = f(!0), y = (t) => {
      if (t.url)
        if (t.url.indexOf("is_target=true") != -1) {
          const x = i.resolve(t.url);
          window.open(x.href);
        } else
          i.push(t.url);
      else
        m[t.key] && i.push({ name: m[t.key] });
    };
    return (t, x) => {
      const k = S, w = D, b = I, E = L;
      return O((o(), s("div", G, [
        l(b, {
          class: "box-card !border-none",
          shadow: "never"
        }, {
          default: v(() => [
            Object.keys(c.value).length ? (o(!0), s(a, { key: 0 }, g(c.value, (p, C) => (o(), s(a, {
              key: C + "b"
            }, [
              p.list.length > 0 ? (o(), s("div", H, [
                e("span", J, _(p.title), 1)
              ])) : d("", !0),
              e("div", K, [
                (o(!0), s(a, null, g(p.list, (n, j) => (o(), s("div", {
                  class: "cursor-pointer mt-[20px] mr-4 bg-[#f7f7f7]",
                  key: j,
                  onClick: (te) => y(n)
                }, [
                  e("div", P, [
                    l(k, {
                      class: "w-[40px] h-[40px] mr-[10px] rounded-[6px] overflow-hidden",
                      src: h(A)(n.icon),
                      fit: "contain"
                    }, {
                      error: v(() => [
                        Q
                      ]),
                      _: 2
                    }, 1032, ["src"]),
                    e("div", T, [
                      e("div", W, [
                        e("span", X, _(n.title), 1)
                      ]),
                      e("p", Y, _(n.desc), 1)
                    ])
                  ])
                ], 8, M))), 128))
              ])
            ], 64))), 128)) : d("", !0),
            !u.value && !Object.keys(c.value).length ? (o(), s("div", Z, [
              l(w, {
                description: h($)("emptyAppData")
              }, null, 8, ["description"])
            ])) : d("", !0)
          ]),
          _: 1
        })
      ])), [
        [E, u.value]
      ]);
    };
  }
});
const he = /* @__PURE__ */ q(ee, [["__scopeId", "data-v-5eef5614"]]);
export {
  he as default
};
