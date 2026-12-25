import { ElHeader as d, ElScrollbar as f, ElMain as h, ElContainer as x } from "element-plus/es";
import { defineComponent as v, resolveComponent as y, openBlock as e, createElementBlock as b, createVNode as t, withCtx as o, normalizeStyle as C, createElementVNode as E, unref as m, createBlock as r, KeepAlive as S, resolveDynamicComponent as g, createCommentVNode as k } from "vue";
import w from "./index-4809f37c.js";
import N from "./index-b0aadda3.js";
import { u as A } from "./app-5b9ee864.js";
import { u as B } from "./tabbar-10263a45.js";
import { _ as V } from "./_plugin-vue_export-helper-dad06003.js";
import "./index.vue_vue_type_style_index_0_lang-18dc23a0.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/admin-lang.js";

import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "./user-66eb5c19.js";
import "pinia";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "./system-e8d93e22.js";
import "./index-a8ef9e07.js";
import "./addon-loader-cc1d8a11.js";
import "vue-router";
import "./user-info-8e08581e.js";
import "/admin/assets/shared/core-shared.js";
import "@element-plus/icons-vue";
import "/admin/assets/shared/core-shared.js";
import "./index.vue_vue_type_script_setup_true_lang-b8e9dfc9.js";
import "./index-677a7bbf.js";
import "./layout-setting-08db2aeb.js";
import "./message-05417976.js";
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
import "./menu-item-e672ee77.js";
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
const Nt = /* @__PURE__ */ V(z, [["__scopeId", "data-v-37e2c420"]]);
export {
  Nt as default
};
