import { ElScrollbar as i, ElAside as _ } from "element-plus/es";
import { defineComponent as a, computed as n, watch as c, openBlock as l, createBlock as d, withCtx as e, createVNode as r } from "vue";
import { useRoute as u } from "vue-router";
import f from "./side-d928296d.js";
import { u as x } from "./system-a592d76c.js";
import { _ as y } from "./_plugin-vue_export-helper-dad06003.js";
import "./user-66004fc0.js";
import "pinia";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "./tabbar-2fd18b1b.js";
import "/admin/assets/shared/core-shared.js";
import "./addon-loader-e6002783.js";
import "./menu-item-8698cbb5.js";
import "./index.vue_vue_type_script_setup_true_lang-5a5a43e9.js";
import "./index-5a4bd000.js";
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
