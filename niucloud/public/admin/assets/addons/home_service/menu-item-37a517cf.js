import { ElSubMenu as E, ElImage as C, ElMenuItem as j } from "element-plus/es";
import { a as B } from "./index.vue_vue_type_style_index_0_lang-ec4b5118.js";
import { defineComponent as I, computed as _, openBlock as o, createElementBlock as l, Fragment as d, createBlock as r, withCtx as a, createCommentVNode as u, createElementVNode as m, toDisplayString as x, renderList as N, unref as p, normalizeClass as f, createVNode as V } from "vue";
import { useRouter as $ } from "vue-router";
import { img as M } from "/admin/assets/shared/core-shared.js";
import { _ as q } from "./_plugin-vue_export-helper-dad06003.js";
import { u as z } from "./user-eb49f9a6.js";
import "/admin/assets/shared/admin-lang.js";

import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "pinia";
import "/admin/assets/shared/core-shared.js";
import "./tabbar-71f571a2.js";
import "./system-749914b1.js";
import "./index-271a705a.js";
import "/admin/assets/shared/core-shared.js";
import "./addon-loader-7f4ebfbd.js";
const D = {
  key: 0,
  class: "w-[16px] h-[16px] relative flex items-center"
}, F = {
  class: /* @__PURE__ */ f(["ml-[10px]"])
}, L = { class: "w-[16px] h-[16px] relative flex justify-center" }, O = { class: "w-[16px] h-[16px] relative flex justify-center" }, R = {
  key: 2,
  class: "!border-0 !border-t-[1px] border-solid mx-[25px] bg-[#f7f7f7] my-[5px]"
}, U = /* @__PURE__ */ I({
  __name: "menu-item",
  props: {
    routes: {
      type: Object,
      required: !0
    }
  },
  setup(e) {
    const v = $(), h = e, s = z().siteInfo, t = _(() => h.routes.meta), b = _(() => {
      const i = {};
      return s == null || s.apps.forEach((n) => {
        i[n.key] = n;
      }), s == null || s.site_addons.forEach((n) => {
        i[n.key] = n;
      }), i;
    });
    return (i, n) => {
      const y = B, g = E, w = C, k = j;
      return t.value.show ? (o(), l(d, { key: 0 }, [
        e.routes.children ? (o(), r(g, {
          key: 0,
          index: String(e.routes.name)
        }, {
          title: a(() => [
            t.value.icon ? (o(), l("div", D, [
              t.value.icon ? (o(), r(y, {
                key: 0,
                name: t.value.icon,
                class: "absolute !w-auto"
              }, null, 8, ["name"])) : u("", !0)
            ])) : u("", !0),
            m("span", F, x(t.value.title), 1)
          ]),
          default: a(() => [
            (o(!0), l(d, null, N(e.routes.children, (c, S) => (o(), r(A, {
              routes: c,
              key: S
            }, null, 8, ["routes"]))), 128))
          ]),
          _: 1
        }, 8, ["index"])) : (o(), l(d, { key: 1 }, [
          t.value.addon && t.value.parent_route && t.value.parent_route.addon == "" ? (o(), r(k, {
            key: 0,
            index: String(e.routes.name),
            onClick: n[0] || (n[0] = (c) => p(v).push({ name: e.routes.name }))
          }, {
            title: a(() => [
              m("span", {
                class: f([{ "text-[15px]": e.routes.meta.class == 1 }, { "text-[14px]": e.routes.meta.class != 1 }, { "ml-[10px]": e.routes.meta.class == 2, "ml-[15px]": e.routes.meta.class == 3 }])
              }, x(t.value.title), 3)
            ]),
            default: a(() => [
              m("div", L, [
                V(w, {
                  class: "w-[16px] h-[16px] rounded-[50%] overflow-hidden",
                  src: p(M)(b.value[t.value.addon].icon),
                  fit: "fill"
                }, null, 8, ["src"])
              ])
            ]),
            _: 1
          }, 8, ["index"])) : (o(), r(k, {
            key: 1,
            index: String(e.routes.name),
            onClick: n[1] || (n[1] = (c) => p(v).push({ name: e.routes.name }))
          }, {
            title: a(() => [
              m("span", {
                class: f([{ "text-[15px]": e.routes.meta.class == 1 }, { "text-[14px]": e.routes.meta.class != 1 }, { "ml-[10px]": e.routes.meta.class == 2, "ml-[15px]": e.routes.meta.class == 3 }])
              }, x(t.value.title), 3)
            ]),
            default: a(() => [
              m("div", O, [
                t.value.icon ? (o(), r(y, {
                  key: 0,
                  name: t.value.icon,
                  class: "absolute top-[50%] -translate-y-[50%]"
                }, null, 8, ["name"])) : u("", !0)
              ])
            ]),
            _: 1
          }, 8, ["index"]))
        ], 64)),
        e.routes.is_border ? (o(), l("div", R)) : u("", !0)
      ], 64)) : u("", !0);
    };
  }
});
const A = /* @__PURE__ */ q(U, [["__scopeId", "data-v-b27ffe77"]]);
export {
  A as default
};
