import { ElHeader as d, ElScrollbar as f, ElMain as v, ElContainer as x } from "element-plus/es";
import { defineComponent as h, resolveComponent as b, openBlock as e, createElementBlock as y, createVNode as o, withCtx as t, createElementVNode as C, unref as p, createBlock as r, KeepAlive as E, resolveDynamicComponent as k, createCommentVNode as w } from "vue";
import S from "./index-80607cb6.js";
import g from "./index-7451ffe6.js";
import { u as N } from "./app-5b9ee864.js";
import { u as A } from "./tabbar-f7972123.js";
import { _ as B } from "./_plugin-vue_export-helper-dad06003.js";
import "/admin/assets/shared/core-shared.js";
import "./layout-setting-52f5ff80.js";
import "./index.vue_vue_type_script_setup_true_lang-5a5a43e9.js";
import "./system-de3a04b7.js";
import "pinia";
import "/admin/assets/shared/core-shared.js";
import "./index-e324f98a.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/admin-lang.js";
import "./user-info-a8b127a4.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "@element-plus/icons-vue";
import "vue-router";

import "./index.vue_vue_type_script_setup_true_lang-c99f957c.js";
import "./index-86e9d9b0.js";
import "./index.vue_vue_type_style_index_0_lang-56926009.js";
import "./attachment-42108ec9.js";
import "./index.vue_vue_type_script_setup_true_lang-ae963a3b.js";
import "./index.vue_vue_type_script_setup_true_lang-5de6e358.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "./sortable.esm-fc069a97.js";
import "/admin/assets/shared/core-shared.js";
import "./user-673e734b.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "./addon-loader-5fcf6eb3.js";
import "/admin/assets/shared/core-shared.js";
import "./_commonjsHelpers-e7ea1525.js";
import "./side-49c065eb.js";
import "./menu-item.vue_vue_type_script_setup_true_lang-7f5c9662.js";
import "/admin/assets/shared/core-shared.js";
import "./cloneDeep-506ebb89.js";
const V = { class: "min-w-[1500px]" }, H = { class: "p-[10px]" }, T = /* @__PURE__ */ h({
  __name: "index",
  setup(D) {
    const m = N(), i = A();
    return (I, K) => {
      const n = d, a = b("router-view"), l = f, c = v, _ = x;
      return e(), y("div", V, [
        o(n, null, {
          default: t(() => [
            o(S)
          ]),
          _: 1
        }),
        o(_, null, {
          default: t(() => [
            o(g, { class: "h-[calc(100vh-60px)]" }),
            o(c, { class: "main-wrap h-[calc(100vh-60px)] p-0 bg-page relative" }, {
              default: t(() => [
                o(l, null, {
                  default: t(() => [
                    C("div", H, [
                      p(m).routeRefreshTag ? (e(), r(a, { key: 0 }, {
                        default: t(({ Component: s, route: u }) => [
                          (e(), r(E, {
                            include: p(i).tabNames
                          }, [
                            (e(), r(k(s), {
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
const go = /* @__PURE__ */ B(T, [["__scopeId", "data-v-e49a6e37"]]);
export {
  go as default
};
