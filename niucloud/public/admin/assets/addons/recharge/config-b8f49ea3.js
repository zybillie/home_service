import { ElRadio as b, ElRadioGroup as C, ElFormItem as E, ElCard as k, ElForm as T, ElLoadingDirective as V } from "element-plus/es";
import { defineComponent as w, ref as d, openBlock as f, createElementBlock as F, withDirectives as y, createBlock as B, withCtx as e, createVNode as o, createElementVNode as D, toDisplayString as r, unref as n, createTextVNode as p } from "vue";
import { t as l } from "/admin/assets/shared/admin-lang.js";
import { a as N, s as R } from "./task-c951f4dd.js";
import { _ as I } from "./_plugin-vue_export-helper-dad06003.js";
import "/admin/assets/shared/core-shared.js";
const L = { class: "main-container" }, G = { class: "text text-[14px] leading-[25px]" }, O = /* @__PURE__ */ w({
  __name: "config",
  setup(S) {
    const a = d({ is_open: "0" }), t = d(!0);
    (() => {
      N().then((s) => {
        t.value = !1, a.value = s.data;
      });
    })();
    const m = () => {
      if (t.value)
        return !1;
      t.value = !0, R({ is_open: a.value.is_open }).then((s) => {
        t.value = !1;
      });
    };
    return (s, _) => {
      const i = b, u = C, g = E, c = k, v = T, x = V;
      return f(), F("div", L, [
        y((f(), B(c, {
          class: "card !border-none",
          shadow: "never"
        }, {
          default: e(() => [
            o(v, {
              class: "page-form",
              "label-width": "180px",
              ref: "formRef"
            }, {
              default: e(() => [
                D("div", G, r(n(l)("baseTitle")), 1),
                o(c, {
                  class: "card !border-none",
                  shadow: "never"
                }, {
                  default: e(() => [
                    o(g, {
                      label: n(l)("isEnable")
                    }, {
                      default: e(() => [
                        o(u, {
                          modelValue: a.value.is_open,
                          "onUpdate:modelValue": _[0] || (_[0] = (h) => a.value.is_open = h),
                          onChange: m
                        }, {
                          default: e(() => [
                            o(i, { label: "1" }, {
                              default: e(() => [
                                p(r(n(l)("are")), 1)
                              ]),
                              _: 1
                            }),
                            o(i, { label: "0" }, {
                              default: e(() => [
                                p(r(n(l)("no")), 1)
                              ]),
                              _: 1
                            })
                          ]),
                          _: 1
                        }, 8, ["modelValue"])
                      ]),
                      _: 1
                    }, 8, ["label"])
                  ]),
                  _: 1
                })
              ]),
              _: 1
            }, 512)
          ]),
          _: 1
        })), [
          [x, t.value]
        ])
      ]);
    };
  }
});
const K = /* @__PURE__ */ I(O, [["__scopeId", "data-v-d1693fa4"]]);
export {
  K as default
};
