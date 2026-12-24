import { ElInput as C, ElFormItem as I, ElInputNumber as N, ElForm as R, ElButton as $, ElDialog as j, ElLoadingDirective as O } from "element-plus/es";
import { _ as L } from "./index.vue_vue_type_script_setup_true_lang-2f9eac83.js";
import S from "./index-86e9d9b0.js";
import { defineComponent as T, ref as c, reactive as z, computed as A, openBlock as _, createBlock as V, unref as o, isRef as v, withCtx as d, createElementVNode as G, createVNode as r, createTextVNode as h, toDisplayString as P, withDirectives as H } from "vue";
import { t as l } from "/admin/assets/shared/admin-lang.js";
import { e as J, a as K, g as M } from "./package-791bb9af.js";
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
import "./_plugin-vue_export-helper-dad06003.js";
import "./sortable.esm-fc069a97.js";
import "/admin/assets/shared/core-shared.js";
const Q = { class: "dialog-footer" }, Ve = /* @__PURE__ */ T({
  __name: "package-edit",
  emits: ["complete"],
  setup(W, { expose: w, emit: k }) {
    let i = c(!1);
    const m = c(!1), g = {
      package_id: "",
      name: "",
      desc: "",
      image: "",
      banner: "",
      unit: "",
      num: "",
      content: "",
      value: "",
      price: "",
      sort: ""
    }, a = z({ ...g }), f = c(), U = A(() => ({
      name: [
        { required: !0, message: l("namePlaceholder"), trigger: "blur" }
      ],
      desc: [
        { required: !0, message: l("descPlaceholder"), trigger: "blur" }
      ],
      image: [
        { required: !0, message: l("imagePlaceholder"), trigger: "blur" }
      ],
      banner: [
        { required: !0, message: l("bannerPlaceholder"), trigger: "blur" }
      ],
      unit: [
        { required: !0, message: l("unitPlaceholder"), trigger: "blur" }
      ],
      num: [
        { required: !0, message: l("numPlaceholder"), trigger: "blur" },
        { validator: (s, e, n) => {
          e && !/^\d{0,100}$/.test(e) ? n(new Error(l("generateBetween"))) : n();
        } }
      ],
      content: [
        { required: !0, message: l("contentPlaceholder"), trigger: "blur" }
      ],
      value: [
        { required: !0, message: l("valuePlaceholder"), trigger: "blur" }
      ],
      price: [
        { required: !0, message: l("pricePlaceholder"), trigger: "blur" }
      ],
      sort: [
        { required: !0, message: l("sortPlaceholder"), trigger: "blur" }
      ]
    })), q = k, y = async (s) => {
      if (m.value || !s)
        return;
      let e = a.package_id ? J : K;
      await s.validate(async (n) => {
        n && (m.value = !0, e(a).then((p) => {
          m.value = !1, i.value = !1, q("complete");
        }).catch((p) => {
          m.value = !1;
        }));
      });
    };
    return w({
      showDialog: i,
      setFormData: async (s = null) => {
        if (Object.assign(a, g), m.value = !0, s) {
          const e = await (await M(s.package_id)).data;
          e && Object.keys(a).forEach((n) => {
            e[n] != null && (a[n] = e[n]);
          });
        }
        m.value = !1;
      }
    }), (s, e) => {
      const n = C, u = I, p = S, E = N, D = L, x = R, b = $, F = j, B = O;
      return _(), V(F, {
        modelValue: o(i),
        "onUpdate:modelValue": e[12] || (e[12] = (t) => v(i) ? i.value = t : i = t),
        title: a.package_id ? o(l)("updatePackage") : o(l)("addPackage"),
        width: "50%",
        class: "diy-dialog-wrap",
        "destroy-on-close": !0
      }, {
        footer: d(() => [
          G("span", Q, [
            r(b, {
              onClick: e[10] || (e[10] = (t) => v(i) ? i.value = !1 : i = !1)
            }, {
              default: d(() => [
                h(P(o(l)("cancel")), 1)
              ]),
              _: 1
            }),
            r(b, {
              type: "primary",
              loading: m.value,
              onClick: e[11] || (e[11] = (t) => y(f.value))
            }, {
              default: d(() => [
                h(P(o(l)("confirm")), 1)
              ]),
              _: 1
            }, 8, ["loading"])
          ])
        ]),
        default: d(() => [
          H((_(), V(x, {
            model: a,
            "label-width": "120px",
            ref_key: "formRef",
            ref: f,
            rules: U.value,
            class: "page-form"
          }, {
            default: d(() => [
              r(u, {
                label: o(l)("name")
              }, {
                default: d(() => [
                  r(n, {
                    modelValue: a.name,
                    "onUpdate:modelValue": e[0] || (e[0] = (t) => a.name = t),
                    clearable: "",
                    placeholder: o(l)("namePlaceholder"),
                    class: "input-width"
                  }, null, 8, ["modelValue", "placeholder"])
                ]),
                _: 1
              }, 8, ["label"]),
              r(u, {
                label: o(l)("desc")
              }, {
                default: d(() => [
                  r(n, {
                    modelValue: a.desc,
                    "onUpdate:modelValue": e[1] || (e[1] = (t) => a.desc = t),
                    clearable: "",
                    placeholder: o(l)("descPlaceholder"),
                    class: "input-width"
                  }, null, 8, ["modelValue", "placeholder"])
                ]),
                _: 1
              }, 8, ["label"]),
              r(u, {
                label: o(l)("image")
              }, {
                default: d(() => [
                  r(p, {
                    modelValue: a.image,
                    "onUpdate:modelValue": e[2] || (e[2] = (t) => a.image = t)
                  }, null, 8, ["modelValue"])
                ]),
                _: 1
              }, 8, ["label"]),
              r(u, {
                label: o(l)("banner")
              }, {
                default: d(() => [
                  r(p, {
                    modelValue: a.banner,
                    "onUpdate:modelValue": e[3] || (e[3] = (t) => a.banner = t)
                  }, null, 8, ["modelValue"])
                ]),
                _: 1
              }, 8, ["label"]),
              r(u, {
                label: o(l)("unit")
              }, {
                default: d(() => [
                  r(n, {
                    modelValue: a.unit,
                    "onUpdate:modelValue": e[4] || (e[4] = (t) => a.unit = t),
                    clearable: "",
                    placeholder: o(l)("unitPlaceholder"),
                    class: "input-width"
                  }, null, 8, ["modelValue", "placeholder"])
                ]),
                _: 1
              }, 8, ["label"]),
              r(u, {
                label: o(l)("num")
              }, {
                default: d(() => [
                  r(E, {
                    modelValue: a.num,
                    "onUpdate:modelValue": e[5] || (e[5] = (t) => a.num = t),
                    clearable: "",
                    placeholder: o(l)("numPlaceholder"),
                    class: "input-width",
                    min: 0,
                    max: "100"
                  }, null, 8, ["modelValue", "placeholder"])
                ]),
                _: 1
              }, 8, ["label"]),
              r(u, {
                label: o(l)("content")
              }, {
                default: d(() => [
                  r(D, {
                    modelValue: a.content,
                    "onUpdate:modelValue": e[6] || (e[6] = (t) => a.content = t)
                  }, null, 8, ["modelValue"])
                ]),
                _: 1
              }, 8, ["label"]),
              r(u, {
                label: o(l)("value")
              }, {
                default: d(() => [
                  r(n, {
                    modelValue: a.value,
                    "onUpdate:modelValue": e[7] || (e[7] = (t) => a.value = t),
                    clearable: "",
                    placeholder: o(l)("valuePlaceholder"),
                    class: "input-width"
                  }, null, 8, ["modelValue", "placeholder"])
                ]),
                _: 1
              }, 8, ["label"]),
              r(u, {
                label: o(l)("price")
              }, {
                default: d(() => [
                  r(n, {
                    modelValue: a.price,
                    "onUpdate:modelValue": e[8] || (e[8] = (t) => a.price = t),
                    clearable: "",
                    placeholder: o(l)("pricePlaceholder"),
                    class: "input-width"
                  }, null, 8, ["modelValue", "placeholder"])
                ]),
                _: 1
              }, 8, ["label"]),
              r(u, {
                label: o(l)("sort")
              }, {
                default: d(() => [
                  r(n, {
                    modelValue: a.sort,
                    "onUpdate:modelValue": e[9] || (e[9] = (t) => a.sort = t),
                    clearable: "",
                    placeholder: o(l)("sortPlaceholder"),
                    class: "input-width"
                  }, null, 8, ["modelValue", "placeholder"])
                ]),
                _: 1
              }, 8, ["label"])
            ]),
            _: 1
          }, 8, ["model", "rules"])), [
            [B, m.value]
          ])
        ]),
        _: 1
      }, 8, ["modelValue", "title"]);
    };
  }
});
export {
  Ve as default
};
