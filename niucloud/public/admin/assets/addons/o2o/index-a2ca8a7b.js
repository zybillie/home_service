import { ElAside as u, ElDrawer as _ } from "element-plus/es";
import { defineComponent as c, computed as f, watch as w, openBlock as x, createElementBlock as h, Fragment as y, createVNode as t, normalizeClass as k, withCtx as m, unref as a } from "vue";
import { useRoute as v } from "vue-router";
import s from "./side-66bb8bcd.js";
import { u as D } from "./system-749914b1.js";
import { _ as V } from "./_plugin-vue_export-helper-dad06003.js";
import "./index-db456756.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/admin-lang.js";

import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "./user-7cbbee8f.js";
import "pinia";
import "/admin/assets/shared/core-shared.js";
import "./tabbar-71f571a2.js";
import "/admin/assets/shared/core-shared.js";
import "./addon-loader-5bd2cea8.js";
import "./menu-item-626694cb.js";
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
            t(s, { class: "hidden-xs-only" })
          ]),
          _: 1
        }, 8, ["class"]),
        t(l, {
          modelValue: a(e).menuDrawer,
          "onUpdate:modelValue": r[0] || (r[0] = (d) => a(e).menuDrawer = d),
          direction: "ltr",
          "with-header": !1,
          "custom-class": "aside-drawer",
          size: "210px"
        }, {
          default: m(() => [
            t(s)
          ]),
          _: 1
        }, 8, ["modelValue"])
      ], 64);
    };
  }
});
const T = /* @__PURE__ */ V(g, [["__scopeId", "data-v-f92d77ea"]]);
export {
  T as default
};
