import { ElMessageBox as oe, ElAlert as ae, ElTabPane as ne, ElTabs as re, ElImage as le, ElButton as se, ElTooltip as pe, ElDialog as ie, ElLoadingDirective as ce } from "element-plus/es";
import { defineComponent as de, ref as r, watch as ue, onUnmounted as me, openBlock as a, createBlock as b, unref as d, withCtx as u, withDirectives as ve, createElementBlock as s, createVNode as v, createTextVNode as D, Fragment as U, renderList as _e, toDisplayString as m, createElementVNode as p, createCommentVNode as g } from "vue";
import { t as i } from "/admin/assets/shared/admin-lang.js";
import { img as w } from "/admin/assets/shared/core-shared.js";
import { getFriendsPay as fe } from "/admin/assets/shared/core-shared.js";
import { getPosterGenerate as xe } from "/admin/assets/shared/core-shared.js";
import { r as ye } from "./order-f7bfad30.js";
import { u as he } from "./index-271a705a.js";
import { ElMessage as L } from "element-plus";
import { useRouter as be } from "vue-router";
import { b as ge } from "./browser-b31b1ebf.js";
import { storage as we } from "/admin/assets/shared/core-shared.js";
const ke = { class: "min-h-[450px]" }, Ce = { key: 0 }, Ee = { class: "flex justify-center mb-[24px]" }, Be = { class: "flex flex-col justify-center items-center bg-[#f8f8f8] p-[10px]" }, Ve = { class: "w-[150px] h-[150px] mb-[10px]" }, Pe = /* @__PURE__ */ p("div", { class: "w-[150px] h-[150px] text-[12px] text-center leading-[150px]" }, "配置失败", -1), Ie = {
  key: 1,
  class: "w-[150px] h-[150px] text-[12px] text-center leading-[150px]"
}, Fe = { class: "max-w-[170px] using-hidden" }, Te = { class: "flex justify-center" }, De = ["href"], Re = /* @__PURE__ */ de({
  __name: "friend-pay",
  props: {
    wapUrl: {
      type: String,
      default: ""
    }
  },
  emits: ["payConfirm"],
  setup(S, { expose: q, emit: N }) {
    const $ = be(), k = r(!1), n = r("h5"), C = r(""), _ = r(0), e = r({}), f = r(""), V = r(""), x = r(!1), P = r(""), y = r(""), Q = S, j = (o) => {
      C.value = o.trade_type, _.value = o.order_id, x.value = !0, G(), H(), k.value = !0;
    }, G = () => {
      P.value = `${Q.wapUrl}/app/pages/friendspay/money?id=${_.value}&type=${C.value}`, ge.toDataURL(P.value, { errorCorrectionLevel: "L", margin: 0, width: 120 }).then((o) => {
        y.value = o;
      });
    };
    let l = null;
    const H = () => {
      fe(C.value, _.value, "weapp").then((o) => {
        e.value = o.data, I("h5", (t) => {
          f.value = t && w(t) || "";
        }), I("weapp", (t) => {
          V.value = t && w(t) || "";
        }), l = setInterval(() => {
          R();
        }, 3e3), x.value = !1;
      }).catch(() => {
        x.value = !1;
      });
    }, I = (o, t) => {
      const E = {
        id: e.value.trade_id,
        type: e.value.trade_type,
        member_id: e.value.member.member_id
      }, h = {
        id: e.value.poster_id,
        type: "friendspay",
        channel: o,
        param: E
      };
      xe(h).then((B) => {
        t && typeof t == "function" && t(B.data);
      });
    }, M = () => {
      n.value == "h5" && f.value && window.open(f.value, "_blank"), n.value == "weapp" && f.value && window.open(V.value, "_blank");
    }, O = () => {
      n.value == "h5" && window.open(y.value, "_blank"), n.value == "weapp" && window.open(w(e.value.qrcode), "_blank");
    }, R = () => {
      const o = {
        trade_id: e.value.trade_id,
        trade_type: e.value.trade_type
      };
      ye(o).then((t) => {
        t.data && (clearInterval(l), l = null, J("payConfirm"));
      }).catch(() => {
        clearInterval(l), l = null;
      });
    }, { copy: z, isSupported: A, copied: F } = he(), W = (o) => {
      A.value || L({
        message: i("notSupportCopy"),
        type: "warning"
      }), z(o);
    };
    ue(F, () => {
      F.value && L({
        message: i("copySuccess"),
        type: "success"
      });
    }), me(() => {
      l && (clearInterval(l), l = null);
    });
    const J = N, K = (o) => {
      oe.confirm(
        "支付过程中，请勿关闭该页面，以免出现支付异常!",
        "温馨提示",
        {
          confirmButtonText: "确认",
          cancelButtonText: "取消",
          type: "warning"
        }
      ).then(() => {
        we.remove("replaceBuyOrderCreateData"), $.push({ path: "/shop/order/detail", query: { order_id: _.value } }), o();
      }).catch(() => {
      });
    };
    return q({
      open: j
    }), (o, t) => {
      const E = ae, h = ne, B = re, T = le, X = se, Y = pe, Z = ie, ee = ce;
      return a(), b(Z, {
        modelValue: k.value,
        "onUpdate:modelValue": t[2] || (t[2] = (c) => k.value = c),
        title: e.value.config && e.value.config.pay_type_name ? e.value.config.pay_type_name : d(i)("friendPayTitle"),
        width: "500px",
        "close-on-press-escape": !1,
        "close-on-click-modal": !1,
        "before-close": K,
        "append-to-body": !0,
        "z-index": 999
      }, {
        default: u(() => [
          ve((a(), s("div", ke, [
            Object.keys(e.value).length ? (a(), s("div", Ce, [
              v(E, {
                type: "warning",
                closable: !1
              }, {
                default: u(() => [
                  D(" 帮付说明 "),
                  (a(!0), s(U, null, _e(e.value.config.pay_explain_content.split(`
`), (c, te) => (a(), s("p", {
                    class: "mb-[5px]",
                    key: te
                  }, m(c), 1))), 128))
                ]),
                _: 1
              }),
              v(B, {
                modelValue: n.value,
                "onUpdate:modelValue": t[0] || (t[0] = (c) => n.value = c),
                class: "mb-[10px]"
              }, {
                default: u(() => [
                  v(h, {
                    label: "H5",
                    name: "h5"
                  }),
                  v(h, {
                    label: "微信小程序",
                    name: "weapp"
                  })
                ]),
                _: 1
              }, 8, ["modelValue"]),
              p("div", null, [
                p("div", Ee, [
                  p("div", Be, [
                    p("div", Ve, [
                      n.value == "h5" ? (a(), b(T, {
                        key: 0,
                        src: y.value,
                        class: "w-[150px] h-[150px]"
                      }, null, 8, ["src"])) : g("", !0),
                      n.value == "weapp" ? (a(), s(U, { key: 1 }, [
                        e.value.qrcode ? (a(), b(T, {
                          key: 0,
                          src: d(w)(e.value.qrcode),
                          class: "w-[150px] h-[150px]"
                        }, {
                          error: u(() => [
                            Pe
                          ]),
                          _: 1
                        }, 8, ["src"])) : (a(), s("div", Ie, "配置失败"))
                      ], 64)) : g("", !0)
                    ]),
                    p("div", Fe, "帮" + m(e.value.member.nickname) + "付款", 1)
                  ])
                ]),
                p("div", Te, [
                  p("a", {
                    class: "w-[90px] h-[30px] leading-[30px] bg-primary text-[#fff] text-center box-border mr-[20px] cursor-pointer",
                    onClick: M
                  }, m(d(i)("downloadPoster")), 1),
                  n.value == "h5" ? (a(), s("a", {
                    key: 0,
                    class: "w-[90px] h-[30px] leading-[30px] text-primary border-solid border-[1px] border-primary text-center box-border mr-[20px]",
                    href: y.value,
                    download: "",
                    target: "_blank"
                  }, m(d(i)("downloadQrcode")), 9, De)) : (a(), s("a", {
                    key: 1,
                    class: "w-[90px] h-[30px] leading-[30px] text-primary border-solid border-[1px] border-primary text-center box-border mr-[20px] cursor-pointer",
                    onClick: O
                  }, m(d(i)("downloadQrcode")), 1)),
                  n.value == "h5" ? (a(), b(Y, {
                    key: 2,
                    effect: "light",
                    content: e.value.link,
                    placement: "bottom"
                  }, {
                    default: u(() => [
                      v(X, {
                        class: "w-[90px] h-[30px] leading-[30px] text-[#333] border-solid border-[1px] border-[#999] text-center box-border",
                        onClick: t[1] || (t[1] = (c) => W(e.value.link))
                      }, {
                        default: u(() => [
                          D(m(d(i)("copy")), 1)
                        ]),
                        _: 1
                      })
                    ]),
                    _: 1
                  }, 8, ["content"])) : g("", !0)
                ])
              ])
            ])) : g("", !0)
          ])), [
            [ee, x.value]
          ])
        ]),
        _: 1
      }, 8, ["modelValue", "title"]);
    };
  }
});
export {
  Re as _
};
