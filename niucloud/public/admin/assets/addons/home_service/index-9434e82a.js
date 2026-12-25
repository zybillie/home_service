import { ElAside as m } from "element-plus/es";
import { defineComponent as i, watch as p, openBlock as s, createBlock as a, withCtx as _, createVNode as n } from "vue";
import { useRoute as c } from "vue-router";
import d from "./side-c4eff0e1.js";
import { u } from "./system-e8d93e22.js";
import { _ as l } from "./_plugin-vue_export-helper-dad06003.js";
import "./index.vue_vue_type_style_index_0_lang-18dc23a0.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/admin-lang.js";

import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "./user-66eb5c19.js";
import "pinia";
import "/admin/assets/shared/core-shared.js";
import "./tabbar-10263a45.js";
import "/admin/assets/shared/core-shared.js";
import "./addon-loader-cc1d8a11.js";
import "./menu-item-2b5f9a48.js";
import "/admin/assets/shared/core-shared.js";
import "./index-a8ef9e07.js";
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
      return s(), a(r, { class: "h-screen layout-aside w-auto" }, {
        default: _(() => [
          n(d, { class: "hidden-xs-only" })
        ]),
        _: 1
      });
    };
  }
});
const K = /* @__PURE__ */ l(f, [["__scopeId", "data-v-46908aed"]]);
export {
  K as default
};
