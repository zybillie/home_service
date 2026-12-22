import { ElMessageBox as M, ElMessage as O, ElRadio as T, ElRadioGroup as A, ElButton as F, ElCard as j, ElLoadingDirective as z } from "element-plus/es";
import { defineComponent as G, ref as o, watch as U, withDirectives as $, openBlock as g, createBlock as q, withCtx as i, createElementVNode as a, createElementBlock as B, Fragment as H, renderList as J, normalizeClass as K, toDisplayString as r, createVNode as m, createTextVNode as d, pushScopeId as Q, popScopeId as W } from "vue";
import { getSmsPackagesList as X, calculateOrderPay as Y, smsOrderCreate as Z, getOrderPayInfo as ee } from "/admin/assets/shared/core-shared.js";
import { _ as ae } from "./_plugin-vue_export-helper-dad06003.js";
const x = (l) => (Q("data-v-5a8d6146"), l = l(), W(), l), te = /* @__PURE__ */ x(() => /* @__PURE__ */ a("div", { class: "panel-title" }, "选择套餐", -1)), se = { class: "flex flex-wrap mb-[30px]" }, oe = ["onClick"], le = { class: "text-[14px] mb-1 using-hidden" }, ne = { class: "text-[24px] text-primary" }, ce = { class: "flex mt-2 text-[14px] justify-center items-center" }, ie = { class: "line-through ml-2" }, re = /* @__PURE__ */ x(() => /* @__PURE__ */ a("div", { class: "panel-title" }, "选择支付方式", -1)), de = { class: "mb-4 text-[14px] ml-[10px] mt-[10px]" }, _e = { class: "text-[24px] font-semibold text-primary" }, ue = /* @__PURE__ */ x(() => /* @__PURE__ */ a("span", { class: "text-[14px] font-400" }, "￥", -1)), pe = { class: "ml-[50px]" }, me = /* @__PURE__ */ G({
  __name: "sms_recharge",
  props: {
    username: {
      type: String,
      default: ""
    },
    isRecharge: {
      type: Boolean,
      default: !1
    }
  },
  emits: ["back", "complete"],
  setup(l, { emit: C }) {
    const n = l, v = C, _ = o([]), s = o(null), h = o("alipay"), u = o(!1), y = o(0), E = () => {
      u.value = !0, X().then((e) => {
        _.value = e.data.data, u.value = !1, _.value.length > 0 && n.username && k(_.value[0]);
      }).catch(() => {
        u.value = !1;
      });
    }, k = (e) => {
      s.value = e, P();
    }, P = () => {
      s.value && Y(
        n.username,
        {
          package_id: s.value.id
        }
      ).then((e) => {
        y.value = e.data.pay_money;
      });
    }, c = o(!1), S = async () => {
      if (!(!s.value || c.value)) {
        c.value = !0;
        try {
          const e = await Z(n.username, {
            package_id: s.value.id
          });
          if (e.data.order_status === "payment")
            v("complete");
          else {
            const p = e.data.out_trade_no, f = await ee(n.username, { out_trade_no: p });
            window.open(f.data.pay_info.url, "_blank"), await M.confirm("请确认支付是否完成", "支付提示", {
              confirmButtonText: "已完成支付",
              cancelButtonText: "返回",
              type: "warning"
            }), v("complete");
          }
        } catch {
          O.error("支付失败，请重试");
        } finally {
          c.value = !1;
        }
      }
    }, I = () => {
      v("back");
    }, R = o(!1);
    return U(() => n.isRecharge, (e) => {
      R.value = e, e && E();
    }), (e, p) => {
      const f = T, V = A, b = F, L = j, N = z;
      return $((g(), q(L, {
        class: "box-card !border-none p-[10px]",
        shadow: "never"
      }, {
        default: i(() => [
          te,
          a("div", se, [
            (g(!0), B(H, null, J(_.value, (t, D) => {
              var w;
              return g(), B("div", {
                key: D,
                span: 4
              }, [
                a("div", {
                  class: K(["package-card mr-[10px] mb-[10px]", { active: ((w = s.value) == null ? void 0 : w.id) === t.id }]),
                  onClick: (ve) => k(t)
                }, [
                  a("div", le, r(t.package_name), 1),
                  a("div", ne, r(t.sms_num) + "条", 1),
                  a("div", ce, [
                    a("div", null, "￥" + r(t.price), 1),
                    a("div", ie, "￥" + r(t.original_price), 1)
                  ])
                ], 10, oe)
              ]);
            }), 128))
          ]),
          re,
          m(V, {
            modelValue: h.value,
            "onUpdate:modelValue": p[0] || (p[0] = (t) => h.value = t),
            class: "mb-4"
          }, {
            default: i(() => [
              m(f, { label: "alipay" }, {
                default: i(() => [
                  d("支付宝")
                ]),
                _: 1
              })
            ]),
            _: 1
          }, 8, ["modelValue"]),
          a("div", de, [
            d(" 应付："),
            a("span", _e, [
              ue,
              d(r(y.value), 1)
            ])
          ]),
          a("div", pe, [
            m(b, {
              type: "primary",
              disabled: !s.value || c.value,
              loading: c.value,
              onClick: S
            }, {
              default: i(() => [
                d("支付")
              ]),
              _: 1
            }, 8, ["disabled", "loading"]),
            m(b, { onClick: I }, {
              default: i(() => [
                d("返回")
              ]),
              _: 1
            })
          ])
        ]),
        _: 1
      })), [
        [N, u.value]
      ]);
    };
  }
});
const ye = /* @__PURE__ */ ae(me, [["__scopeId", "data-v-5a8d6146"]]);
export {
  ye as default
};
