import { ElPageHeader as u, ElCard as w, ElButton as h } from "element-plus/es";
import { defineComponent as v, openBlock as b, createElementBlock as y, createVNode as i, withCtx as n, unref as e, createElementVNode as t, createTextVNode as r, toDisplayString as s } from "vue";
import g from "/admin/assets/shared/core-shared.js";
import k from "/admin/assets/shared/core-shared.js";
import T from "/admin/assets/shared/core-shared.js";
import E from "/admin/assets/shared/core-shared.js";
import { t as o } from "/admin/assets/shared/admin-lang.js";
import { ArrowLeft as j } from "@element-plus/icons-vue";
import { useRoute as B, useRouter as C } from "vue-router";
const N = { class: "main-container" }, O = { class: "flex" }, R = /* @__PURE__ */ t("div", { class: "min-w-[60px]" }, [
  /* @__PURE__ */ t("span", { class: "flex justify-center items-center block w-[40px] h-[40px] border-[1px] border-primary rounded-[999px] text-primary" }, "1")
], -1), V = { class: "flex items-center text-[14px]" }, q = /* @__PURE__ */ t("div", { class: "w-[100%] mt-[10px]" }, [
  /* @__PURE__ */ t("img", {
    class: "w-[100%]",
    src: g
  })
], -1), A = { class: "flex mt-[40px]" }, F = /* @__PURE__ */ t("div", { class: "min-w-[60px]" }, [
  /* @__PURE__ */ t("span", { class: "flex justify-center items-center block w-[40px] h-[40px] border-[1px] border-primary rounded-[999px] text-primary" }, "2")
], -1), L = { class: "flex items-center text-[14px]" }, S = /* @__PURE__ */ t("div", { class: "w-[100%] mt-[10px]" }, [
  /* @__PURE__ */ t("img", {
    class: "w-[100%]",
    src: k
  })
], -1), D = { class: "flex mt-[40px]" }, H = /* @__PURE__ */ t("div", { class: "min-w-[60px]" }, [
  /* @__PURE__ */ t("span", { class: "flex justify-center items-center block w-[40px] h-[40px] border-[1px] border-primary rounded-[999px] text-primary" }, "3")
], -1), K = { class: "flex items-center text-[14px]" }, P = { class: "text-primary" }, U = /* @__PURE__ */ t("div", { class: "w-[100%] mt-[10px]" }, [
  /* @__PURE__ */ t("img", {
    class: "w-[100%]",
    src: T
  })
], -1), $ = { class: "flex mt-[40px]" }, z = /* @__PURE__ */ t("div", { class: "min-w-[60px]" }, [
  /* @__PURE__ */ t("span", { class: "flex justify-center items-center block w-[40px] h-[40px] border-[1px] border-primary rounded-[999px] text-primary" }, "4")
], -1), G = { class: "flex items-center text-[14px]" }, I = /* @__PURE__ */ t("span", { class: "text-primary" }, "URL / Token / EncondingAESKey", -1), J = /* @__PURE__ */ t("div", { class: "w-[100%] mt-[10px]" }, [
  /* @__PURE__ */ t("img", {
    class: "w-[100%]",
    src: E
  })
], -1), nt = /* @__PURE__ */ v({
  __name: "course",
  setup(M) {
    const a = B(), l = C(), d = a.meta.title, m = () => {
      l.push("/channel/weapp");
    }, _ = () => {
      window.open("https://mp.weixin.qq.com/", "_blank");
    };
    return (Q, c) => {
      const x = u, p = w, f = h;
      return b(), y("div", N, [
        i(p, {
          class: "card !border-none",
          shadow: "never"
        }, {
          default: n(() => [
            i(x, {
              content: e(d),
              icon: e(j),
              onBack: c[0] || (c[0] = (W) => m())
            }, null, 8, ["content", "icon"])
          ]),
          _: 1
        }),
        i(p, {
          class: "box-card mt-[15px] !border-none",
          shadow: "never"
        }, {
          default: n(() => [
            t("div", O, [
              R,
              t("div", null, [
                t("p", V, [
                  r(s(e(o)("writingTipsOne1")), 1),
                  i(f, {
                    link: "",
                    type: "primary",
                    onClick: _
                  }, {
                    default: n(() => [
                      r(s(e(o)("writingTipsOne2")), 1)
                    ]),
                    _: 1
                  }),
                  r("," + s(e(o)("writingTipsOne3")), 1)
                ]),
                q
              ])
            ]),
            t("div", A, [
              F,
              t("div", null, [
                t("p", L, s(e(o)("writingTipsTwo1")), 1),
                S
              ])
            ]),
            t("div", D, [
              H,
              t("div", null, [
                t("p", K, [
                  r(s(e(o)("writingTipsThree1")), 1),
                  t("span", P, s(e(o)("writingTipsThree2")), 1)
                ]),
                U
              ])
            ]),
            t("div", $, [
              z,
              t("div", null, [
                t("p", G, [
                  r(s(e(o)("writingTipsFour1")), 1),
                  I,
                  r(s(e(o)("writingTipsFour2")), 1)
                ]),
                J
              ])
            ])
          ]),
          _: 1
        })
      ]);
    };
  }
});
export {
  nt as default
};
