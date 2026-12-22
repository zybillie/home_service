import { ElTabPane as f, ElTabs as h, ElCard as b } from "element-plus/es";
import { defineComponent as y, ref as v, openBlock as m, createElementBlock as l, createVNode as e, withCtx as o, createElementVNode as i, toDisplayString as x, unref as s, Fragment as g, renderList as E } from "vue";
import { t as V } from "/admin/assets/shared/admin-lang.js";
import k from "./attachment-1aa1cdee.js";
import { useRoute as w } from "vue-router";
import "./index.vue_vue_type_script_setup_true_lang-ae963a3b.js";
import "./index.vue_vue_type_script_setup_true_lang-5de6e358.js";

import "./index.vue_vue_type_script_setup_true_lang-5a5a43e9.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "./_plugin-vue_export-helper-dad06003.js";
const C = { class: "main-container attachment-container" }, N = { class: "flex justify-between items-center mb-[20px]" }, T = { class: "text-page-title" }, O = /* @__PURE__ */ y({
  __name: "attachment",
  setup(B) {
    const c = w().meta.title, n = ["image", "video", "icon"], a = v(n[0]);
    return (D, r) => {
      const p = f, _ = h, d = b;
      return m(), l("div", C, [
        e(d, {
          class: "box-card !border-none full-container",
          shadow: "never"
        }, {
          default: o(() => [
            i("div", N, [
              i("span", T, x(s(c)), 1)
            ]),
            e(_, {
              modelValue: a.value,
              "onUpdate:modelValue": r[0] || (r[0] = (t) => a.value = t),
              "tab-position": "top"
            }, {
              default: o(() => [
                (m(), l(g, null, E(n, (t, u) => e(p, {
                  label: s(V)(t),
                  name: t,
                  key: u
                }, {
                  default: o(() => [
                    e(k, {
                      scene: "attachment",
                      type: t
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
  O as default
};
