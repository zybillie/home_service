import { ElHeader as d, ElScrollbar as f, ElMain as h, ElContainer as x } from "element-plus/es";
import { defineComponent as v, resolveComponent as y, openBlock as e, createElementBlock as b, createVNode as t, withCtx as o, normalizeStyle as C, createElementVNode as E, unref as m, createBlock as r, KeepAlive as S, resolveDynamicComponent as g, createCommentVNode as k } from "vue";
import w from "./index-1aa8e501.js";
import N from "./index-57620339.js";
import { u as A } from "./app-5b9ee864.js";
import { u as B } from "./tabbar-f7972123.js";
import { _ as V } from "./_plugin-vue_export-helper-dad06003.js";
import "./index.vue_vue_type_script_setup_true_lang-5a5a43e9.js";
import "/admin/assets/shared/core-shared.js";
import "./user-673e734b.js";
import "pinia";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "./system-de3a04b7.js";
import "./index-e324f98a.js";
import "/admin/assets/shared/core-shared.js";
import "./addon-loader-5fcf6eb3.js";
import "vue-router";
import "/admin/assets/shared/admin-lang.js";
import "./user-info-5daf9b30.js";
import "/admin/assets/shared/core-shared.js";
import "@element-plus/icons-vue";
import "/admin/assets/shared/core-shared.js";
import "./index.vue_vue_type_script_setup_true_lang-c99f957c.js";
import "./index-86e9d9b0.js";
import "./index.vue_vue_type_style_index_0_lang-56926009.js";
import "./attachment-42108ec9.js";
import "./index.vue_vue_type_script_setup_true_lang-ae963a3b.js";
import "./index.vue_vue_type_script_setup_true_lang-5de6e358.js";

import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "./sortable.esm-fc069a97.js";
import "./layout-setting-a4f91a7b.js";
import "./message-5d60df4f.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "./index-b50bf93f.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "./dark-eb307d84.js";
import "./_commonjsHelpers-e7ea1525.js";
import "./menu-item-f22a050a.js";
import "/admin/assets/shared/core-shared.js";
const H = { class: "flex w-full h-screen" }, T = { class: "p-[15px]" }, z = /* @__PURE__ */ v({
  __name: "index",
  setup(D) {
    const i = A(), n = B();
    return (I, K) => {
      const l = d, a = y("router-view"), _ = f, c = h, p = x;
      return e(), b("div", H, [
        t(p, null, {
          default: o(() => [
            t(l, null, {
              default: o(() => [
                t(w)
              ]),
              _: 1
            }),
            t(p, {
              style: C({ height: "calc(100vh - 64px)" })
            }, {
              default: o(() => [
                t(N),
                t(c, { class: "h-full p-0 bg-page" }, {
                  default: o(() => [
                    t(_, null, {
                      default: o(() => [
                        E("div", T, [
                          m(i).routeRefreshTag ? (e(), r(a, { key: 0 }, {
                            default: o(({ Component: s, route: u }) => [
                              (e(), r(S, {
                                include: m(n).tabNames,
                                max: 15
                              }, [
                                (e(), r(g(s), {
                                  key: u.fullPath
                                }))
                              ], 1032, ["include"]))
                            ]),
                            _: 1
                          })) : k("", !0)
                        ])
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                })
              ]),
              _: 1
            }, 8, ["style"])
          ]),
          _: 1
        })
      ]);
    };
  }
});
const Tt = /* @__PURE__ */ V(z, [["__scopeId", "data-v-37e2c420"]]);
export {
  Tt as default
};
