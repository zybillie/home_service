import { ElCard as b, ElLoadingDirective as w } from "element-plus/es";
import { defineComponent as y, ref as k, reactive as I, withDirectives as E, openBlock as c, createElementBlock as r, createElementVNode as t, toDisplayString as e, unref as s, createVNode as C, withCtx as D, createCommentVNode as d, pushScopeId as N, popScopeId as S } from "vue";
import T from "/admin/assets/shared/core-shared.js";
import { t as o } from "/admin/assets/shared/admin-lang.js";
import { a5 as j } from "./vipcard-f4bcf641.js";
import { ElMessage as M } from "element-plus";
import { useRoute as V, useRouter as B } from "vue-router";
import { img as F } from "/admin/assets/shared/core-shared.js";
import { _ as O } from "./_plugin-vue_export-helper-dad06003.js";
import "/admin/assets/shared/core-shared.js";
const m = (p) => (N("data-v-e20fbef9"), p = p(), S(), p), P = { class: "main-container" }, R = { class: "detail-head !ml-[20px] !mb-[5px]" }, q = /* @__PURE__ */ m(() => /* @__PURE__ */ t("span", { class: "iconfont iconxiangzuojiantou !text-xs" }, null, -1)), z = { class: "ml-[1px]" }, L = /* @__PURE__ */ m(() => /* @__PURE__ */ t("span", { class: "adorn" }, "|", -1)), $ = { class: "right" }, A = { class: "member-info w-[250px]" }, G = { class: "flex items-center" }, H = { class: "text-[14px] w-[130px] text-right mr-[20px]" }, J = { class: "flex items-end text-[14px]" }, K = ["src"], Q = {
  key: 1,
  class: "w-[50px] h-[50px] inline-block rounded-full",
  src: T,
  alt: ""
}, U = { class: "flex items-center mt-[15px]" }, W = { class: "text-[14px] w-[130px] text-right mr-[20px]" }, X = { class: "text-[14px] text-[#666666]" }, Y = { class: "flex items-center mt-[15px]" }, Z = { class: "text-[14px] w-[130px] text-right mr-[20px]" }, tt = { class: "text-[14px] text-[#666666]" }, et = { class: "flex items-center mt-[15px]" }, st = { class: "text-[14px] w-[130px] text-right mr-[20px]" }, ot = { class: "text-[14px] text-[#666666]" }, it = { class: "flex items-center mt-[15px]" }, nt = { class: "text-[14px] w-[130px] text-right mr-[20px]" }, at = { class: "text-[14px] text-[#666666]" }, ct = { class: "flex items-center mt-[15px]" }, rt = { class: "text-[14px] w-[130px] text-right mr-[20px]" }, pt = { class: "text-[14px] text-[#666666]" }, _t = { class: "flex items-center mt-[15px]" }, xt = { class: "text-[14px] w-[130px] text-right mr-[20px]" }, lt = {
  key: 0,
  class: "text-[14px] text-[#666666]"
}, dt = {
  key: 1,
  class: "text-[14px] text-[#666666]"
}, mt = { class: "flex items-center mt-[15px]" }, ht = { class: "text-[14px] w-[130px] text-right mr-[20px]" }, ft = { class: "text-[14px] text-[#666666]" }, ut = /* @__PURE__ */ y({
  __name: "detail",
  setup(p) {
    const x = V(), h = B(), f = x.meta.title, _ = k(!0), l = parseInt(x.query.id || 0), i = I({});
    (async () => {
      if (_.value = !0, l) {
        const n = await (await j(l)).data;
        if (!n || Object.keys(n).length == 0)
          return M.error(o("")), setTimeout(() => {
            h.go(-1);
          }, 2e3), !1;
        Object.keys(n).forEach((a) => {
          i[a] = n[a];
        }), _.value = !1;
      } else
        _.value = !1;
    })();
    const u = () => {
      history.back();
    };
    return (n, a) => {
      const g = b, v = w;
      return E((c(), r("div", P, [
        t("div", R, [
          t("div", {
            class: "left",
            onClick: a[0] || (a[0] = (vt) => u())
          }, [
            q,
            t("span", z, e(s(o)("returnToPreviousPage")), 1)
          ]),
          L,
          t("span", $, e(s(f)), 1)
        ]),
        C(g, {
          class: "box-card !border-none",
          shadow: "never"
        }, {
          default: D(() => [
            t("div", A, [
              t("div", G, [
                t("span", H, e(s(o)("headimg")), 1),
                t("span", J, [
                  i.image_thumb_small ? (c(), r("img", {
                    key: 0,
                    class: "w-[50px] h-[50px] inline-block rounded-[999px]",
                    src: s(F)(i.image_thumb_small),
                    alt: ""
                  }, null, 8, K)) : (c(), r("img", Q))
                ])
              ])
            ]),
            t("div", U, [
              t("span", W, e(s(o)("name")), 1),
              t("span", X, e(i.name), 1)
            ]),
            t("div", Y, [
              t("span", Z, e(s(o)("mobile")), 1),
              t("span", tt, e(i.mobile), 1)
            ]),
            t("div", et, [
              t("span", st, e(s(o)("seniority")), 1),
              t("span", ot, e(i.seniority), 1)
            ]),
            t("div", it, [
              t("span", nt, e(s(o)("number")), 1),
              t("span", at, e(i.number), 1)
            ]),
            t("div", ct, [
              t("span", rt, e(s(o)("position")), 1),
              t("span", pt, e(i.position), 1)
            ]),
            t("div", _t, [
              t("span", xt, e(s(o)("status")), 1),
              i.status == 0 ? (c(), r("span", lt, e(s(o)("disabled")), 1)) : d("", !0),
              i.status == 1 ? (c(), r("span", dt, e(s(o)("normal")), 1)) : d("", !0)
            ]),
            t("div", mt, [
              t("span", ht, e(s(o)("createTime")), 1),
              t("span", ft, e(i.create_time), 1)
            ])
          ]),
          _: 1
        })
      ])), [
        [v, _.value]
      ]);
    };
  }
});
const Tt = /* @__PURE__ */ O(ut, [["__scopeId", "data-v-e20fbef9"]]);
export {
  Tt as default
};
