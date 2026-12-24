import { ElSwitch as V, ElColorPicker as S, ElScrollbar as b, ElDrawer as w } from "element-plus/es";
import { _ as C } from "./index.vue_vue_type_script_setup_true_lang-5a5a43e9.js";
import { defineComponent as E, ref as D, computed as u, openBlock as T, createElementBlock as U, createVNode as n, unref as r, withCtx as _, createElementVNode as l, toDisplayString as c } from "vue";
import { u as j } from "./system-a592d76c.js";
import { a as B, u as N } from "./index-5a4bd000.js";
import { setThemeColor as p } from "/admin/assets/shared/core-shared.js";
import { t as i } from "/admin/assets/shared/admin-lang.js";
import { _ as $ } from "./_plugin-vue_export-helper-dad06003.js";
import "pinia";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
const z = { class: "flex" }, I = { class: "setting-item flex items-center justify-between mb-[10px]" }, M = { class: "title text-base text-tx-secondary" }, P = { class: "" }, q = { class: "setting-item flex items-center justify-between mb-[10px]" }, A = { class: "title text-base text-tx-secondary" }, F = { class: "" }, G = /* @__PURE__ */ E({
  __name: "layout-setting",
  setup(H) {
    const a = D(!1), e = j(), f = B(), v = N(f), m = u({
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
      const g = C, x = V, k = S, y = b, h = w;
      return T(), U("div", z, [
        n(g, {
          name: "element Setting",
          color: "#333",
          onClick: t[0] || (t[0] = (o) => a.value = !0)
        }),
        n(h, {
          modelValue: a.value,
          "onUpdate:modelValue": t[3] || (t[3] = (o) => a.value = o),
          title: r(i)("layout.layoutSetting"),
          size: "300px"
        }, {
          default: _(() => [
            n(y, null, {
              default: _(() => [
                l("div", I, [
                  l("div", M, c(r(i)("layout.darkMode")), 1),
                  l("div", P, [
                    n(x, {
                      modelValue: m.value,
                      "onUpdate:modelValue": t[1] || (t[1] = (o) => m.value = o),
                      "active-value": !0,
                      "inactive-value": !1
                    }, null, 8, ["modelValue"])
                  ])
                ]),
                l("div", q, [
                  l("div", A, c(r(i)("layout.themeColor")), 1),
                  l("div", F, [
                    n(k, {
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
const te = /* @__PURE__ */ $(G, [["__scopeId", "data-v-e063248d"]]);
export {
  te as default
};
