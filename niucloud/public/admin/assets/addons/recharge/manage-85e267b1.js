import { ElTabPane as d, ElTabs as f, ElCard as b } from "element-plus/es";
import { defineComponent as x, openBlock as g, createElementBlock as v, createVNode as t, withCtx as o, createElementVNode as s, toDisplayString as y, unref as e, isRef as E } from "vue";
import { t as n } from "/admin/assets/shared/admin-lang.js";
import { useRoute as V } from "vue-router";
import h from "./list-b3c5f999.js";
import N from "./group-3dd018de.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";

import "./edit-site.vue_vue_type_script_setup_true_lang-ff8da5d9.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "./user-bc2a69c4.js";
import "pinia";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "./tabbar-f7972123.js";
import "./system-de3a04b7.js";
import "./index-e324f98a.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "./addon-loader-1314e70d.js";
import "./_plugin-vue_export-helper-dad06003.js";
const w = { class: "main-container" }, C = { class: "flex justify-between items-center" }, k = { class: "text-page-title" }, ot = /* @__PURE__ */ x({
  __name: "manage",
  setup(q) {
    const r = V(), p = r.meta.title, a = r.query.type || "list", l = r.query.id || "";
    return (B, m) => {
      const i = d, c = f, u = b;
      return g(), v("div", w, [
        t(u, {
          class: "box-card !border-none",
          shadow: "never"
        }, {
          default: o(() => [
            s("div", C, [
              s("span", k, y(e(p)), 1)
            ]),
            t(c, {
              modelValue: e(a),
              "onUpdate:modelValue": m[0] || (m[0] = (_) => E(a) ? a.value = _ : null),
              class: "mt-[20px]",
              "tab-position": "top"
            }, {
              default: o(() => [
                t(i, {
                  label: e(n)("站点列表"),
                  name: "list"
                }, {
                  default: o(() => [
                    t(h, { status: e(l) }, null, 8, ["status"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                t(i, {
                  label: e(n)("站点套餐"),
                  name: "group"
                }, {
                  default: o(() => [
                    t(N)
                  ]),
                  _: 1
                }, 8, ["label"])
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
  ot as default
};
