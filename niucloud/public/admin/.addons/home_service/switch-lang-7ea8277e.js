import { ElDropdownItem as _, ElDropdownMenu as f, ElDropdown as u } from "element-plus/es";
import { a as g } from "./index.vue_vue_type_style_index_0_lang-18dc23a0.js";
import { defineComponent as w, openBlock as h, createBlock as b, withCtx as o, createVNode as e, unref as m, createTextVNode as p } from "vue";
import { u as x } from "./system-749914b1.js";
import { language as y } from "/admin/assets/shared/admin-lang.js";
import { useRoute as E } from "vue-router";
import { storage as k } from "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";

import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "./_plugin-vue_export-helper-dad06003.js";
import "pinia";
import "./index-271a705a.js";
const A = /* @__PURE__ */ w({
  __name: "switch-lang",
  setup(C) {
    const c = E(), t = x(), d = (n) => {
      t.$patch((a) => {
        a.lang = n, k.set({ key: "lang", data: n });
      }), y.loadLocaleMessages(c.path, t.lang), location.reload();
    };
    return (n, a) => {
      const i = g, r = _, s = f, l = u;
      return h(), b(l, {
        onCommand: d,
        tabindex: 1
      }, {
        dropdown: o(() => [
          e(s, null, {
            default: o(() => [
              e(r, {
                command: "zh-cn",
                disabled: m(t).lang == "zh-cn"
              }, {
                default: o(() => [
                  p("简体中文")
                ]),
                _: 1
              }, 8, ["disabled"]),
              e(r, {
                command: "en",
                disabled: m(t).lang == "en"
              }, {
                default: o(() => [
                  p("English")
                ]),
                _: 1
              }, 8, ["disabled"])
            ]),
            _: 1
          })
        ]),
        default: o(() => [
          e(i, { name: "iconfont-iconfanyi" })
        ]),
        _: 1
      });
    };
  }
});
export {
  A as default
};
