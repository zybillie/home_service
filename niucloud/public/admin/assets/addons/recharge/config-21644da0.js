import { ElPageHeader as Q, ElCard as W, ElInput as G, ElFormItem as H, ElRadio as J, ElRadioGroup as X, ElButton as Y, ElForm as Z, ElLoadingDirective as ee } from "element-plus/es";
import { _ as oe } from "./index.vue_vue_type_style_index_0_lang-db153cbd.js";
import le from "./index-86e9d9b0.js";
import { defineComponent as te, ref as b, reactive as ae, computed as ie, watch as de, openBlock as p, createElementBlock as u, Fragment as re, createElementVNode as r, createVNode as t, withCtx as a, unref as l, withDirectives as U, createBlock as h, toDisplayString as i, createCommentVNode as w, createTextVNode as v, vShow as ne } from "vue";
import { t as e } from "/admin/assets/shared/admin-lang.js";
import { getWeappConfig as se, setWeappConfig as pe } from "/admin/assets/shared/core-shared.js";
import { d as ue } from "./index-e324f98a.js";
import { ElMessage as C } from "element-plus";
import { ArrowLeft as me } from "@element-plus/icons-vue";
import { useRoute as ce, useRouter as _e } from "vue-router";
import { _ as fe } from "./modify-domain.vue_vue_type_script_setup_true_lang-223272d1.js";
import { _ as ve } from "./modify-privacy-agreement.vue_vue_type_script_setup_true_lang-3edd5e27.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "./index.vue_vue_type_style_index_0_lang-56926009.js";
import "./attachment-42108ec9.js";
import "./index.vue_vue_type_script_setup_true_lang-ae963a3b.js";
import "./index.vue_vue_type_script_setup_true_lang-5de6e358.js";
import "./index.vue_vue_type_script_setup_true_lang-5a5a43e9.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "./_plugin-vue_export-helper-dad06003.js";
import "./sortable.esm-fc069a97.js";
import "/admin/assets/shared/core-shared.js";
import "./setting-list.vue_vue_type_script_setup_true_lang-a40e01de.js";
const ye = { class: "main-container" }, he = { class: "panel-title !text-sm" }, be = { class: "form-tip" }, we = { class: "panel-title !text-sm" }, ge = { class: "form-tip" }, ke = { class: "form-tip" }, xe = { class: "panel-title !text-sm" }, Ve = { class: "input-width" }, qe = { class: "form-tip" }, Pe = { class: "form-tip" }, Ue = { class: "panel-title !text-sm" }, Ce = { class: "form-tip" }, Ee = { class: "form-tip" }, Ae = { class: "form-tip" }, Te = { class: "form-tip" }, ze = { class: "form-tip" }, Me = { class: "flex items-start justify-between" }, Se = { class: "panel-title !text-sm" }, De = { key: 0 }, Re = { key: 1 }, $e = { key: 0 }, Ne = { key: 1 }, Fe = { key: 0 }, Ke = { key: 1 }, Be = { key: 0 }, Ie = { key: 1 }, Oe = { key: 0 }, je = { key: 1 }, Le = { key: 0 }, Qe = { key: 1 }, We = { key: 0 }, Ge = { key: 1 }, He = { class: "flex items-start justify-between" }, Je = { class: "panel-title !text-sm" }, Xe = { class: "flex items-center" }, Ye = { class: "form-tip !mt-0" }, Ze = { class: "fixed-footer-wrap" }, eo = { class: "fixed-footer" }, Eo = /* @__PURE__ */ te({
  __name: "config",
  setup(oo) {
    const E = ce(), A = _e(), T = E.meta.title, z = () => {
      A.push("/channel/weapp");
    }, _ = b(!0), o = ae({
      weapp_name: "",
      weapp_original: "",
      app_id: "",
      app_secret: "",
      qr_code: "",
      token: "",
      encoding_aes_key: "",
      encryption_type: "not_encrypt",
      serve_url: "",
      request_url: "",
      socket_url: "",
      upload_url: "",
      download_url: "",
      upload_private_key: "",
      is_authorization: 0,
      domain: {
        requestdomain: "",
        wsrequestdomain: "",
        uploaddomain: "",
        downloaddomain: "",
        tcpdomain: "",
        udpdomain: ""
      }
    }), V = b(), M = ie(() => ({
      weapp_name: [
        { required: !0, message: e("weappNamePlaceholder"), trigger: "blur" }
      ],
      weapp_original: [
        { required: !0, message: e("weappOriginalPlaceholder"), trigger: "blur" }
      ],
      app_id: [
        { required: !0, message: e("appidPlaceholder"), trigger: "blur" }
      ],
      app_secret: [
        { required: !o.is_authorization, message: e("appSecretPlaceholder"), trigger: "blur" }
      ],
      token: [
        { required: !o.is_authorization, message: e("tokenPlaceholder"), trigger: "blur" }
      ],
      encoding_aes_key: [
        { required: !o.is_authorization, message: e("encodingAesKeyPlaceholder"), trigger: "blur" }
      ]
    }));
    se().then((c) => {
      Object.assign(o, c.data), _.value = !1;
    });
    const { copy: S, isSupported: D, copied: q } = ue(), y = (c) => {
      if (!D.value) {
        C({
          message: e("notSupportCopy"),
          type: "warning"
        });
        return;
      }
      S(c);
    };
    de(q, () => {
      q.value && C({
        message: e("copySuccess"),
        type: "success"
      });
    });
    const R = async (c) => {
      _.value || !c || await c.validate(async (d) => {
        d && (_.value = !0, pe(o).then(() => {
          _.value = !1;
        }).catch(() => {
          _.value = !1;
        }));
      });
    }, g = b(null), $ = () => {
      g.value.setFormData(o.domain), g.value.showDialog = !0;
    }, N = (c) => {
      o.domain = c;
    }, P = b(null), F = () => {
      P.value.setFormData();
    };
    return (c, d) => {
      const K = Q, f = W, m = G, s = H, B = le, I = oe, k = J, O = X, x = Y, j = Z, L = ee;
      return p(), u(re, null, [
        r("div", ye, [
          t(f, {
            class: "card !border-none",
            shadow: "never"
          }, {
            default: a(() => [
              t(K, {
                content: l(T),
                icon: l(me),
                onBack: d[0] || (d[0] = (n) => z())
              }, null, 8, ["content", "icon"])
            ]),
            _: 1
          }),
          U((p(), h(j, {
            class: "page-form mt-[15px]",
            model: o,
            "label-width": "170px",
            ref_key: "formRef",
            ref: V,
            rules: M.value
          }, {
            default: a(() => [
              t(f, {
                class: "box-card !border-none",
                shadow: "never"
              }, {
                default: a(() => [
                  r("h3", he, i(l(e)("weappInfo")), 1),
                  t(s, {
                    label: l(e)("weappName"),
                    prop: "weapp_name"
                  }, {
                    default: a(() => [
                      t(m, {
                        modelValue: o.weapp_name,
                        "onUpdate:modelValue": d[1] || (d[1] = (n) => o.weapp_name = n),
                        modelModifiers: { trim: !0 },
                        placeholder: l(e)("weappNamePlaceholder"),
                        class: "input-width",
                        clearable: "",
                        readonly: o.is_authorization
                      }, null, 8, ["modelValue", "placeholder", "readonly"])
                    ]),
                    _: 1
                  }, 8, ["label"]),
                  t(s, {
                    label: l(e)("weappOriginal"),
                    prop: "weapp_original"
                  }, {
                    default: a(() => [
                      t(m, {
                        modelValue: o.weapp_original,
                        "onUpdate:modelValue": d[2] || (d[2] = (n) => o.weapp_original = n),
                        modelModifiers: { trim: !0 },
                        placeholder: l(e)("weappOriginalPlaceholder"),
                        class: "input-width",
                        clearable: "",
                        readonly: o.is_authorization
                      }, null, 8, ["modelValue", "placeholder", "readonly"])
                    ]),
                    _: 1
                  }, 8, ["label"]),
                  t(s, {
                    label: l(e)("weappQrcode"),
                    prop: "qr_code"
                  }, {
                    default: a(() => [
                      t(B, {
                        modelValue: o.qr_code,
                        "onUpdate:modelValue": d[3] || (d[3] = (n) => o.qr_code = n)
                      }, null, 8, ["modelValue"]),
                      r("div", be, i(l(e)("weappQrcodeTips")), 1)
                    ]),
                    _: 1
                  }, 8, ["label"])
                ]),
                _: 1
              }),
              t(f, {
                class: "box-card !border-none mt-[15px]",
                shadow: "never"
              }, {
                default: a(() => [
                  r("h3", we, i(l(e)("weappDevelopInfo")), 1),
                  t(s, {
                    label: l(e)("weappAppid"),
                    prop: "app_id"
                  }, {
                    default: a(() => [
                      t(m, {
                        modelValue: o.app_id,
                        "onUpdate:modelValue": d[4] || (d[4] = (n) => o.app_id = n),
                        modelModifiers: { trim: !0 },
                        placeholder: l(e)("appidPlaceholder"),
                        class: "input-width",
                        clearable: "",
                        readonly: o.is_authorization
                      }, null, 8, ["modelValue", "placeholder", "readonly"]),
                      r("div", ge, i(l(e)("weappAppidTips")), 1)
                    ]),
                    _: 1
                  }, 8, ["label"]),
                  o.is_authorization ? w("", !0) : (p(), h(s, {
                    key: 0,
                    label: l(e)("weappAppsecret"),
                    prop: "app_secret"
                  }, {
                    default: a(() => [
                      t(m, {
                        modelValue: o.app_secret,
                        "onUpdate:modelValue": d[5] || (d[5] = (n) => o.app_secret = n),
                        modelModifiers: { trim: !0 },
                        placeholder: l(e)("appSecretPlaceholder"),
                        class: "input-width",
                        clearable: ""
                      }, null, 8, ["modelValue", "placeholder"]),
                      r("div", ke, i(l(e)("weappAppsecretTips")), 1)
                    ]),
                    _: 1
                  }, 8, ["label"]))
                ]),
                _: 1
              }),
              o.is_authorization ? w("", !0) : (p(), h(f, {
                key: 0,
                class: "box-card !border-none mt-[15px]",
                shadow: "never"
              }, {
                default: a(() => [
                  r("h3", xe, i(l(e)("weappUpload")), 1),
                  t(s, {
                    label: l(e)("uploadKey"),
                    prop: "upload_private_key"
                  }, {
                    default: a(() => [
                      r("div", Ve, [
                        t(I, {
                          modelValue: o.upload_private_key,
                          "onUpdate:modelValue": d[6] || (d[6] = (n) => o.upload_private_key = n),
                          api: "sys/document/wechat"
                        }, null, 8, ["modelValue"])
                      ]),
                      r("div", qe, i(l(e)("uploadKeyTips")), 1),
                      r("div", Pe, i(l(e)("uploadIpTips")) + i(o.upload_ip), 1)
                    ]),
                    _: 1
                  }, 8, ["label"])
                ]),
                _: 1
              })),
              U(t(f, {
                class: "box-card !border-none mt-[15px]",
                shadow: "never"
              }, {
                default: a(() => [
                  r("h3", Ue, i(l(e)("theServerSetting")), 1),
                  t(s, { label: "URL" }, {
                    default: a(() => [
                      t(m, {
                        "model-value": o.serve_url,
                        placeholder: "Please input",
                        class: "input-width",
                        readonly: !0
                      }, {
                        append: a(() => [
                          r("div", {
                            class: "cursor-pointer",
                            onClick: d[7] || (d[7] = (n) => y(o.serve_url))
                          }, i(l(e)("copy")), 1)
                        ]),
                        _: 1
                      }, 8, ["model-value"])
                    ]),
                    _: 1
                  }),
                  t(s, {
                    label: "Token",
                    prop: "token"
                  }, {
                    default: a(() => [
                      t(m, {
                        modelValue: o.token,
                        "onUpdate:modelValue": d[8] || (d[8] = (n) => o.token = n),
                        modelModifiers: { trim: !0 },
                        placeholder: l(e)("tokenPlaceholder"),
                        class: "input-width",
                        maxlength: "32",
                        "show-word-limit": "",
                        clearable: ""
                      }, null, 8, ["modelValue", "placeholder"]),
                      r("div", Ce, i(l(e)("tokenTips")), 1)
                    ]),
                    _: 1
                  }),
                  t(s, {
                    label: "EncodingAESKey",
                    prop: "encoding_aes_key"
                  }, {
                    default: a(() => [
                      t(m, {
                        modelValue: o.encoding_aes_key,
                        "onUpdate:modelValue": d[9] || (d[9] = (n) => o.encoding_aes_key = n),
                        modelModifiers: { trim: !0 },
                        placeholder: l(e)("encodingAesKeyPlaceholder"),
                        class: "input-width",
                        maxlength: "43",
                        "show-word-limit": "",
                        clearable: ""
                      }, null, 8, ["modelValue", "placeholder"]),
                      r("div", Ee, i(l(e)("encodingAESKeyTips")), 1)
                    ]),
                    _: 1
                  }),
                  t(s, {
                    label: l(e)("encryptionType"),
                    prop: "encryption_type"
                  }, {
                    default: a(() => [
                      t(O, {
                        modelValue: o.encryption_type,
                        "onUpdate:modelValue": d[10] || (d[10] = (n) => o.encryption_type = n)
                      }, {
                        default: a(() => [
                          t(k, { label: "not_encrypt" }, {
                            default: a(() => [
                              v(i(l(e)("cleartextMode")), 1)
                            ]),
                            _: 1
                          }),
                          t(k, { label: "compatible" }, {
                            default: a(() => [
                              v(i(l(e)("compatibleMode")), 1)
                            ]),
                            _: 1
                          }),
                          t(k, { label: "safe" }, {
                            default: a(() => [
                              v(i(l(e)("safeMode")), 1)
                            ]),
                            _: 1
                          })
                        ]),
                        _: 1
                      }, 8, ["modelValue"]),
                      r("div", Ae, i(l(e)("cleartextModeTips")), 1),
                      r("div", Te, i(l(e)("compatibleModeTips")), 1),
                      r("div", ze, i(l(e)("safeModeTips")), 1)
                    ]),
                    _: 1
                  }, 8, ["label"])
                ]),
                _: 1
              }, 512), [
                [ne, !o.is_authorization]
              ]),
              t(f, {
                class: "box-card !border-none mt-[15px]",
                shadow: "never"
              }, {
                default: a(() => [
                  r("div", Me, [
                    r("h3", Se, i(l(e)("functionSetting")), 1),
                    o.is_authorization ? (p(), h(x, {
                      key: 0,
                      type: "primary",
                      link: "",
                      onClick: $
                    }, {
                      default: a(() => [
                        v(i(l(e)("update")), 1)
                      ]),
                      _: 1
                    })) : w("", !0)
                  ]),
                  o.is_authorization ? (p(), u("div", Re, [
                    t(s, {
                      label: l(e)("requestUrl")
                    }, {
                      default: a(() => [
                        o.domain.requestdomain ? (p(), u("div", $e, i(o.domain.requestdomain), 1)) : (p(), u("div", Ne, "-"))
                      ]),
                      _: 1
                    }, 8, ["label"]),
                    t(s, {
                      label: l(e)("socketUrl")
                    }, {
                      default: a(() => [
                        o.domain.wsrequestdomain ? (p(), u("div", Fe, i(o.domain.wsrequestdomain), 1)) : (p(), u("div", Ke, "-"))
                      ]),
                      _: 1
                    }, 8, ["label"]),
                    t(s, {
                      label: l(e)("uploadUrl")
                    }, {
                      default: a(() => [
                        o.domain.uploaddomain ? (p(), u("div", Be, i(o.domain.uploaddomain), 1)) : (p(), u("div", Ie, "-"))
                      ]),
                      _: 1
                    }, 8, ["label"]),
                    t(s, {
                      label: l(e)("downloadUrl")
                    }, {
                      default: a(() => [
                        o.domain.downloaddomain ? (p(), u("div", Oe, i(o.domain.downloaddomain), 1)) : (p(), u("div", je, "-"))
                      ]),
                      _: 1
                    }, 8, ["label"]),
                    t(s, {
                      label: l(e)("udpUrl")
                    }, {
                      default: a(() => [
                        o.domain.udpdomain ? (p(), u("div", Le, i(o.domain.udpdomain), 1)) : (p(), u("div", Qe, "-"))
                      ]),
                      _: 1
                    }, 8, ["label"]),
                    t(s, {
                      label: l(e)("tcpUrl")
                    }, {
                      default: a(() => [
                        o.domain.tcpdomain ? (p(), u("div", We, i(o.domain.tcpdomain), 1)) : (p(), u("div", Ge, "-"))
                      ]),
                      _: 1
                    }, 8, ["label"])
                  ])) : (p(), u("div", De, [
                    t(s, {
                      label: l(e)("requestUrl")
                    }, {
                      default: a(() => [
                        t(m, {
                          "model-value": o.request_url,
                          placeholder: "Please input",
                          class: "input-width",
                          readonly: !0
                        }, {
                          append: a(() => [
                            r("div", {
                              class: "cursor-pointer",
                              onClick: d[11] || (d[11] = (n) => y(o.request_url))
                            }, i(l(e)("copy")), 1)
                          ]),
                          _: 1
                        }, 8, ["model-value"])
                      ]),
                      _: 1
                    }, 8, ["label"]),
                    t(s, {
                      label: l(e)("socketUrl")
                    }, {
                      default: a(() => [
                        t(m, {
                          "model-value": o.socket_url,
                          placeholder: "Please input",
                          class: "input-width",
                          readonly: !0
                        }, {
                          append: a(() => [
                            r("div", {
                              class: "cursor-pointer",
                              onClick: d[12] || (d[12] = (n) => y(o.socket_url))
                            }, i(l(e)("copy")), 1)
                          ]),
                          _: 1
                        }, 8, ["model-value"])
                      ]),
                      _: 1
                    }, 8, ["label"]),
                    t(s, {
                      label: l(e)("uploadUrl")
                    }, {
                      default: a(() => [
                        t(m, {
                          "model-value": o.upload_url,
                          placeholder: "Please input",
                          class: "input-width",
                          readonly: !0
                        }, {
                          append: a(() => [
                            r("div", {
                              class: "cursor-pointer",
                              onClick: d[13] || (d[13] = (n) => y(o.upload_url))
                            }, i(l(e)("copy")), 1)
                          ]),
                          _: 1
                        }, 8, ["model-value"])
                      ]),
                      _: 1
                    }, 8, ["label"]),
                    t(s, {
                      label: l(e)("downloadUrl")
                    }, {
                      default: a(() => [
                        t(m, {
                          "model-value": o.download_url,
                          placeholder: "Please input",
                          class: "input-width",
                          readonly: !0
                        }, {
                          append: a(() => [
                            r("div", {
                              class: "cursor-pointer",
                              onClick: d[14] || (d[14] = (n) => y(o.download_url))
                            }, i(l(e)("copy")), 1)
                          ]),
                          _: 1
                        }, 8, ["model-value"])
                      ]),
                      _: 1
                    }, 8, ["label"])
                  ]))
                ]),
                _: 1
              }),
              o.is_authorization ? (p(), h(f, {
                key: 1,
                class: "box-card !border-none mt-[15px]",
                shadow: "never"
              }, {
                default: a(() => [
                  r("div", He, [
                    r("h3", Je, i(l(e)("serviceContentStatement")), 1)
                  ]),
                  t(s, {
                    label: l(e)("privacyAgreement")
                  }, {
                    default: a(() => [
                      r("div", Xe, [
                        r("div", Ye, i(l(e)("privacyAgreementTips")), 1),
                        t(x, {
                          type: "primary",
                          link: "",
                          onClick: F
                        }, {
                          default: a(() => [
                            v(i(l(e)("setting")), 1)
                          ]),
                          _: 1
                        })
                      ])
                    ]),
                    _: 1
                  }, 8, ["label"])
                ]),
                _: 1
              })) : w("", !0)
            ]),
            _: 1
          }, 8, ["model", "rules"])), [
            [L, _.value]
          ]),
          r("div", Ze, [
            r("div", eo, [
              t(x, {
                type: "primary",
                loading: _.value,
                onClick: d[15] || (d[15] = (n) => R(V.value))
              }, {
                default: a(() => [
                  v(i(l(e)("save")), 1)
                ]),
                _: 1
              }, 8, ["loading"])
            ])
          ])
        ]),
        t(fe, {
          ref_key: "modifyDomainRef",
          ref: g,
          onComplete: N
        }, null, 512),
        t(ve, {
          config: o,
          ref_key: "modifyPrivacyAgreementRef",
          ref: P
        }, null, 8, ["config"])
      ], 64);
    };
  }
});
export {
  Eo as default
};
