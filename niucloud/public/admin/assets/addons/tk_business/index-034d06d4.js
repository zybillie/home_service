import { ElAside as l, ElDrawer as _ } from "element-plus/es";
import { defineComponent as u, computed as c, watch as f, openBlock as w, createElementBlock as x, Fragment as y, createVNode as t, withCtx as m, unref as s } from "vue";
import { useRoute as h } from "vue-router";
import a from "./side-be814e17.js";
import { u as k } from "./system-a592d76c.js";
import { _ as D } from "./_plugin-vue_export-helper-dad06003.js";
import "/admin/assets/shared/core-shared.js";
import "./user-fcc1c0b5.js";
import "pinia";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "./tabbar-2fd18b1b.js";
import "/admin/assets/shared/core-shared.js";
import "./addon-loader-81fcfa6d.js";
import "./menu-item-6636aec6.js";
import "./index.vue_vue_type_script_setup_true_lang-5a5a43e9.js";
import "/admin/assets/shared/core-shared.js";
import "./index-5a4bd000.js";
import "/admin/assets/shared/core-shared.js";
const V = /* @__PURE__ */ u({
  __name: "index",
  setup(v) {
    const e = k();
    c(() => e.dark);
    const i = h();
    return f(i, () => {
      e.$patch((o) => {
        o.menuDrawer = !1;
      });
    }), (o, r) => {
      const p = l, n = _;
      return w(), x(y, null, [
        t(p, { class: "layout-aside dark w-auto" }, {
          default: m(() => [
            t(a, { class: "hidden-xs-only slide" })
          ]),
          _: 1
        }),
        t(n, {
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
const L = /* @__PURE__ */ D(V, [["__scopeId", "data-v-37104757"]]);
export {
  L as default
};
