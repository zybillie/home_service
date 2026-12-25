import { ElAside as m } from "element-plus/es";
import { defineComponent as s, watch as i, openBlock as p, createBlock as a, withCtx as _, createVNode as n } from "vue";
import { useRoute as c } from "vue-router";
import d from "./side-f35810a4.js";
import { u } from "./system-de3a04b7.js";
import { _ as l } from "./_plugin-vue_export-helper-dad06003.js";
import "./index.vue_vue_type_script_setup_true_lang-5a5a43e9.js";
import "/admin/assets/shared/core-shared.js";
import "./user-4c1b5e37.js";
import "pinia";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "./tabbar-f7972123.js";
import "/admin/assets/shared/core-shared.js";
import "./addon-loader-5dddf908.js";
import "./menu-item-1e464ddc.js";
import "/admin/assets/shared/core-shared.js";
import "./index-e324f98a.js";
import "/admin/assets/shared/core-shared.js";
const f = /* @__PURE__ */ s({
  __name: "index",
  setup(x) {
    const o = u(), e = c();
    return i(e, () => {
      o.$patch((t) => {
        t.menuDrawer = !1;
      });
    }), (t, y) => {
      const r = m;
      return p(), a(r, { class: "h-screen layout-aside w-auto" }, {
        default: _(() => [
          n(d, { class: "hidden-xs-only" })
        ]),
        _: 1
      });
    };
  }
});
const F = /* @__PURE__ */ l(f, [["__scopeId", "data-v-46908aed"]]);
export {
  F as default
};
