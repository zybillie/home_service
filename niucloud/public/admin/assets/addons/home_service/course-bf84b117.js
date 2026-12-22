import { ElPageHeader as u, ElCard as g, ElButton as v } from "element-plus/es";
import { defineComponent as y, ref as b, reactive as k, openBlock as T, createElementBlock as E, createVNode as r, withCtx as i, unref as t, createElementVNode as e, createTextVNode as n, toDisplayString as s } from "vue";
import O from "/admin/assets/shared/core-shared.js";
import C from "/admin/assets/shared/core-shared.js";
import j from "/admin/assets/shared/core-shared.js";
import B from "/admin/assets/shared/core-shared.js";
import { t as o } from "/admin/assets/shared/admin-lang.js";
import { getWechatConfig as N } from "/admin/assets/shared/core-shared.js";
import { ArrowLeft as q } from "@element-plus/icons-vue";
import { useRoute as R, useRouter as V } from "vue-router";
const A = { class: "main-container" }, D = { class: "flex" }, L = /* @__PURE__ */ e("div", { class: "min-w-[60px]" }, [
  /* @__PURE__ */ e("span", { class: "flex justify-center items-center block w-[40px] h-[40px] border-[1px] border-primary rounded-[999px] text-primary" }, "1")
], -1), S = { class: "flex items-center text-[14px]" }, H = /* @__PURE__ */ e("span", { class: "text-primary" }, "URL / Token / EncondingAESKey", -1), K = /* @__PURE__ */ e("div", { class: "w-[100%] mt-[10px]" }, [
  /* @__PURE__ */ e("img", {
    class: "w-[100%]",
    src: O
  })
], -1), P = { class: "flex items-center text-[14px] mt-[20px]" }, U = /* @__PURE__ */ e("div", { class: "w-[100%] mt-[10px]" }, [
  /* @__PURE__ */ e("img", {
    class: "w-[100%]",
    src: C
  })
], -1), W = { class: "flex mt-[40px]" }, $ = /* @__PURE__ */ e("div", { class: "min-w-[60px]" }, [
  /* @__PURE__ */ e("span", { class: "flex justify-center items-center block w-[40px] h-[40px] border-[1px] border-primary rounded-[999px] text-primary" }, "2")
], -1), z = { class: "flex items-center text-[14px]" }, F = /* @__PURE__ */ e("div", { class: "w-[100%] mt-[10px]" }, [
  /* @__PURE__ */ e("img", {
    class: "w-[100%]",
    src: j
  })
], -1), G = { class: "flex mt-[40px]" }, I = /* @__PURE__ */ e("div", { class: "min-w-[60px]" }, [
  /* @__PURE__ */ e("span", { class: "flex justify-center items-center block w-[40px] h-[40px] border-[1px] border-primary rounded-[999px] text-primary" }, "3")
], -1), J = { class: "flex items-center text-[14px]" }, M = { class: "text-primary" }, Q = /* @__PURE__ */ e("div", { class: "w-[100%] mt-[10px]" }, [
  /* @__PURE__ */ e("img", {
    class: "w-[100%]",
    src: B
  })
], -1), le = /* @__PURE__ */ y({
  __name: "course",
  setup(X) {
    const l = R().meta.title, _ = V(), m = () => {
      _.push("/channel/wechat");
    }, d = b(!0), x = k({
      wechat_name: "",
      wechat_original: "",
      app_id: "",
      app_secret: "",
      qr_code: "",
      token: "",
      encoding_aes_key: "",
      encryption_type: "not_encrypt"
    });
    N().then((c) => {
      Object.assign(x, c.data), d.value = !1;
    });
    const f = () => {
      window.open("https://mp.weixin.qq.com/", "_blank");
    };
    return (c, p) => {
      const h = u, a = g, w = v;
      return T(), E("div", A, [
        r(a, {
          class: "card !border-none",
          shadow: "never"
        }, {
          default: i(() => [
            r(h, {
              content: t(l),
              icon: t(q),
              onBack: p[0] || (p[0] = (Z) => m())
            }, null, 8, ["content", "icon"])
          ]),
          _: 1
        }),
        r(a, {
          class: "box-card mt-[15px] pt-[20px] !border-none",
          shadow: "never"
        }, {
          default: i(() => [
            e("div", D, [
              L,
              e("div", null, [
                e("p", S, [
                  n(s(t(o)("writingTipsOne1")) + "--", 1),
                  r(w, {
                    link: "",
                    type: "primary",
                    onClick: f
                  }, {
                    default: i(() => [
                      n(s(t(o)("writingTipsOne2")), 1)
                    ]),
                    _: 1
                  }),
                  n(", " + s(t(o)("writingTipsOne3")), 1),
                  H,
                  n(s(t(o)("writingTipsOne4")), 1)
                ]),
                K,
                e("p", P, s(t(o)("writingTipsOne5")), 1),
                U
              ])
            ]),
            e("div", W, [
              $,
              e("div", null, [
                e("p", z, s(t(o)("writingTipsTwo1")), 1),
                F
              ])
            ]),
            e("div", G, [
              I,
              e("div", null, [
                e("p", J, [
                  n(s(t(o)("writingTipsThree1")), 1),
                  e("span", M, s(t(o)("writingTipsThree2")), 1)
                ]),
                Q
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
  le as default
};
