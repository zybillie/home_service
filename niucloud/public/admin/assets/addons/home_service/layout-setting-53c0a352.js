import { ElSwitch as V, ElColorPicker as S, ElScrollbar as b, ElDrawer as w } from "element-plus/es";
import { a as C } from "./index.vue_vue_type_style_index_0_lang-18dc23a0.js";
import { defineComponent as E, ref as D, computed as c, openBlock as T, createElementBlock as U, createVNode as r, unref as a, withCtx as u, createElementVNode as l, toDisplayString as _ } from "vue";
import { u as j } from "./system-e8d93e22.js";
import { c as B, b as N } from "./index-a8ef9e07.js";
import { setThemeColor as p } from "/admin/assets/shared/core-shared.js";
import { t as i } from "/admin/assets/shared/admin-lang.js";
import { _ as $ } from "./_plugin-vue_export-helper-dad06003.js";

import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "pinia";
const z = { class: "flex" }, I = { class: "setting-item flex items-center justify-between mb-[10px]" }, M = { class: "title text-base text-tx-secondary" }, P = { class: "" }, q = { class: "setting-item flex items-center justify-between mb-[10px]" }, A = { class: "title text-base text-tx-secondary" }, F = { class: "" }, G = /* @__PURE__ */ E({
  __name: "layout-setting",
  setup(H) {
    const n = D(!1), e = j(), f = B(), v = N(f), m = c({
      get() {
        return e.dark;
      },
      set(s) {
        e.setTheme("dark", s), v(s), p(e.theme, e.dark ? "dark" : "light");
      }
    }), d = c({
      get() {
        return e.theme;
      },
      set(s) {
        e.setTheme("theme", s), p(e.theme, e.dark ? "dark" : "light");
      }
    });
    return (s, t) => {
      const g = C, x = V, k = S, y = b, h = w;
      return T(), U("div", z, [
        r(g, {
          name: "element Setting",
          color: "#333",
          onClick: t[0] || (t[0] = (o) => n.value = !0)
        }),
        r(h, {
          modelValue: n.value,
          "onUpdate:modelValue": t[3] || (t[3] = (o) => n.value = o),
          title: a(i)("layout.layoutSetting"),
          size: "300px"
        }, {
          default: u(() => [
            r(y, null, {
              default: u(() => [
                l("div", I, [
                  l("div", M, _(a(i)("layout.darkMode")), 1),
                  l("div", P, [
                    r(x, {
                      modelValue: m.value,
                      "onUpdate:modelValue": t[1] || (t[1] = (o) => m.value = o),
                      "active-value": !0,
                      "inactive-value": !1
                    }, null, 8, ["modelValue"])
                  ])
                ]),
                l("div", q, [
                  l("div", A, _(a(i)("layout.themeColor")), 1),
                  l("div", F, [
                    r(k, {
                      modelValue: d.value,
                      "onUpdate:modelValue": t[2] || (t[2] = (o) => d.value = o)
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
const se = /* @__PURE__ */ $(G, [["__scopeId", "data-v-e063248d"]]);
export {
  se as default
};
