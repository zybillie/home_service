import { ElAside as m } from "element-plus/es";
import { defineComponent as s, watch as i, openBlock as p, createBlock as a, withCtx as _, createVNode as n } from "vue";
import { useRoute as c } from "vue-router";
import d from "./side-1b3cd49d.js";
import { u } from "./system-a592d76c.js";
import { _ as l } from "./_plugin-vue_export-helper-dad06003.js";
import "./index.vue_vue_type_script_setup_true_lang-5a5a43e9.js";
import "/admin/assets/shared/core-shared.js";
import "./user-59ce33de.js";
import "pinia";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "./tabbar-2fd18b1b.js";
import "/admin/assets/shared/core-shared.js";
import "./addon-loader-31d45337.js";
import "./menu-item-12010d8f.js";
import "/admin/assets/shared/core-shared.js";
import "./index-5a4bd000.js";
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
