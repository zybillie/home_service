import { ElHeader as f, ElScrollbar as b, ElMain as h, ElContainer as y } from "element-plus/es";
import { defineComponent as S, computed as v, resolveComponent as x, openBlock as e, createElementBlock as k, createVNode as o, withCtx as t, createElementVNode as C, unref as m, createBlock as r, KeepAlive as E, resolveDynamicComponent as w, createCommentVNode as N } from "vue";
import g from "./index-3bf66202.js";
import A from "./index-eee8d20d.js";
import B from "./tabs-ca3276b9.js";
import { u as T } from "./app-5b9ee864.js";
import { u as V } from "./tabbar-10263a45.js";
import { u as H } from "./system-e8d93e22.js";
import "./index.vue_vue_type_style_index_0_lang-18dc23a0.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/admin-lang.js";

import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "./_plugin-vue_export-helper-dad06003.js";
import "./layout-setting-412b5d17.js";
import "./index-a8ef9e07.js";
import "pinia";
import "./user-info-fbccf60b.js";
import "/admin/assets/shared/core-shared.js";
import "@element-plus/icons-vue";
import "vue-router";
import "./user-66eb5c19.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "./addon-loader-cc1d8a11.js";
import "/admin/assets/shared/core-shared.js";
import "./index.vue_vue_type_script_setup_true_lang-b8e9dfc9.js";
import "./index-677a7bbf.js";
import "./_commonjsHelpers-e7ea1525.js";
import "./side-bf160778.js";
import "/admin/assets/shared/core-shared.js";
import "./menu-item-d5df8540.js";
import "/admin/assets/shared/core-shared.js";
import "./cloneDeep-506ebb89.js";
const D = { class: "flex w-full h-screen" }, K = { class: "p-[15px]" }, ko = /* @__PURE__ */ S({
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
  ko as default
};
