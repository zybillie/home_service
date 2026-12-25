import { ElAside as u, ElDrawer as _ } from "element-plus/es";
import { defineComponent as c, computed as f, watch as w, openBlock as x, createElementBlock as h, Fragment as y, createVNode as t, normalizeClass as k, withCtx as s, unref as a } from "vue";
import { useRoute as v } from "vue-router";
import m from "./side-c1850e4e.js";
import { u as D } from "./system-de3a04b7.js";
import { _ as V } from "./_plugin-vue_export-helper-dad06003.js";
import "./index.vue_vue_type_script_setup_true_lang-5a5a43e9.js";
import "/admin/assets/shared/core-shared.js";
import "./user-bc2a69c4.js";
import "pinia";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "./tabbar-f7972123.js";
import "/admin/assets/shared/core-shared.js";
import "./addon-loader-1314e70d.js";
import "./menu-item-c21983c6.js";
import "./index-e324f98a.js";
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
          default: s(() => [
            t(m, { class: "hidden-xs-only" })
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
          default: s(() => [
            t(m)
          ]),
          _: 1
        }, 8, ["modelValue"])
      ], 64);
    };
  }
});
const M = /* @__PURE__ */ V(g, [["__scopeId", "data-v-ed79ff6f"]]);
export {
  M as default
};
