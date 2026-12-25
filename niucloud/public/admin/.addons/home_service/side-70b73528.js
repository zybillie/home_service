import { ElMenu as S, ElScrollbar as v, ElMain as x, ElContainer as E } from "element-plus/es";
import { defineComponent as y, ref as I, computed as b, openBlock as i, createBlock as u, normalizeClass as k, unref as s, withCtx as n, createVNode as c, createElementBlock as w, Fragment as C, renderList as B, pushScopeId as M, popScopeId as N, createElementVNode as R } from "vue";
import { useRoute as T, useRouter as V } from "vue-router";
import { u as q } from "./system-e8d93e22.js";
import { u as z } from "./user-66eb5c19.js";
import A from "./menu-item-e672ee77.js";
import { _ as F } from "./_plugin-vue_export-helper-dad06003.js";
import "pinia";
import "/admin/assets/shared/core-shared.js";
import "./index-a8ef9e07.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "./tabbar-10263a45.js";
import "/admin/assets/shared/core-shared.js";
import "./addon-loader-cc1d8a11.js";
import "./index.vue_vue_type_style_index_0_lang-18dc23a0.js";
import "/admin/assets/shared/admin-lang.js";

import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
const L = (o) => (M("data-v-4e131e14"), o = o(), N(), o), U = /* @__PURE__ */ L(() => /* @__PURE__ */ R("div", { class: "h-[48px]" }, null, -1)), j = /* @__PURE__ */ y({
  __name: "side",
  setup(o) {
    I("@/app/assets/images/login_logo.png");
    const a = q(), r = z(), d = T();
    V(), r.siteInfo;
    const _ = b(() => String(d.name));
    return r.routers = r.routers.filter((e, f) => {
      if (e.name == "setting_manage")
        return e.children && e.children.forEach((t, m) => {
          t.meta.class = 1, t.children && t.children.forEach((l, p) => {
            l.meta.class = 2;
          });
        }), e.children;
    }), (e, f) => {
      const t = S, m = v, l = x, p = E;
      return i(), u(p, {
        class: k(["w-100", [{ "sidebar-dark-mode": s(a).sidebar == "twoType" }, { "sidebar-brightness-mode": s(a).sidebar == "oneType" }]])
      }, {
        default: n(() => [
          c(l, { class: "menu-wrap" }, {
            default: n(() => [
              c(m, null, {
                default: n(() => [
                  c(t, {
                    "default-active": _.value,
                    router: !0,
                    class: "aside-menu h-full",
                    "unique-opened": !0,
                    collapse: s(a).menuIsCollapse
                  }, {
                    default: n(() => [
                      (i(!0), w(C, null, B(s(r).routers[0].children, (h, g) => (i(), u(A, {
                        routes: h,
                        key: g
                      }, null, 8, ["routes"]))), 128))
                    ]),
                    _: 1
                  }, 8, ["default-active", "collapse"]),
                  U
                ]),
                _: 1
              })
            ]),
            _: 1
          })
        ]),
        _: 1
      }, 8, ["class"]);
    };
  }
});
const ie = /* @__PURE__ */ F(j, [["__scopeId", "data-v-4e131e14"]]);
export {
  ie as default
};
