import { ElHeader as f, ElScrollbar as b, ElMain as h, ElContainer as y } from "element-plus/es";
import { defineComponent as S, computed as v, resolveComponent as x, openBlock as e, createElementBlock as k, createVNode as o, withCtx as t, createElementVNode as C, unref as m, createBlock as r, KeepAlive as E, resolveDynamicComponent as w, createCommentVNode as N } from "vue";
import g from "./index-331b87d4.js";
import A from "./index-4bbee6da.js";
import B from "./tabs-1aa5c6b5.js";
import { u as T } from "./app-5b9ee864.js";
import { u as V } from "./tabbar-71f571a2.js";
import { u as H } from "./system-749914b1.js";
import "./index-db456756.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/admin-lang.js";

import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "./_plugin-vue_export-helper-dad06003.js";
import "./layout-setting-70d03935.js";
import "./index-271a705a.js";
import "pinia";
import "./user-info-c5881956.js";
import "/admin/assets/shared/core-shared.js";
import "@element-plus/icons-vue";
import "vue-router";
import "./user-7cbbee8f.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "./addon-loader-5bd2cea8.js";
import "/admin/assets/shared/core-shared.js";
import "./index.vue_vue_type_script_setup_true_lang-aafc8f31.js";
import "./_commonjsHelpers-e7ea1525.js";
import "./side-59457bb9.js";
import "/admin/assets/shared/core-shared.js";
import "./menu-item-4a2799f2.js";
import "/admin/assets/shared/core-shared.js";
const D = { class: "flex w-full h-screen" }, K = { class: "p-[15px]" }, vo = /* @__PURE__ */ S({
  __name: "index",
  setup(M) {
    const p = T(), i = V(), n = H();
    return v(() => n.dark), (P, R) => {
      const a = f, l = x("router-view"), c = b, s = h, u = y;
      return e(), k("div", D, [
        o(A),
        o(u, null, {
          default: t(() => [
            o(a, null, {
              default: t(() => [
                o(g)
              ]),
              _: 1
            }),
            o(B),
            o(s, { class: "h-full p-0 bg-page" }, {
              default: t(() => [
                o(c, null, {
                  default: t(() => [
                    C("div", K, [
                      m(p).routeRefreshTag ? (e(), r(l, { key: 0 }, {
                        default: t(({ Component: _, route: d }) => [
                          (e(), r(E, {
                            include: m(i).tabNames,
                            max: 15
                          }, [
                            (e(), r(w(_), {
                              key: d.fullPath
                            }))
                          ], 1032, ["include"]))
                        ]),
                        _: 1
                      })) : N("", !0)
                    ])
                  ]),
                  _: 1
                })
              ]),
              _: 1
            })
          ]),
          _: 1
        })
      ]);
    };
  }
});
export {
  vo as default
};
