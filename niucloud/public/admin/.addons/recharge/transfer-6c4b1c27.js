import { ElAlert as I, ElCard as k, ElInput as E, ElFormItem as P, ElForm as T, ElButton as D, ElLoadingDirective as F } from "element-plus/es";
import { _ as S } from "./index.vue_vue_type_style_index_0_lang-db153cbd.js";
import { defineComponent as U, ref as w, reactive as B, computed as N, openBlock as y, createElementBlock as R, createVNode as a, withCtx as r, createElementVNode as c, toDisplayString as _, unref as o, withDirectives as K, createBlock as M, createTextVNode as $ } from "vue";
import { t as l } from "/admin/assets/shared/admin-lang.js";
import { getTransferInfo as j, setTransferInfo as A } from "/admin/assets/shared/core-shared.js";
import { useRoute as L } from "vue-router";
import "/admin/assets/shared/core-shared.js";

import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
const q = { class: "main-container" }, z = { class: "flex justify-between items-center" }, G = { class: "text-page-title" }, H = { class: "mt-[20px]" }, J = { class: "!text-[14px]" }, O = { class: "panel-title !text-sm" }, Q = { class: "form-tip" }, W = { class: "form-tip" }, X = { class: "input-width" }, Y = { class: "form-tip" }, Z = { class: "input-width" }, ee = { class: "form-tip" }, te = { class: "input-width" }, ae = { class: "input-width" }, oe = { class: "fixed-footer-wrap" }, ce = { class: "fixed-footer" }, be = /* @__PURE__ */ U({
  __name: "transfer",
  setup(le) {
    const b = L().meta.title, n = w(!1), e = B({ ...{
      wechatpay_config: {
        mch_id: "",
        mch_secret_key: "",
        mch_secret_cert: "",
        mch_public_cert_path: "",
        wechat_public_cert_path: "",
        wechat_public_cert_id: ""
      },
      alipay_config: {
        app_secret_cert: "",
        app_public_cert_path: "",
        alipay_public_cert_path: "",
        alipay_root_cert_path: "",
        app_id: ""
      }
    } });
    (async () => {
      n.value = !0;
      const s = await (await j("transfer")).data;
      s && s.length && (e.wechatpay_config = s[0].config, e.alipay_config = s[1].config), n.value = !1;
    })();
    const u = w(), g = N(() => ({
      // 'wechatpay_config.mch_id': [
      //     { required: true, message: t('mchIdPlaceholder'), trigger: 'blur' }
      // ],
      // 'wechatpay_config.mch_secret_key': [
      //     { required: true, message: t('mchSecretKeyPlaceholder'), trigger: 'blur' }
      // ],
      // 'wechatpay_config.mch_secret_cert': [
      //     { required: true, message: t('mchSecretCertPlaceholder'), trigger: 'blur' }
      // ],
      // 'wechatpay_config.mch_public_cert_path': [
      //     { required: true, message: t('mchPublicCertPathPlaceholder'), trigger: 'blur' }
      // ],
      // 'alipay_config.app_id': [
      //     { required: true, message: t('appIdPlaceholder'), trigger: 'blur' }
      // ],
      // 'alipay_config.app_secret_cert': [
      //     { required: true, message: t('appSecretCertPlaceholder'), trigger: 'blur' }
      // ],
      // 'alipay_config.app_public_cert_path': [
      //     { required: true, message: t('appPublicCertPathPlaceholder'), trigger: 'blur' }
      // ],
      // 'alipay_config.alipay_public_cert_path': [
      //     { required: true, message: t('alipayPublicCertPathPlaceholder'), trigger: 'blur' }
      // ],
      // 'alipay_config.alipay_root_cert_path': [
      //     { required: true, message: t('alipayRootCertPathPlaceholder'), trigger: 'blur' }
      // ]
    })), v = async (s) => {
      n.value || !s || await s.validate(async (t) => {
        t && (n.value = !0, A(e).then((d) => {
          n.value = !1;
        }).catch(() => {
          n.value = !1;
        }));
      });
    };
    return (s, t) => {
      const f = I, d = k, m = E, p = P, h = S, V = T, x = D, C = F;
      return y(), R("div", q, [
        a(d, {
          class: "box-card !border-none",
          shadow: "never"
        }, {
          default: r(() => [
            c("div", z, [
              c("span", G, _(o(b)), 1)
            ]),
            c("div", H, [
              a(f, {
                type: "warning",
                "show-icon": ""
              }, {
                title: r(() => [
                  c("span", J, _(o(l)("operationTip")), 1)
                ]),
                _: 1
              })
            ])
          ]),
          _: 1
        }),
        K((y(), M(V, {
          class: "page-form",
          model: e,
          "label-width": "200px",
          ref_key: "formRef",
          ref: u,
          rules: g.value
        }, {
          default: r(() => [
            a(d, {
              class: "box-card mt-[15px] !border-none",
              shadow: "never"
            }, {
              default: r(() => [
                c("h3", O, _(o(l)("wechatpay")), 1),
                a(p, {
                  label: o(l)("mchId"),
                  prop: "wechatpay_config.mch_id"
                }, {
                  default: r(() => [
                    a(m, {
                      modelValue: e.wechatpay_config.mch_id,
                      "onUpdate:modelValue": t[0] || (t[0] = (i) => e.wechatpay_config.mch_id = i),
                      modelModifiers: { trim: !0 },
                      placeholder: o(l)("mchIdPlaceholder"),
                      class: "input-width",
                      maxlength: "32",
                      "show-word-limit": "",
                      clearable: ""
                    }, null, 8, ["modelValue", "placeholder"]),
                    c("div", Q, _(o(l)("mchIdTips")), 1)
                  ]),
                  _: 1
                }, 8, ["label"]),
                a(p, {
                  label: o(l)("mchSecretKey"),
                  prop: "wechatpay_config.mch_secret_key"
                }, {
                  default: r(() => [
                    a(m, {
                      modelValue: e.wechatpay_config.mch_secret_key,
                      "onUpdate:modelValue": t[1] || (t[1] = (i) => e.wechatpay_config.mch_secret_key = i),
                      modelModifiers: { trim: !0 },
                      placeholder: o(l)("mchSecretKeyPlaceholder"),
                      class: "input-width",
                      maxlength: "32",
                      "show-word-limit": "",
                      clearable: ""
                    }, null, 8, ["modelValue", "placeholder"]),
                    c("div", W, _(o(l)("mchSecretKeyTips")), 1)
                  ]),
                  _: 1
                }, 8, ["label"]),
                a(p, {
                  label: o(l)("mchSecretCert"),
                  prop: "wechatpay_config.mch_secret_cert"
                }, {
                  default: r(() => [
                    c("div", X, [
                      a(h, {
                        modelValue: e.wechatpay_config.mch_secret_cert,
                        "onUpdate:modelValue": t[2] || (t[2] = (i) => e.wechatpay_config.mch_secret_cert = i),
                        api: "sys/document/wechat"
                      }, null, 8, ["modelValue"])
                    ]),
                    c("div", Y, _(o(l)("mchSecretCertTips")), 1)
                  ]),
                  _: 1
                }, 8, ["label"]),
                a(p, {
                  label: o(l)("mchPublicCertPath"),
                  prop: "wechatpay_config.mch_public_cert_path"
                }, {
                  default: r(() => [
                    c("div", Z, [
                      a(h, {
                        modelValue: e.wechatpay_config.mch_public_cert_path,
                        "onUpdate:modelValue": t[3] || (t[3] = (i) => e.wechatpay_config.mch_public_cert_path = i),
                        api: "sys/document/wechat"
                      }, null, 8, ["modelValue"])
                    ]),
                    c("div", ee, _(o(l)("mchPublicCertPathTips")), 1)
                  ]),
                  _: 1
                }, 8, ["label"]),
                a(p, {
                  label: o(l)("wechatpayPublicCert"),
                  prop: "wechatpay_config.wechat_public_cert_path"
                }, {
                  default: r(() => [
                    c("div", te, [
                      a(h, {
                        modelValue: e.wechatpay_config.wechat_public_cert_path,
                        "onUpdate:modelValue": t[4] || (t[4] = (i) => e.wechatpay_config.wechat_public_cert_path = i),
                        api: "sys/document/wechat"
                      }, null, 8, ["modelValue"])
                    ])
                  ]),
                  _: 1
                }, 8, ["label"]),
                a(p, {
                  label: o(l)("wechatpayPublicCertId"),
                  prop: "wechatpay_config.wechat_public_cert_id"
                }, {
                  default: r(() => [
                    c("div", ae, [
                      a(m, {
                        modelValue: e.wechatpay_config.wechat_public_cert_id,
                        "onUpdate:modelValue": t[5] || (t[5] = (i) => e.wechatpay_config.wechat_public_cert_id = i),
                        modelModifiers: { trim: !0 },
                        placeholder: "",
                        class: "input-width",
                        "show-word-limit": "",
                        clearable: ""
                      }, null, 8, ["modelValue"])
                    ])
                  ]),
                  _: 1
                }, 8, ["label"])
              ]),
              _: 1
            })
          ]),
          _: 1
        }, 8, ["model", "rules"])), [
          [C, n.value]
        ]),
        c("div", oe, [
          c("div", ce, [
            a(x, {
              type: "primary",
              loading: n.value,
              onClick: t[6] || (t[6] = (i) => v(u.value))
            }, {
              default: r(() => [
                $(_(o(l)("save")), 1)
              ]),
              _: 1
            }, 8, ["loading"])
          ])
        ])
      ]);
    };
  }
});
export {
  be as default
};
