import { ElAside as l, ElDrawer as _ } from "element-plus/es";
import { defineComponent as u, computed as c, watch as f, openBlock as w, createElementBlock as x, Fragment as y, createVNode as t, withCtx as m, unref as i } from "vue";
import { useRoute as h } from "vue-router";
import p from "./side-ddb643db.js";
import { u as k } from "./system-749914b1.js";
import { _ as D } from "./_plugin-vue_export-helper-dad06003.js";
import "/admin/assets/shared/core-shared.js";
import "./user-5949b659.js";
import "pinia";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "./tabbar-71f571a2.js";
import "/admin/assets/shared/core-shared.js";
import "./addon-loader-3f544e6b.js";
import "./menu-item-be8bac40.js";
import "./index.vue_vue_type_style_index_0_lang-18dc23a0.js";
import "/admin/assets/shared/admin-lang.js";

import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "./index-271a705a.js";
const V = /* @__PURE__ */ u({
  __name: "index",
  setup(v) {
    const e = k();
    c(() => e.dark);
    const s = h();
    return f(s, () => {
      e.$patch((o) => {
        o.menuDrawer = !1;
      });
    }), (o, r) => {
      const a = l, n = _;
      return w(), x(y, null, [
        t(a, { class: "layout-aside dark w-auto" }, {
          default: m(() => [
            t(p, { class: "hidden-xs-only slide" })
          ]),
          _: 1
        }),
        t(n, {
          modelValue: i(e).menuDrawer,
          "onUpdate:modelValue": r[0] || (r[0] = (d) => i(e).menuDrawer = d),
          direction: "ltr",
          "with-header": !1,
          "custom-class": "aside-drawer",
          size: "210px"
        }, {
          default: m(() => [
            t(p)
          ]),
          _: 1
        }, 8, ["modelValue"])
      ], 64);
    };
  }
});
const Q = /* @__PURE__ */ D(V, [["__scopeId", "data-v-37104757"]]);
export {
  Q as default
};
