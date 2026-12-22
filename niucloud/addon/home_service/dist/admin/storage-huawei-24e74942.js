import { ElRadio as K, ElRadioGroup as q, ElFormItem as F, ElInput as R, ElForm as C, ElButton as A, ElDialog as I, ElLoadingDirective as N } from "element-plus/es";
import { defineComponent as T, ref as _, reactive as j, computed as O, openBlock as V, createBlock as y, unref as t, withCtx as i, createElementVNode as g, createVNode as o, createTextVNode as f, toDisplayString as c, withDirectives as $ } from "vue";
import { t as l } from "/admin/assets/shared/admin-lang.js";
import { editStorage as G, getStorageInfo as L } from "/admin/assets/shared/core-shared.js";
const z = { class: "form-tip" }, H = { class: "form-tip" }, J = { class: "dialog-footer" }, ee = /* @__PURE__ */ T({
  __name: "storage-huawei",
  emits: ["complete"],
  setup(M, { expose: k, emit: E }) {
    const m = _(!1), s = _(!0), h = {
      storage_type: "",
      bucket: "",
      access_key: "",
      secret_key: "",
      endpoint: "",
      domain: "",
      is_use: ""
    }, a = j({ ...h }), b = _(), D = O(() => ({
      bucket: [
        { required: !0, message: l("huaweiBucketPlaceholder"), trigger: "blur" }
      ],
      access_key: [
        { required: !0, message: l("huaweiAccessKeyPlaceholder"), trigger: "blur" }
      ],
      secret_key: [
        { required: !0, message: l("huaweiSecretKeyPlaceholder"), trigger: "blur" }
      ],
      endpoint: [
        { required: !0, message: l("huaweiEndpointPlaceholder"), trigger: "blur" }
      ],
      domain: [
        { required: !0, message: l("domainPlaceholder"), trigger: "blur" }
      ]
    })), P = E, U = async (u) => {
      s.value || !u || await u.validate(async (e) => {
        e && (s.value = !0, G(a).then((w) => {
          s.value = !1, m.value = !1, P("complete");
        }).catch(() => {
          s.value = !1;
        }));
      });
    };
    return k({
      showDialog: m,
      setFormData: async (u = null) => {
        if (s.value = !0, Object.assign(a, h), u) {
          const e = await (await L(u.storage_type)).data;
          Object.keys(a).forEach((d) => {
            e[d] != null && (a[d] = e[d]), e.params[d] != null && (a[d] = e.params[d].value);
          });
        }
        s.value = !1;
      }
    }), (u, e) => {
      const d = K, w = q, n = F, p = R, x = C, v = A, B = I, S = N;
      return V(), y(B, {
        modelValue: m.value,
        "onUpdate:modelValue": e[8] || (e[8] = (r) => m.value = r),
        title: t(l)("huaweiStorage"),
        width: "580px",
        "destroy-on-close": !0
      }, {
        footer: i(() => [
          g("span", J, [
            o(v, {
              onClick: e[6] || (e[6] = (r) => m.value = !1)
            }, {
              default: i(() => [
                f(c(t(l)("cancel")), 1)
              ]),
              _: 1
            }),
            o(v, {
              type: "primary",
              loading: s.value,
              onClick: e[7] || (e[7] = (r) => U(b.value))
            }, {
              default: i(() => [
                f(c(t(l)("confirm")), 1)
              ]),
              _: 1
            }, 8, ["loading"])
          ])
        ]),
        default: i(() => [
          $((V(), y(x, {
            model: a,
            "label-width": "140px",
            ref_key: "formRef",
            ref: b,
            rules: D.value,
            class: "page-form"
          }, {
            default: i(() => [
              o(n, {
                label: t(l)("isUse")
              }, {
                default: i(() => [
                  o(w, {
                    modelValue: a.is_use,
                    "onUpdate:modelValue": e[0] || (e[0] = (r) => a.is_use = r)
                  }, {
                    default: i(() => [
                      o(d, { label: "1" }, {
                        default: i(() => [
                          f(c(t(l)("startUsing")), 1)
                        ]),
                        _: 1
                      }),
                      o(d, { label: "0" }, {
                        default: i(() => [
                          f(c(t(l)("statusDeactivate")), 1)
                        ]),
                        _: 1
                      })
                    ]),
                    _: 1
                  }, 8, ["modelValue"])
                ]),
                _: 1
              }, 8, ["label"]),
              o(n, {
                label: t(l)("huaweiBucket"),
                prop: "bucket"
              }, {
                default: i(() => [
                  o(p, {
                    modelValue: a.bucket,
                    "onUpdate:modelValue": e[1] || (e[1] = (r) => a.bucket = r),
                    placeholder: t(l)("huaweiBucketPlaceholder"),
                    class: "input-width",
                    "show-word-limit": "",
                    clearable: ""
                  }, null, 8, ["modelValue", "placeholder"]),
                  g("div", z, c(t(l)("huaweiBucketTips")), 1)
                ]),
                _: 1
              }, 8, ["label"]),
              o(n, {
                label: t(l)("huaweiAccessKey"),
                prop: "access_key"
              }, {
                default: i(() => [
                  o(p, {
                    modelValue: a.access_key,
                    "onUpdate:modelValue": e[2] || (e[2] = (r) => a.access_key = r),
                    placeholder: t(l)("huaweiAccessKeyPlaceholder"),
                    class: "input-width",
                    clearable: ""
                  }, null, 8, ["modelValue", "placeholder"])
                ]),
                _: 1
              }, 8, ["label"]),
              o(n, {
                label: t(l)("huaweiSecretKey"),
                prop: "secret_key"
              }, {
                default: i(() => [
                  o(p, {
                    modelValue: a.secret_key,
                    "onUpdate:modelValue": e[3] || (e[3] = (r) => a.secret_key = r),
                    placeholder: t(l)("huaweiSecretKeyPlaceholder"),
                    class: "input-width",
                    clearable: ""
                  }, null, 8, ["modelValue", "placeholder"])
                ]),
                _: 1
              }, 8, ["label"]),
              o(n, {
                label: t(l)("huaweiEndpoint"),
                prop: "endpoint"
              }, {
                default: i(() => [
                  o(p, {
                    modelValue: a.endpoint,
                    "onUpdate:modelValue": e[4] || (e[4] = (r) => a.endpoint = r),
                    placeholder: t(l)("huaweiEndpointPlaceholder"),
                    class: "input-width",
                    clearable: ""
                  }, null, 8, ["modelValue", "placeholder"]),
                  g("div", H, c(t(l)("huaweiEndpointTips")), 1)
                ]),
                _: 1
              }, 8, ["label"]),
              o(n, {
                label: t(l)("domain"),
                prop: "domain"
              }, {
                default: i(() => [
                  o(p, {
                    modelValue: a.domain,
                    "onUpdate:modelValue": e[5] || (e[5] = (r) => a.domain = r),
                    placeholder: t(l)("domainPlaceholder"),
                    class: "input-width",
                    clearable: ""
                  }, null, 8, ["modelValue", "placeholder"])
                ]),
                _: 1
              }, 8, ["label"])
            ]),
            _: 1
          }, 8, ["model", "rules"])), [
            [S, s.value]
          ])
        ]),
        _: 1
      }, 8, ["modelValue", "title"]);
    };
  }
});
export {
  ee as default
};
