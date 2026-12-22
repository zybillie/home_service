import { ElAside as s } from "element-plus/es";
import { defineComponent as m, watch as i, openBlock as p, createBlock as _, withCtx as a, createVNode as n } from "vue";
import { useRoute as c } from "vue-router";
import d from "./side-5b81c736.js";
import { u } from "./system-d3ab3230.js";
import { _ as f } from "./_plugin-vue_export-helper-dad06003.js";
import "./index.vue_vue_type_script_setup_true_lang-5a5a43e9.js";
import "/admin/assets/shared/core-shared.js";
import "./user-a8d64d09.js";
import "pinia";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "./tabbar-70a66414.js";
import "/admin/assets/shared/core-shared.js";
import "./addon-loader-7d845d44.js";
import "./menu-item-9174b0e7.js";
import "./index-55dd8168.js";
import "/admin/assets/shared/core-shared.js";
const l = /* @__PURE__ */ m({
  __name: "index",
  setup(x) {
    const o = u(), e = c();
    return i(e, () => {
      o.$patch((t) => {
        t.menuDrawer = !1;
      });
    }), (t, y) => {
      const r = s;
      return p(), _(r, { class: "h-screen layout-aside w-auto" }, {
        default: a(() => [
          n(d, { class: "hidden-xs-only" })
        ]),
        _: 1
      });
    };
  }
});
const z = /* @__PURE__ */ f(l, [["__scopeId", "data-v-0b768f9e"]]);
export {
  z as default
};
