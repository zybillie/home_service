import { ElPopover as h } from "element-plus/es";
import { _ as g } from "./index.vue_vue_type_script_setup_true_lang-5a5a43e9.js";
import { defineComponent as y, ref as d, openBlock as l, createElementBlock as i, Fragment as b, createVNode as _, withCtx as m, createElementVNode as e, createCommentVNode as k, pushScopeId as w, popScopeId as F } from "vue";
import C from "/admin/assets/shared/core-shared.js";
import I from "/admin/assets/shared/core-shared.js";
import B from "./index-b50bf93f.js";
import { _ as j } from "./_plugin-vue_export-helper-dad06003.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/admin-lang.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "./dark-eb307d84.js";

const n = (s) => (w("data-v-def8fbd3"), s = s(), F(), s), D = { class: "relative" }, E = {
  key: 0,
  class: "absolute top-[-3px] right-[-5px] w-[12px] h-[12px] rounded-full bg-[#DA203E] text-white text-[12px] flex justify-center items-center"
}, N = {
  key: 0,
  class: "flex items-center bg-[#F8FAFF] p-[10px] rounded-[8px]"
}, S = /* @__PURE__ */ n(() => /* @__PURE__ */ e("div", { class: "w-[36px] h-[36px] rounded-full flex justify-center items-center" }, [
  /* @__PURE__ */ e("img", {
    src: C,
    alt: "",
    class: "w-[36px] h-[36px]"
  })
], -1)), A = { class: "py-[3px] ml-[5px] flex-1" }, P = /* @__PURE__ */ n(() => /* @__PURE__ */ e("div", { class: "text-[16px] font-bold text-[#1D1F3A] mb-[5px]" }, "云编译", -1)), R = { class: "text-[12px] text-[#4F516D] flex justify-between items-center" }, T = /* @__PURE__ */ n(() => /* @__PURE__ */ e("span", null, "有正在执行的编译任务", -1)), V = {
  key: 1,
  class: "flex items-center justify-center"
}, $ = /* @__PURE__ */ n(() => /* @__PURE__ */ e("img", {
  src: I,
  alt: ""
}, null, -1)), q = [
  $
], z = /* @__PURE__ */ y({
  __name: "message",
  setup(s) {
    const r = d(null), c = d(!1);
    let t = null;
    const f = () => {
      var p;
      t || ((p = r.value) == null || p.getCloudBuildTaskFn(), t = setInterval(() => {
        const o = localStorage.getItem("cloud_build_task");
        c.value = !!o, o || u();
      }, 1e3));
    }, u = () => {
      t && (clearInterval(t), t = null);
    };
    return f(), (p, o) => {
      const x = g, v = h;
      return l(), i(b, null, [
        _(v, {
          class: "box-item",
          width: 322
        }, {
          reference: m(() => [
            e("div", D, [
              _(x, { name: "iconfont iconFramec-1" }),
              c.value ? (l(), i("span", E, "1")) : k("", !0)
            ])
          ]),
          default: m(() => [
            c.value ? (l(), i("div", N, [
              S,
              e("div", A, [
                P,
                e("div", R, [
                  T,
                  e("span", {
                    class: "text-primary cursor-pointer ml-auto",
                    onClick: o[0] || (o[0] = (G) => {
                      var a;
                      return (a = r.value) == null ? void 0 : a.elNotificationClick();
                    })
                  }, "点击查看")
                ])
              ])
            ])) : (l(), i("div", V, q))
          ]),
          _: 1
        }),
        _(B, {
          ref_key: "cloudBuildRef",
          ref: r
        }, null, 512)
      ], 64);
    };
  }
});
const se = /* @__PURE__ */ j(z, [["__scopeId", "data-v-def8fbd3"]]);
export {
  se as default
};
