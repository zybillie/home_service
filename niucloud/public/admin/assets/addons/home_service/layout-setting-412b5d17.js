import { ElSwitch as h, ElColorPicker as S, ElScrollbar as w, ElDrawer as C } from "element-plus/es";
import { a as E } from "./index.vue_vue_type_style_index_0_lang-18dc23a0.js";
import { defineComponent as D, ref as T, computed as m, openBlock as U, createElementBlock as j, createVNode as a, unref as n, withCtx as f, createElementVNode as o, toDisplayString as d } from "vue";
import { u as $ } from "./system-e8d93e22.js";
import { c as B, b as N } from "./index-a8ef9e07.js";
import { setThemeColor as v } from "/admin/assets/shared/core-shared.js";
import { t as r } from "/admin/assets/shared/admin-lang.js";
import { storage as z } from "/admin/assets/shared/core-shared.js";
import { _ as I } from "./_plugin-vue_export-helper-dad06003.js";

import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "pinia";
const M = { class: "flex" }, P = { class: "setting-item flex items-center justify-between mb-[10px]" }, q = { class: "title text-base text-tx-secondary" }, A = { class: "setting-item flex items-center justify-between mb-[10px]" }, F = { class: "title text-base text-tx-secondary" }, G = { class: "setting-item flex items-center justify-between mb-[10px]" }, H = { class: "title text-base text-tx-secondary" }, J = /* @__PURE__ */ D({
  __name: "layout-setting",
  setup(K) {
    const i = T(!1), t = $(), x = B(), g = N(x), u = m({
      get() {
        return t.dark;
      },
      set(l) {
        t.setTheme("dark", l), g(l), v(t.theme, t.dark ? "dark" : "light");
      }
    }), c = m({
      get() {
        return t.tab;
      },
      set(l) {
        t.$patch((e) => {
          e.tab = l, z.set({ key: "tab", data: l });
        });
      }
    }), _ = m({
      get() {
        return t.theme;
      },
      set(l) {
        t.setTheme("theme", l), v(t.theme, t.dark ? "dark" : "light");
      }
    });
    return (l, e) => {
      const y = E, p = h, b = S, k = w, V = C;
      return U(), j("div", M, [
        a(y, {
          name: "element Setting",
          onClick: e[0] || (e[0] = (s) => i.value = !0)
        }),
        a(V, {
          modelValue: i.value,
          "onUpdate:modelValue": e[4] || (e[4] = (s) => i.value = s),
          title: n(r)("layout.layoutSetting"),
          size: "300px"
        }, {
          default: f(() => [
            a(k, null, {
              default: f(() => [
                o("div", P, [
                  o("div", q, d(n(r)("layout.darkMode")), 1),
                  o("div", null, [
                    a(p, {
                      modelValue: u.value,
                      "onUpdate:modelValue": e[1] || (e[1] = (s) => u.value = s),
                      "active-value": !0,
                      "inactive-value": !1
                    }, null, 8, ["modelValue"])
                  ])
                ]),
                o("div", A, [
                  o("div", F, d(n(r)("layout.themeColor")), 1),
                  o("div", null, [
                    a(b, {
                      modelValue: _.value,
                      "onUpdate:modelValue": e[2] || (e[2] = (s) => _.value = s)
                    }, null, 8, ["modelValue"])
                  ])
                ]),
                o("div", G, [
                  o("div", H, d(n(r)("layout.tab")), 1),
                  o("div", null, [
                    a(p, {
                      modelValue: c.value,
                      "onUpdate:modelValue": e[3] || (e[3] = (s) => c.value = s),
                      "active-value": !0,
                      "inactive-value": !1
                    }, null, 8, ["modelValue"])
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
const ne = /* @__PURE__ */ I(J, [["__scopeId", "data-v-ddfc3622"]]);
export {
  ne as default
};
