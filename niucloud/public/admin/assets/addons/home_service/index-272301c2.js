import { ElHeader as d, ElScrollbar as f, ElMain as v, ElContainer as x } from "element-plus/es";
import { defineComponent as h, resolveComponent as b, openBlock as t, createElementBlock as y, createVNode as o, withCtx as e, createElementVNode as C, unref as p, createBlock as r, KeepAlive as E, resolveDynamicComponent as k, createCommentVNode as w } from "vue";
import S from "./index-ec257485.js";
import g from "./index-dfbed2d9.js";
import { u as N } from "./app-5b9ee864.js";
import { u as A } from "./tabbar-10263a45.js";
import { _ as B } from "./_plugin-vue_export-helper-dad06003.js";
import "/admin/assets/shared/core-shared.js";
import "./layout-setting-53c0a352.js";
import "./index.vue_vue_type_style_index_0_lang-18dc23a0.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/admin-lang.js";

import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "./system-e8d93e22.js";
import "pinia";
import "./index-a8ef9e07.js";
import "./user-info-3e46e7c3.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "@element-plus/icons-vue";
import "vue-router";
import "./index.vue_vue_type_script_setup_true_lang-b8e9dfc9.js";
import "./index-677a7bbf.js";
import "/admin/assets/shared/core-shared.js";
import "./user-66eb5c19.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "./addon-loader-cc1d8a11.js";
import "/admin/assets/shared/core-shared.js";
import "./_commonjsHelpers-e7ea1525.js";
import "./side-1580e45b.js";
import "./menu-item.vue_vue_type_script_setup_true_lang-ded23303.js";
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
const Co = /* @__PURE__ */ B(T, [["__scopeId", "data-v-e49a6e37"]]);
export {
  Co as default
};
