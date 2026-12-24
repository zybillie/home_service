import { ElPageHeader as P, ElCard as S, ElInput as T, ElFormItem as $, ElForm as q, ElButton as A, ElLoadingDirective as I } from "element-plus/es";
import { _ as M } from "./index.vue_vue_type_script_setup_true_lang-2f9eac83.js";
import { defineComponent as U, ref as y, reactive as j, computed as L, openBlock as h, createElementBlock as O, createVNode as r, withCtx as l, unref as i, withDirectives as H, createBlock as z, createElementVNode as w, createTextVNode as k, toDisplayString as x } from "vue";
import { t as n } from "/admin/assets/shared/admin-lang.js";
import { ArrowLeft as G } from "@element-plus/icons-vue";
import { getAgreementInfo as J, editAgreement as K } from "/admin/assets/shared/core-shared.js";
import { useRoute as Q, useRouter as W } from "vue-router";
import { u as X } from "./tabbar-2fd18b1b.js";
import "./index.vue_vue_type_style_index_0_lang-56926009.js";
import "/admin/assets/shared/core-shared.js";
import "./attachment-42108ec9.js";
import "./index.vue_vue_type_script_setup_true_lang-ae963a3b.js";
import "./index.vue_vue_type_script_setup_true_lang-5de6e358.js";

import "./index.vue_vue_type_script_setup_true_lang-5a5a43e9.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "./_plugin-vue_export-helper-dad06003.js";
import "pinia";
import "./system-a592d76c.js";
import "./index-5a4bd000.js";
const Y = { class: "main-container" }, Z = { class: "fixed-footer-wrap" }, ee = { class: "fixed-footer" }, Ee = /* @__PURE__ */ U({
  __name: "agreement_edit",
  setup(te) {
    const d = Q(), V = W(), _ = d.query.key || "", m = y(!1), E = X(), D = d.meta.title, f = {
      agreement_key: "",
      content: "",
      title: "",
      agreement_key_name: ""
    }, t = j({ ...f });
    m.value = !0, _ && (async (s = "") => {
      Object.assign(t, f);
      const e = await (await J(s)).data;
      Object.keys(t).forEach((o) => {
        e[o] != null && (t[o] = e[o]);
      }), m.value = !1;
    })(_);
    const g = y(), B = L(() => ({
      title: [
        { required: !0, message: n("titlePlaceholder"), trigger: "blur" }
      ],
      content: [
        {
          required: !0,
          trigger: ["blur", "change"],
          validator: (s, e, o) => {
            if (e === "")
              o(new Error(n("contentPlaceholder")));
            else {
              if (e.length < 5 || e.length > 1e5)
                return o(new Error(n("contentMaxTips"))), !1;
              o();
            }
          }
        }
      ]
    })), C = async (s) => {
      m.value || !s || await s.validate(async (e) => {
        if (e) {
          m.value = !0;
          const o = t;
          o.key = t.agreement_key, K(o).then((u) => {
            m.value = !1, c();
          }).catch(() => {
            m.value = !1;
          });
        }
      });
    }, c = () => {
      E.removeTab(d.path), V.push({ path: "/setting/agreement" });
    };
    return (s, e) => {
      const o = P, u = S, v = T, p = $, F = M, R = q, b = A, N = I;
      return h(), O("div", Y, [
        r(u, {
          class: "card !border-none",
          shadow: "never"
        }, {
          default: l(() => [
            r(o, {
              content: i(D),
              icon: i(G),
              onBack: e[0] || (e[0] = (a) => c())
            }, null, 8, ["content", "icon"])
          ]),
          _: 1
        }),
        H((h(), z(u, {
          class: "box-card mt-[15px] !border-none",
          shadow: "never"
        }, {
          default: l(() => [
            r(R, {
              model: t,
              "label-width": "90px",
              ref_key: "formRef",
              ref: g,
              rules: B.value,
              class: "page-form"
            }, {
              default: l(() => [
                r(p, {
                  label: i(n)("type")
                }, {
                  default: l(() => [
                    r(v, {
                      modelValue: t.agreement_key_name,
                      "onUpdate:modelValue": e[1] || (e[1] = (a) => t.agreement_key_name = a),
                      modelModifiers: { trim: !0 },
                      readonly: "",
                      class: "input-width"
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                r(p, {
                  label: i(n)("title"),
                  prop: "title"
                }, {
                  default: l(() => [
                    r(v, {
                      modelValue: t.title,
                      "onUpdate:modelValue": e[2] || (e[2] = (a) => t.title = a),
                      modelModifiers: { trim: !0 },
                      clearable: "",
                      placeholder: i(n)("titlePlaceholder"),
                      class: "input-width",
                      maxlength: "20"
                    }, null, 8, ["modelValue", "placeholder"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                r(p, {
                  label: i(n)("content"),
                  prop: "content"
                }, {
                  default: l(() => [
                    r(F, {
                      modelValue: t.content,
                      "onUpdate:modelValue": e[3] || (e[3] = (a) => t.content = a)
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                }, 8, ["label"])
              ]),
              _: 1
            }, 8, ["model", "rules"])
          ]),
          _: 1
        })), [
          [N, m.value]
        ]),
        w("div", Z, [
          w("div", ee, [
            r(b, {
              type: "primary",
              onClick: e[4] || (e[4] = (a) => C(g.value))
            }, {
              default: l(() => [
                k(x(i(n)("save")), 1)
              ]),
              _: 1
            }),
            r(b, {
              onClick: e[5] || (e[5] = (a) => c())
            }, {
              default: l(() => [
                k(x(i(n)("cancel")), 1)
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
  Ee as default
};
