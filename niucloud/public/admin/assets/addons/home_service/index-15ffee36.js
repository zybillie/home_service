import { ElAside as u, ElDrawer as _ } from "element-plus/es";
import { defineComponent as c, computed as f, watch as w, openBlock as x, createElementBlock as h, Fragment as y, createVNode as t, normalizeClass as b, withCtx as a, unref as m } from "vue";
import { useRoute as k } from "vue-router";
import s from "./side-d9a90263.js";
import { u as v } from "./system-749914b1.js";
import { _ as D } from "./_plugin-vue_export-helper-dad06003.js";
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
import "./menu-item-53ca6b2a.js";
import "./index-271a705a.js";
const V = /* @__PURE__ */ c({
  __name: "index",
  setup(g) {
    const e = v(), i = f(() => e.dark), p = k();
    return w(p, () => {
      e.$patch((o) => {
        o.menuDrawer = !1;
      });
    }), (o, r) => {
      const n = u, l = _;
      return x(), h(y, null, [
        t(n, {
          class: b(["h-screen layout-aside w-auto", { bright: !i.value }])
        }, {
          default: a(() => [
            t(s, { class: "hidden-xs-only" })
          ]),
          _: 1
        }, 8, ["class"]),
        t(l, {
          modelValue: m(e).menuDrawer,
          "onUpdate:modelValue": r[0] || (r[0] = (d) => m(e).menuDrawer = d),
          direction: "ltr",
          "with-header": !1,
          "custom-class": "aside-drawer",
          size: "210px"
        }, {
          default: a(() => [
            t(s)
          ]),
          _: 1
        }, 8, ["modelValue"])
      ], 64);
    };
  }
});
const T = /* @__PURE__ */ D(V, [["__scopeId", "data-v-b421b4aa"]]);
export {
  T as default
};
