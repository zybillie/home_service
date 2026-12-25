import { ElHeader as f, ElScrollbar as h, ElMain as b, ElContainer as y } from "element-plus/es";
import { defineComponent as S, computed as v, resolveComponent as C, openBlock as e, createElementBlock as k, createVNode as o, withCtx as t, normalizeClass as w, createElementVNode as x, unref as p, createBlock as r, KeepAlive as E, resolveDynamicComponent as N, createCommentVNode as g } from "vue";
import A from "./index-85d891e8.js";
import B from "./index-8c48264b.js";
import { u as V } from "./app-5b9ee864.js";
import { u as H } from "./tabbar-10263a45.js";
import { u as T } from "./system-e8d93e22.js";
import "./index.vue_vue_type_style_index_0_lang-18dc23a0.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/admin-lang.js";

import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "./_plugin-vue_export-helper-dad06003.js";
import "./layout-setting-97f9f4f8.js";
import "./index-a8ef9e07.js";
import "pinia";
import "./user-info-0d635fb4.js";
import "@element-plus/icons-vue";
import "vue-router";
import "./user-28cbf7e7.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "./addon-loader-69df6b64.js";
import "/admin/assets/shared/core-shared.js";
import "./index.vue_vue_type_script_setup_true_lang-1ce630ec.js";
import "./index-677a7bbf.js";
import "./_commonjsHelpers-e7ea1525.js";
import "./side-5805a86b.js";
import "/admin/assets/shared/core-shared.js";
import "./menu-item-c846614f.js";
const z = { class: "common-layout min-w-[1200px]" }, D = { class: "p-[10px]" }, yo = /* @__PURE__ */ S({
  __name: "index",
  setup(K) {
    const n = V(), i = H(), a = T();
    return v(() => a.dark), (M, P) => {
      const l = f, s = C("router-view"), c = h, u = b, m = y;
      return e(), k("div", z, [
        o(m, { class: "w-100 h-screen" }, {
          default: t(() => [
            o(B),
            o(m, null, {
              default: t(() => [
                o(l, null, {
                  default: t(() => [
                    o(A)
                  ]),
                  _: 1
                }),
                o(u, {
                  class: w(["main-wrap h-full p-0 bg-page"])
                }, {
                  default: t(() => [
                    o(c, null, {
                      default: t(() => [
                        x("div", D, [
                          p(n).routeRefreshTag ? (e(), r(s, { key: 0 }, {
                            default: t(({ Component: _, route: d }) => [
                              (e(), r(E, {
                                include: p(i).tabNames
                              }, [
                                (e(), r(N(_), {
                                  key: d.fullPath
                                }))
                              ], 1032, ["include"]))
                            ]),
                            _: 1
                          })) : g("", !0)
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
          ]),
          _: 1
        })
      ]);
    };
  }
});
export {
  yo as default
};
