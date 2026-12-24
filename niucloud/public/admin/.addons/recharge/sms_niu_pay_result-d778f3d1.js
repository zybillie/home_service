import { ElPageHeader as B, ElCard as C, ElButton as E, ElResult as N } from "element-plus/es";
import { defineComponent as h, ref as I, onMounted as R, onBeforeUnmount as S, openBlock as a, createElementBlock as $, createVNode as n, withCtx as o, unref as s, createBlock as m, createTextVNode as y, toDisplayString as k } from "vue";
import { useRouter as q, useRoute as P } from "vue-router";
import { t as v } from "/admin/assets/shared/admin-lang.js";
import { ArrowLeft as V } from "@element-plus/icons-vue";
import { getOrderPayStatus as A } from "/admin/assets/shared/core-shared.js";
const D = { class: "main-container" }, z = /* @__PURE__ */ h({
  __name: "sms_niu_pay_result",
  setup(H) {
    const b = q(), c = P(), x = c.meta.title, g = c.query.username || "", l = () => {
      b.push("/setting/niusms/setting");
    }, u = I("wait");
    let r = null;
    R(() => {
      const t = c.query.out_trade_no;
      t && (_(t), r = setInterval(() => {
        _(t);
      }, 2e3));
    }), S(() => {
      r && clearInterval(r);
    });
    const _ = async (t) => {
      try {
        const e = await A(g, {
          out_trade_no: t
        });
        u.value = e.data.order_status, (e.data.order_status === "payment" || e.data.order_status === "close") && r && clearInterval(r);
      } catch (e) {
        console.error("获取支付状态失败", e);
      }
    };
    return (t, e) => {
      const w = B, d = C, p = E, i = N;
      return a(), $("div", D, [
        n(d, {
          class: "box-card !border-none mb-[15px]",
          shadow: "never"
        }, {
          default: o(() => [
            n(w, {
              content: s(x),
              icon: s(V),
              onBack: e[0] || (e[0] = (f) => l())
            }, null, 8, ["content", "icon"])
          ]),
          _: 1
        }),
        n(d, {
          class: "box-card !border-none mb-[15px]",
          shadow: "never"
        }, {
          default: o(() => [
            u.value === "payment" ? (a(), m(i, {
              key: 0,
              icon: "success",
              title: "支付成功"
            }, {
              extra: o(() => [
                n(p, {
                  type: "primary",
                  onClick: e[1] || (e[1] = (f) => l())
                }, {
                  default: o(() => [
                    y(k(s(v)("back")), 1)
                  ]),
                  _: 1
                })
              ]),
              _: 1
            })) : u.value === "close" ? (a(), m(i, {
              key: 1,
              icon: "error",
              title: "订单已关闭"
            }, {
              extra: o(() => [
                n(p, {
                  type: "primary",
                  onClick: e[2] || (e[2] = (f) => l())
                }, {
                  default: o(() => [
                    y(k(s(v)("back")), 1)
                  ]),
                  _: 1
                })
              ]),
              _: 1
            })) : (a(), m(i, {
              key: 2,
              icon: "info",
              title: "支付状态查询中",
              "sub-title": "请稍候，正在确认支付状态..."
            }))
          ]),
          _: 1
        })
      ]);
    };
  }
});
export {
  z as default
};
