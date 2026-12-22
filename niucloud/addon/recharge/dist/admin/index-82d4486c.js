import { ElAside as m } from "element-plus/es";
import { defineComponent as i, watch as p, openBlock as s, createBlock as a, withCtx as _, createVNode as n } from "vue";
import { useRoute as c } from "vue-router";
import d from "./side-f658b87a.js";
import { u } from "./system-d3ab3230.js";
import { _ as l } from "./_plugin-vue_export-helper-dad06003.js";
import "./menu-item.vue_vue_type_script_setup_true_lang-7f5c9662.js";
import "./index.vue_vue_type_script_setup_true_lang-5a5a43e9.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "./user-a8d64d09.js";
import "pinia";
import "/admin/assets/shared/core-shared.js";
import "./tabbar-70a66414.js";
import "/admin/assets/shared/core-shared.js";
import "./addon-loader-7d845d44.js";
import "/admin/assets/shared/core-shared.js";
import "./cloneDeep-547a7b8b.js";
import "./isArrayLike-62604998.js";
import "./index-55dd8168.js";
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
const G = /* @__PURE__ */ l(f, [["__scopeId", "data-v-d836187a"]]);
export {
  G as default
};
