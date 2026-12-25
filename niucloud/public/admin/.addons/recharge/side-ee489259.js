import { ElMenu as S, ElScrollbar as v, ElMain as x, ElContainer as E } from "element-plus/es";
import { defineComponent as y, ref as I, computed as b, openBlock as l, createBlock as p, normalizeClass as k, unref as s, withCtx as n, createVNode as i, createElementBlock as w, Fragment as C, renderList as B, pushScopeId as M, popScopeId as N, createElementVNode as R } from "vue";
import { useRoute as T, useRouter as V } from "vue-router";
import { u as q } from "./system-de3a04b7.js";
import { u as z } from "./user-bc2a69c4.js";
import A from "./menu-item-d5ec0938.js";
import { _ as F } from "./_plugin-vue_export-helper-dad06003.js";
import "pinia";
import "/admin/assets/shared/core-shared.js";
import "./index-e324f98a.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "./tabbar-f7972123.js";
import "/admin/assets/shared/core-shared.js";
import "./addon-loader-1314e70d.js";
import "./index.vue_vue_type_script_setup_true_lang-5a5a43e9.js";
const L = (o) => (M("data-v-1936ac73"), o = o(), N(), o), U = /* @__PURE__ */ L(() => /* @__PURE__ */ R("div", { class: "h-[48px]" }, null, -1)), j = /* @__PURE__ */ y({
  __name: "side",
  setup(o) {
    I("@/app/assets/images/login_logo.png");
    const a = q(), r = z(), d = T();
    V(), r.siteInfo;
    const _ = b(() => String(d.name));
    return r.routers = r.routers.filter((e, f) => {
      if (e.name == "setting_manage")
        return e.children && e.children.forEach((t, u) => {
          t.meta.class = 1, t.children && t.children.forEach((c, m) => {
            c.meta.class = 2;
          });
        }), e.children;
    }), (e, f) => {
      const t = S, u = v, c = x, m = E;
      return l(), p(m, {
        class: k(["w-100", [{ "sidebar-dark-mode": s(a).sidebar == "twoType" }, { "sidebar-brightness-mode": s(a).sidebar == "oneType" }]])
      }, {
        default: n(() => [
          i(c, { class: "menu-wrap" }, {
            default: n(() => [
              i(u, null, {
                default: n(() => [
                  i(t, {
                    "default-active": _.value,
                    router: !0,
                    class: "aside-menu h-full",
                    "unique-opened": !0,
                    collapse: s(a).menuIsCollapse
                  }, {
                    default: n(() => [
                      (l(!0), w(C, null, B(s(r).routers[0].children, (h, g) => (l(), p(A, {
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
const se = /* @__PURE__ */ F(j, [["__scopeId", "data-v-1936ac73"]]);
export {
  se as default
};
