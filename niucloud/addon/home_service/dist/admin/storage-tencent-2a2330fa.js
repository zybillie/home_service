import { ElRadio as K, ElRadioGroup as q, ElFormItem as F, ElInput as M, ElForm as R, ElButton as C, ElDialog as A, ElLoadingDirective as I } from "element-plus/es";
import { defineComponent as N, ref as _, reactive as j, computed as O, openBlock as y, createBlock as k, unref as o, withCtx as n, createElementVNode as h, createVNode as a, createTextVNode as f, toDisplayString as p, withDirectives as T } from "vue";
import { t as l } from "/admin/assets/shared/admin-lang.js";
import { editStorage as $, getStorageInfo as G } from "/admin/assets/shared/core-shared.js";
const L = { class: "form-tip" }, z = { class: "dialog-footer" }, Z = /* @__PURE__ */ N({
  __name: "storage-tencent",
  emits: ["complete"],
  setup(H, { expose: w, emit: D }) {
    const c = _(!1), d = _(!0), g = {
      storage_type: "",
      bucket: "",
      access_key: "",
      secret_key: "",
      domain: "",
      is_use: "",
      region: ""
    }, t = j({ ...g }), b = _(), P = O(() => ({
      bucket: [
        { required: !0, message: l("tencentBucketPlaceholder"), trigger: "blur" }
      ],
      access_key: [
        { required: !0, message: l("tencentAccessKeyPlaceholder"), trigger: "blur" }
      ],
      secret_key: [
        { required: !0, message: l("tencentSecretKeyPlaceholder"), trigger: "blur" }
      ],
      region: [
        { required: !0, message: l("regionPlaceholder"), trigger: "blur" }
      ],
      domain: [
        { required: !0, message: l("domainPlaceholder"), trigger: "blur" }
      ]
    })), E = D, U = async (i) => {
      d.value || !i || await i.validate(async (e) => {
        e && (d.value = !0, $(t).then((v) => {
          d.value = !1, c.value = !1, E("complete");
        }).catch(() => {
          d.value = !1;
        }));
      });
    };
    return w({
      showDialog: c,
      setFormData: async (i = null) => {
        if (d.value = !0, Object.assign(t, g), i) {
          const e = await (await G(i.storage_type)).data;
          Object.keys(t).forEach((s) => {
            e[s] != null && (t[s] = e[s]), e.params[s] != null && (t[s] = e.params[s].value);
          });
        }
        d.value = !1;
      }
    }), (i, e) => {
      const s = K, v = q, u = F, m = M, x = R, V = C, B = A, S = I;
      return y(), k(B, {
        modelValue: c.value,
        "onUpdate:modelValue": e[8] || (e[8] = (r) => c.value = r),
        title: o(l)("tencentStorage"),
        width: "580px",
        "destroy-on-close": !0
      }, {
        footer: n(() => [
          h("span", z, [
            a(V, {
              onClick: e[6] || (e[6] = (r) => c.value = !1)
            }, {
              default: n(() => [
                f(p(o(l)("cancel")), 1)
              ]),
              _: 1
            }),
            a(V, {
              type: "primary",
              loading: d.value,
              onClick: e[7] || (e[7] = (r) => U(b.value))
            }, {
              default: n(() => [
                f(p(o(l)("confirm")), 1)
              ]),
              _: 1
            }, 8, ["loading"])
          ])
        ]),
        default: n(() => [
          T((y(), k(x, {
            model: t,
            "label-width": "140px",
            ref_key: "formRef",
            ref: b,
            rules: P.value,
            class: "page-form"
          }, {
            default: n(() => [
              a(u, {
                label: o(l)("isUse")
              }, {
                default: n(() => [
                  a(v, {
                    modelValue: t.is_use,
                    "onUpdate:modelValue": e[0] || (e[0] = (r) => t.is_use = r)
                  }, {
                    default: n(() => [
                      a(s, { label: "1" }, {
                        default: n(() => [
                          f(p(o(l)("startUsing")), 1)
                        ]),
                        _: 1
                      }),
                      a(s, { label: "0" }, {
                        default: n(() => [
                          f(p(o(l)("statusDeactivate")), 1)
                        ]),
                        _: 1
                      })
                    ]),
                    _: 1
                  }, 8, ["modelValue"])
                ]),
                _: 1
              }, 8, ["label"]),
              a(u, {
                label: o(l)("tencentBucket"),
                prop: "bucket"
              }, {
                default: n(() => [
                  a(m, {
                    modelValue: t.bucket,
                    "onUpdate:modelValue": e[1] || (e[1] = (r) => t.bucket = r),
                    modelModifiers: { trim: !0 },
                    placeholder: o(l)("tencentBucketPlaceholder"),
                    class: "input-width",
                    "show-word-limit": "",
                    clearable: ""
                  }, null, 8, ["modelValue", "placeholder"]),
                  h("div", L, p(o(l)("tencentBucketTips")), 1)
                ]),
                _: 1
              }, 8, ["label"]),
              a(u, {
                label: o(l)("tencentAccessKey"),
                prop: "access_key"
              }, {
                default: n(() => [
                  a(m, {
                    modelValue: t.access_key,
                    "onUpdate:modelValue": e[2] || (e[2] = (r) => t.access_key = r),
                    modelModifiers: { trim: !0 },
                    placeholder: o(l)("tencentAccessKeyPlaceholder"),
                    class: "input-width",
                    clearable: ""
                  }, null, 8, ["modelValue", "placeholder"])
                ]),
                _: 1
              }, 8, ["label"]),
              a(u, {
                label: o(l)("tencentSecretKey"),
                prop: "secret_key"
              }, {
                default: n(() => [
                  a(m, {
                    modelValue: t.secret_key,
                    "onUpdate:modelValue": e[3] || (e[3] = (r) => t.secret_key = r),
                    modelModifiers: { trim: !0 },
                    placeholder: o(l)("tencentSecretKeyPlaceholder"),
                    class: "input-width",
                    clearable: ""
                  }, null, 8, ["modelValue", "placeholder"])
                ]),
                _: 1
              }, 8, ["label"]),
              a(u, {
                label: o(l)("region"),
                prop: "region"
              }, {
                default: n(() => [
                  a(m, {
                    modelValue: t.region,
                    "onUpdate:modelValue": e[4] || (e[4] = (r) => t.region = r),
                    modelModifiers: { trim: !0 },
                    placeholder: o(l)("regionPlaceholder"),
                    class: "input-width",
                    clearable: ""
                  }, null, 8, ["modelValue", "placeholder"])
                ]),
                _: 1
              }, 8, ["label"]),
              a(u, {
                label: o(l)("domain"),
                prop: "domain"
              }, {
                default: n(() => [
                  a(m, {
                    modelValue: t.domain,
                    "onUpdate:modelValue": e[5] || (e[5] = (r) => t.domain = r),
                    modelModifiers: { trim: !0 },
                    placeholder: o(l)("domainPlaceholder"),
                    class: "input-width",
                    clearable: ""
                  }, null, 8, ["modelValue", "placeholder"])
                ]),
                _: 1
              }, 8, ["label"])
            ]),
            _: 1
          }, 8, ["model", "rules"])), [
            [S, d.value]
          ])
        ]),
        _: 1
      }, 8, ["modelValue", "title"]);
    };
  }
});
export {
  Z as default
};
