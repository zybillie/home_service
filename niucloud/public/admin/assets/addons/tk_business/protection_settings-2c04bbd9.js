import { ElInput as T, ElFormItem as L, ElCard as C, ElCheckbox as I, ElForm as k, ElButton as O, ElLoadingDirective as A } from "element-plus/es";
import { defineComponent as B, ref as c, openBlock as g, createElementBlock as b, createElementVNode as o, toDisplayString as _, unref as a, withDirectives as D, createBlock as j, withCtx as f, createVNode as s, createTextVNode as F, createCommentVNode as U, pushScopeId as q, popScopeId as K } from "vue";
import { t as r } from "/admin/assets/shared/admin-lang.js";
import { g as M, b as H } from "./refund-32b3b3da.js";
import { useRoute as z } from "vue-router";
import { filterNumber as w } from "/admin/assets/shared/core-shared.js";
import { ElMessage as G } from "element-plus";
import { _ as J } from "./_plugin-vue_export-helper-dad06003.js";
import "/admin/assets/shared/core-shared.js";
const P = (m) => (q("data-v-53de97b1"), m = m(), K(), m), Q = { class: "main-container pt-[20px] bg-[#fff]" }, W = { class: "flex ml-[18px] justify-between items-center" }, X = { class: "text-page-title" }, Y = { class: "panel-title !text-sm pl-[15px]" }, Z = { class: "!text-sm" }, $ = /* @__PURE__ */ P(() => /* @__PURE__ */ o("span", null, "%", -1)), ee = { class: "text-[12px] text-[#a9a9a9] leading-normal mt-[5px]" }, te = { class: "panel-title !text-sm pl-[15px]" }, re = { class: "panel-title !text-sm pl-[15px]" }, ne = { class: "!text-sm" }, ue = { class: "text-[12px] text-[#a9a9a9] leading-normal mt-[5px]" }, oe = {
  key: 0,
  class: "fixed-footer-wrap"
}, ae = { class: "fixed-footer" }, le = /* @__PURE__ */ B({
  __name: "protection_settings",
  setup(m) {
    const E = z().meta.title, v = c(null), p = c(!1), e = c({
      order_auto_refund: "",
      // 1. 关闭订单设置（1-7的正整数）
      refund_length: "7",
      // 第1个input默认值，符合1-7范围
      no_allow_refund: "1",
      // 默认开启关闭订单功能
      // 2. 使用时长设置
      timeout_time: "10",
      // 第2个input默认值
      is_auto_refund: "1",
      // 默认开启使用时长限制
      // 3. 平台保价比例（百分比）
      refund_expect_revenue_rate: "30",
      // 默认值30%，符合百分比范围
      // 4. 订单审核设置（1-10的正整数）
      refund_auto_length: "1",
      // 第4个input默认值，符合1-10范围
      is_check: "1"
      // 默认关闭审核，开启后触发校验
    }), R = c({
      // 第1个input：关闭订单时长（1-7的正整数）
      refund_length: [
        { validator: (l, t, n) => {
          const i = typeof t == "string" ? t.trim() : String(t || "");
          if (!i)
            return n(new Error(r("refundLengthRequired")));
          const u = Number(i);
          if (isNaN(u))
            return n(new Error(r("pleaseEnterValidNumber")));
          if (!Number.isInteger(u))
            return n(new Error(r("pleaseEnterInteger")));
          if (u < 1 || u > 7)
            return n(new Error(r("refundLengthRange")));
          n();
        }, trigger: ["input", "blur", "change"] }
      ],
      // 第2个input：平台保价比例（百分比）
      refund_expect_revenue_rate: [
        { validator: (l, t, n) => {
          const i = typeof t == "string" ? t.trim() : String(t || "");
          if (!i)
            return n(new Error(r("refundRateRequired")));
          const u = Number(i);
          if (isNaN(u))
            return n(new Error(r("pleaseEnterValidNumber")));
          if (u < 0 || u > 100)
            return n(new Error(r("refundRateRange")));
          n();
        }, trigger: ["input", "blur", "change"] }
      ],
      // 第4个input：审核时长（1-10的正整数）
      refund_auto_length: [
        { validator: (l, t, n) => {
          if (e.value.is_check !== "2") {
            const i = typeof t == "string" ? t.trim() : String(t || "");
            if (!i)
              return n(new Error(r("refundAutoLengthRequired")));
            const u = Number(i);
            if (isNaN(u))
              return n(new Error(r("pleaseEnterValidNumber")));
            if (!Number.isInteger(u))
              return n(new Error(r("pleaseEnterInteger")));
            if (u < 1 || u > 10)
              return n(new Error(r("refundAutoLengthRange")));
          }
          n();
        }, trigger: ["input", "blur", "change"] }
      ]
    }), h = () => {
      p.value = !0, M().then((l) => {
        Array.isArray(l.data) ? l.data.forEach((t) => {
          e.value = Object.assign(e.value, t);
        }) : typeof l.data == "object" && l.data !== null && (e.value = Object.assign(e.value, l.data)), setTimeout(() => {
          e.value.refund_auto && (e.value.refund_auto_length = String(e.value.refund_auto.refund_auto_length || "1"), e.value.is_check = e.value.refund_auto.is_check || "1"), e.value.order_auto_refund && (e.value.is_auto_refund = e.value.order_auto_refund.is_auto_refund || "1"), e.value.dispatch_timeout && (e.value.timeout_time = String(e.value.dispatch_timeout.timeout_time || "10")), e.value.order_refund && (e.value.refund_length = String(e.value.order_refund.refund_length || "7"), e.value.no_allow_refund = e.value.order_refund.no_allow_refund || "1", e.value.refund_expect_revenue_rate = String(e.value.order_refund.refund_expect_revenue_rate || "30")), e.value.order_finish && (e.value.finish_length = String(e.value.order_finish.finish_length || "1"), e.value.is_finish = e.value.order_finish.is_finish || "1"), e.value.reserve && (e.value.interval = e.value.reserve.interval || 30, e.value.advance = String(e.value.reserve.advance || "24"));
        }), p.value = !1;
      }).catch((l) => {
        G.error(r("getConfigFailed") + l.message), p.value = !1;
      });
    };
    h();
    const N = async () => {
      if (v.value)
        try {
          await v.value.validate(), p.value = !0;
          const l = {
            ...e.value,
            refund_length: Number(e.value.refund_length),
            refund_expect_revenue_rate: Number(e.value.refund_expect_revenue_rate),
            refund_auto_length: Number(e.value.refund_auto_length)
          };
          await H(l), h();
        } catch {
        } finally {
          p.value = !1;
        }
    };
    return (l, t) => {
      const n = T, i = L, u = C, x = I, V = k, y = O, S = A;
      return g(), b("div", Q, [
        o("div", W, [
          o("span", X, _(a(E)), 1)
        ]),
        D((g(), j(V, {
          model: e.value,
          "label-width": "95px",
          ref_key: "formRef",
          ref: v,
          rules: R.value,
          class: "page-form"
        }, {
          default: f(() => [
            s(u, {
              class: "box-card !border-none",
              shadow: "never"
            }, {
              default: f(() => [
                o("h3", Y, _(a(r)("aboutToTimeoutTime")), 1),
                s(i, { prop: "refund_expect_revenue_rate" }, {
                  default: f(() => [
                    o("div", null, [
                      o("p", Z, [
                        o("span", null, _(a(r)("aboutToTimeoutTimeLeft")), 1),
                        s(n, {
                          modelValue: e.value.refund_expect_revenue_rate,
                          "onUpdate:modelValue": t[0] || (t[0] = (d) => e.value.refund_expect_revenue_rate = d),
                          modelModifiers: { trim: !0 },
                          class: "!w-[120px] mx-[10px]",
                          onKeyup: t[1] || (t[1] = (d) => a(w)(d)),
                          clearable: ""
                        }, {
                          append: f(() => [
                            $
                          ]),
                          _: 1
                        }, 8, ["modelValue"]),
                        o("span", null, _(a(r)("aboutToTimeoutTimeRight")), 1)
                      ]),
                      o("p", ee, _(a(r)("refundRateHint")) + " ", 1)
                    ])
                  ]),
                  _: 1
                })
              ]),
              _: 1
            }),
            s(u, {
              class: "box-card !border-none",
              shadow: "never"
            }, {
              default: f(() => [
                o("h3", te, _(a(r)("useTime")), 1),
                s(i, { prop: "is_auto_refund" }, {
                  default: f(() => [
                    s(x, {
                      modelValue: e.value.is_auto_refund,
                      "onUpdate:modelValue": t[2] || (t[2] = (d) => e.value.is_auto_refund = d),
                      label: a(r)("useTimeOut"),
                      "true-label": "1",
                      "false-label": "2"
                    }, null, 8, ["modelValue", "label"])
                  ]),
                  _: 1
                })
              ]),
              _: 1
            }),
            s(u, {
              class: "box-card !border-none",
              shadow: "never"
            }, {
              default: f(() => [
                o("h3", re, _(a(r)("checkOrder")), 1),
                s(i, { prop: "refund_auto_length" }, {
                  default: f(() => [
                    o("div", null, [
                      o("p", ne, [
                        o("span", null, _(a(r)("checkOrderLeft")), 1),
                        s(n, {
                          modelValue: e.value.refund_auto_length,
                          "onUpdate:modelValue": t[3] || (t[3] = (d) => e.value.refund_auto_length = d),
                          class: "!w-[120px] mx-[10px]",
                          onKeyup: t[4] || (t[4] = (d) => a(w)(d)),
                          clearable: ""
                        }, null, 8, ["modelValue"]),
                        o("span", null, _(a(r)("checkOrderRight")), 1)
                      ]),
                      o("p", ue, _(a(r)("checkOrderBottom")) + " ", 1)
                    ])
                  ]),
                  _: 1
                }),
                s(i, { prop: "is_check" }, {
                  default: f(() => [
                    s(x, {
                      modelValue: e.value.is_check,
                      "onUpdate:modelValue": t[5] || (t[5] = (d) => e.value.is_check = d),
                      label: a(r)("checkOrder"),
                      "true-label": "1",
                      "false-label": "0"
                    }, null, 8, ["modelValue", "label"])
                  ]),
                  _: 1
                })
              ]),
              _: 1
            })
          ]),
          _: 1
        }, 8, ["model", "rules"])), [
          [S, p.value]
        ]),
        p.value ? U("", !0) : (g(), b("div", oe, [
          o("div", ae, [
            s(y, {
              type: "primary",
              onClick: N
            }, {
              default: f(() => [
                F(_(a(r)("save")), 1)
              ]),
              _: 1
            })
          ])
        ]))
      ]);
    };
  }
});
const we = /* @__PURE__ */ J(le, [["__scopeId", "data-v-53de97b1"]]);
export {
  we as default
};
