import { ElAside as m } from "element-plus/es";
import { defineComponent as i, watch as p, openBlock as s, createBlock as _, withCtx as a, createVNode as n } from "vue";
import { useRoute as c } from "vue-router";
import d from "./side-38898a63.js";
import { u } from "./system-749914b1.js";
import { _ as f } from "./_plugin-vue_export-helper-dad06003.js";
import "./index.vue_vue_type_style_index_0_lang-ec4b5118.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/admin-lang.js";

import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "./user-eb49f9a6.js";
import "pinia";
import "/admin/assets/shared/core-shared.js";
import "./tabbar-71f571a2.js";
import "/admin/assets/shared/core-shared.js";
import "./addon-loader-7f4ebfbd.js";
import "./menu-item-9174b0e7.js";
import "./index-271a705a.js";
const l = /* @__PURE__ */ i({
  __name: "index",
  setup(x) {
    const o = u(), e = c();
    return p(e, () => {
      o.$patch((t) => {
        t.menuDrawer = !1;
      });
    }), (t, y) => {
      const r = m;
      return s(), _(r, { class: "h-screen layout-aside w-auto" }, {
        default: a(() => [
          n(d, { class: "hidden-xs-only" })
        ]),
        _: 1
      });
    };
  }
});
const J = /* @__PURE__ */ f(l, [["__scopeId", "data-v-0b768f9e"]]);
export {
  J as default
};
