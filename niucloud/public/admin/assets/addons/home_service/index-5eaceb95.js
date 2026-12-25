import { ElAside as c, ElDrawer as u } from "element-plus/es";
import { defineComponent as _, computed as f, watch as w, openBlock as x, createElementBlock as h, Fragment as y, createVNode as t, normalizeClass as k, withCtx as m, unref as s } from "vue";
import { useRoute as v } from "vue-router";
import { u as D } from "./system-e8d93e22.js";
import i from "./side-668a7117.js";
import { _ as V } from "./_plugin-vue_export-helper-dad06003.js";
import "pinia";
import "/admin/assets/shared/core-shared.js";
import "./index-a8ef9e07.js";
import "/admin/assets/shared/core-shared.js";
import "./index.vue_vue_type_style_index_0_lang-18dc23a0.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/admin-lang.js";

import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "./user-28cbf7e7.js";
import "/admin/assets/shared/core-shared.js";
import "./tabbar-10263a45.js";
import "/admin/assets/shared/core-shared.js";
import "./addon-loader-69df6b64.js";
import "./menu-item-a490cf2f.js";
import "/admin/assets/shared/core-shared.js";
import "./cloneDeep-506ebb89.js";
const g = /* @__PURE__ */ _({
  __name: "index",
  setup(C) {
    const a = v(), e = D(), p = f(() => e.dark);
    return w(a, () => {
      e.$patch((o) => {
        o.menuDrawer = !1;
      });
    }), (o, r) => {
      const n = c, l = u;
      return x(), h(y, null, [
        t(n, {
          class: k(["layout-aside w-auto h-screen", { bright: !p.value }])
        }, {
          default: m(() => [
            t(i, { class: "hidden-xs-only" })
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
            t(i)
          ]),
          _: 1
        }, 8, ["modelValue"])
      ], 64);
    };
  }
});
const X = /* @__PURE__ */ V(g, [["__scopeId", "data-v-652fdfc6"]]);
export {
  X as default
};
