import { ElRadio as P, ElRadioGroup as F, ElFormItem as R, ElInput as C, ElForm as q, ElButton as B, ElDialog as I, ElLoadingDirective as K } from "element-plus/es";
import { defineComponent as M, ref as _, reactive as N, computed as j, openBlock as b, createBlock as V, unref as t, withCtx as o, createElementVNode as O, createVNode as r, createTextVNode as m, toDisplayString as c, withDirectives as $ } from "vue";
import { t as l } from "/admin/assets/shared/admin-lang.js";
import { editSms as G, getSmsInfo as L } from "/admin/assets/shared/core-shared.js";
const T = { class: "dialog-footer" }, Y = /* @__PURE__ */ M({
  __name: "sms-huawei",
  emits: ["complete"],
  setup(z, { expose: y, emit: D }) {
    const d = _(!1), u = _(!0), g = {
      sms_type: "",
      sign: "",
      app_key: "",
      app_secret: "",
      is_use: ""
    }, a = N({ ...g }), v = _(), S = j(() => ({
      sign: [
        { required: !0, message: l("huaweiSignPlaceholder"), trigger: "blur" }
      ],
      app_key: [
        { required: !0, message: l("huaweiAppKeyPlaceholder"), trigger: "blur" }
      ],
      app_secret: [
        { required: !0, message: l("huaweiAppSecretPlaceholder"), trigger: "blur" }
      ]
    })), E = D, x = async (n) => {
      u.value || !n || await n.validate(async (e) => {
        e && (u.value = !0, G(a).then((h) => {
          u.value = !1, d.value = !1, E("complete");
        }).catch(() => {
          u.value = !1;
        }));
      });
    };
    return y({
      showDialog: d,
      setFormData: async (n = null) => {
        if (u.value = !0, Object.assign(a, g), n) {
          const e = await (await L(n.sms_type)).data;
          Object.keys(a).forEach((s) => {
            e[s] != null && (a[s] = e[s]), e.params[s] != null && (a[s] = e.params[s].value);
          });
        }
        u.value = !1;
      }
    }), (n, e) => {
      const s = P, h = F, p = R, f = C, U = q, w = B, k = I, A = K;
      return b(), V(k, {
        modelValue: d.value,
        "onUpdate:modelValue": e[6] || (e[6] = (i) => d.value = i),
        title: t(l)("huaweiSms"),
        width: "580px",
        "destroy-on-close": !0
      }, {
        footer: o(() => [
          O("span", T, [
            r(w, {
              onClick: e[4] || (e[4] = (i) => d.value = !1)
            }, {
              default: o(() => [
                m(c(t(l)("cancel")), 1)
              ]),
              _: 1
            }),
            r(w, {
              type: "primary",
              loading: u.value,
              onClick: e[5] || (e[5] = (i) => x(v.value))
            }, {
              default: o(() => [
                m(c(t(l)("confirm")), 1)
              ]),
              _: 1
            }, 8, ["loading"])
          ])
        ]),
        default: o(() => [
          $((b(), V(U, {
            model: a,
            "label-width": "140px",
            ref_key: "formRef",
            ref: v,
            rules: S.value,
            class: "page-form"
          }, {
            default: o(() => [
              r(p, {
                label: t(l)("isUse")
              }, {
                default: o(() => [
                  r(h, {
                    modelValue: a.is_use,
                    "onUpdate:modelValue": e[0] || (e[0] = (i) => a.is_use = i)
                  }, {
                    default: o(() => [
                      r(s, { label: 1 }, {
                        default: o(() => [
                          m(c(t(l)("startUsing")), 1)
                        ]),
                        _: 1
                      }),
                      r(s, { label: 0 }, {
                        default: o(() => [
                          m(c(t(l)("statusDeactivate")), 1)
                        ]),
                        _: 1
                      })
                    ]),
                    _: 1
                  }, 8, ["modelValue"])
                ]),
                _: 1
              }, 8, ["label"]),
              r(p, {
                label: t(l)("huaweiSign"),
                prop: "sign"
              }, {
                default: o(() => [
                  r(f, {
                    modelValue: a.sign,
                    "onUpdate:modelValue": e[1] || (e[1] = (i) => a.sign = i),
                    modelModifiers: { trim: !0 },
                    placeholder: t(l)("huaweiSignPlaceholder"),
                    class: "input-width",
                    "show-word-limit": "",
                    clearable: ""
                  }, null, 8, ["modelValue", "placeholder"])
                ]),
                _: 1
              }, 8, ["label"]),
              r(p, {
                label: t(l)("huaweiAppKey"),
                prop: "app_key"
              }, {
                default: o(() => [
                  r(f, {
                    modelValue: a.app_key,
                    "onUpdate:modelValue": e[2] || (e[2] = (i) => a.app_key = i),
                    modelModifiers: { trim: !0 },
                    placeholder: t(l)("huaweiAppKeyPlaceholder"),
                    class: "input-width",
                    clearable: ""
                  }, null, 8, ["modelValue", "placeholder"])
                ]),
                _: 1
              }, 8, ["label"]),
              r(p, {
                label: t(l)("huaweiAppSecret"),
                prop: "app_secret"
              }, {
                default: o(() => [
                  r(f, {
                    modelValue: a.app_secret,
                    "onUpdate:modelValue": e[3] || (e[3] = (i) => a.app_secret = i),
                    modelModifiers: { trim: !0 },
                    placeholder: t(l)("huaweiAppSecretPlaceholder"),
                    class: "input-width",
                    clearable: ""
                  }, null, 8, ["modelValue", "placeholder"])
                ]),
                _: 1
              }, 8, ["label"])
            ]),
            _: 1
          }, 8, ["model", "rules"])), [
            [A, u.value]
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
