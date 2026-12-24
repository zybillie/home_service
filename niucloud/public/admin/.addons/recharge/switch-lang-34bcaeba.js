import { ElDropdownItem as _, ElDropdownMenu as f, ElDropdown as u } from "element-plus/es";
import { _ as g } from "./index.vue_vue_type_script_setup_true_lang-5a5a43e9.js";
import { defineComponent as w, openBlock as h, createBlock as b, withCtx as o, createVNode as n, unref as m, createTextVNode as c } from "vue";
import { u as x } from "./system-de3a04b7.js";
import { language as y } from "/admin/assets/shared/admin-lang.js";
import { useRoute as E } from "vue-router";
import { storage as k } from "/admin/assets/shared/core-shared.js";
import "pinia";
import "./index-e324f98a.js";
import "/admin/assets/shared/core-shared.js";
const R = /* @__PURE__ */ w({
  __name: "switch-lang",
  setup(C) {
    const d = E(), e = x(), s = (t) => {
      e.$patch((a) => {
        a.lang = t, k.set({ key: "lang", data: t });
      }), y.loadLocaleMessages(d.path, e.lang), location.reload();
    };
    return (t, a) => {
      const l = g, r = _, p = f, i = u;
      return h(), b(i, {
        onCommand: s,
        tabindex: 1
      }, {
        dropdown: o(() => [
          n(p, null, {
            default: o(() => [
              n(r, {
                command: "zh-cn",
                disabled: m(e).lang == "zh-cn"
              }, {
                default: o(() => [
                  c("简体中文")
                ]),
                _: 1
              }, 8, ["disabled"]),
              n(r, {
                command: "en",
                disabled: m(e).lang == "en"
              }, {
                default: o(() => [
                  c("English")
                ]),
                _: 1
              }, 8, ["disabled"])
            ]),
            _: 1
          })
        ]),
        default: o(() => [
          n(l, { name: "iconfont-iconfanyi" })
        ]),
        _: 1
      });
    };
  }
});
export {
  R as default
};
