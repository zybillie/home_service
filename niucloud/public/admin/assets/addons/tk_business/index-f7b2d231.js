import { ElHeader as f, ElScrollbar as h, ElMain as b, ElContainer as y } from "element-plus/es";
import { defineComponent as S, computed as v, resolveComponent as C, openBlock as e, createElementBlock as k, createVNode as o, withCtx as t, normalizeClass as w, createElementVNode as x, unref as p, createBlock as r, KeepAlive as E, resolveDynamicComponent as N, createCommentVNode as g } from "vue";
import A from "./index-e87c8564.js";
import B from "./index-e57ef7e1.js";
import { u as V } from "./app-5b9ee864.js";
import { u as H } from "./tabbar-2fd18b1b.js";
import { u as T } from "./system-a592d76c.js";
import "./index.vue_vue_type_script_setup_true_lang-5a5a43e9.js";
import "./layout-setting-86123cdd.js";
import "./index-5a4bd000.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/admin-lang.js";
import "./_plugin-vue_export-helper-dad06003.js";
import "pinia";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "./user-info-af19896a.js";
import "@element-plus/icons-vue";
import "vue-router";
import "./user-fcc1c0b5.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "./addon-loader-81fcfa6d.js";
import "/admin/assets/shared/core-shared.js";
import "./index.vue_vue_type_script_setup_true_lang-998e9574.js";
import "./index-86e9d9b0.js";
import "./index.vue_vue_type_style_index_0_lang-56926009.js";
import "./attachment-42108ec9.js";
import "./index.vue_vue_type_script_setup_true_lang-ae963a3b.js";
import "./index.vue_vue_type_script_setup_true_lang-5de6e358.js";

import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "./sortable.esm-fc069a97.js";
import "./_commonjsHelpers-e7ea1525.js";
import "./side-3761e4d3.js";
import "/admin/assets/shared/core-shared.js";
import "./menu-item-693b2965.js";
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
