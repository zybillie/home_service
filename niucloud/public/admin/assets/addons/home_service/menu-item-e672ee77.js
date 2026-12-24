import { ElSubMenu as f, ElMenuItem as y } from "element-plus/es";
import { a as h } from "./index.vue_vue_type_style_index_0_lang-18dc23a0.js";
import { defineComponent as w, computed as k, openBlock as n, createElementBlock as o, Fragment as i, createBlock as r, withCtx as u, createCommentVNode as s, createElementVNode as c, normalizeClass as m, toDisplayString as d, renderList as g, createTextVNode as N } from "vue";
import { _ as b } from "./_plugin-vue_export-helper-dad06003.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/admin-lang.js";

import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
const V = {
  key: 0,
  class: "w-[13px] h-[13px] mr-[10rpx] relative flex justify-center items-center"
}, E = {
  key: 0,
  class: "w-[13px] h-[13px] mr-[10rpx] relative flex justify-center items-center"
}, I = {
  key: 0,
  class: "w-[7px] h-[7px] bg-[#DA203E] absolute flex items-center justify-center rounded-full top-[10px] right-[65px]"
}, j = /* @__PURE__ */ w({
  __name: "menu-item",
  props: {
    routes: {
      type: Object,
      required: !0
    },
    level: {
      type: Number,
      default: 1
    },
    isNewVersion: {
      type: Boolean,
      default: !1
    }
  },
  setup(e) {
    const l = e, t = k(() => l.routes.meta);
    return (C, D) => {
      const a = h, p = f, x = y;
      return t.value.show ? (n(), o(i, { key: 0 }, [
        e.routes.children ? (n(), r(p, {
          key: 0,
          index: String(e.routes.name)
        }, {
          title: u(() => [
            t.value.icon && l.level != 2 ? (n(), o("div", V, [
              t.value.icon && l.level != 2 ? (n(), r(a, {
                key: 0,
                name: t.value.icon,
                color: "#1D1F3A",
                class: "absolute !w-auto"
              }, null, 8, ["name"])) : s("", !0)
            ])) : s("", !0),
            c("span", {
              class: m(["using-hidden", ["ml-[10px]", { "text-[15px]": e.routes.meta.class == 1 }, { "text-[14px]": e.routes.meta.class != 1 }]])
            }, d(t.value.title), 3)
          ]),
          default: u(() => [
            (n(!0), o(i, null, g(e.routes.children, (v, _) => (n(), r(B, {
              routes: v,
              level: l.level + 1,
              key: _,
              isNewVersion: l.isNewVersion
            }, null, 8, ["routes", "level", "isNewVersion"]))), 128))
          ]),
          _: 1
        }, 8, ["index"])) : (n(), r(x, {
          key: 1,
          index: String(e.routes.name),
          route: e.routes.path
        }, {
          title: u(() => [
            t.value.icon && l.level != 2 ? (n(), o("div", E, [
              t.value.icon && l.level != 2 ? (n(), r(a, {
                key: 0,
                color: "#1D1F3A",
                name: t.value.icon,
                class: "absolute !w-auto"
              }, null, 8, ["name"])) : s("", !0)
            ])) : s("", !0),
            c("span", {
              class: m(["using-hidden", [{ "text-[15px]": e.routes.meta.class == 1 }, { "text-[14px]": e.routes.meta.class != 1 }, { "ml-[10px]": e.routes.meta.class == 2, "ml-[15px]": e.routes.meta.class == 3 }]])
            }, [
              N(d(t.value.title) + " ", 1),
              t.value.view == "app/upgrade" && l.isNewVersion ? (n(), o("div", I)) : s("", !0)
            ], 2)
          ]),
          _: 1
        }, 8, ["index", "route"]))
      ], 64)) : s("", !0);
    };
  }
});
const B = /* @__PURE__ */ b(j, [["__scopeId", "data-v-1d7fe9c2"]]);
export {
  B as default
};
