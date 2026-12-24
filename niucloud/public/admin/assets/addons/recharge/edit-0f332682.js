import { ElPageHeader as A, ElCard as G, ElInput as H, ElFormItem as z, ElOption as J, ElSelect as K, ElRadio as Q, ElRadioGroup as W, ElInputNumber as X, ElForm as Y, ElButton as Z, ElLoadingDirective as ee } from "element-plus/es";
import { _ as te } from "./index.vue_vue_type_script_setup_true_lang-2f9eac83.js";
import { defineComponent as le, ref as m, reactive as oe, computed as ae, openBlock as c, createElementBlock as v, createVNode as o, withCtx as n, unref as r, withDirectives as re, createBlock as y, Fragment as N, renderList as R, createTextVNode as _, toDisplayString as f, createElementVNode as j } from "vue";
import { t as l } from "/admin/assets/shared/admin-lang.js";
import { ArrowLeft as ne } from "@element-plus/icons-vue";
import { b as se, c as de, g as ie, f as ue, h as pe } from "./help-e8a8a9f3.js";
import { useRoute as ce, useRouter as me } from "vue-router";
import { ElMessage as _e } from "element-plus";
import { _ as fe } from "./_plugin-vue_export-helper-dad06003.js";
import "./index.vue_vue_type_style_index_0_lang-56926009.js";
import "/admin/assets/shared/core-shared.js";
import "./attachment-42108ec9.js";
import "./index.vue_vue_type_script_setup_true_lang-ae963a3b.js";
import "./index.vue_vue_type_script_setup_true_lang-5de6e358.js";
import "./index.vue_vue_type_script_setup_true_lang-5a5a43e9.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
const ge = { class: "main-container" }, he = { class: "fixed-footer-wrap" }, be = { class: "fixed-footer" }, ve = /* @__PURE__ */ le({
  __name: "edit",
  setup(ye) {
    const V = ce(), g = me(), h = parseInt(V.query.id || "0"), u = m(!1), w = m([]), O = V.meta.title, E = m([]);
    (() => {
      se().then((s) => {
        console.log(s), Object.keys(s.data).forEach((e, d) => {
          let i = {
            label: s.data[e],
            value: e
          };
          E.value.push(i);
        });
      });
    })();
    const x = {
      id: "",
      category_id: "",
      name: "",
      type: "",
      content: "",
      visit: "",
      is_show: 1,
      sort: 0,
      help_id: ""
    }, a = oe({ ...x });
    h && (async (s = 0) => {
      if (u.value = !0, Object.assign(a, x), s) {
        const e = await (await de(s)).data;
        if (!e || Object.keys(e).length == 0)
          return _e.error(l("helpNull")), setTimeout(() => {
            g.go(-1);
          }, 2e3), !1;
        Object.keys(a).forEach((d) => {
          e[d] != null && (a[d] = e[d]);
        }), u.value = !1;
      } else
        u.value = !1;
    })(h), (() => {
      ie().then((s) => {
        s.data.data.forEach((e, d) => {
          let i = {
            label: e.category_name,
            value: e.category_id
          };
          w.value.push(i);
        });
      });
    })();
    const k = m(), S = ae(() => ({
      name: [
        { required: !0, message: l("titlePlaceholder"), trigger: "blur" }
      ],
      category_id: [
        { required: !0, message: l("categoryIdPlaceholder"), trigger: "blur" }
      ],
      type: [
        { required: !0, message: l("typePlaceholder"), trigger: "blur" }
      ],
      content: [
        { required: !0, message: l("contentPlaceholder"), trigger: "blur" },
        {
          validator: (s, e, d) => {
            !e.replace(/<[^<>]+>/g, "").replace(/&nbsp;/gi, "") && e.indexOf("img") === -1 ? d(new Error(l("contentPlaceholder"))) : d();
          },
          trigger: ["blur", "change"]
        }
      ]
    })), U = async (s) => {
      u.value || !s || await s.validate(async (e) => {
        if (e) {
          u.value = !0;
          const d = a, i = h ? ue : pe;
          console.log(d), i(d).then((P) => {
            u.value = !1, F();
          }).catch(() => {
            u.value = !1;
          });
        }
      });
    }, F = () => {
      g.push({ path: "/home_service/help/list" });
    };
    return (s, e) => {
      const d = A, i = G, P = H, p = z, C = J, I = K, L = Q, q = W, B = X, T = te, $ = Y, D = Z, M = ee;
      return c(), v("div", ge, [
        o(i, {
          class: "card !border-none mb-[15px]",
          shadow: "never"
        }, {
          default: n(() => [
            o(d, {
              content: r(O),
              icon: r(ne),
              onBack: e[0] || (e[0] = (t) => r(g).push({ path: "/home_service/help/list" }))
            }, null, 8, ["content", "icon"])
          ]),
          _: 1
        }),
        o(i, {
          class: "box-card !border-none",
          shadow: "never"
        }, {
          default: n(() => [
            re((c(), y($, {
              model: a,
              "label-width": "90px",
              ref_key: "formRef",
              ref: k,
              rules: S.value,
              class: "page-form"
            }, {
              default: n(() => [
                o(p, {
                  label: r(l)("title"),
                  prop: "name"
                }, {
                  default: n(() => [
                    o(P, {
                      modelValue: a.name,
                      "onUpdate:modelValue": e[1] || (e[1] = (t) => a.name = t),
                      modelModifiers: { trim: !0 },
                      clearable: "",
                      placeholder: r(l)("titlePlaceholder"),
                      class: "input-width",
                      maxlength: "20"
                    }, null, 8, ["modelValue", "placeholder"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                o(p, {
                  label: r(l)("categoryName"),
                  prop: "category_id"
                }, {
                  default: n(() => [
                    o(I, {
                      modelValue: a.category_id,
                      "onUpdate:modelValue": e[2] || (e[2] = (t) => a.category_id = t),
                      clearable: "",
                      placeholder: r(l)("categoryIdPlaceholder"),
                      class: "input-width"
                    }, {
                      default: n(() => [
                        (c(!0), v(N, null, R(w.value, (t, b) => (c(), y(C, {
                          label: t.label,
                          value: t.value,
                          key: b
                        }, null, 8, ["label", "value"]))), 128))
                      ]),
                      _: 1
                    }, 8, ["modelValue", "placeholder"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                o(p, {
                  label: r(l)("typeSouce"),
                  prop: "type"
                }, {
                  default: n(() => [
                    o(I, {
                      modelValue: a.type,
                      "onUpdate:modelValue": e[3] || (e[3] = (t) => a.type = t),
                      clearable: "",
                      placeholder: r(l)("typePlaceholder"),
                      class: "input-width"
                    }, {
                      default: n(() => [
                        (c(!0), v(N, null, R(E.value, (t, b) => (c(), y(C, {
                          label: t.label,
                          value: t.value,
                          key: b
                        }, null, 8, ["label", "value"]))), 128))
                      ]),
                      _: 1
                    }, 8, ["modelValue", "placeholder"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                o(p, {
                  label: r(l)("isShow")
                }, {
                  default: n(() => [
                    o(q, {
                      modelValue: a.is_show,
                      "onUpdate:modelValue": e[4] || (e[4] = (t) => a.is_show = t),
                      placeholder: r(l)("isShowPlaceholder")
                    }, {
                      default: n(() => [
                        o(L, { label: 1 }, {
                          default: n(() => [
                            _(f(r(l)("show")), 1)
                          ]),
                          _: 1
                        }),
                        o(L, { label: 0 }, {
                          default: n(() => [
                            _(f(r(l)("hidden")), 1)
                          ]),
                          _: 1
                        })
                      ]),
                      _: 1
                    }, 8, ["modelValue", "placeholder"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                o(p, {
                  label: r(l)("sort"),
                  prop: "sort"
                }, {
                  default: n(() => [
                    o(B, {
                      modelValue: a.sort,
                      "onUpdate:modelValue": e[5] || (e[5] = (t) => a.sort = t),
                      min: 0
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                o(p, {
                  label: r(l)("content"),
                  prop: "content"
                }, {
                  default: n(() => [
                    o(T, {
                      modelValue: a.content,
                      "onUpdate:modelValue": e[6] || (e[6] = (t) => a.content = t)
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                }, 8, ["label"])
              ]),
              _: 1
            }, 8, ["model", "rules"])), [
              [M, u.value]
            ])
          ]),
          _: 1
        }),
        j("div", he, [
          j("div", be, [
            o(D, {
              type: "primary",
              onClick: e[7] || (e[7] = (t) => U(k.value))
            }, {
              default: n(() => [
                _(f(r(l)("save")), 1)
              ]),
              _: 1
            }),
            o(D, {
              onClick: e[8] || (e[8] = (t) => F())
            }, {
              default: n(() => [
                _(f(r(l)("cancel")), 1)
              ]),
              _: 1
            })
          ])
        ])
      ]);
    };
  }
});
const Ge = /* @__PURE__ */ fe(ve, [["__scopeId", "data-v-010bfd54"]]);
export {
  Ge as default
};
