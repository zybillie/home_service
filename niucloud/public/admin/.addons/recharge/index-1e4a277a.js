import { ElInput as L, ElButton as P, ElDialog as B } from "element-plus/es";
import { defineComponent as N, ref as r, openBlock as _, createBlock as q, withCtx as d, createElementVNode as i, createElementBlock as h, createCommentVNode as f, toDisplayString as M, createVNode as p, createTextVNode as v, pushScopeId as R, popScopeId as T } from "vue";
import { ElMessage as k } from "element-plus";
import { b as A } from "./browser-b31b1ebf.js";
import { storage as F } from "/admin/assets/shared/core-shared.js";
import { u as G } from "./user-bc2a69c4.js";
import { _ as H } from "./_plugin-vue_export-helper-dad06003.js";
import "pinia";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "./tabbar-f7972123.js";
import "./system-de3a04b7.js";
import "./index-e324f98a.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "./addon-loader-1314e70d.js";
const g = (s) => (R("data-v-ddee9074"), s = s(), T(), s), Q = { class: "preview-wrap" }, W = { class: "phone-frame" }, j = /* @__PURE__ */ g(() => /* @__PURE__ */ i("div", { class: "phone-notch" }, null, -1)), z = ["src"], J = { class: "preview-side" }, O = { class: "text-[13px] text-[#606266] mb-[6px]" }, X = /* @__PURE__ */ g(() => /* @__PURE__ */ i("div", { class: "text-[13px] text-[#606266] mb-[6px]" }, "H5 页面地址", -1)), Y = { class: "flex gap-[8px] mt-[12px]" }, Z = { class: "qr-box" }, $ = ["src"], ee = /* @__PURE__ */ g(() => /* @__PURE__ */ i("div", { class: "text-[12px] text-[#909399] mt-[6px]" }, "手机扫码查看真实页面", -1)), te = /* @__PURE__ */ N({
  __name: "index",
  props: {
    activity: {}
  },
  setup(s, { expose: w }) {
    const x = s, b = {
      lottery: { title: "幸运抽奖", list: "pages/marketing/lottery/index", idKey: "id" },
      coupon_popup: { title: "首页优惠券弹窗", list: "pages/index" },
      pintuan: { title: "拼团活动", list: "pages/marketing/pintuan/list", detail: "pages/marketing/pintuan/detail", idKey: "pintuan_id" },
      seckill: { title: "限时秒杀", list: "pages/marketing/seckill/list", detail: "pages/marketing/seckill/detail", idKey: "id" },
      giftcard: { title: "卡密兑换", list: "pages/marketing/giftcard/redeem" },
      insurance: { title: "保障团单", list: "pages/marketing/insurance/info" }
    }, u = r(!1), o = r(""), l = r(""), m = r(""), y = r(""), S = () => {
      const t = F.get("siteId");
      if (t)
        return t;
      const e = G().siteInfo;
      return (e == null ? void 0 : e.site_id) || "";
    }, C = (t) => {
      const e = b[x.activity];
      y.value = (e == null ? void 0 : e.title) || "", m.value = S();
      const c = !!t && !!(e != null && e.detail), n = c ? e.detail : e == null ? void 0 : e.list, a = new URLSearchParams();
      return c && e.idKey ? a.set(e.idKey, String(t)) : t && x.activity === "lottery" && a.set("id", String(t)), a.set("_t", String(Date.now())), location.origin + "/wap/" + m.value + "/addon/home_service/user/" + n + "?" + a.toString();
    }, I = async () => {
      try {
        l.value = await A.toDataURL(o.value, { errorCorrectionLevel: "M", margin: 1, width: 180 });
      } catch {
        l.value = "";
      }
    }, E = (t) => {
      o.value = C(t), l.value = "", u.value = !0, I();
    }, U = () => {
      const t = new URL(o.value);
      t.searchParams.set("_t", String(Date.now())), o.value = t.toString();
    }, D = async () => {
      try {
        await navigator.clipboard.writeText(o.value), k.success("链接已复制");
      } catch {
        const e = document.createElement("textarea");
        e.value = o.value, document.body.appendChild(e), e.select(), document.execCommand("copy"), document.body.removeChild(e), k.success("链接已复制");
      }
    }, V = () => {
      window.open(o.value, "_blank");
    };
    return w({ open: E }), (t, e) => {
      const c = L, n = P, a = B;
      return _(), q(a, {
        modelValue: u.value,
        "onUpdate:modelValue": e[0] || (e[0] = (K) => u.value = K),
        title: "预览 - " + y.value,
        width: "760px",
        "destroy-on-close": "",
        "append-to-body": "",
        class: "marketing-preview-dialog"
      }, {
        default: d(() => [
          i("div", Q, [
            i("div", W, [
              j,
              o.value ? (_(), h("iframe", {
                key: o.value,
                src: o.value,
                class: "phone-iframe",
                frameborder: "0"
              }, null, 8, z)) : f("", !0)
            ]),
            i("div", J, [
              i("div", O, "当前站点：" + M(m.value || "-"), 1),
              X,
              p(c, {
                "model-value": o.value,
                type: "textarea",
                rows: 4,
                readonly: ""
              }, null, 8, ["model-value"]),
              i("div", Y, [
                p(n, {
                  type: "primary",
                  onClick: D
                }, {
                  default: d(() => [
                    v("复制链接")
                  ]),
                  _: 1
                }),
                p(n, { onClick: V }, {
                  default: d(() => [
                    v("新窗口打开")
                  ]),
                  _: 1
                }),
                p(n, { onClick: U }, {
                  default: d(() => [
                    v("刷新")
                  ]),
                  _: 1
                })
              ]),
              i("div", Z, [
                l.value ? (_(), h("img", {
                  key: 0,
                  src: l.value,
                  alt: "预览二维码",
                  class: "qr-img"
                }, null, 8, $)) : f("", !0),
                ee
              ])
            ])
          ])
        ]),
        _: 1
      }, 8, ["modelValue", "title"]);
    };
  }
});
const ye = /* @__PURE__ */ H(te, [["__scopeId", "data-v-ddee9074"]]);
export {
  ye as default
};
