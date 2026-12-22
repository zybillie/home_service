import { ElHeader as f, ElScrollbar as b, ElMain as h, ElContainer as y } from "element-plus/es";
import { defineComponent as S, computed as v, resolveComponent as x, openBlock as e, createElementBlock as k, createVNode as o, withCtx as t, createElementVNode as C, unref as m, createBlock as r, KeepAlive as E, resolveDynamicComponent as w, createCommentVNode as N } from "vue";
import g from "./index-d5810498.js";
import A from "./index-506ceb2d.js";
import B from "./tabs-b47acc6a.js";
import { u as T } from "./app-5b9ee864.js";
import { u as V } from "./tabbar-70a66414.js";
import { u as H } from "./system-d3ab3230.js";
import "./index.vue_vue_type_script_setup_true_lang-5a5a43e9.js";
import "./layout-setting-a5f0afa8.js";
import "./index-55dd8168.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/admin-lang.js";
import "/admin/assets/shared/core-shared.js";
import "./_plugin-vue_export-helper-dad06003.js";
import "pinia";
import "/admin/assets/shared/core-shared.js";
import "./user-info-5a6aad45.js";
import "/admin/assets/shared/core-shared.js";
import "@element-plus/icons-vue";
import "vue-router";
import "./user-a8d64d09.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "./addon-loader-7d845d44.js";
import "/admin/assets/shared/core-shared.js";
import "./index.vue_vue_type_script_setup_true_lang-ebae7274.js";
import "./index-99eb7b66.js";
import "./index.vue_vue_type_style_index_0_lang-d820869f.js";
import "./attachment-1aa1cdee.js";
import "./index.vue_vue_type_script_setup_true_lang-ae963a3b.js";
import "./index.vue_vue_type_script_setup_true_lang-5de6e358.js";

import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "./sortable.esm-fc069a97.js";
import "./_commonjsHelpers-e7ea1525.js";
import "./side-597201fe.js";
import "/admin/assets/shared/core-shared.js";
import "./menu-item-57452a0a.js";
import "/admin/assets/shared/core-shared.js";
import "./cloneDeep-547a7b8b.js";
import "./isArrayLike-62604998.js";
const D = { class: "flex w-full h-screen" }, K = { class: "p-[15px]" }, Ao = /* @__PURE__ */ S({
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
  Ao as default
};
