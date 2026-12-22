import { ElAside as u, ElDrawer as _ } from "element-plus/es";
import { defineComponent as c, computed as f, watch as w, openBlock as x, createElementBlock as h, Fragment as y, createVNode as t, normalizeClass as k, withCtx as m, unref as s } from "vue";
import { useRoute as v } from "vue-router";
import a from "./side-9bc096d2.js";
import { u as D } from "./system-749914b1.js";
import { _ as V } from "./_plugin-vue_export-helper-dad06003.js";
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
import "./menu-item-37a517cf.js";
import "./index-271a705a.js";
const g = /* @__PURE__ */ c({
  __name: "index",
  setup(C) {
    const e = D(), i = f(() => e.dark), p = v();
    return w(p, () => {
      e.$patch((o) => {
        o.menuDrawer = !1;
      });
    }), (o, r) => {
      const n = u, l = _;
      return x(), h(y, null, [
        t(n, {
          class: k(["h-screen layout-aside w-auto", { bright: !i.value }])
        }, {
          default: m(() => [
            t(a, { class: "hidden-xs-only" })
          ]),
          _: 1
        }, 8, ["class"]),
        t(l, {
          modelValue: s(e).menuDrawer,
          "onUpdate:modelValue": r[0] || (r[0] = (d) => s(e).menuDrawer = d),
          direction: "ltr",
          "with-header": !1,
          "custom-class": "aside-drawer",
          size: "210px"
        }, {
          default: m(() => [
            t(a)
          ]),
          _: 1
        }, 8, ["modelValue"])
      ], 64);
    };
  }
});
const T = /* @__PURE__ */ V(g, [["__scopeId", "data-v-ed79ff6f"]]);
export {
  T as default
};
