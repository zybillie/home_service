import { ElHeader as d, ElScrollbar as f, ElMain as h, ElContainer as x } from "element-plus/es";
import { defineComponent as v, resolveComponent as b, openBlock as o, createElementBlock as y, createVNode as e, withCtx as t, normalizeStyle as C, createElementVNode as E, unref as m, createBlock as r, KeepAlive as S, resolveDynamicComponent as g, createCommentVNode as k } from "vue";
import w from "./index-725c728d.js";
import N from "./index-5709a766.js";
import { u as A } from "./app-5b9ee864.js";
import { u as B } from "./tabbar-71f571a2.js";
import { _ as V } from "./_plugin-vue_export-helper-dad06003.js";
import "./index.vue_vue_type_style_index_0_lang-18dc23a0.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/admin-lang.js";

import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "./user-5949b659.js";
import "pinia";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "./system-749914b1.js";
import "./index-271a705a.js";
import "./addon-loader-3f544e6b.js";
import "vue-router";
import "./user-info-93831d1f.js";
import "/admin/assets/shared/core-shared.js";
import "@element-plus/icons-vue";
import "/admin/assets/shared/core-shared.js";
import "./index.vue_vue_type_script_setup_true_lang-46ac967e.js";
import "./index-677a7bbf.js";
import "./layout-setting-99bc5fc2.js";
import "./_commonjsHelpers-e7ea1525.js";
import "./menu-item-6a71303b.js";
import "/admin/assets/shared/core-shared.js";
const H = { class: "flex w-full h-screen" }, T = { class: "p-[15px]" }, z = /* @__PURE__ */ v({
  __name: "index",
  setup(D) {
    const i = A(), n = B();
    return (I, K) => {
      const l = d, a = b("router-view"), _ = f, c = h, p = x;
      return o(), y("div", H, [
        e(p, null, {
          default: t(() => [
            e(l, null, {
              default: t(() => [
                e(w)
              ]),
              _: 1
            }),
            e(p, {
              style: C({ height: "calc(100vh - 64px)" })
            }, {
              default: t(() => [
                e(N),
                e(c, { class: "h-full p-0 bg-page" }, {
                  default: t(() => [
                    e(_, null, {
                      default: t(() => [
                        E("div", T, [
                          m(i).routeRefreshTag ? (o(), r(a, { key: 0 }, {
                            default: t(({ Component: s, route: u }) => [
                              (o(), r(S, {
                                include: m(n).tabNames,
                                max: 15
                              }, [
                                (o(), r(g(s), {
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
const xe = /* @__PURE__ */ V(z, [["__scopeId", "data-v-b7d2c1f2"]]);
export {
  xe as default
};
