import { ElSwitch as O, ElFormItem as z, ElInput as S, ElRadio as W, ElRadioGroup as j, ElCheckbox as G, ElCheckboxGroup as H, ElCard as I, ElForm as K, ElButton as L, ElLoadingDirective as P } from "element-plus/es";
import { defineComponent as $, ref as b, reactive as V, openBlock as u, createElementBlock as E, createVNode as r, withCtx as l, createElementVNode as i, toDisplayString as m, unref as a, withDirectives as q, createBlock as c, createCommentVNode as f, createTextVNode as v, Fragment as J, renderList as Q } from "vue";
import { t as n } from "/admin/assets/shared/admin-lang.js";
import { getTransfertype as X, getCashOutConfig as Y, setCashOutConfig as Z } from "/admin/assets/shared/core-shared.js";
import { useRoute as ee } from "vue-router";
import { filterDigit as k } from "/admin/assets/shared/core-shared.js";
const te = { class: "main-container" }, oe = { class: "flex justify-between items-center" }, ae = { class: "text-page-title" }, le = { class: "text-[12px] text-[#999] leading-[24px]" }, ne = /* @__PURE__ */ i("span", { class: "ml-2" }, "%", -1), re = { class: "text-[12px] text-[#999] leading-[24px]" }, se = { class: "fixed-footer-wrap" }, ie = { class: "fixed-footer" }, xe = /* @__PURE__ */ $({
  __name: "cash_out",
  setup(de) {
    const R = ee().meta.title, p = b(!0), g = b(), t = V({
      is_auto_transfer: "0",
      is_auto_verify: "0",
      is_open: "0",
      min: "0",
      rate: "0",
      transfer_type: []
    }), y = b([]);
    (async () => {
      y.value = await (await X()).data;
    })(), (async () => {
      const d = await (await Y()).data;
      Object.keys(t).forEach((e) => {
        d[e] != null && (t[e] = d[e]);
      }), p.value = !1;
    })();
    const C = V({
      min: [
        { validator: (d, e, s) => {
          Number(e) < 0.01 ? s(new Error(n("cashWithdrawalAmountHint"))) : s();
        }, trigger: "blur" }
      ],
      rate: [
        { validator: (d, e, s) => {
          Number(e) > 100 || Number(e) < 0 ? s(new Error(n("commissionRatioHint"))) : s();
        }, trigger: "blur" }
      ]
    }), F = async (d) => {
      p.value || !d || await d.validate((e) => {
        if (e) {
          const s = { ...t };
          Z(s).then(() => {
            p.value = !1;
          }).catch(() => {
            p.value = !1;
          });
        }
      });
    };
    return (d, e) => {
      const s = O, _ = z, h = S, x = W, N = j, D = G, T = H, w = I, A = K, U = L, B = P;
      return u(), E("div", te, [
        r(w, {
          class: "box-card !border-none",
          shadow: "never"
        }, {
          default: l(() => [
            i("div", oe, [
              i("span", ae, m(a(R)), 1)
            ]),
            q((u(), c(A, {
              class: "page-form mt-[20px]",
              model: t,
              "label-width": "150px",
              ref_key: "ruleFormRef",
              ref: g,
              rules: C
            }, {
              default: l(() => [
                r(w, {
                  class: "box-card !border-none",
                  shadow: "never"
                }, {
                  default: l(() => [
                    r(_, {
                      label: a(n)("isOpen")
                    }, {
                      default: l(() => [
                        r(s, {
                          modelValue: t.is_open,
                          "onUpdate:modelValue": e[0] || (e[0] = (o) => t.is_open = o),
                          "active-value": "1",
                          "inactive-value": "0"
                        }, null, 8, ["modelValue"])
                      ]),
                      _: 1
                    }, 8, ["label"]),
                    t.is_open ? (u(), c(_, {
                      key: 0,
                      label: a(n)("cashWithdrawalAmount"),
                      prop: "min"
                    }, {
                      default: l(() => [
                        i("div", null, [
                          r(h, {
                            modelValue: t.min,
                            "onUpdate:modelValue": e[1] || (e[1] = (o) => t.min = o),
                            modelModifiers: { trim: !0 },
                            onKeyup: e[2] || (e[2] = (o) => a(k)(o)),
                            class: "input-width",
                            placeholder: a(n)("cashWithdrawalAmountPlaceholder")
                          }, null, 8, ["modelValue", "placeholder"]),
                          i("div", le, m(a(n)("minTips")), 1)
                        ])
                      ]),
                      _: 1
                    }, 8, ["label"])) : f("", !0),
                    t.is_open ? (u(), c(_, {
                      key: 1,
                      label: a(n)("commissionRatio"),
                      prop: "rate"
                    }, {
                      default: l(() => [
                        r(h, {
                          modelValue: t.rate,
                          "onUpdate:modelValue": e[3] || (e[3] = (o) => t.rate = o),
                          modelModifiers: { trim: !0 },
                          onKeyup: e[4] || (e[4] = (o) => a(k)(o)),
                          class: "input-width",
                          placeholder: a(n)("commissionRatioPlaceholder")
                        }, null, 8, ["modelValue", "placeholder"]),
                        ne
                      ]),
                      _: 1
                    }, 8, ["label"])) : f("", !0),
                    t.is_open ? (u(), c(_, {
                      key: 2,
                      label: a(n)("audit"),
                      class: "items-center"
                    }, {
                      default: l(() => [
                        r(N, {
                          modelValue: t.is_auto_verify,
                          "onUpdate:modelValue": e[5] || (e[5] = (o) => t.is_auto_verify = o)
                        }, {
                          default: l(() => [
                            r(x, {
                              label: "0",
                              size: "large"
                            }, {
                              default: l(() => [
                                v(m(a(n)("manualAudit")), 1)
                              ]),
                              _: 1
                            }),
                            r(x, {
                              label: "1",
                              size: "large"
                            }, {
                              default: l(() => [
                                v(m(a(n)("automaticAudit")), 1)
                              ]),
                              _: 1
                            })
                          ]),
                          _: 1
                        }, 8, ["modelValue"])
                      ]),
                      _: 1
                    }, 8, ["label"])) : f("", !0),
                    t.is_open ? (u(), c(_, {
                      key: 3,
                      label: a(n)("transferMode"),
                      class: "items-baseline"
                    }, {
                      default: l(() => [
                        i("div", null, [
                          r(T, {
                            modelValue: t.transfer_type,
                            "onUpdate:modelValue": e[6] || (e[6] = (o) => t.transfer_type = o),
                            size: "large"
                          }, {
                            default: l(() => [
                              (u(!0), E(J, null, Q(y.value, (o, M) => (u(), c(D, {
                                label: o.key,
                                key: "a" + M
                              }, {
                                default: l(() => [
                                  v(m(o.name), 1)
                                ]),
                                _: 2
                              }, 1032, ["label"]))), 128))
                            ]),
                            _: 1
                          }, 8, ["modelValue"]),
                          i("div", re, m(a(n)("transferModeTips")), 1)
                        ])
                      ]),
                      _: 1
                    }, 8, ["label"])) : f("", !0)
                  ]),
                  _: 1
                })
              ]),
              _: 1
            }, 8, ["model", "rules"])), [
              [B, p.value]
            ])
          ]),
          _: 1
        }),
        i("div", se, [
          i("div", ie, [
            r(U, {
              type: "primary",
              onClick: e[7] || (e[7] = (o) => F(g.value))
            }, {
              default: l(() => [
                v(m(a(n)("save")), 1)
              ]),
              _: 1
            })
          ])
        ])
      ]);
    };
  }
});
export {
  xe as default
};
