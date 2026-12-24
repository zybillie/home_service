import { ElPageHeader as T, ElCard as B, ElInput as D, ElFormItem as M, ElForm as R, ElButton as $, ElLoadingDirective as I } from "element-plus/es";
import { _ as L } from "./index.vue_vue_type_style_index_0_lang-db153cbd.js";
import { _ as O } from "./index-677a7bbf.js";
import { defineComponent as W, ref as b, reactive as F, watch as Q, openBlock as v, createElementBlock as j, createVNode as e, withCtx as n, unref as l, withDirectives as H, createBlock as z, createElementVNode as r, toDisplayString as s, createTextVNode as h } from "vue";
import { t } from "/admin/assets/shared/admin-lang.js";
import { getAliappConfig as G, getAliappStatic as J, setAliappConfig as X } from "/admin/assets/shared/core-shared.js";
import { u as Y } from "./index-271a705a.js";
import { ElMessage as g } from "element-plus";
import { ArrowLeft as Z } from "@element-plus/icons-vue";
import { useRoute as ee, useRouter as le } from "vue-router";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "./index.vue_vue_type_style_index_0_lang-18dc23a0.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "./_plugin-vue_export-helper-dad06003.js";
const te = { class: "main-container" }, ae = { class: "panel-title !text-sm" }, oe = { class: "form-tip" }, ie = { class: "panel-title !text-sm" }, ne = { class: "input-width" }, re = { class: "form-tip" }, se = { class: "input-width" }, de = { class: "form-tip" }, pe = { class: "input-width" }, ue = { class: "form-tip" }, ce = { class: "panel-title !text-sm" }, me = { class: "panel-title !text-sm" }, _e = { class: "fixed-footer-wrap" }, fe = { class: "fixed-footer" }, Te = /* @__PURE__ */ W({
  __name: "config",
  setup(ye) {
    const V = ee(), w = le(), k = V.meta.title, x = () => {
      w.push("/channel/aliapp");
    }, u = b(!0), o = F({
      name: "",
      qrcode: "",
      private_key: "",
      app_id: "",
      aes_key: "",
      public_key_crt: "",
      alipay_public_key_crt: "",
      alipay_with_crt: "",
      request_url: ""
    }), f = b();
    G().then((p) => {
      Object.assign(o, p.data), u.value = !1;
    }), J().then((p) => {
      o.request_url = p.data.domain;
    });
    const { copy: E, isSupported: C, copied: y } = Y(), S = (p) => {
      if (!C.value) {
        g({
          message: t("notSupportCopy"),
          type: "warning"
        });
        return;
      }
      E(p);
    };
    Q(y, () => {
      y.value && g({
        message: t("copySuccess"),
        type: "success"
      });
    });
    const U = async (p) => {
      u.value || !p || await p.validate(async (a) => {
        a && (u.value = !0, X(o).then(() => {
          u.value = !1;
        }).catch(() => {
          u.value = !1;
        }));
      });
    };
    return (p, a) => {
      const q = T, c = B, m = D, d = M, A = O, _ = L, P = R, K = $, N = I;
      return v(), j("div", te, [
        e(c, {
          class: "card !border-none",
          shadow: "never"
        }, {
          default: n(() => [
            e(q, {
              content: l(k),
              icon: l(Z),
              onBack: a[0] || (a[0] = (i) => x())
            }, null, 8, ["content", "icon"])
          ]),
          _: 1
        }),
        H((v(), z(P, {
          class: "page-form mt-[15px]",
          model: o,
          "label-width": "150px",
          ref_key: "formRef",
          ref: f
        }, {
          default: n(() => [
            e(c, {
              class: "box-card !border-none",
              shadow: "never"
            }, {
              default: n(() => [
                r("h3", ae, s(l(t)("aliappSet")), 1),
                e(d, {
                  label: l(t)("aliappName")
                }, {
                  default: n(() => [
                    e(m, {
                      modelValue: o.name,
                      "onUpdate:modelValue": a[1] || (a[1] = (i) => o.name = i),
                      modelModifiers: { trim: !0 },
                      placeholder: l(t)("aliappNamePlaceholder"),
                      class: "input-width",
                      clearable: ""
                    }, null, 8, ["modelValue", "placeholder"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                e(d, {
                  label: l(t)("aliappQrcode")
                }, {
                  default: n(() => [
                    e(A, {
                      modelValue: o.qrcode,
                      "onUpdate:modelValue": a[2] || (a[2] = (i) => o.qrcode = i)
                    }, null, 8, ["modelValue"]),
                    r("div", oe, s(l(t)("aliappQrcodeTips")), 1)
                  ]),
                  _: 1
                }, 8, ["label"])
              ]),
              _: 1
            }),
            e(c, {
              class: "box-card !border-none mt-[15px]",
              shadow: "never"
            }, {
              default: n(() => [
                r("h3", ie, s(l(t)("aliappDevelopInfo")), 1),
                e(d, {
                  label: l(t)("aliappOriginal")
                }, {
                  default: n(() => [
                    e(m, {
                      modelValue: o.private_key,
                      "onUpdate:modelValue": a[3] || (a[3] = (i) => o.private_key = i),
                      modelModifiers: { trim: !0 },
                      placeholder: l(t)("aliappOriginalPlaceholder"),
                      class: "input-width",
                      clearable: ""
                    }, null, 8, ["modelValue", "placeholder"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                e(d, {
                  label: l(t)("aliappAppid")
                }, {
                  default: n(() => [
                    e(m, {
                      modelValue: o.app_id,
                      "onUpdate:modelValue": a[4] || (a[4] = (i) => o.app_id = i),
                      modelModifiers: { trim: !0 },
                      placeholder: l(t)("appidPlaceholder"),
                      class: "input-width",
                      clearable: ""
                    }, null, 8, ["modelValue", "placeholder"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                e(d, {
                  label: l(t)("countersignType")
                }, {
                  default: n(() => [
                    h(s(l(t)("certificate")), 1)
                  ]),
                  _: 1
                }, 8, ["label"]),
                e(d, {
                  label: l(t)("publicKey")
                }, {
                  default: n(() => [
                    r("div", ne, [
                      e(_, {
                        modelValue: o.public_key_crt,
                        "onUpdate:modelValue": a[5] || (a[5] = (i) => o.public_key_crt = i),
                        api: "sys/document/aliyun"
                      }, null, 8, ["modelValue"])
                    ]),
                    r("div", re, s(l(t)("publicKeyTips")), 1)
                  ]),
                  _: 1
                }, 8, ["label"]),
                e(d, {
                  label: l(t)("alipayPublicKey")
                }, {
                  default: n(() => [
                    r("div", se, [
                      e(_, {
                        modelValue: o.alipay_public_key_crt,
                        "onUpdate:modelValue": a[6] || (a[6] = (i) => o.alipay_public_key_crt = i),
                        api: "sys/document/aliyun"
                      }, null, 8, ["modelValue"])
                    ]),
                    r("div", de, s(l(t)("alipayPublicKeyTips")), 1)
                  ]),
                  _: 1
                }, 8, ["label"]),
                e(d, {
                  label: l(t)("alipayWithCrt")
                }, {
                  default: n(() => [
                    r("div", pe, [
                      e(_, {
                        modelValue: o.alipay_with_crt,
                        "onUpdate:modelValue": a[7] || (a[7] = (i) => o.alipay_with_crt = i),
                        api: "sys/document/aliyun"
                      }, null, 8, ["modelValue"])
                    ]),
                    r("div", ue, s(l(t)("alipayWithCrtTips")), 1)
                  ]),
                  _: 1
                }, 8, ["label"])
              ]),
              _: 1
            }),
            e(c, {
              class: "box-card !border-none mt-[15px]",
              shadow: "never"
            }, {
              default: n(() => [
                r("h3", ce, s(l(t)("theServerSetting")), 1),
                e(d, { label: "AESKey" }, {
                  default: n(() => [
                    e(m, {
                      modelValue: o.aes_key,
                      "onUpdate:modelValue": a[8] || (a[8] = (i) => o.aes_key = i),
                      modelModifiers: { trim: !0 },
                      placeholder: l(t)("AESKeyPlaceholder"),
                      class: "input-width",
                      "show-word-limit": "",
                      clearable: ""
                    }, null, 8, ["modelValue", "placeholder"])
                  ]),
                  _: 1
                })
              ]),
              _: 1
            }),
            e(c, {
              class: "box-card !border-none mt-[15px]",
              shadow: "never"
            }, {
              default: n(() => [
                r("h3", me, s(l(t)("functionSetting")), 1),
                e(d, {
                  label: l(t)("serveWhiteList")
                }, {
                  default: n(() => [
                    e(m, {
                      "model-value": o.request_url,
                      class: "input-width",
                      readonly: !0
                    }, {
                      append: n(() => [
                        r("div", {
                          class: "cursor-pointer",
                          onClick: a[9] || (a[9] = (i) => S(o.request_url))
                        }, s(l(t)("copy")), 1)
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
        }, 8, ["model"])), [
          [N, u.value]
        ]),
        r("div", _e, [
          r("div", fe, [
            e(K, {
              type: "primary",
              loading: u.value,
              onClick: a[10] || (a[10] = (i) => U(f.value))
            }, {
              default: n(() => [
                h(s(l(t)("save")), 1)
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
  Te as default
};
