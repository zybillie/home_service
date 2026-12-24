import { ElRadio as oe, ElButton as re, ElRadioGroup as se, ElDialog as ne, ElLoadingDirective as de } from "element-plus/es";
import { defineComponent as ie, ref as n, watch as j, openBlock as c, createElementBlock as v, Fragment as z, createVNode as y, withCtx as f, createElementVNode as s, createTextVNode as V, withDirectives as ce, toDisplayString as k, renderList as ue, createCommentVNode as $, createBlock as me, withModifiers as pe, unref as w, pushScopeId as ve, popScopeId as ye } from "vue";
import { _ as fe, a as _e } from "./fail-6b67378b.js";
import { ElMessage as u } from "element-plus";
import { useRouter as ge } from "vue-router";
import { p as be } from "./order-1e5680f6.js";
import { getPayList as he } from "/admin/assets/shared/core-shared.js";
import { getMemberInfo as xe } from "/admin/assets/shared/core-shared.js";
import { _ as Ie } from "./friend-pay.vue_vue_type_script_setup_true_lang-259ee895.js";
import { getUrl as ke } from "/admin/assets/shared/core-shared.js";
import { _ as we } from "./member-balance-edit.vue_vue_type_script_setup_true_lang-73005db8.js";
import { _ as Ce } from "./_plugin-vue_export-helper-dad06003.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "./index-5a4bd000.js";
import "./browser-b31b1ebf.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/admin-lang.js";
const R = (i) => (ve("data-v-99c05a0a"), i = i(), ye(), i), Pe = {
  class: "pay-container",
  "element-loading-text": "加载中..."
}, Ve = { class: "pay-amount mb-4" }, De = /* @__PURE__ */ R(() => /* @__PURE__ */ s("span", { class: "text-gray-600 mr-2" }, "应付金额：", -1)), Se = { class: "text-primary text-xl font-bold" }, Be = {
  key: 0,
  class: "pay-type mb-6"
}, Ne = /* @__PURE__ */ R(() => /* @__PURE__ */ s("div", { class: "text-gray-700 mb-2" }, "选择支付方式：", -1)), Ee = { class: "content-wrapper flex justify-between items-center flex-1" }, Fe = { class: "text" }, Me = { class: "pay-type-name" }, Ae = {
  key: 0,
  class: "ml-2 text-sm text-gray-500"
}, Ue = { class: "action" }, $e = {
  key: 1,
  class: "no-pay-type text-center text-gray-500 py-4"
}, Re = { class: "dialog-footer" }, Le = { class: "result-container flex flex-col items-center w-full pb-4" }, Te = { class: "result-icon mb-4" }, qe = {
  key: 0,
  src: fe,
  alt: "支付成功",
  class: "w-12 h-12"
}, Oe = {
  key: 1,
  src: _e,
  alt: "支付失败",
  class: "w-12 h-12"
}, je = { class: "result-title text-xl font-medium mb-2" }, ze = { class: "result-amount mb-4" }, Ge = /* @__PURE__ */ R(() => /* @__PURE__ */ s("span", { class: "text-sm text-gray-500 mr-1" }, "支付金额：", -1)), He = { class: "text-xl font-bold text-primary" }, Je = {
  key: 0,
  class: "result-error text-center text-gray-500 mb-6"
}, Ke = { class: "result-buttons flex" }, Qe = /* @__PURE__ */ ie({
  __name: "pay",
  props: {
    tradeId: {
      type: String,
      required: !0,
      validator: (i) => i.trim().length > 0
    },
    orderAmount: {
      type: Number,
      required: !0,
      validator: (i) => i >= 0
    },
    orderId: {
      type: String,
      default: ""
    },
    memberId: {
      type: String,
      required: !0,
      validator: (i) => i.trim().length > 0
    }
  },
  emits: ["paySuccess", "payFail", "close"],
  setup(i, { expose: G, emit: H }) {
    const o = i, D = H, J = ge(), b = n(!1), _ = n(!1), S = n(null), L = n(null), B = n(!1), N = n(!1), d = n([]), m = n(""), x = n(!0), h = n(""), I = n(0), E = n("0.00"), g = n(!1), M = n("0.00"), T = n(""), q = (e) => parseFloat(e.toString()).toFixed(2), A = async () => {
      var a;
      const e = w(o.memberId);
      if (!e) {
        u.error("用户ID不能为空");
        return;
      }
      try {
        const l = await xe(Number(e)), r = Number((a = l == null ? void 0 : l.data) == null ? void 0 : a.balance) || 0;
        I.value = r, E.value = q(r), U();
      } catch (l) {
        const r = (l == null ? void 0 : l.message) || "获取用户余额失败";
        u.error(r), console.error("【支付组件】获取用户余额异常：", l), I.value = 0, E.value = "0.00", U();
      }
    }, U = () => {
      const e = w(o.orderAmount), a = w(I);
      g.value = Number((e - a).toFixed(2)) > 0;
    }, K = async () => {
      var l, r, F, C;
      const { tradeId: e, memberId: a } = o;
      if (!e || !a) {
        u.error("缺少核心支付参数，请重试"), B.value = !1;
        return;
      }
      B.value = !0;
      try {
        const [p, t] = await Promise.all([
          he(),
          ke()
        ]);
        if (await A(), d.value = (p == null ? void 0 : p.data) || [], t != null && t.data && (T.value = t.data.wap_url || ""), d.value.length)
          if (d.value.find((P) => P.key === "balancepay") && !g.value)
            m.value = "balancepay";
          else {
            const P = d.value.find((le) => le.key !== "balancepay");
            m.value = (P == null ? void 0 : P.key) || ((l = d.value[0]) == null ? void 0 : l.key) || "";
          }
        d.value.length && (g.value ? m.value = ((r = d.value[1]) == null ? void 0 : r.key) || ((F = d.value[0]) == null ? void 0 : F.key) || "" : m.value = ((C = d.value[0]) == null ? void 0 : C.key) || "");
      } catch (p) {
        const t = (p == null ? void 0 : p.message) || "加载支付信息失败";
        u.error(t), console.error("【支付组件】初始化支付列表异常：", p), d.value = [];
      } finally {
        B.value = !1;
      }
    }, Q = async () => {
      const e = w(m);
      if (console.log(e), e === "friendspay") {
        L.value.open({
          trade_type: "home_service",
          // 根据你的业务调整trade_type
          order_id: o.tradeId
          // 传递订单ID（tradeId）
        });
        return;
      }
      const a = w(o.tradeId);
      if (!a) {
        u.error("订单交易ID不能为空");
        return;
      }
      if (!e) {
        u.error("请选择支付方式");
        return;
      }
      if (e === "balancepay" && g.value) {
        u.error("余额不足，无法使用余额支付");
        return;
      }
      N.value = !0;
      try {
        e === "balancepay" && (await be({
          trade_id: a,
          trade_type: "home_service",
          type: e
        }), x.value = !0, h.value = "", D("paySuccess", {
          tradeId: o.tradeId,
          orderId: o.orderId
        }), b.value = !1, _.value = !0);
      } catch (l) {
        const r = (l == null ? void 0 : l.message) || "支付失败，请稍后重试";
        x.value = !1, h.value = r, u.error(r), D("payFail", {
          tradeId: o.tradeId,
          orderId: o.orderId,
          error: r
        }), _.value = !0;
      } finally {
        N.value = !1;
      }
    }, W = () => {
      if (S.value) {
        const e = {
          member_id: Number(o.memberId),
          id: Number(o.memberId),
          balance: I.value,
          needAmount: o.orderAmount - I.value
        };
        S.value.setFormData(e), S.value.showDialog = !0;
      } else
        u.error("充值组件加载失败，请重试");
    }, X = () => {
      A();
    }, Y = () => {
      x.value = !0, h.value = "", D("paySuccess", {
        tradeId: o.tradeId,
        orderId: o.orderId
      }), b.value = !1, _.value = !0;
    }, Z = () => {
      const e = w(o.orderId);
      e ? (J.push(`/home_service/order/detail?order_id=${e}`), _.value = !1) : u.error("订单ID缺失，无法查看详情");
    }, ee = () => {
      m.value = "", h.value = "", I.value = 0, E.value = "0.00", g.value = !1, D("close");
    }, ae = (e) => {
      if (N.value) {
        u.warning("支付中，请勿关闭弹窗");
        return;
      }
      e();
    }, te = () => {
      x.value = !0, h.value = "", _.value = !1, b.value = !0, K();
    };
    return j(() => o.orderAmount, (e) => {
      M.value = q(e), U();
    }, { immediate: !0, deep: !1 }), j(() => o.memberId, (e) => {
      e && b.value && A();
    }, { deep: !1 }), G({
      open: te
    }), (e, a) => {
      const l = oe, r = re, F = se, C = ne, p = de;
      return c(), v(z, null, [
        y(C, {
          modelValue: b.value,
          "onUpdate:modelValue": a[2] || (a[2] = (t) => b.value = t),
          title: "订单支付",
          width: "450px",
          "close-on-press-escape": !1,
          "close-on-click-modal": !1,
          onClose: ee,
          "before-close": ae
        }, {
          footer: f(() => [
            s("div", Re, [
              y(r, {
                onClick: a[1] || (a[1] = (t) => b.value = !1)
              }, {
                default: f(() => [
                  V("取消")
                ]),
                _: 1
              }),
              y(r, {
                type: "primary",
                loading: N.value,
                onClick: Q,
                disabled: !m.value || !d.value.length || g.value && m.value === "balancepay"
              }, {
                default: f(() => [
                  V(" 立即支付 ")
                ]),
                _: 1
              }, 8, ["loading", "disabled"])
            ])
          ]),
          default: f(() => [
            ce((c(), v("div", Pe, [
              s("div", Ve, [
                De,
                s("span", Se, "￥" + k(M.value), 1)
              ]),
              d.value.length ? (c(), v("div", Be, [
                Ne,
                y(F, {
                  modelValue: m.value,
                  "onUpdate:modelValue": a[0] || (a[0] = (t) => m.value = t),
                  class: "pay-type-list",
                  onChange: e.handlePayTypeChange
                }, {
                  default: f(() => [
                    (c(!0), v(z, null, ue(d.value, (t, O) => (c(), v("div", {
                      key: O,
                      class: "pay-type-item"
                    }, [
                      y(l, {
                        label: t.name,
                        value: t.key,
                        disabled: t.key === "balancepay" && g.value,
                        class: "radio-dot"
                      }, null, 8, ["label", "value", "disabled"]),
                      s("div", Ee, [
                        s("div", Fe, [
                          s("span", Me, k(t.name), 1),
                          t.key === "balancepay" ? (c(), v("span", Ae, " (当前余额：￥" + k(E.value) + ") ", 1)) : $("", !0)
                        ]),
                        s("div", Ue, [
                          t.key === "balancepay" && g.value ? (c(), me(r, {
                            key: 0,
                            type: "text",
                            size: "small",
                            class: "text-primary !p-0",
                            onClick: pe(W, ["stop"])
                          }, {
                            default: f(() => [
                              V(" 去充值 ")
                            ]),
                            _: 1
                          }, 8, ["onClick"])) : $("", !0)
                        ])
                      ])
                    ]))), 128))
                  ]),
                  _: 1
                }, 8, ["modelValue", "onChange"])
              ])) : (c(), v("div", $e, " 暂无可用的支付方式 "))
            ])), [
              [p, B.value]
            ])
          ]),
          _: 1
        }, 8, ["modelValue"]),
        y(C, {
          modelValue: _.value,
          "onUpdate:modelValue": a[5] || (a[5] = (t) => _.value = t),
          width: "425px",
          "align-center": "",
          "close-on-press-escape": !1,
          "close-on-click-modal": !1,
          center: "",
          "show-close": !1
        }, {
          default: f(() => [
            s("div", Le, [
              s("div", Te, [
                x.value ? (c(), v("img", qe)) : (c(), v("img", Oe))
              ]),
              s("div", je, k(x.value ? "支付完成" : "支付失败"), 1),
              s("div", ze, [
                Ge,
                s("span", He, "￥" + k(M.value), 1)
              ]),
              h.value ? (c(), v("div", Je, k(h.value), 1)) : $("", !0),
              s("div", Ke, [
                y(r, {
                  class: "w-28 h-9",
                  round: "",
                  onClick: a[3] || (a[3] = (t) => Z())
                }, {
                  default: f(() => [
                    V("查看订单")
                  ]),
                  _: 1
                }),
                y(r, {
                  type: "primary",
                  class: "ml-6 w-28 h-9",
                  round: "",
                  onClick: a[4] || (a[4] = (t) => _.value = !1)
                }, {
                  default: f(() => [
                    V(" 关闭 ")
                  ]),
                  _: 1
                })
              ])
            ])
          ]),
          _: 1
        }, 8, ["modelValue"]),
        y(we, {
          ref_key: "balanceDialog",
          ref: S,
          onComplete: X
        }, null, 512),
        y(Ie, {
          ref_key: "friendPayRef",
          ref: L,
          wapUrl: T.value,
          onPayConfirm: Y
        }, null, 8, ["wapUrl"])
      ], 64);
    };
  }
});
const ya = /* @__PURE__ */ Ce(Qe, [["__scopeId", "data-v-99c05a0a"]]);
export {
  ya as default
};
