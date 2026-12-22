import { ElSwitch as L, ElColorPicker as U, ElScrollbar as $, ElDrawer as j } from "element-plus/es";
import { a as z } from "./index.vue_vue_type_style_index_0_lang-ec4b5118.js";
import { defineComponent as B, ref as m, computed as d, openBlock as u, createElementBlock as c, createVNode as a, unref as r, withCtx as v, createElementVNode as o, toDisplayString as _, Fragment as N, renderList as F, normalizeClass as I } from "vue";
import { u as M } from "./system-749914b1.js";
import { b as P, a as q } from "./index-271a705a.js";
import { img as f, setThemeColor as p } from "/admin/assets/shared/core-shared.js";
import { t as i } from "/admin/assets/shared/admin-lang.js";
import { storage as x } from "/admin/assets/shared/core-shared.js";
import { _ as A } from "./_plugin-vue_export-helper-dad06003.js";

import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "pinia";
const G = { class: "flex" }, H = { class: "setting-item flex items-center justify-between mb-[10px]" }, J = { class: "title text-base text-tx-secondary" }, K = { class: "setting-item flex items-center justify-between mb-[10px]" }, O = { class: "title text-base text-tx-secondary" }, Q = { class: "setting-item mb-[10px]" }, R = { class: "title text-base text-tx-secondary" }, W = { class: "flex mt-[10px] layout-style flex-wrap" }, X = ["onClick"], Y = ["src"], Z = /* @__PURE__ */ B({
  __name: "layout-setting",
  setup(ee) {
    const k = m([
      { key: "admin", image: f("static/resource/images/system/layout_bussiness.png") },
      { key: "admin_simplicity", image: f("static/resource/images/system/layout_darkside.png") }
    ]), h = m(x.get("admin_layout") || "admin"), n = m(!1), e = M(), b = P(), S = q(b), y = d({
      get() {
        return e.dark;
      },
      set(s) {
        e.setTheme("dark", s), S(s), p(e.theme, e.dark ? "dark" : "light");
      }
    });
    d({
      get() {
        return e.sidebar;
      },
      set(s) {
        e.setTheme("sidebar", s), p(e.theme, e.dark ? "dark" : "light");
      }
    });
    const g = d({
      get() {
        return e.theme;
      },
      set(s) {
        e.setTheme("theme", s), p(e.theme, e.dark ? "dark" : "light");
      }
    }), w = (s) => {
      x.set({ key: "admin_layout", data: s }), location.reload();
    };
    return (s, l) => {
      const V = z, C = L, E = U, D = $, T = j;
      return u(), c("div", G, [
        a(V, {
          name: "element Setting",
          onClick: l[0] || (l[0] = (t) => n.value = !0)
        }),
        a(T, {
          modelValue: n.value,
          "onUpdate:modelValue": l[3] || (l[3] = (t) => n.value = t),
          title: r(i)("layout.layoutSetting"),
          size: "300px"
        }, {
          default: v(() => [
            a(D, null, {
              default: v(() => [
                o("div", H, [
                  o("div", J, _(r(i)("layout.darkMode")), 1),
                  o("div", null, [
                    a(C, {
                      modelValue: y.value,
                      "onUpdate:modelValue": l[1] || (l[1] = (t) => y.value = t),
                      "active-value": !0,
                      "inactive-value": !1
                    }, null, 8, ["modelValue"])
                  ])
                ]),
                o("div", K, [
                  o("div", O, _(r(i)("layout.themeColor")), 1),
                  o("div", null, [
                    a(E, {
                      modelValue: g.value,
                      "onUpdate:modelValue": l[2] || (l[2] = (t) => g.value = t)
                    }, null, 8, ["modelValue"])
                  ])
                ]),
                o("div", Q, [
                  o("div", R, _(r(i)("layout.layoutStyle")), 1),
                  o("div", W, [
                    (u(!0), c(N, null, F(k.value, (t, te) => (u(), c("div", {
                      class: I(["relative w-[125px] h-[100px] border mr-[10px] mb-[10px] hover:border-primary", { "border-primary": h.value == t.key }]),
                      onClick: (oe) => w(t.key)
                    }, [
                      o("img", {
                        src: t.image,
                        alt: "",
                        class: "w-full h-full"
                      }, null, 8, Y)
                    ], 10, X))), 256))
                  ])
                ])
              ]),
              _: 1
            })
          ]),
          _: 1
        }, 8, ["modelValue", "title"])
      ]);
    };
  }
});
const ve = /* @__PURE__ */ A(Z, [["__scopeId", "data-v-37ba38bd"]]);
export {
  ve as default
};
