import { ElPageHeader as I, ElCard as M, ElInput as U, ElFormItem as j, ElSwitch as q, ElForm as T, ElButton as D, ElLoadingDirective as F } from "element-plus/es";
import { defineComponent as S, ref as h, reactive as G, computed as L, openBlock as v, createElementBlock as Z, createVNode as o, withCtx as i, unref as n, withDirectives as A, createBlock as R, createTextVNode as _, toDisplayString as g, createElementVNode as b, createCommentVNode as H } from "vue";
import { t } from "/admin/assets/shared/admin-lang.js";
import { useRouter as K, useRoute as O } from "vue-router";
import { ArrowLeft as z } from "@element-plus/icons-vue";
import { filterNumber as J } from "/admin/assets/shared/core-shared.js";
import { i as Q, j as W, k as X } from "./recharge-636a9d56.js";
import { _ as Y } from "./package-gift.vue_vue_type_script_setup_true_lang-add7098d.js";
import { _ as ee } from "./_plugin-vue_export-helper-dad06003.js";
import "/admin/assets/shared/core-shared.js";
const te = { class: "main-container" }, re = { class: "fixed-footer-wrap" }, ae = { class: "fixed-footer" }, le = /* @__PURE__ */ S({
  __name: "edit",
  setup(oe) {
    const N = K(), k = O(), s = h(!1), u = k.query.recharge_id, r = G({
      recharge_id: 0,
      recharge_name: "",
      face_value: "",
      buy_price: "",
      sort: "",
      status: 1,
      gift_json: {}
    }), V = h(null), w = h(), y = {
      required: /[\S]+/,
      number: /^\d{0,10}$/,
      digit: /^\d{0,10}(.?\d{0,2})$/,
      special: /^\d{0,10}(.?\d{0,3})$/
    }, E = L(() => ({
      recharge_name: [{ required: !0, message: t("namePlaceholder"), trigger: "blur" }],
      face_value: [{
        required: !0,
        trigger: "blur",
        validator: (d, e, l) => {
          e === null || e === "" ? l(t("faceValuePlaceholder")) : isNaN(e) || !y.digit.test(e) ? l(t("limitTips")) : e <= 0 ? l(t("faceValueMustBeGreaterThanZero")) : l();
        }
      }],
      buy_price: [{
        required: !0,
        trigger: "blur",
        validator: (d, e, l) => {
          e === null || e === "" ? l(t("pricePlaceholder")) : isNaN(e) || !y.digit.test(e) ? l(t("limitTips")) : e <= 0 ? l(t("priceMustBeGreaterThanZero")) : l();
        }
      }]
    }));
    (() => {
      if (u) {
        s.value = !0;
        let d = {
          recharge_id: Number(u)
        };
        Q(d).then((e) => {
          const l = e.data;
          l && (Object.assign(r, l), s.value = !1);
        });
      }
    })();
    const P = async () => {
      var d;
      await ((d = w.value) == null ? void 0 : d.validate(async (e) => {
        var l;
        if (e) {
          if (!await ((l = V.value) == null ? void 0 : l.verify()))
            return;
          s.value = !0, u ? (r.recharge_id = Number(u), W(r).then((f) => {
            s.value = !1, c();
          }).catch(() => {
            s.value = !1;
          })) : X(r).then((f) => {
            s.value = !1, c();
          }).catch(() => {
            s.value = !1;
          });
        }
      }));
    }, c = () => {
      N.push("/recharge/package/list");
    };
    return (d, e) => {
      const l = I, f = M, p = U, m = j, B = q, $ = T, x = D, C = F;
      return v(), Z("div", te, [
        o(f, {
          class: "box-card !border-none",
          shadow: "never"
        }, {
          default: i(() => [
            o(l, {
              content: n(u) ? n(t)("editRecharge") : n(t)("addRecharge"),
              icon: n(z),
              onBack: e[0] || (e[0] = (a) => c())
            }, null, 8, ["content", "icon"])
          ]),
          _: 1
        }),
        A((v(), R(f, {
          class: "box-card mt-[15px] !border-none",
          shadow: "never"
        }, {
          default: i(() => [
            o($, {
              model: r,
              "label-width": "120px",
              ref_key: "formRef",
              ref: w,
              rules: E.value,
              class: "page-form"
            }, {
              default: i(() => [
                o(m, {
                  label: n(t)("rechargeName"),
                  prop: "recharge_name"
                }, {
                  default: i(() => [
                    o(p, {
                      modelValue: r.recharge_name,
                      "onUpdate:modelValue": e[1] || (e[1] = (a) => r.recharge_name = a),
                      modelModifiers: { trim: !0 },
                      clearable: "",
                      placeholder: n(t)("namePlaceholder"),
                      class: "input-width",
                      maxlength: "10",
                      "show-word-limit": ""
                    }, null, 8, ["modelValue", "placeholder"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                o(m, {
                  label: n(t)("faceValue"),
                  prop: "face_value"
                }, {
                  default: i(() => [
                    o(p, {
                      modelValue: r.face_value,
                      "onUpdate:modelValue": e[2] || (e[2] = (a) => r.face_value = a),
                      modelModifiers: { trim: !0 },
                      clearable: "",
                      placeholder: "0.00",
                      class: "input-width-short",
                      maxlength: "5"
                    }, {
                      append: i(() => [
                        _(g(n(t)("yuan")), 1)
                      ]),
                      _: 1
                    }, 8, ["modelValue"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                o(m, {
                  label: n(t)("price"),
                  prop: "buy_price"
                }, {
                  default: i(() => [
                    o(p, {
                      modelValue: r.buy_price,
                      "onUpdate:modelValue": e[3] || (e[3] = (a) => r.buy_price = a),
                      modelModifiers: { trim: !0 },
                      clearable: "",
                      placeholder: "0.00",
                      class: "input-width-short",
                      maxlength: "5"
                    }, {
                      append: i(() => [
                        _(g(n(t)("yuan")), 1)
                      ]),
                      _: 1
                    }, 8, ["modelValue"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                b("div", null, [
                  s.value ? H("", !0) : (v(), R(Y, {
                    key: 0,
                    ref_key: "giftRef",
                    ref: V,
                    modelValue: r.gift_json,
                    "onUpdate:modelValue": e[4] || (e[4] = (a) => r.gift_json = a)
                  }, null, 8, ["modelValue"]))
                ]),
                o(m, {
                  label: n(t)("sort"),
                  prop: "sort"
                }, {
                  default: i(() => [
                    o(p, {
                      modelValue: r.sort,
                      "onUpdate:modelValue": e[5] || (e[5] = (a) => r.sort = a),
                      modelModifiers: { number: !0 },
                      clearable: "",
                      placeholder: "0",
                      class: "input-width-short",
                      maxlength: "8",
                      onKeyup: e[6] || (e[6] = (a) => n(J)(a)),
                      onBlur: e[7] || (e[7] = (a) => r.sort = a.target.value),
                      "show-word-limit": ""
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                o(m, {
                  label: n(t)("status"),
                  prop: "status"
                }, {
                  default: i(() => [
                    o(B, {
                      modelValue: r.status,
                      "onUpdate:modelValue": e[8] || (e[8] = (a) => r.status = a),
                      class: "input-width",
                      "active-value": 1,
                      "inactive-value": 0
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                }, 8, ["label"])
              ]),
              _: 1
            }, 8, ["model", "rules"])
          ]),
          _: 1
        })), [
          [C, s.value]
        ]),
        b("div", re, [
          b("div", ae, [
            o(x, {
              type: "primary",
              onClick: e[9] || (e[9] = (a) => P())
            }, {
              default: i(() => [
                _(g(n(t)("save")), 1)
              ]),
              _: 1
            }),
            o(x, {
              onClick: e[10] || (e[10] = (a) => c())
            }, {
              default: i(() => [
                _(g(n(t)("cancel")), 1)
              ]),
              _: 1
            })
          ])
        ])
      ]);
    };
  }
});
const he = /* @__PURE__ */ ee(le, [["__scopeId", "data-v-2bd34f3e"]]);
export {
  he as default
};
