import { ElPageHeader as g, ElCard as b, ElButton as C, ElCol as T, ElRow as k } from "element-plus/es";
import { defineComponent as E, ref as j, reactive as B, openBlock as N, createElementBlock as O, createVNode as e, withCtx as o, unref as t, createElementVNode as s, createTextVNode as n, toDisplayString as r } from "vue";
import R from "/admin/assets/shared/core-shared.js";
import V from "/admin/assets/shared/core-shared.js";
import D from "/admin/assets/shared/core-shared.js";
import q from "/admin/assets/shared/core-shared.js";
import A from "/admin/assets/shared/core-shared.js";
import H from "/admin/assets/shared/core-shared.js";
import L from "/admin/assets/shared/core-shared.js";
import P from "/admin/assets/shared/core-shared.js";
import S from "/admin/assets/shared/core-shared.js";
import W from "/admin/assets/shared/core-shared.js";
import $ from "/admin/assets/shared/core-shared.js";
import z from "/admin/assets/shared/core-shared.js";
import { t as i } from "/admin/assets/shared/admin-lang.js";
import { getWechatConfig as F } from "/admin/assets/shared/core-shared.js";
import { ArrowLeft as G } from "@element-plus/icons-vue";
import { useRoute as I, useRouter as J } from "vue-router";
const K = { class: "main-container" }, M = { class: "flex" }, Q = /* @__PURE__ */ s("div", { class: "min-w-[60px]" }, [
  /* @__PURE__ */ s("span", { class: "flex justify-center items-center block w-[40px] h-[40px] border-[1px] border-primary rounded-[999px] text-primary" }, "1")
], -1), U = { class: "flex items-center text-[14px]" }, X = /* @__PURE__ */ s("div", { class: "w-[100%] mt-[10px]" }, [
  /* @__PURE__ */ s("img", {
    class: "w-[100%]",
    src: R
  })
], -1), Y = { class: "flex items-center text-[14px] mt-[20px]" }, Z = /* @__PURE__ */ s("div", { class: "w-[100%] mt-[10px]" }, [
  /* @__PURE__ */ s("img", {
    class: "w-[100%]",
    src: V
  })
], -1), ss = /* @__PURE__ */ s("div", { class: "w-[100%] mt-[10px]" }, [
  /* @__PURE__ */ s("img", {
    class: "w-[100%]",
    src: D
  })
], -1), ts = { class: "flex mt-[40px]" }, es = /* @__PURE__ */ s("div", { class: "min-w-[60px]" }, [
  /* @__PURE__ */ s("span", { class: "flex justify-center items-center block w-[40px] h-[40px] border-[1px] border-primary rounded-[999px] text-primary" }, "2")
], -1), os = { class: "flex items-center text-[14px]" }, rs = { class: "w-[100%] mt-[10px] flex flex-wrap" }, is = /* @__PURE__ */ s("div", { class: "w-[100%]" }, [
  /* @__PURE__ */ s("img", {
    class: "w-[100%]",
    src: q
  })
], -1), cs = /* @__PURE__ */ s("div", { class: "w-[100%]" }, [
  /* @__PURE__ */ s("img", {
    class: "w-[100%]",
    src: A
  })
], -1), ns = /* @__PURE__ */ s("div", { class: "w-[100%]" }, [
  /* @__PURE__ */ s("img", {
    class: "w-[100%]",
    src: H
  })
], -1), as = /* @__PURE__ */ s("div", { class: "w-[100%]" }, [
  /* @__PURE__ */ s("img", {
    class: "w-[100%]",
    src: L
  })
], -1), ps = /* @__PURE__ */ s("div", { class: "w-[100%]" }, [
  /* @__PURE__ */ s("img", {
    class: "w-[100%]",
    src: P
  })
], -1), ls = { class: "flex mt-[40px]" }, _s = /* @__PURE__ */ s("div", { class: "min-w-[60px]" }, [
  /* @__PURE__ */ s("span", { class: "flex justify-center items-center block w-[40px] h-[40px] border-[1px] border-primary rounded-[999px] text-primary" }, "3")
], -1), ms = { class: "flex items-center text-[14px]" }, ds = /* @__PURE__ */ s("div", { class: "w-[100%] mt-[10px]" }, [
  /* @__PURE__ */ s("img", {
    class: "w-[100%]",
    src: S
  })
], -1), xs = /* @__PURE__ */ s("div", { class: "w-[100%] mt-[10px]" }, [
  /* @__PURE__ */ s("img", {
    class: "w-[100%]",
    src: W
  })
], -1), fs = { class: "flex items-center text-[14px] mt-[20px]" }, us = /* @__PURE__ */ s("div", { class: "w-[100%] mt-[10px]" }, [
  /* @__PURE__ */ s("img", {
    class: "w-[100%]",
    src: $
  })
], -1), ws = { class: "flex items-center text-[14px] mt-[20px]" }, hs = /* @__PURE__ */ s("div", { class: "w-[100%] mt-[10px]" }, [
  /* @__PURE__ */ s("img", {
    class: "w-[100%]",
    src: z
  })
], -1), Ss = /* @__PURE__ */ E({
  __name: "course",
  setup(vs) {
    const _ = I(), m = J(), d = () => {
      m.push("/channel/aliapp");
    }, x = _.meta.title, f = j(!0), u = B({
      wechat_name: "",
      wechat_original: "",
      app_id: "",
      app_secret: "",
      qr_code: "",
      token: "",
      encoding_aes_key: "",
      encryption_type: "not_encrypt"
    });
    F().then((a) => {
      Object.assign(u, a.data), f.value = !1;
    });
    const w = () => {
      window.open("https://open.alipay.com/develop/manage", "_blank");
    };
    return (a, p) => {
      const h = g, l = b, v = C, c = T, y = k;
      return N(), O("div", K, [
        e(l, {
          class: "card !border-none",
          shadow: "never"
        }, {
          default: o(() => [
            e(h, {
              content: t(x),
              icon: t(G),
              onBack: p[0] || (p[0] = (ys) => d())
            }, null, 8, ["content", "icon"])
          ]),
          _: 1
        }),
        e(l, {
          class: "box-card mt-[15px] !border-none",
          shadow: "never"
        }, {
          default: o(() => [
            s("div", M, [
              Q,
              s("div", null, [
                s("p", U, [
                  n(r(t(i)("alipayCourseTipsOne1")) + "--", 1),
                  e(v, {
                    link: "",
                    type: "primary",
                    onClick: w
                  }, {
                    default: o(() => [
                      n(r(t(i)("alipayCourseTipsOne2")), 1)
                    ]),
                    _: 1
                  }),
                  n(", " + r(t(i)("alipayCourseTipsOne3")), 1)
                ]),
                X,
                s("p", Y, r(t(i)("alipayCourseTipsTwo1")), 1),
                Z,
                ss
              ])
            ]),
            s("div", ts, [
              es,
              s("div", null, [
                s("p", os, r(t(i)("alipayCourseTipsTwo2")), 1),
                s("div", rs, [
                  is,
                  s("div", null, [
                    e(y, { gutter: 20 }, {
                      default: o(() => [
                        e(c, { span: 6 }, {
                          default: o(() => [
                            cs
                          ]),
                          _: 1
                        }),
                        e(c, { span: 6 }, {
                          default: o(() => [
                            ns
                          ]),
                          _: 1
                        }),
                        e(c, { span: 6 }, {
                          default: o(() => [
                            as
                          ]),
                          _: 1
                        }),
                        e(c, { span: 6 }, {
                          default: o(() => [
                            ps
                          ]),
                          _: 1
                        })
                      ]),
                      _: 1
                    })
                  ])
                ])
              ])
            ]),
            s("div", ls, [
              _s,
              s("div", null, [
                s("p", ms, r(t(i)("alipayCourseTipsThree1")), 1),
                ds,
                xs,
                s("p", fs, r(t(i)("alipayCourseTipsThree2")), 1),
                us,
                s("p", ws, r(t(i)("alipayCourseTipsThree3")), 1),
                hs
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
  Ss as default
};
