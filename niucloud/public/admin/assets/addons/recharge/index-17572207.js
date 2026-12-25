import { ElHeader as f, ElScrollbar as h, ElMain as b, ElContainer as y } from "element-plus/es";
import { defineComponent as S, computed as v, resolveComponent as C, openBlock as e, createElementBlock as k, createVNode as o, withCtx as t, normalizeClass as w, createElementVNode as x, unref as p, createBlock as r, KeepAlive as E, resolveDynamicComponent as N, createCommentVNode as g } from "vue";
import A from "./index-3ab325fd.js";
import B from "./index-f031266e.js";
import { u as V } from "./app-5b9ee864.js";
import { u as H } from "./tabbar-f7972123.js";
import { u as T } from "./system-de3a04b7.js";
import "./index.vue_vue_type_script_setup_true_lang-5a5a43e9.js";
import "./layout-setting-69a5cdbc.js";
import "./index-e324f98a.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/admin-lang.js";
import "./_plugin-vue_export-helper-dad06003.js";
import "pinia";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "./user-info-ad0fcd33.js";
import "@element-plus/icons-vue";
import "vue-router";
import "./user-4c1b5e37.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "./addon-loader-5dddf908.js";
import "/admin/assets/shared/core-shared.js";
import "./index.vue_vue_type_script_setup_true_lang-7c3eae47.js";
import "./index-86e9d9b0.js";
import "./index.vue_vue_type_style_index_0_lang-56926009.js";
import "./attachment-42108ec9.js";
import "./index.vue_vue_type_script_setup_true_lang-ae963a3b.js";
import "./index.vue_vue_type_script_setup_true_lang-5de6e358.js";

import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "./sortable.esm-fc069a97.js";
import "./_commonjsHelpers-e7ea1525.js";
import "./side-4ee1e37b.js";
import "/admin/assets/shared/core-shared.js";
import "./menu-item-386c6f56.js";
const z = { class: "common-layout min-w-[1200px]" }, D = { class: "p-[10px]" }, wo = /* @__PURE__ */ S({
  __name: "index",
  setup(K) {
    const i = V(), n = H(), a = T();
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
                          p(i).routeRefreshTag ? (e(), r(s, { key: 0 }, {
                            default: t(({ Component: _, route: d }) => [
                              (e(), r(E, {
                                include: p(n).tabNames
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
  wo as default
};
