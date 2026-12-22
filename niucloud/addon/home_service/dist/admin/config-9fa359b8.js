import { ElRadio as q, ElRadioGroup as B, ElFormItem as I, ElInput as M, ElForm as F, ElCard as T, ElButton as j } from "element-plus/es";
import { _ as D } from "./index.vue_vue_type_script_setup_true_lang-abdb005f.js";
import { _ as S } from "./index-8a4c6e7c.js";
import { defineComponent as $, ref as G, reactive as O, computed as z, openBlock as c, createElementBlock as A, createVNode as l, withCtx as a, createElementVNode as u, toDisplayString as p, unref as r, createTextVNode as f, createBlock as V, createCommentVNode as x } from "vue";
import { useRoute as H } from "vue-router";
import v from "/admin/assets/shared/core-shared.js";
import { deepClone as J } from "/admin/assets/shared/core-shared.js";
import { t as o } from "/admin/assets/shared/admin-lang.js";
import "./index.vue_vue_type_style_index_0_lang-ec4b5118.js";

import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "./_plugin-vue_export-helper-dad06003.js";
function K(g) {
  return v.post("shop_impulse_buy/config", g, { showErrorMessage: !0, showSuccessMessage: !0 });
}
function L() {
  return v.get("shop_impulse_buy/config");
}
const Q = { class: "main-container" }, W = { class: "flex justify-between items-center mb-[10px]" }, X = { class: "text-page-title" }, Y = { class: "fixed-footer-wrap" }, Z = { class: "fixed-footer" }, ge = /* @__PURE__ */ $({
  __name: "config",
  setup(g) {
    const w = H().meta.title, b = G(), t = O({
      type: "text",
      title: "",
      title_image: "",
      sub_title: "",
      rule: ""
    }), E = z(() => ({
      type: [
        { required: !0, message: o("typePlaceholder"), trigger: "blur" }
      ],
      title: [
        { required: !0, message: o("titlePlaceholder"), trigger: "blur" }
      ],
      title_image: [
        { required: !0, message: o("imagePlaceholder"), trigger: "blur" }
      ]
    })), h = () => {
      L().then((s) => {
        const e = s.data;
        Object.keys(t).forEach((n, _) => {
          t[n] = e[n] ? e[n] : "";
        });
      });
    };
    h();
    let d = !1;
    const C = async (s) => {
      if (d || !s)
        return !1;
      await s.validate(async (e) => {
        if (e) {
          let n = {};
          n = J(t), d = !0, K(n).then((_) => {
            h(), d = !1;
          }).catch(() => {
            d = !1;
          });
        }
      });
    };
    return (s, e) => {
      const n = q, _ = B, m = I, y = M, k = S, R = D, P = F, N = T, U = j;
      return c(), A("div", Q, [
        l(N, {
          class: "box-card !border-none main-container",
          shadow: "never"
        }, {
          default: a(() => [
            u("div", W, [
              u("span", X, p(r(w)), 1)
            ]),
            l(P, {
              model: t,
              "label-width": "120px",
              ref_key: "formRef",
              ref: b,
              rules: E.value,
              class: "page-form"
            }, {
              default: a(() => [
                l(m, {
                  label: r(o)("type"),
                  prop: "type"
                }, {
                  default: a(() => [
                    l(_, {
                      modelValue: t.type,
                      "onUpdate:modelValue": e[0] || (e[0] = (i) => t.type = i)
                    }, {
                      default: a(() => [
                        l(n, { label: "text" }, {
                          default: a(() => [
                            f(p(r(o)("text")), 1)
                          ]),
                          _: 1
                        }),
                        l(n, { label: "image" }, {
                          default: a(() => [
                            f(p(r(o)("image")), 1)
                          ]),
                          _: 1
                        })
                      ]),
                      _: 1
                    }, 8, ["modelValue"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                t.type == "text" ? (c(), V(m, {
                  key: 0,
                  label: r(o)("title"),
                  prop: "title"
                }, {
                  default: a(() => [
                    l(y, {
                      class: "input-width",
                      modelValue: t.title,
                      "onUpdate:modelValue": e[1] || (e[1] = (i) => t.title = i),
                      modelModifiers: { trim: !0 },
                      placeholder: r(o)("titlePlaceholder"),
                      clearable: "",
                      maxlength: "10",
                      "show-word-limit": ""
                    }, null, 8, ["modelValue", "placeholder"])
                  ]),
                  _: 1
                }, 8, ["label"])) : x("", !0),
                t.type == "image" ? (c(), V(m, {
                  key: 1,
                  label: r(o)("image"),
                  prop: "title_image"
                }, {
                  default: a(() => [
                    u("div", null, [
                      l(k, {
                        modelValue: t.title_image,
                        "onUpdate:modelValue": e[2] || (e[2] = (i) => t.title_image = i),
                        limit: 1
                      }, null, 8, ["modelValue"])
                    ])
                  ]),
                  _: 1
                }, 8, ["label"])) : x("", !0),
                l(m, {
                  label: r(o)("subTitle")
                }, {
                  default: a(() => [
                    l(y, {
                      modelValue: t.sub_title,
                      "onUpdate:modelValue": e[3] || (e[3] = (i) => t.sub_title = i),
                      modelModifiers: { trim: !0 },
                      class: "input-width",
                      placeholder: r(o)("subTitlePlaceholder"),
                      clearable: "",
                      maxlength: "10",
                      "show-word-limit": ""
                    }, null, 8, ["modelValue", "placeholder"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                l(m, {
                  label: r(o)("rule")
                }, {
                  default: a(() => [
                    l(R, {
                      modelValue: t.rule,
                      "onUpdate:modelValue": e[4] || (e[4] = (i) => t.rule = i),
                      height: 500,
                      class: "editor-width"
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                }, 8, ["label"])
              ]),
              _: 1
            }, 8, ["model", "rules"])
          ]),
          _: 1
        }),
        u("div", Y, [
          u("div", Z, [
            l(U, {
              type: "primary",
              onClick: e[5] || (e[5] = (i) => C(b.value))
            }, {
              default: a(() => [
                f(p(r(o)("save")), 1)
              ]),
              _: 1
            })
          ])
        ])
      ]);
    };
  }
});
export {
  ge as default
};
