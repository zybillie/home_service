import { ElCard as d, ElLoadingDirective as m } from "element-plus/es";
import { defineComponent as f, ref as u, openBlock as n, createElementBlock as h, withDirectives as x, createBlock as v, withCtx as g, createElementVNode as e, toDisplayString as s, unref as a } from "vue";
import { t } from "/admin/assets/shared/admin-lang.js";
import { clearCache as w } from "/admin/assets/shared/core-shared.js";
import { ElMessageBox as C } from "element-plus";
import { useRoute as b } from "vue-router";
import { _ as y } from "./_plugin-vue_export-helper-dad06003.js";
const B = { class: "main-container" }, D = { class: "flex justify-between items-center" }, E = { class: "text-page-title" }, k = { class: "flex flex-wrap px-2 plug-list pb-10 mt-[20px]" }, T = { class: "flex items-center p-3 w-[295px] relative plug-item mr-4 mb-4 bg-[var(--el-color-info-light-9)] cursor-pointer" }, N = { class: "flex flex-col ml-2" }, j = { class: "text-sm truncate w-[190px]" }, I = ["title"], L = /* @__PURE__ */ f({
  __name: "updatecache",
  setup(M) {
    const c = u(!1), r = b().meta.title, i = () => {
      C.confirm(
        t("clearCacheTips"),
        t("warning"),
        {
          confirmButtonText: t("confirm"),
          cancelButtonText: t("cancel"),
          type: "warning"
        }
      ).then(() => {
        c.value = !0, w({}).then((l) => {
          c.value = !1;
        }).catch(() => {
          c.value = !1;
        });
      });
    };
    return (l, o) => {
      const p = d, _ = m;
      return n(), h("div", B, [
        x((n(), v(p, {
          class: "box-card !border-none",
          shadow: "never"
        }, {
          default: g(() => [
            e("div", D, [
              e("span", E, s(a(r)), 1)
            ]),
            e("div", k, [
              e("div", T, [
                e("div", N, [
                  e("span", j, s(a(t)("dataCache")), 1),
                  e("span", {
                    class: "text-xs text-gray-400 mt-1 truncate w-[190px]",
                    title: a(t)("dataCacheDesc")
                  }, s(a(t)("dataCacheDesc")), 9, I)
                ]),
                e("span", {
                  class: "plug-item-operate",
                  onClick: o[0] || (o[0] = (S) => i())
                }, s(a(t)("refresh")), 1)
              ])
            ])
          ]),
          _: 1
        })), [
          [_, c.value]
        ])
      ]);
    };
  }
});
const H = /* @__PURE__ */ y(L, [["__scopeId", "data-v-4cfdcba5"]]);
export {
  H as default
};
