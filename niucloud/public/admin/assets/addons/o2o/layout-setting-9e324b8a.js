import { ElSwitch as V, ElColorPicker as b, ElScrollbar as S, ElDrawer as w } from "element-plus/es";
import { b as C } from "./index-db456756.js";
import { defineComponent as E, ref as D, computed as u, openBlock as T, createElementBlock as U, createVNode as r, unref as a, withCtx as c, createElementVNode as l, toDisplayString as _ } from "vue";
import { u as j } from "./system-749914b1.js";
import { b as B, a as N } from "./index-271a705a.js";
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
    const n = D(!1), e = j(), f = B(), v = N(f), m = u({
      get() {
        return e.dark;
      },
      set(s) {
        e.setTheme("dark", s), v(s), p(e.theme, e.dark ? "dark" : "light");
      }
    }), d = u({
      get() {
        return e.theme;
      },
      set(s) {
        e.setTheme("theme", s), p(e.theme, e.dark ? "dark" : "light");
      }
    });
    return (s, t) => {
      const g = C, x = V, k = b, y = S, h = w;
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
          default: c(() => [
            r(y, null, {
              default: c(() => [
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
