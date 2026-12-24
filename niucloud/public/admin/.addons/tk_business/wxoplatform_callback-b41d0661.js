import { ElButton as v, ElLoadingDirective as y } from "element-plus/es";
import { _ as g } from "./index.vue_vue_type_script_setup_true_lang-5a5a43e9.js";
import { defineComponent as k, ref as m, withDirectives as C, openBlock as o, createElementBlock as l, Fragment as n, createVNode as c, createTextVNode as r, toDisplayString as w, withCtx as u, createCommentVNode as _, createElementVNode as p } from "vue";
import { useRoute as z } from "vue-router";
import { getAuthorizationResult as B, getAuthorizationUrl as E } from "/admin/assets/shared/core-shared.js";
const N = { class: "flex w-screen h-screen flex-col items-center justify-center" }, V = /* @__PURE__ */ p("h3", { class: "text-xl mt-[20px]" }, "授权绑定成功", -1), b = /* @__PURE__ */ p("h3", { class: "text-xl mt-[20px]" }, "抱歉，授权绑定失败", -1), D = {
  key: 2,
  class: "text-secondary mt-[5px]"
}, T = /* @__PURE__ */ k({
  __name: "wxoplatform_callback",
  setup(F) {
    const d = z(), s = m(!0), e = m({
      result: "fail",
      msg: ""
    });
    B(d.query).then(({ data: t }) => {
      e.value.result = "success", s.value = !1;
    }).catch((t) => {
      e.value.msg = t.toString(), s.value = !1;
    });
    const f = () => {
      E().then(({ data: t }) => {
        location.href = t;
      });
    }, h = () => {
      window.close();
    };
    return (t, R) => {
      const a = g, i = v, x = y;
      return C((o(), l("div", N, [
        s.value ? _("", !0) : (o(), l(n, { key: 0 }, [
          e.value.result == "success" ? (o(), l(n, { key: 0 }, [
            c(a, {
              name: "element CircleCheckFilled",
              size: "50px",
              color: "#0eb118"
            }),
            V
          ], 64)) : (o(), l(n, { key: 1 }, [
            c(a, {
              name: "element CircleCloseFilled",
              size: "50px",
              color: "#e70000"
            }),
            b
          ], 64)),
          e.value.result == "fail" ? (o(), l("p", D, [
            r(w(e.value.msg) + " ", 1),
            c(i, {
              type: "primary",
              link: "",
              onClick: f
            }, {
              default: u(() => [
                r("重新授权")
              ]),
              _: 1
            })
          ])) : _("", !0),
          c(i, {
            type: "primary",
            class: "mt-[20px] w-[150px]",
            onClick: h
          }, {
            default: u(() => [
              r("确认")
            ]),
            _: 1
          })
        ], 64))
      ])), [
        [x, s.value]
      ]);
    };
  }
});
export {
  T as default
};
