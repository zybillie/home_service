import { ElScrollbar as s, ElAside as _ } from "element-plus/es";
import { defineComponent as a, computed as n, watch as c, openBlock as l, createBlock as d, withCtx as e, createVNode as r } from "vue";
import { useRoute as u } from "vue-router";
import f from "./side-1844fda0.js";
import { u as x } from "./system-749914b1.js";
import { _ as y } from "./_plugin-vue_export-helper-dad06003.js";
import "./user-543c5fa6.js";
import "pinia";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "./tabbar-71f571a2.js";
import "/admin/assets/shared/core-shared.js";
import "./addon-loader-b89e3fad.js";
import "./menu-item-1a738193.js";
import "./index-a2cf87cf.js";
import "/admin/assets/shared/admin-lang.js";

import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "./index-271a705a.js";
const b = /* @__PURE__ */ a({
  __name: "index",
  setup(h) {
    const o = x();
    n(() => o.dark);
    const m = u();
    return c(m, () => {
      o.$patch((t) => {
        t.menuDrawer = !1;
      });
    }), (t, k) => {
      const p = s, i = _;
      return l(), d(i, { class: "layout-aside dark w-auto" }, {
        default: e(() => [
          r(p, null, {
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
const L = /* @__PURE__ */ y(b, [["__scopeId", "data-v-768315bb"]]);
export {
  L as default
};
