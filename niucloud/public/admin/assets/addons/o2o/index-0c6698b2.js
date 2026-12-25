import { ElHeader as d, ElScrollbar as f, ElMain as v, ElContainer as x } from "element-plus/es";
import { defineComponent as h, resolveComponent as b, openBlock as t, createElementBlock as y, createVNode as o, withCtx as e, createElementVNode as C, unref as p, createBlock as r, KeepAlive as E, resolveDynamicComponent as k, createCommentVNode as w } from "vue";
import S from "./index-9c302c3e.js";
import g from "./index-a646bb94.js";
import { u as N } from "./app-5b9ee864.js";
import { u as A } from "./tabbar-71f571a2.js";
import { _ as B } from "./_plugin-vue_export-helper-dad06003.js";
import "/admin/assets/shared/core-shared.js";
import "./layout-setting-4c2df375.js";
import "./index-a2cf87cf.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/admin-lang.js";

import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "./system-749914b1.js";
import "pinia";
import "./index-271a705a.js";
import "./user-info-8bca8380.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "@element-plus/icons-vue";
import "vue-router";
import "./index.vue_vue_type_script_setup_true_lang-9eb1f5cf.js";
import "/admin/assets/shared/core-shared.js";
import "./user-76275b84.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "./addon-loader-0c30fef6.js";
import "/admin/assets/shared/core-shared.js";
import "./_commonjsHelpers-e7ea1525.js";
import "./side-1505ff17.js";
import "./menu-item.vue_vue_type_script_setup_true_lang-2c70b2ee.js";
import "/admin/assets/shared/core-shared.js";
import "./cloneDeep-506ebb89.js";
const V = { class: "min-w-[1500px]" }, H = { class: "p-[10px]" }, T = /* @__PURE__ */ h({
  __name: "index",
  setup(D) {
    const m = N(), i = A();
    return (I, K) => {
      const n = d, a = b("router-view"), l = f, c = v, _ = x;
      return t(), y("div", V, [
        o(n, null, {
          default: e(() => [
            o(S)
          ]),
          _: 1
        }),
        o(_, null, {
          default: e(() => [
            o(g, { class: "h-[calc(100vh-60px)]" }),
            o(c, { class: "main-wrap h-[calc(100vh-60px)] p-0 bg-page relative" }, {
              default: e(() => [
                o(l, null, {
                  default: e(() => [
                    C("div", H, [
                      p(m).routeRefreshTag ? (t(), r(a, { key: 0 }, {
                        default: e(({ Component: s, route: u }) => [
                          (t(), r(E, {
                            include: p(i).tabNames
                          }, [
                            (t(), r(k(s), {
                              key: u.fullPath
                            }))
                          ], 1032, ["include"]))
                        ]),
                        _: 1
                      })) : w("", !0)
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
const yo = /* @__PURE__ */ B(T, [["__scopeId", "data-v-e49a6e37"]]);
export {
  yo as default
};
