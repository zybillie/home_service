import { ElTabPane as f, ElTabs as h, ElCard as b } from "element-plus/es";
import { defineComponent as y, ref as v, openBlock as m, createElementBlock as l, createVNode as t, withCtx as o, createElementVNode as s, toDisplayString as x, unref as c, Fragment as g, renderList as E } from "vue";
import { t as V } from "/admin/assets/shared/admin-lang.js";
import { c as k } from "./index.vue_vue_type_style_index_0_lang-ec4b5118.js";
import { useRoute as w } from "vue-router";
import "/admin/assets/shared/core-shared.js";

import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "./_plugin-vue_export-helper-dad06003.js";
const C = { class: "main-container attachment-container" }, N = { class: "flex justify-between items-center mb-[20px]" }, T = { class: "text-page-title" }, J = /* @__PURE__ */ y({
  __name: "attachment",
  setup(B) {
    const i = w().meta.title, n = ["image", "video", "icon"], a = v(n[0]);
    return (D, r) => {
      const p = f, _ = h, d = b;
      return m(), l("div", C, [
        t(d, {
          class: "box-card !border-none full-container",
          shadow: "never"
        }, {
          default: o(() => [
            s("div", N, [
              s("span", T, x(c(i)), 1)
            ]),
            t(_, {
              modelValue: a.value,
              "onUpdate:modelValue": r[0] || (r[0] = (e) => a.value = e),
              "tab-position": "top"
            }, {
              default: o(() => [
                (m(), l(g, null, E(n, (e, u) => t(p, {
                  label: c(V)(e),
                  name: e,
                  key: u
                }, {
                  default: o(() => [
                    t(k, {
                      scene: "attachment",
                      type: e
                    }, null, 8, ["type"])
                  ]),
                  _: 2
                }, 1032, ["label", "name"])), 64))
              ]),
              _: 1
            }, 8, ["modelValue"])
          ]),
          _: 1
        })
      ]);
    };
  }
});
export {
  J as default
};
