import { ElAside as m } from "element-plus/es";
import { defineComponent as i, watch as p, openBlock as s, createBlock as a, withCtx as _, createVNode as n } from "vue";
import { useRoute as c } from "vue-router";
import d from "./side-06d5d5c2.js";
import { u } from "./system-de3a04b7.js";
import { _ as l } from "./_plugin-vue_export-helper-dad06003.js";
import "./menu-item.vue_vue_type_script_setup_true_lang-7f5c9662.js";
import "./index.vue_vue_type_script_setup_true_lang-5a5a43e9.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "./user-bc2a69c4.js";
import "pinia";
import "/admin/assets/shared/core-shared.js";
import "./tabbar-f7972123.js";
import "/admin/assets/shared/core-shared.js";
import "./addon-loader-1314e70d.js";
import "/admin/assets/shared/core-shared.js";
import "./cloneDeep-506ebb89.js";
import "./index-e324f98a.js";
import "/admin/assets/shared/core-shared.js";
const f = /* @__PURE__ */ i({
  __name: "index",
  setup(x) {
    const o = u(), e = c();
    return p(e, () => {
      o.$patch((t) => {
        t.menuDrawer = !1;
      });
    }), (t, y) => {
      const r = m;
      return s(), a(r, { class: "layout-aside w-auto" }, {
        default: _(() => [
          n(d, { class: "hidden-xs-only" })
        ]),
        _: 1
      });
    };
  }
});
const F = /* @__PURE__ */ l(f, [["__scopeId", "data-v-d836187a"]]);
export {
  F as default
};
