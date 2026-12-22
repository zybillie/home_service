import { ElButton as d } from "element-plus/es";
import { defineComponent as i, ref as a, onUnmounted as p, openBlock as m, createElementBlock as u, createElementVNode as t, renderSlot as x, createVNode as f, unref as v, withCtx as h, createTextVNode as I, toDisplayString as b, pushScopeId as g, popScopeId as S } from "vue";
import k from "/admin/assets/shared/core-shared.js";
import { useRouter as w } from "vue-router";
import { _ as y } from "./_plugin-vue_export-helper-dad06003.js";
const s = (e) => (g("data-v-4f4088b5"), e = e(), S(), e), B = { class: "error" }, C = { class: "flex items-center" }, E = /* @__PURE__ */ s(() => /* @__PURE__ */ t("div", null, [
  /* @__PURE__ */ t("img", {
    class: "w-[240px]",
    src: k
  })
], -1)), N = { class: "text-left ml-[100px]" }, V = /* @__PURE__ */ s(() => /* @__PURE__ */ t("div", { class: "error-text text-[28px] font-bold" }, "404错误！", -1)), R = /* @__PURE__ */ s(() => /* @__PURE__ */ t("div", { class: "text-[#222] text-[20px] mt-[15px]" }, "哎呀，出错了！您访问的页面不存在...", -1)), U = /* @__PURE__ */ s(() => /* @__PURE__ */ t("div", { class: "text-[#c4c2c2] text-[12px] mt-[5px]" }, "尝试检查URL的错误，然后点击浏览器刷新按钮。", -1)), $ = { class: "mt-[40px]" }, D = /* @__PURE__ */ i({
  __name: "404",
  setup(e) {
    let o = null;
    const n = a(5), c = w();
    return o = setInterval(() => {
      n.value === 0 ? (clearInterval(o), c.go(-1)) : n.value--;
    }, 1e3), p(() => {
      o && clearInterval(o);
    }), (_, r) => {
      const l = d;
      return m(), u("div", B, [
        t("div", C, [
          x(_.$slots, "content", {}, () => [
            E
          ], !0),
          t("div", N, [
            V,
            R,
            U,
            t("div", $, [
              f(l, {
                class: "bottom",
                onClick: r[0] || (r[0] = (L) => v(c).go(-1))
              }, {
                default: h(() => [
                  I(b(n.value) + " 秒后返回上一页", 1)
                ]),
                _: 1
              })
            ])
          ])
        ])
      ]);
    };
  }
});
const F = /* @__PURE__ */ y(D, [["__scopeId", "data-v-4f4088b5"]]);
export {
  F as default
};
