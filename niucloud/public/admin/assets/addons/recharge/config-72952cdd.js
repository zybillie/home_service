import { ElSwitch as V, ElFormItem as q, ElInput as S, ElForm as B, ElCard as D, ElButton as F } from "element-plus/es";
import { defineComponent as I, ref as f, reactive as R, watch as j, openBlock as H, createElementBlock as O, createVNode as n, withCtx as l, createElementVNode as r, toDisplayString as p, unref as i, createTextVNode as U } from "vue";
import { t as s } from "/admin/assets/shared/admin-lang.js";
import { getH5Config as $, setH5Config as M } from "/admin/assets/shared/core-shared.js";
import { getUrl as T } from "/admin/assets/shared/core-shared.js";
import { c as z } from "./index-55dd8168.js";
import { ElMessage as v } from "element-plus";
import { useRoute as A } from "vue-router";
import { _ as G } from "./_plugin-vue_export-helper-dad06003.js";
const J = { class: "main-container" }, K = { class: "flex justify-between items-center" }, L = { class: "text-page-title" }, P = { class: "fixed-footer-wrap" }, Q = { class: "fixed-footer" }, W = /* @__PURE__ */ I({
  __name: "config",
  setup(X) {
    const g = A().meta.title, a = f(!0), e = R({
      is_open: !0,
      request_url: ""
    }), u = f();
    $().then((t) => {
      Object.assign(e, t.data), e.is_open = Boolean(Number(e.is_open)), a.value = !1;
    }), T().then((t) => {
      e.request_url = t.data.wap_url + "/";
    });
    const { copy: y, isSupported: b, copied: m } = z(), w = (t) => {
      if (!b.value) {
        v({
          message: s("notSupportCopy"),
          type: "warning"
        });
        return;
      }
      y(t);
    };
    j(m, () => {
      m.value && v({
        message: s("copySuccess"),
        type: "success"
      });
    });
    const x = () => {
      window.open(e.request_url);
    }, h = async (t) => {
      a.value || !t || await t.validate(async (o) => {
        if (o) {
          a.value = !0;
          const c = { ...e };
          c.is_open = Number(c.is_open), M(c).then(() => {
            a.value = !1;
          }).catch(() => {
            a.value = !1;
          });
        }
      });
    };
    return (t, o) => {
      const c = V, d = q, C = S, E = B, k = D, N = F;
      return H(), O("div", J, [
        n(k, {
          class: "box-card !border-none",
          shadow: "never"
        }, {
          default: l(() => [
            r("div", K, [
              r("span", L, p(i(g)), 1)
            ]),
            n(E, {
              class: "page-form mt-[20px]",
              model: e,
              "label-width": "150px",
              ref_key: "formRef",
              ref: u
            }, {
              default: l(() => [
                n(d, {
                  label: i(s)("isOpen")
                }, {
                  default: l(() => [
                    n(c, {
                      modelValue: e.is_open,
                      "onUpdate:modelValue": o[0] || (o[0] = (_) => e.is_open = _)
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                n(d, {
                  label: i(s)("h5DomainName")
                }, {
                  default: l(() => [
                    n(C, {
                      "model-value": e.request_url,
                      class: "input-width",
                      readonly: !0
                    }, {
                      append: l(() => [
                        r("div", {
                          class: "cursor-pointer",
                          onClick: o[1] || (o[1] = (_) => w(e.request_url))
                        }, p(i(s)("copy")), 1)
                      ]),
                      _: 1
                    }, 8, ["model-value"]),
                    r("span", {
                      class: "ml-2 cursor-pointer visit-btn",
                      onClick: x
                    }, p(i(s)("clickVisit")), 1)
                  ]),
                  _: 1
                }, 8, ["label"])
              ]),
              _: 1
            }, 8, ["model"])
          ]),
          _: 1
        }),
        r("div", P, [
          r("div", Q, [
            n(N, {
              type: "primary",
              loading: a.value,
              onClick: o[2] || (o[2] = (_) => h(u.value))
            }, {
              default: l(() => [
                U(p(i(s)("save")), 1)
              ]),
              _: 1
            }, 8, ["loading"])
          ])
        ])
      ]);
    };
  }
});
const ie = /* @__PURE__ */ G(W, [["__scopeId", "data-v-8a5349bf"]]);
export {
  ie as default
};
