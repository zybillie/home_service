import { ElAside as c, ElDrawer as u } from "element-plus/es";
import { defineComponent as _, computed as f, watch as w, openBlock as x, createElementBlock as h, Fragment as y, createVNode as t, normalizeClass as k, withCtx as m, unref as s } from "vue";
import { useRoute as v } from "vue-router";
import { u as D } from "./system-d3ab3230.js";
import a from "./side-597201fe.js";
import { _ as V } from "./_plugin-vue_export-helper-dad06003.js";
import "pinia";
import "/admin/assets/shared/core-shared.js";
import "./index-55dd8168.js";
import "/admin/assets/shared/core-shared.js";
import "./index.vue_vue_type_script_setup_true_lang-5a5a43e9.js";
import "/admin/assets/shared/core-shared.js";
import "./user-a8d64d09.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "./tabbar-70a66414.js";
import "/admin/assets/shared/core-shared.js";
import "./addon-loader-7d845d44.js";
import "./menu-item-57452a0a.js";
import "/admin/assets/shared/core-shared.js";
import "./cloneDeep-547a7b8b.js";
import "./isArrayLike-62604998.js";
const g = /* @__PURE__ */ _({
  __name: "index",
  setup(C) {
    const i = v(), e = D(), n = f(() => e.dark);
    return w(i, () => {
      e.$patch((o) => {
        o.menuDrawer = !1;
      });
    }), (o, r) => {
      const p = c, l = u;
      return x(), h(y, null, [
        t(p, {
          class: k(["layout-aside w-auto h-screen", { bright: !n.value }])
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
const Q = /* @__PURE__ */ V(g, [["__scopeId", "data-v-652fdfc6"]]);
export {
  Q as default
};
