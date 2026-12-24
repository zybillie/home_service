import { ElButton as v, ElLoadingDirective as y } from "element-plus/es";
import { a as g } from "./index.vue_vue_type_style_index_0_lang-18dc23a0.js";
import { defineComponent as k, ref as m, withDirectives as C, openBlock as o, createElementBlock as r, Fragment as c, createVNode as s, createTextVNode as i, toDisplayString as w, withCtx as u, createCommentVNode as p, createElementVNode as _ } from "vue";
import { useRoute as z } from "vue-router";
import { getAuthorizationResult as B, getAuthorizationUrl as E } from "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/admin-lang.js";

import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "./_plugin-vue_export-helper-dad06003.js";
const N = { class: "flex w-screen h-screen flex-col items-center justify-center" }, V = /* @__PURE__ */ _("h3", { class: "text-xl mt-[20px]" }, "授权绑定成功", -1), b = /* @__PURE__ */ _("h3", { class: "text-xl mt-[20px]" }, "抱歉，授权绑定失败", -1), D = {
  key: 2,
  class: "text-secondary mt-[5px]"
}, K = /* @__PURE__ */ k({
  __name: "wxoplatform_callback",
  setup(F) {
    const d = z(), l = m(!0), e = m({
      result: "fail",
      msg: ""
    });
    B(d.query).then(({ data: t }) => {
      e.value.result = "success", l.value = !1;
    }).catch((t) => {
      e.value.msg = t.toString(), l.value = !1;
    });
    const f = () => {
      E().then(({ data: t }) => {
        location.href = t;
      });
    }, h = () => {
      window.close();
    };
    return (t, R) => {
      const n = g, a = v, x = y;
      return C((o(), r("div", N, [
        l.value ? p("", !0) : (o(), r(c, { key: 0 }, [
          e.value.result == "success" ? (o(), r(c, { key: 0 }, [
            s(n, {
              name: "element CircleCheckFilled",
              size: "50px",
              color: "#0eb118"
            }),
            V
          ], 64)) : (o(), r(c, { key: 1 }, [
            s(n, {
              name: "element CircleCloseFilled",
              size: "50px",
              color: "#e70000"
            }),
            b
          ], 64)),
          e.value.result == "fail" ? (o(), r("p", D, [
            i(w(e.value.msg) + " ", 1),
            s(a, {
              type: "primary",
              link: "",
              onClick: f
            }, {
              default: u(() => [
                i("重新授权")
              ]),
              _: 1
            })
          ])) : p("", !0),
          s(a, {
            type: "primary",
            class: "mt-[20px] w-[150px]",
            onClick: h
          }, {
            default: u(() => [
              i("确认")
            ]),
            _: 1
          })
        ], 64))
      ])), [
        [x, l.value]
      ]);
    };
  }
});
export {
  K as default
};
