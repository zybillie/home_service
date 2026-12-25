import { ElHeader as f, ElScrollbar as b, ElMain as h, ElContainer as y } from "element-plus/es";
import { defineComponent as S, computed as v, resolveComponent as x, openBlock as e, createElementBlock as k, createVNode as o, withCtx as t, createElementVNode as C, unref as m, createBlock as r, KeepAlive as E, resolveDynamicComponent as w, createCommentVNode as N } from "vue";
import g from "./index-b78abb7b.js";
import A from "./index-90df4c06.js";
import B from "./tabs-ff6f5649.js";
import { u as T } from "./app-5b9ee864.js";
import { u as V } from "./tabbar-2fd18b1b.js";
import { u as H } from "./system-a592d76c.js";
import "./index.vue_vue_type_script_setup_true_lang-5a5a43e9.js";
import "./layout-setting-33aad2e6.js";
import "./index-5a4bd000.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/admin-lang.js";
import "/admin/assets/shared/core-shared.js";
import "./_plugin-vue_export-helper-dad06003.js";
import "pinia";
import "/admin/assets/shared/core-shared.js";
import "./user-info-9e163564.js";
import "/admin/assets/shared/core-shared.js";
import "@element-plus/icons-vue";
import "vue-router";
import "./user-66004fc0.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "./addon-loader-e6002783.js";
import "/admin/assets/shared/core-shared.js";
import "./index.vue_vue_type_script_setup_true_lang-ee69eb13.js";
import "./index-86e9d9b0.js";
import "./index.vue_vue_type_style_index_0_lang-56926009.js";
import "./attachment-42108ec9.js";
import "./index.vue_vue_type_script_setup_true_lang-ae963a3b.js";
import "./index.vue_vue_type_script_setup_true_lang-5de6e358.js";

import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "./sortable.esm-fc069a97.js";
import "./_commonjsHelpers-e7ea1525.js";
import "./side-30164aca.js";
import "/admin/assets/shared/core-shared.js";
import "./menu-item-78aa11a2.js";
import "/admin/assets/shared/core-shared.js";
import "./cloneDeep-506ebb89.js";
const D = { class: "flex w-full h-screen" }, K = { class: "p-[15px]" }, go = /* @__PURE__ */ S({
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
  go as default
};
