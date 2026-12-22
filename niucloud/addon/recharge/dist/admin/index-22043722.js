import { ElScrollbar as i, ElAside as _ } from "element-plus/es";
import { defineComponent as a, computed as n, watch as c, openBlock as l, createBlock as d, withCtx as e, createVNode as r } from "vue";
import { useRoute as u } from "vue-router";
import f from "./side-708403e6.js";
import { u as x } from "./system-d3ab3230.js";
import { _ as y } from "./_plugin-vue_export-helper-dad06003.js";
import "./user-a8d64d09.js";
import "pinia";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "./tabbar-70a66414.js";
import "/admin/assets/shared/core-shared.js";
import "./addon-loader-7d845d44.js";
import "./menu-item-27aa2229.js";
import "./index.vue_vue_type_script_setup_true_lang-5a5a43e9.js";
import "./index-55dd8168.js";
import "/admin/assets/shared/core-shared.js";
const b = /* @__PURE__ */ a({
  __name: "index",
  setup(h) {
    const o = x();
    n(() => o.dark);
    const s = u();
    return c(s, () => {
      o.$patch((t) => {
        t.menuDrawer = !1;
      });
    }), (t, k) => {
      const m = i, p = _;
      return l(), d(p, { class: "layout-aside dark w-auto" }, {
        default: e(() => [
          r(m, null, {
            default: e(() => [
              r(f, { class: "hidden-xs-only slide" })
            ]),
            _: 1
          })
        ]),
        _: 1
      });
    };
  }
});
const G = /* @__PURE__ */ y(b, [["__scopeId", "data-v-768315bb"]]);
export {
  G as default
};
