import { ElPopover as h } from "element-plus/es";
import { a as g } from "./index.vue_vue_type_style_index_0_lang-ec4b5118.js";
import { defineComponent as y, ref as _, openBlock as i, createElementBlock as l, Fragment as b, createVNode as m, withCtx as d, createElementVNode as e, createCommentVNode as k, pushScopeId as w, popScopeId as F } from "vue";
import C from "/admin/assets/shared/core-shared.js";
import I from "/admin/assets/shared/core-shared.js";
import B from "./index-b50bf93f.js";
import { _ as j } from "./_plugin-vue_export-helper-dad06003.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/admin-lang.js";

import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "./dark-eb307d84.js";
const r = (s) => (w("data-v-def8fbd3"), s = s(), F(), s), D = { class: "relative" }, E = {
  key: 0,
  class: "absolute top-[-3px] right-[-5px] w-[12px] h-[12px] rounded-full bg-[#DA203E] text-white text-[12px] flex justify-center items-center"
}, N = {
  key: 0,
  class: "flex items-center bg-[#F8FAFF] p-[10px] rounded-[8px]"
}, S = /* @__PURE__ */ r(() => /* @__PURE__ */ e("div", { class: "w-[36px] h-[36px] rounded-full flex justify-center items-center" }, [
  /* @__PURE__ */ e("img", {
    src: C,
    alt: "",
    class: "w-[36px] h-[36px]"
  })
], -1)), A = { class: "py-[3px] ml-[5px] flex-1" }, P = /* @__PURE__ */ r(() => /* @__PURE__ */ e("div", { class: "text-[16px] font-bold text-[#1D1F3A] mb-[5px]" }, "云编译", -1)), R = { class: "text-[12px] text-[#4F516D] flex justify-between items-center" }, T = /* @__PURE__ */ r(() => /* @__PURE__ */ e("span", null, "有正在执行的编译任务", -1)), V = {
  key: 1,
  class: "flex items-center justify-center"
}, $ = /* @__PURE__ */ r(() => /* @__PURE__ */ e("img", {
  src: I,
  alt: ""
}, null, -1)), q = [
  $
], z = /* @__PURE__ */ y({
  __name: "message",
  setup(s) {
    const n = _(null), c = _(!1);
    let t = null;
    const f = () => {
      var p;
      t || ((p = n.value) == null || p.getCloudBuildTaskFn(), t = setInterval(() => {
        const o = localStorage.getItem("cloud_build_task");
        c.value = !!o, o || u();
      }, 1e3));
    }, u = () => {
      t && (clearInterval(t), t = null);
    };
    return f(), (p, o) => {
      const x = g, v = h;
      return i(), l(b, null, [
        m(v, {
          class: "box-item",
          width: 322
        }, {
          reference: d(() => [
            e("div", D, [
              m(x, { name: "iconfont iconFramec-1" }),
              c.value ? (i(), l("span", E, "1")) : k("", !0)
            ])
          ]),
          default: d(() => [
            c.value ? (i(), l("div", N, [
              S,
              e("div", A, [
                P,
                e("div", R, [
                  T,
                  e("span", {
                    class: "text-primary cursor-pointer ml-auto",
                    onClick: o[0] || (o[0] = (G) => {
                      var a;
                      return (a = n.value) == null ? void 0 : a.elNotificationClick();
                    })
                  }, "点击查看")
                ])
              ])
            ])) : (i(), l("div", V, q))
          ]),
          _: 1
        }),
        m(B, {
          ref_key: "cloudBuildRef",
          ref: n
        }, null, 512)
      ], 64);
    };
  }
});
const ce = /* @__PURE__ */ j(z, [["__scopeId", "data-v-def8fbd3"]]);
export {
  ce as default
};
