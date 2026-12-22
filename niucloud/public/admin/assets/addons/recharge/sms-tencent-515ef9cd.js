import { ElRadio as x, ElRadioGroup as F, ElFormItem as R, ElInput as q, ElForm as C, ElButton as M, ElDialog as A, ElLoadingDirective as B } from "element-plus/es";
import { defineComponent as K, ref as f, reactive as N, computed as j, openBlock as h, createBlock as w, unref as a, withCtx as n, createElementVNode as O, createVNode as o, createTextVNode as p, toDisplayString as _, withDirectives as $ } from "vue";
import { t } from "/admin/assets/shared/admin-lang.js";
import { editSms as G, getSmsInfo as L } from "/admin/assets/shared/core-shared.js";
const T = { class: "dialog-footer" }, Y = /* @__PURE__ */ K({
  __name: "sms-tencent",
  emits: ["complete"],
  setup(z, { expose: y, emit: S }) {
    const u = f(!1), s = f(!0), g = {
      sms_type: "",
      sign: "",
      access_key: "",
      secret_key: "",
      is_use: "",
      app_id: "",
      secret_id: ""
    }, l = N({ ...g }), v = f(), D = j(() => ({
      sign: [
        { required: !0, message: t("tencentSignPlaceholder"), trigger: "blur" }
      ],
      app_id: [
        { required: !0, message: t("tencentAppIdPlaceholder"), trigger: "blur" }
      ],
      secret_id: [
        { required: !0, message: t("tencentSecretIdPlaceholder"), trigger: "blur" }
      ],
      secret_key: [
        { required: !0, message: t("tencentSecretKeyPlaceholder"), trigger: "blur" }
      ]
    })), E = S, I = async (i) => {
      s.value || !i || await i.validate(async (e) => {
        e && (s.value = !0, G(l).then((b) => {
          s.value = !1, u.value = !1, E("complete");
        }).catch(() => {
          s.value = !1;
        }));
      });
    };
    return y({
      showDialog: u,
      setFormData: async (i = null) => {
        if (s.value = !0, Object.assign(l, g), i) {
          const e = await (await L(i.sms_type)).data;
          Object.keys(l).forEach((d) => {
            e[d] != null && (l[d] = e[d]), e.params[d] != null && (l[d] = e.params[d].value);
          });
        }
        s.value = !1;
      }
    }), (i, e) => {
      const d = x, b = F, c = R, m = q, P = C, V = M, U = A, k = B;
      return h(), w(U, {
        modelValue: u.value,
        "onUpdate:modelValue": e[7] || (e[7] = (r) => u.value = r),
        title: a(t)("tencentSms"),
        width: "580px",
        "destroy-on-close": !0
      }, {
        footer: n(() => [
          O("span", T, [
            o(V, {
              onClick: e[5] || (e[5] = (r) => u.value = !1)
            }, {
              default: n(() => [
                p(_(a(t)("cancel")), 1)
              ]),
              _: 1
            }),
            o(V, {
              type: "primary",
              loading: s.value,
              onClick: e[6] || (e[6] = (r) => I(v.value))
            }, {
              default: n(() => [
                p(_(a(t)("confirm")), 1)
              ]),
              _: 1
            }, 8, ["loading"])
          ])
        ]),
        default: n(() => [
          $((h(), w(P, {
            model: l,
            "label-width": "140px",
            ref_key: "formRef",
            ref: v,
            rules: D.value,
            class: "page-form"
          }, {
            default: n(() => [
              o(c, {
                label: a(t)("isUse")
              }, {
                default: n(() => [
                  o(b, {
                    modelValue: l.is_use,
                    "onUpdate:modelValue": e[0] || (e[0] = (r) => l.is_use = r)
                  }, {
                    default: n(() => [
                      o(d, { label: 1 }, {
                        default: n(() => [
                          p(_(a(t)("startUsing")), 1)
                        ]),
                        _: 1
                      }),
                      o(d, { label: 0 }, {
                        default: n(() => [
                          p(_(a(t)("statusDeactivate")), 1)
                        ]),
                        _: 1
                      })
                    ]),
                    _: 1
                  }, 8, ["modelValue"])
                ]),
                _: 1
              }, 8, ["label"]),
              o(c, {
                label: a(t)("tencentSign"),
                prop: "sign"
              }, {
                default: n(() => [
                  o(m, {
                    modelValue: l.sign,
                    "onUpdate:modelValue": e[1] || (e[1] = (r) => l.sign = r),
                    modelModifiers: { trim: !0 },
                    placeholder: a(t)("tencentSignPlaceholder"),
                    class: "input-width",
                    "show-word-limit": "",
                    clearable: ""
                  }, null, 8, ["modelValue", "placeholder"])
                ]),
                _: 1
              }, 8, ["label"]),
              o(c, {
                label: a(t)("tencentAppId"),
                prop: "app_id"
              }, {
                default: n(() => [
                  o(m, {
                    modelValue: l.app_id,
                    "onUpdate:modelValue": e[2] || (e[2] = (r) => l.app_id = r),
                    modelModifiers: { trim: !0 },
                    placeholder: a(t)("tencentAppIdPlaceholder"),
                    class: "input-width",
                    "show-word-limit": "",
                    clearable: ""
                  }, null, 8, ["modelValue", "placeholder"])
                ]),
                _: 1
              }, 8, ["label"]),
              o(c, {
                label: a(t)("tencentSecretId"),
                prop: "secret_id"
              }, {
                default: n(() => [
                  o(m, {
                    modelValue: l.secret_id,
                    "onUpdate:modelValue": e[3] || (e[3] = (r) => l.secret_id = r),
                    modelModifiers: { trim: !0 },
                    placeholder: a(t)("tencentSecretIdPlaceholder"),
                    class: "input-width",
                    clearable: ""
                  }, null, 8, ["modelValue", "placeholder"])
                ]),
                _: 1
              }, 8, ["label"]),
              o(c, {
                label: a(t)("tencentSecretKey"),
                prop: "secret_key"
              }, {
                default: n(() => [
                  o(m, {
                    modelValue: l.secret_key,
                    "onUpdate:modelValue": e[4] || (e[4] = (r) => l.secret_key = r),
                    modelModifiers: { trim: !0 },
                    placeholder: a(t)("tencentSecretKeyPlaceholder"),
                    class: "input-width",
                    clearable: ""
                  }, null, 8, ["modelValue", "placeholder"])
                ]),
                _: 1
              }, 8, ["label"])
            ]),
            _: 1
          }, 8, ["model", "rules"])), [
            [k, s.value]
          ])
        ]),
        _: 1
      }, 8, ["modelValue", "title"]);
    };
  }
});
export {
  Y as default
};
