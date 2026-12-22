import { ElImage as D, ElTableColumn as I, ElButton as N, ElTable as S, ElCard as j, ElLoadingDirective as B } from "element-plus/es";
import { defineComponent as L, ref as _, openBlock as p, createElementBlock as x, createVNode as l, withCtx as o, createElementVNode as t, toDisplayString as d, unref as m, withDirectives as T, createBlock as V, normalizeStyle as f, createCommentVNode as R, createTextVNode as z, pushScopeId as $, popScopeId as O } from "vue";
import q from "/admin/assets/shared/core-shared.js";
import { t as y } from "/admin/assets/shared/admin-lang.js";
import { img as A } from "/admin/assets/shared/core-shared.js";
import { getDiyTheme as F } from "/admin/assets/shared/core-shared.js";
import { useRoute as G } from "vue-router";
import { t as H } from "./theme-list-4b2fbf88.js";
import { c as J } from "./cloneDeep-8a1bb496.js";
import { _ as K } from "./_plugin-vue_export-helper-dad06003.js";
import "./edit-theme.vue_vue_type_script_setup_true_lang-d1017c70.js";

import "./add-theme.vue_vue_type_script_setup_true_lang-bb2f58ef.js";
import "./diy-33b3a7fd.js";
import "pinia";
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
    const b = G().meta.title, s = _(!0), u = _(null), h = _([]), v = () => {
      s.value = !0, F({}).then((r) => {
        let n = J(r.data);
        for (let i in n)
          n[i].key = i;
        h.value = Object.values(n), s.value = !1;
      });
    };
    v();
    const g = (r) => {
      u.value.open(r);
    };
    return (r, n) => {
      const i = D, c = I, k = N, w = S, C = j, E = B;
      return p(), x("div", P, [
        l(C, {
          class: "box-card !border-none",
          shadow: "never"
        }, {
          default: o(() => [
            t("div", Q, [
              t("span", U, d(m(b)), 1)
            ]),
            T((p(), V(w, {
              data: h.value,
              size: "large",
              class: "mt-[20px]"
            }, {
              empty: o(() => [
                t("span", null, d(s.value ? "" : m(y)("emptyData")), 1)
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
                        src: m(A)(e.icon),
                        fit: "contain"
                      }, {
                        error: o(() => [
                          X
                        ]),
                        _: 2
                      }, 1032, ["src"]),
                      t("div", Y, d(e.addon_title), 1)
                    ])
                  ]),
                  _: 1
                }),
                l(c, {
                  label: "配色名称",
                  "min-width": "120"
                }, {
                  default: o(({ row: e }) => [
                    t("div", null, d(e.title), 1)
                  ]),
                  _: 1
                }),
                l(c, {
                  label: "配色方案",
                  "min-width": "120"
                }, {
                  default: o(({ row: e }) => [
                    e.theme ? (p(), x("div", Z, [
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
                  label: m(y)("operation"),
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
              [E, s.value]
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
const xe = /* @__PURE__ */ K(ee, [["__scopeId", "data-v-fed94f3a"]]);
export {
  xe as default
};
