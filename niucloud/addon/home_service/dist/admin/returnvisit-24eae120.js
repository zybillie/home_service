import { ElRadio as L, ElRadioGroup as N, ElFormItem as P, ElRate as A, ElInput as G, ElForm as M, ElButton as T, ElDialog as z } from "element-plus/es";
import { defineComponent as H, ref as b, reactive as J, onMounted as K, watch as Q, openBlock as m, createBlock as v, unref as r, withCtx as n, createVNode as s, createTextVNode as E, toDisplayString as k, createElementBlock as x, Fragment as h, renderList as C } from "vue";
import { a as W, b as X } from "./order-1e5680f6.js";
import { t as l } from "/admin/assets/shared/admin-lang.js";
import { _ as Y } from "./_plugin-vue_export-helper-dad06003.js";
import "/admin/assets/shared/core-shared.js";
const Z = /* @__PURE__ */ H({
  __name: "returnvisit",
  props: {
    visible: {
      type: Boolean,
      default: !1
    },
    // 用于编辑时传入初始数据
    initialData: {
      type: Object,
      default: () => ({})
    }
  },
  emits: ["update:visible", "confirm", "cancel"],
  setup(O, { emit: F }) {
    const y = b([]);
    (() => {
      W().then((o) => {
        Object.keys(o.data).forEach((e, f) => {
          let i = {
            label: o.data[e],
            value: e
          };
          y.value.push(i);
        });
      });
    })();
    const V = b([]);
    (() => {
      X().then((o) => {
        Object.keys(o.data).forEach((e, f) => {
          let i = {
            label: o.data[e],
            value: e
          };
          V.value.push(i);
        });
      });
    })();
    const u = O, c = F, p = b(null), a = J({
      fee_situation: null,
      result_feedback: null,
      satisfaction_score: 0,
      follow_summary: "",
      suggestion_content: ""
    }), D = {
      fee_situation: [
        { required: !0, message: l("pleaseSelectIssueStatus"), trigger: "change" }
      ],
      result_feedback: [
        { required: !0, message: l("pleaseSelectPaymentStatus"), trigger: "change" }
      ],
      satisfaction_score: [
        { required: !0, message: l("pleaseSelectSatisfaction"), trigger: "change" }
      ],
      follow_summary: [
        { required: !0, message: l("pleaseEnterVisitSummary"), trigger: "blur" },
        { min: 1, message: l("visitSummaryAtLeast10Chars"), trigger: "blur" }
      ],
      suggestion_content: [
        { required: !0, message: l("pleaseEnterCustomerSuggestion"), trigger: "blur" }
      ]
    };
    K(() => {
      u.initialData && Object.assign(a, u.initialData);
    });
    const _ = () => {
      c("update:visible", !1), R();
    }, j = () => {
      c("cancel"), _();
    }, I = () => {
      p.value.validate((o) => {
        if (o)
          c("confirm", { ...a }), _();
        else
          return !1;
      });
    }, R = () => {
      var o;
      (o = p.value) == null || o.resetFields();
    };
    return Q(
      () => u.visible,
      (o) => {
        o && u.initialData && Object.assign(a, u.initialData);
      }
    ), (o, e) => {
      const f = L, i = N, d = P, U = A, S = G, q = M, w = T, B = z;
      return m(), v(B, {
        title: r(l)("handleIssueFeedback"),
        modelValue: u.visible,
        "onUpdate:modelValue": e[5] || (e[5] = (t) => u.visible = t),
        width: "600px",
        "before-close": _
      }, {
        footer: n(() => [
          s(w, { onClick: j }, {
            default: n(() => [
              E(k(r(l)("cancel")), 1)
            ]),
            _: 1
          }),
          s(w, {
            type: "primary",
            onClick: I
          }, {
            default: n(() => [
              E(k(r(l)("confirm")), 1)
            ]),
            _: 1
          })
        ]),
        default: n(() => [
          s(q, {
            ref_key: "formRef",
            ref: p,
            model: a,
            rules: D,
            "label-width": "120px"
          }, {
            default: n(() => [
              s(d, {
                label: r(l)("pleaseSelectIssueStatus"),
                prop: "fee_situation"
              }, {
                default: n(() => [
                  s(i, {
                    modelValue: a.fee_situation,
                    "onUpdate:modelValue": e[0] || (e[0] = (t) => a.fee_situation = t)
                  }, {
                    default: n(() => [
                      (m(!0), x(h, null, C(V.value, (t, g) => (m(), v(f, {
                        label: t.label,
                        value: t.value,
                        key: g
                      }, null, 8, ["label", "value"]))), 128))
                    ]),
                    _: 1
                  }, 8, ["modelValue"])
                ]),
                _: 1
              }, 8, ["label"]),
              s(d, {
                label: r(l)("pleaseSelectPaymentStatus"),
                prop: "result_feedback"
              }, {
                default: n(() => [
                  s(i, {
                    modelValue: a.result_feedback,
                    "onUpdate:modelValue": e[1] || (e[1] = (t) => a.result_feedback = t)
                  }, {
                    default: n(() => [
                      (m(!0), x(h, null, C(y.value, (t, g) => (m(), v(f, {
                        label: t.label,
                        value: t.value,
                        key: g
                      }, null, 8, ["label", "value"]))), 128))
                    ]),
                    _: 1
                  }, 8, ["modelValue"])
                ]),
                _: 1
              }, 8, ["label"]),
              s(d, {
                label: r(l)("pleaseSelectSatisfaction"),
                prop: "satisfaction_score"
              }, {
                default: n(() => [
                  s(U, {
                    modelValue: a.satisfaction_score,
                    "onUpdate:modelValue": e[2] || (e[2] = (t) => a.satisfaction_score = t),
                    max: 5,
                    "allow-half": !1,
                    disabled: !1
                  }, null, 8, ["modelValue"])
                ]),
                _: 1
              }, 8, ["label"]),
              s(d, {
                label: r(l)("pleaseEnterVisitSummary"),
                prop: "follow_summary"
              }, {
                default: n(() => [
                  s(S, {
                    type: "textarea",
                    modelValue: a.follow_summary,
                    "onUpdate:modelValue": e[3] || (e[3] = (t) => a.follow_summary = t),
                    rows: 4,
                    class: "!w-[216px]",
                    placeholder: r(l)("pleaseEnterVisitSummary")
                  }, null, 8, ["modelValue", "placeholder"])
                ]),
                _: 1
              }, 8, ["label"]),
              s(d, {
                label: r(l)("pleaseEnterCustomerSuggestion"),
                prop: "suggestion_content"
              }, {
                default: n(() => [
                  s(S, {
                    type: "textarea",
                    modelValue: a.suggestion_content,
                    "onUpdate:modelValue": e[4] || (e[4] = (t) => a.suggestion_content = t),
                    rows: 4,
                    class: "!w-[216px]",
                    placeholder: r(l)("pleaseEnterCustomerSuggestion")
                  }, null, 8, ["modelValue", "placeholder"])
                ]),
                _: 1
              }, 8, ["label"])
            ]),
            _: 1
          }, 8, ["model"])
        ]),
        _: 1
      }, 8, ["title", "modelValue"]);
    };
  }
});
const re = /* @__PURE__ */ Y(Z, [["__scopeId", "data-v-1293faad"]]);
export {
  re as default
};
