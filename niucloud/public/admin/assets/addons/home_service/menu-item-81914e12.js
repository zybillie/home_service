import { ElSubMenu as B, ElMenuItem as M } from "element-plus/es";
import { a as N } from "./index.vue_vue_type_style_index_0_lang-ec4b5118.js";
import { defineComponent as R, computed as y, ref as V, watch as $, openBlock as o, createElementBlock as i, Fragment as d, createBlock as r, withCtx as p, unref as k, createCommentVNode as m, createElementVNode as v, toDisplayString as f, normalizeClass as S, renderList as q } from "vue";
import { useRouter as A, useRoute as D } from "vue-router";
import { _ as F } from "./_plugin-vue_export-helper-dad06003.js";
import { u as K } from "./system-749914b1.js";
import { u as b } from "./user-eb49f9a6.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/admin-lang.js";

import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "pinia";
import "./index-271a705a.js";
import "/admin/assets/shared/core-shared.js";
import "./tabbar-71f571a2.js";
import "/admin/assets/shared/core-shared.js";
import "./addon-loader-7f4ebfbd.js";
const L = {
  key: 0,
  class: "flex h-full flex-col items-center justify-center"
}, O = { class: "leading-none mt-[5px]" }, U = {
  key: 0,
  class: "flex h-full flex-col items-center justify-center"
}, G = { class: "leading-none mt-[5px]" }, H = /* @__PURE__ */ R({
  __name: "menu-item",
  props: {
    routes: {
      type: Object,
      required: !0
    },
    level: {
      type: Number,
      default: 1
    }
  },
  setup(u) {
    const z = A(), c = D(), _ = b(), C = b().routers, t = u, h = K(), e = y(() => t.routes.meta);
    y(() => {
      var l, s;
      const n = {};
      return (l = _.siteInfo) == null || l.apps.forEach((a) => {
        n[a.key] = a;
      }), (s = _.siteInfo) == null || s.site_addons.forEach((a) => {
        n[a.key] = a;
      }), n;
    });
    const E = y(() => {
      var n;
      return (n = _.siteInfo) == null ? void 0 : n.site_addons.map((l) => l.key);
    }), x = {};
    C.forEach((n) => {
      n.original_name = n.name, n.meta.addon && (x[n.meta.addon] = n);
    });
    const g = V(null);
    return $(c, () => {
      t.routes.name == "addon_list" && (E.value.includes(c.meta.addon) && x[c.meta.addon] ? g.value = x[c.meta.addon] : g.value = null);
    }, { immediate: !0 }), (n, l) => {
      const s = N, a = B, j = M;
      return e.value.show ? (o(), i(d, { key: 0 }, [
        e.value.type == 0 && u.routes.children ? (o(), r(a, {
          key: 0,
          index: String(u.routes.name)
        }, {
          title: p(() => [
            k(h).menuIsCollapse && t.level == 1 ? (o(), i("div", L, [
              e.value.icon ? (o(), r(s, {
                key: 0,
                name: e.value.icon,
                size: "20px",
                class: "leading-none"
              }, null, 8, ["name"])) : m("", !0),
              v("div", O, f(e.value.short_title || e.value.title), 1)
            ])) : (o(), i(d, { key: 1 }, [
              e.value.icon && t.level != 1 ? (o(), r(s, {
                key: 0,
                name: e.value.icon,
                size: t.level == 1 ? "20px" : "16px",
                class: "absolute"
              }, null, 8, ["name", "size"])) : m("", !0)
            ], 64)),
            v("span", {
              class: S(["text-[14px]", { "font-bold": t.level === 1, " ml-[20px]": e.value.icon && t.level != 1 }])
            }, f(e.value.title), 3)
          ]),
          default: p(() => [
            (o(!0), i(d, null, q(u.routes.children, (I, w) => (o(), r(J, {
              routes: I,
              key: w,
              level: t.level + 1
            }, null, 8, ["routes", "level"]))), 128))
          ]),
          _: 1
        }, 8, ["index"])) : (o(), r(j, {
          key: 1,
          index: String(u.routes.name),
          onClick: l[0] || (l[0] = (I) => k(z).push({ name: u.routes.name }))
        }, {
          title: p(() => [
            v("span", {
              class: S(["text-[14px]", { "font-bold": t.level === 1, " ml-[20px]": e.value.icon && t.level != 1 }])
            }, f(e.value.title), 3)
          ]),
          default: p(() => [
            k(h).menuIsCollapse && t.level == 1 ? (o(), i("div", U, [
              e.value.icon ? (o(), r(s, {
                key: 0,
                name: e.value.icon,
                size: "20px",
                class: "leading-none"
              }, null, 8, ["name"])) : m("", !0),
              v("div", G, f(e.value.short_title || e.value.title), 1)
            ])) : (o(), i(d, { key: 1 }, [
              e.value.icon && t.level != 1 ? (o(), r(s, {
                key: 0,
                name: e.value.icon,
                size: t.level == 1 ? "20px" : "16px",
                class: "absolute"
              }, null, 8, ["name", "size"])) : m("", !0)
            ], 64))
          ]),
          _: 1
        }, 8, ["index"]))
      ], 64)) : m("", !0);
    };
  }
});
const J = /* @__PURE__ */ F(H, [["__scopeId", "data-v-f8e328de"]]);
export {
  J as default
};
