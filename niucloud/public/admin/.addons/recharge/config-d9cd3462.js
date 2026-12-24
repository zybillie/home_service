import { ElPageHeader as j, ElCard as O, ElInput as I, ElFormItem as K, ElRadio as L, ElRadioGroup as W, ElForm as F, ElButton as Q, ElLoadingDirective as G } from "element-plus/es";
import H from "./index-86e9d9b0.js";
import { defineComponent as J, ref as V, reactive as k, computed as X, watch as Y, openBlock as f, createElementBlock as Z, createVNode as t, withCtx as a, unref as o, withDirectives as ee, createBlock as v, createElementVNode as s, toDisplayString as n, createCommentVNode as x, createTextVNode as b } from "vue";
import { t as e } from "/admin/assets/shared/admin-lang.js";
import { getWechatConfig as oe, getWechatStatic as te, editWechatConfig as le } from "/admin/assets/shared/core-shared.js";
import { d as ae } from "./index-e324f98a.js";
import { ElMessage as P } from "element-plus";
import { ArrowLeft as re } from "@element-plus/icons-vue";
import { useRoute as ie, useRouter as ne } from "vue-router";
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
const se = { class: "main-container" }, de = { class: "panel-title !text-sm" }, pe = { class: "form-tip" }, ce = { class: "panel-title !text-sm" }, ue = { class: "form-tip" }, me = { class: "form-tip" }, _e = { class: "form-tip" }, he = { class: "panel-title !text-sm" }, fe = { class: "form-tip" }, be = { class: "form-tip" }, ge = { class: "form-tip" }, ve = { class: "form-tip" }, we = { class: "form-tip" }, ye = { class: "flex" }, Ve = { class: "panel-title !text-sm" }, ke = { class: "form-tip" }, xe = { class: "fixed-footer-wrap" }, Pe = { class: "fixed-footer" }, Ge = /* @__PURE__ */ J({
  __name: "config",
  setup(Ee) {
    const E = ie(), S = ne(), M = E.meta.title, C = () => {
      S.push("/channel/wechat");
    }, m = V(!0), r = k({
      wechat_name: "",
      wechat_original: "",
      app_id: "",
      app_secret: "",
      qr_code: "",
      token: "",
      encoding_aes_key: "",
      encryption_type: "not_encrypt",
      is_authorization: 0,
      base_uri: ""
    }), w = V(), T = X(() => ({
      wechat_name: [
        { required: !0, message: e("wechatNamePlaceholder"), trigger: "blur" }
      ],
      wechat_original: [
        { required: !0, message: e("wechatOriginalPlaceholder"), trigger: "blur" }
      ],
      app_id: [
        { required: !0, message: e("appidPlaceholder"), trigger: "blur" }
      ],
      app_secret: [
        { required: !r.is_authorization, message: e("appSecretPlaceholder"), trigger: "blur" }
      ],
      token: [
        { required: !0, message: e("tokenPlaceholder"), trigger: "blur" }
      ],
      encoding_aes_key: [
        { required: !0, message: e("encodingAesKeyPlaceholder"), trigger: "blur" }
      ]
    }));
    oe().then((u) => {
      Object.assign(r, u.data), m.value = !1;
    });
    const c = k({
      business_domain: "",
      js_secure_domain: "",
      serve_url: "",
      web_auth_domain: ""
    });
    te().then((u) => {
      Object.assign(c, u.data), m.value = !1;
    });
    const { copy: U, isSupported: q, copied: y } = ae(), h = (u) => {
      if (!q.value) {
        P({
          message: e("notSupportCopy"),
          type: "warning"
        });
        return;
      }
      U(u);
    };
    Y(y, () => {
      y.value && P({
        message: e("copySuccess"),
        type: "success"
      });
    });
    const A = async (u) => {
      m.value || !u || await u.validate(async (l) => {
        l && (m.value = !0, le(r).then(() => {
          m.value = !1;
        }).catch(() => {
          m.value = !1;
        }));
      });
    };
    return (u, l) => {
      const B = j, _ = O, p = I, d = K, D = H, g = L, N = W, R = F, z = Q, $ = G;
      return f(), Z("div", se, [
        t(_, {
          class: "card !border-none",
          shadow: "never"
        }, {
          default: a(() => [
            t(B, {
              content: o(M),
              icon: o(re),
              onBack: l[0] || (l[0] = (i) => C())
            }, null, 8, ["content", "icon"])
          ]),
          _: 1
        }),
        ee((f(), v(R, {
          class: "page-form mt-[15px]",
          model: r,
          "label-width": "150px",
          ref_key: "formRef",
          ref: w,
          rules: T.value
        }, {
          default: a(() => [
            t(_, {
              class: "box-card !border-none",
              shadow: "never"
            }, {
              default: a(() => [
                s("h3", de, n(o(e)("wechatInfo")), 1),
                t(d, {
                  label: o(e)("wechatName"),
                  prop: "wechat_name"
                }, {
                  default: a(() => [
                    t(p, {
                      modelValue: r.wechat_name,
                      "onUpdate:modelValue": l[1] || (l[1] = (i) => r.wechat_name = i),
                      modelModifiers: { trim: !0 },
                      placeholder: o(e)("wechatNamePlaceholder"),
                      class: "input-width",
                      clearable: "",
                      readonly: r.is_authorization
                    }, null, 8, ["modelValue", "placeholder", "readonly"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                t(d, {
                  label: o(e)("wechatOriginal"),
                  prop: "wechat_original"
                }, {
                  default: a(() => [
                    t(p, {
                      modelValue: r.wechat_original,
                      "onUpdate:modelValue": l[2] || (l[2] = (i) => r.wechat_original = i),
                      modelModifiers: { trim: !0 },
                      placeholder: o(e)("wechatOriginalPlaceholder"),
                      class: "input-width",
                      clearable: "",
                      readonly: r.is_authorization
                    }, null, 8, ["modelValue", "placeholder", "readonly"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                t(d, {
                  label: o(e)("wechatQrcode"),
                  prop: "qr_code"
                }, {
                  default: a(() => [
                    t(D, {
                      modelValue: r.qr_code,
                      "onUpdate:modelValue": l[3] || (l[3] = (i) => r.qr_code = i)
                    }, null, 8, ["modelValue"]),
                    s("div", pe, n(o(e)("wechatQrcodeTips")), 1)
                  ]),
                  _: 1
                }, 8, ["label"])
              ]),
              _: 1
            }),
            t(_, {
              class: "box-card !border-none mt-[15px]",
              shadow: "never"
            }, {
              default: a(() => [
                s("h3", ce, n(o(e)("wechatDevelopInfo")), 1),
                t(d, {
                  label: o(e)("wechatAppid"),
                  prop: "app_id"
                }, {
                  default: a(() => [
                    t(p, {
                      modelValue: r.app_id,
                      "onUpdate:modelValue": l[4] || (l[4] = (i) => r.app_id = i),
                      modelModifiers: { trim: !0 },
                      placeholder: o(e)("appidPlaceholder"),
                      class: "input-width",
                      clearable: "",
                      readonly: r.is_authorization
                    }, null, 8, ["modelValue", "placeholder", "readonly"]),
                    s("div", ue, n(o(e)("wechatAppidTips")), 1)
                  ]),
                  _: 1
                }, 8, ["label"]),
                r.is_authorization ? x("", !0) : (f(), v(d, {
                  key: 0,
                  label: o(e)("wechatAppsecret"),
                  prop: "app_secret"
                }, {
                  default: a(() => [
                    t(p, {
                      modelValue: r.app_secret,
                      "onUpdate:modelValue": l[5] || (l[5] = (i) => r.app_secret = i),
                      modelModifiers: { trim: !0 },
                      placeholder: o(e)("appSecretPlaceholder"),
                      class: "input-width",
                      clearable: ""
                    }, null, 8, ["modelValue", "placeholder"]),
                    s("div", me, n(o(e)("wechatAppsecretTips")), 1)
                  ]),
                  _: 1
                }, 8, ["label"])),
                r.is_authorization ? x("", !0) : (f(), v(d, {
                  key: 1,
                  label: o(e)("wechatBaseUri"),
                  prop: "base_uri"
                }, {
                  default: a(() => [
                    t(p, {
                      modelValue: r.base_uri,
                      "onUpdate:modelValue": l[6] || (l[6] = (i) => r.base_uri = i),
                      modelModifiers: { trim: !0 },
                      placeholder: o(e)("wechatBaseUriPlaceholder"),
                      class: "input-width",
                      clearable: ""
                    }, null, 8, ["modelValue", "placeholder"]),
                    s("div", _e, n(o(e)("wechatBaseUriTips")), 1)
                  ]),
                  _: 1
                }, 8, ["label"]))
              ]),
              _: 1
            }),
            t(_, {
              class: "box-card !border-none mt-[15px]",
              shadow: "never"
            }, {
              default: a(() => [
                s("h3", he, n(o(e)("theServerSetting")), 1),
                t(d, { label: "URL" }, {
                  default: a(() => [
                    t(p, {
                      "model-value": c.serve_url,
                      placeholder: "Please input",
                      class: "input-width",
                      readonly: !0
                    }, {
                      append: a(() => [
                        s("div", {
                          class: "cursor-pointer",
                          onClick: l[7] || (l[7] = (i) => h(c.serve_url))
                        }, n(o(e)("copy")), 1)
                      ]),
                      _: 1
                    }, 8, ["model-value"])
                  ]),
                  _: 1
                }),
                t(d, {
                  label: "Token",
                  prop: "token"
                }, {
                  default: a(() => [
                    t(p, {
                      modelValue: r.token,
                      "onUpdate:modelValue": l[8] || (l[8] = (i) => r.token = i),
                      modelModifiers: { trim: !0 },
                      placeholder: o(e)("tokenPlaceholder"),
                      class: "input-width",
                      maxlength: "32",
                      "show-word-limit": "",
                      clearable: ""
                    }, null, 8, ["modelValue", "placeholder"]),
                    s("div", fe, n(o(e)("tokenTips")), 1)
                  ]),
                  _: 1
                }),
                t(d, {
                  label: "EncodingAESKey",
                  prop: "encoding_aes_key"
                }, {
                  default: a(() => [
                    t(p, {
                      modelValue: r.encoding_aes_key,
                      "onUpdate:modelValue": l[9] || (l[9] = (i) => r.encoding_aes_key = i),
                      modelModifiers: { trim: !0 },
                      placeholder: o(e)("encodingAesKeyPlaceholder"),
                      class: "input-width",
                      maxlength: "43",
                      "show-word-limit": "",
                      clearable: ""
                    }, null, 8, ["modelValue", "placeholder"]),
                    s("div", be, n(o(e)("encodingAESKeyTips")), 1)
                  ]),
                  _: 1
                }),
                t(d, {
                  label: o(e)("encryptionType"),
                  prop: "encryption_type"
                }, {
                  default: a(() => [
                    t(N, {
                      modelValue: r.encryption_type,
                      "onUpdate:modelValue": l[10] || (l[10] = (i) => r.encryption_type = i)
                    }, {
                      default: a(() => [
                        t(g, { label: "not_encrypt" }, {
                          default: a(() => [
                            b(n(o(e)("cleartextMode")), 1)
                          ]),
                          _: 1
                        }),
                        t(g, { label: "compatible" }, {
                          default: a(() => [
                            b(n(o(e)("compatibleMode")), 1)
                          ]),
                          _: 1
                        }),
                        t(g, { label: "safe" }, {
                          default: a(() => [
                            b(n(o(e)("safeMode")), 1)
                          ]),
                          _: 1
                        })
                      ]),
                      _: 1
                    }, 8, ["modelValue"]),
                    s("div", ge, n(o(e)("cleartextModeTips")), 1),
                    s("div", ve, n(o(e)("compatibleModeTips")), 1),
                    s("div", we, n(o(e)("safeModeTips")), 1)
                  ]),
                  _: 1
                }, 8, ["label"])
              ]),
              _: 1
            }),
            t(_, {
              class: "box-card !border-none mt-[15px]",
              shadow: "never"
            }, {
              default: a(() => [
                s("div", ye, [
                  s("h3", Ve, n(o(e)("functionSetting")), 1)
                ]),
                t(d, { label: "" }, {
                  default: a(() => [
                    s("div", ke, n(o(e)("functionSettingTips")), 1)
                  ]),
                  _: 1
                }),
                t(d, {
                  label: o(e)("businessDomain")
                }, {
                  default: a(() => [
                    t(p, {
                      "model-value": c.business_domain,
                      placeholder: "Please input",
                      class: "input-width",
                      readonly: !0
                    }, {
                      append: a(() => [
                        s("div", {
                          class: "cursor-pointer",
                          onClick: l[11] || (l[11] = (i) => h(c.business_domain))
                        }, n(o(e)("copy")), 1)
                      ]),
                      _: 1
                    }, 8, ["model-value"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                t(d, {
                  label: o(e)("jsSecureDomain")
                }, {
                  default: a(() => [
                    t(p, {
                      "model-value": c.js_secure_domain,
                      placeholder: "Please input",
                      class: "input-width",
                      readonly: !0
                    }, {
                      append: a(() => [
                        s("div", {
                          class: "cursor-pointer",
                          onClick: l[12] || (l[12] = (i) => h(c.business_domain))
                        }, n(o(e)("copy")), 1)
                      ]),
                      _: 1
                    }, 8, ["model-value"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                t(d, {
                  label: o(e)("webAuthDomain")
                }, {
                  default: a(() => [
                    t(p, {
                      "model-value": c.web_auth_domain,
                      placeholder: "Please input",
                      class: "input-width",
                      readonly: !0
                    }, {
                      append: a(() => [
                        s("div", {
                          class: "cursor-pointer",
                          onClick: l[13] || (l[13] = (i) => h(c.business_domain))
                        }, n(o(e)("copy")), 1)
                      ]),
                      _: 1
                    }, 8, ["model-value"])
                  ]),
                  _: 1
                }, 8, ["label"])
              ]),
              _: 1
            })
          ]),
          _: 1
        }, 8, ["model", "rules"])), [
          [$, m.value]
        ]),
        s("div", xe, [
          s("div", Pe, [
            t(z, {
              type: "primary",
              loading: m.value,
              onClick: l[14] || (l[14] = (i) => A(w.value))
            }, {
              default: a(() => [
                b(n(o(e)("save")), 1)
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
  Ge as default
};
