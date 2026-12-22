import { ElImage as D, ElTableColumn as I, ElButton as N, ElTable as S, ElCard as j, ElLoadingDirective as B } from "element-plus/es";
import { defineComponent as L, ref as p, openBlock as _, createElementBlock as x, createVNode as l, withCtx as o, createElementVNode as t, toDisplayString as m, unref as d, withDirectives as T, createBlock as V, normalizeStyle as f, createCommentVNode as R, createTextVNode as z, pushScopeId as $, popScopeId as O } from "vue";
import q from "/admin/assets/shared/core-shared.js";
import { t as y } from "/admin/assets/shared/admin-lang.js";
import { img as A } from "/admin/assets/shared/core-shared.js";
import { getDiyTheme as F } from "/admin/assets/shared/core-shared.js";
import { useRoute as G } from "vue-router";
import { t as H } from "./theme-list-3ac7bf53.js";
import { c as J } from "./cloneDeep-547a7b8b.js";
import { _ as K } from "./_plugin-vue_export-helper-dad06003.js";
import "./edit-theme.vue_vue_type_script_setup_true_lang-2837a7ce.js";

import "./add-theme.vue_vue_type_script_setup_true_lang-4c1b1ffc.js";
import "./diy-9df7ec87.js";
import "pinia";
import "./isArrayLike-62604998.js";
const M = (a) => ($("data-v-fed94f3a"), a = a(), O(), a), P = { class: "main-container" }, Q = { class: "flex justify-between items-center" }, U = { class: "text-page-title" }, W = { class: "flex items-center" }, X = /* @__PURE__ */ M(() => /* @__PURE__ */ t("div", { class: "flex items-center w-full h-full" }, [
  /* @__PURE__ */ t("img", {
    class: "w-full h-full",
    src: q,
    alt: ""
  })
], -1)), Y = { class: "flex-1 ml-2 truncate" }, Z = {
  key: 0,
  class: "rounded-[3px] inline-flex items-center justify-center border-[1px] border-solid border-[#f2f2f2] overflow-hidden"
}, ee = /* @__PURE__ */ L({
  __name: "theme_style",
  setup(a) {
    const b = G().meta.title, r = p(!0), u = p(null), h = p([]), v = () => {
      r.value = !0, F({}).then((s) => {
        let n = J(s.data);
        for (let i in n)
          n[i].key = i;
        h.value = Object.values(n), r.value = !1;
      });
    };
    v();
    const g = (s) => {
      u.value.open(s);
    };
    return (s, n) => {
      const i = D, c = I, k = N, w = S, C = j, E = B;
      return _(), x("div", P, [
        l(C, {
          class: "box-card !border-none",
          shadow: "never"
        }, {
          default: o(() => [
            t("div", Q, [
              t("span", U, m(d(b)), 1)
            ]),
            T((_(), V(w, {
              data: h.value,
              size: "large",
              class: "mt-[20px]"
            }, {
              empty: o(() => [
                t("span", null, m(r.value ? "" : d(y)("emptyData")), 1)
              ]),
              default: o(() => [
                l(c, {
                  label: "应用",
                  "min-width": "120"
                }, {
                  default: o(({ row: e }) => [
                    t("div", W, [
                      l(i, {
                        class: "w-[40px] h-[40px] rounded-md overflow-hidden",
                        src: d(A)(e.icon),
                        fit: "contain"
                      }, {
                        error: o(() => [
                          X
                        ]),
                        _: 2
                      }, 1032, ["src"]),
                      t("div", Y, m(e.addon_title), 1)
                    ])
                  ]),
                  _: 1
                }),
                l(c, {
                  label: "配色名称",
                  "min-width": "120"
                }, {
                  default: o(({ row: e }) => [
                    t("div", null, m(e.title), 1)
                  ]),
                  _: 1
                }),
                l(c, {
                  label: "配色方案",
                  "min-width": "120"
                }, {
                  default: o(({ row: e }) => [
                    e.theme ? (_(), x("div", Z, [
                      t("span", {
                        class: "w-[18px] h-[18px]",
                        style: f({ backgroundColor: e.theme["--primary-color"] })
                      }, null, 4),
                      t("span", {
                        class: "w-[18px] h-[18px]",
                        style: f({ backgroundColor: e.theme["--primary-help-color2"] })
                      }, null, 4),
                      t("span", {
                        class: "w-[18px] h-[18px]",
                        style: f({ backgroundColor: e.theme["--primary-color-dark"] })
                      }, null, 4)
                    ])) : R("", !0)
                  ]),
                  _: 1
                }),
                l(c, {
                  label: d(y)("operation"),
                  align: "right",
                  fixed: "right",
                  width: "100"
                }, {
                  default: o(({ row: e }) => [
                    l(k, {
                      type: "primary",
                      link: "",
                      onClick: (oe) => g(e)
                    }, {
                      default: o(() => [
                        z("编辑")
                      ]),
                      _: 2
                    }, 1032, ["onClick"])
                  ]),
                  _: 1
                }, 8, ["label"])
              ]),
              _: 1
            }, 8, ["data"])), [
              [E, r.value]
            ])
          ]),
          _: 1
        }),
        l(H, {
          ref_key: "themeListRef",
          ref: u,
          onConfirm: n[0] || (n[0] = (e) => v())
        }, null, 512)
      ]);
    };
  }
});
const ye = /* @__PURE__ */ K(ee, [["__scopeId", "data-v-fed94f3a"]]);
export {
  ye as default
};
