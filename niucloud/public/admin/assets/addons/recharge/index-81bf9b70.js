import { ElAside as u, ElDrawer as _ } from "element-plus/es";
import { defineComponent as c, computed as f, watch as w, openBlock as x, createElementBlock as h, Fragment as y, createVNode as t, normalizeClass as k, withCtx as a, unref as s } from "vue";
import { useRoute as v } from "vue-router";
import m from "./side-435fed38.js";
import { u as D } from "./system-d3ab3230.js";
import { _ as V } from "./_plugin-vue_export-helper-dad06003.js";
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
import "./menu-item-626694cb.js";
import "./index-55dd8168.js";
import "/admin/assets/shared/core-shared.js";
const g = /* @__PURE__ */ c({
  __name: "index",
  setup(C) {
    const e = D(), i = f(() => e.dark), n = v();
    return w(n, () => {
      e.$patch((o) => {
        o.menuDrawer = !1;
      });
    }), (o, r) => {
      const p = u, l = _;
      return x(), h(y, null, [
        t(p, {
          class: k(["h-screen layout-aside w-auto", { bright: !i.value }])
        }, {
          default: a(() => [
            t(m, { class: "hidden-xs-only" })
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
          default: a(() => [
            t(m)
          ]),
          _: 1
        }, 8, ["modelValue"])
      ], 64);
    };
  }
});
const M = /* @__PURE__ */ V(g, [["__scopeId", "data-v-f92d77ea"]]);
export {
  M as default
};
