import { ElSwitch as V, ElColorPicker as S, ElScrollbar as b, ElDrawer as w } from "element-plus/es";
import { _ as C } from "./index.vue_vue_type_script_setup_true_lang-5a5a43e9.js";
import { defineComponent as E, ref as D, computed as d, openBlock as T, createElementBlock as U, createVNode as n, unref as a, withCtx as c, createElementVNode as l, toDisplayString as _ } from "vue";
import { u as j } from "./system-de3a04b7.js";
import { a as B, u as N } from "./index-e324f98a.js";
import { setThemeColor as p } from "/admin/assets/shared/core-shared.js";
import { t as i } from "/admin/assets/shared/admin-lang.js";
import { _ as $ } from "./_plugin-vue_export-helper-dad06003.js";
import "pinia";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
const z = { class: "flex" }, I = { class: "setting-item flex items-center justify-between mb-[10px]" }, M = { class: "title text-base text-tx-secondary" }, P = { class: "setting-item flex items-center justify-between mb-[10px]" }, q = { class: "title text-base text-tx-secondary" }, A = /* @__PURE__ */ E({
  __name: "layout-setting",
  setup(F) {
    const r = D(!1), e = j(), f = B(), v = N(f), m = d({
      get() {
        return e.dark;
      },
      set(s) {
        e.setTheme("dark", s), v(s), p(e.theme, e.dark ? "dark" : "light");
      }
    }), u = d({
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
          onClick: t[0] || (t[0] = (o) => r.value = !0)
        }),
        n(h, {
          modelValue: r.value,
          "onUpdate:modelValue": t[3] || (t[3] = (o) => r.value = o),
          title: a(i)("layout.layoutSetting"),
          size: "300px"
        }, {
          default: c(() => [
            n(y, null, {
              default: c(() => [
                l("div", I, [
                  l("div", M, _(a(i)("layout.darkMode")), 1),
                  l("div", null, [
                    n(x, {
                      modelValue: m.value,
                      "onUpdate:modelValue": t[1] || (t[1] = (o) => m.value = o),
                      "active-value": !0,
                      "inactive-value": !1
                    }, null, 8, ["modelValue"])
                  ])
                ]),
                l("div", P, [
                  l("div", q, _(a(i)("layout.themeColor")), 1),
                  l("div", null, [
                    n(k, {
                      modelValue: u.value,
                      "onUpdate:modelValue": t[2] || (t[2] = (o) => u.value = o)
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
const Z = /* @__PURE__ */ $(A, [["__scopeId", "data-v-9016dc7f"]]);
export {
  Z as default
};
