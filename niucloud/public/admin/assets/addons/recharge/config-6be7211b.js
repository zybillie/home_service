import { ElSwitch as V, ElFormItem as q, ElInput as S, ElForm as B, ElCard as D, ElButton as F } from "element-plus/es";
import { defineComponent as I, ref as f, reactive as R, watch as j, openBlock as O, createElementBlock as P, createVNode as s, withCtx as l, createElementVNode as r, toDisplayString as p, unref as i, createTextVNode as U } from "vue";
import { t as a } from "/admin/assets/shared/admin-lang.js";
import { getUrl as $ } from "/admin/assets/shared/core-shared.js";
import { c as M } from "./index-55dd8168.js";
import { ElMessage as v } from "element-plus";
import { useRoute as T } from "vue-router";
import { getPcConfig as z, setPcConfig as A } from "/admin/assets/shared/core-shared.js";
import { _ as G } from "./_plugin-vue_export-helper-dad06003.js";
const H = { class: "main-container" }, J = { class: "flex justify-between items-center" }, K = { class: "text-page-title" }, L = { class: "fixed-footer-wrap" }, Q = { class: "fixed-footer" }, W = /* @__PURE__ */ I({
  __name: "config",
  setup(X) {
    const g = T().meta.title, n = f(!0), e = R({
      is_open: !1,
      request_url: ""
    }), u = f();
    $().then((t) => {
      e.request_url = t.data.web_url + "/", n.value = !1;
    }), z().then((t) => {
      Object.assign(e, t.data), e.is_open = Boolean(Number(e.is_open)), n.value = !1;
    });
    const { copy: b, isSupported: y, copied: m } = M(), w = (t) => {
      if (!y.value) {
        v({
          message: a("notSupportCopy"),
          type: "warning"
        });
        return;
      }
      b(t);
    };
    j(m, () => {
      m.value && v({
        message: a("copySuccess"),
        type: "success"
      });
    });
    const x = () => {
      window.open(e.request_url);
    }, h = async (t) => {
      n.value || !t || await t.validate(async (o) => {
        if (o) {
          n.value = !0;
          const c = { ...e };
          c.is_open = Number(c.is_open), A(c).then(() => {
            n.value = !1;
          }).catch(() => {
            n.value = !1;
          });
        }
      });
    };
    return (t, o) => {
      const c = V, d = q, C = S, E = B, k = D, N = F;
      return O(), P("div", H, [
        s(k, {
          class: "box-card !border-none",
          shadow: "never"
        }, {
          default: l(() => [
            r("div", J, [
              r("span", K, p(i(g)), 1)
            ]),
            s(E, {
              class: "page-form mt-[20px]",
              model: e,
              "label-width": "150px",
              ref_key: "formRef",
              ref: u
            }, {
              default: l(() => [
                s(d, {
                  label: i(a)("isOpen")
                }, {
                  default: l(() => [
                    s(c, {
                      modelValue: e.is_open,
                      "onUpdate:modelValue": o[0] || (o[0] = (_) => e.is_open = _)
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                s(d, {
                  label: i(a)("pCDomainName")
                }, {
                  default: l(() => [
                    s(C, {
                      "model-value": e.request_url,
                      class: "input-width",
                      readonly: !0
                    }, {
                      append: l(() => [
                        r("div", {
                          class: "cursor-pointer",
                          onClick: o[1] || (o[1] = (_) => w(e.request_url))
                        }, p(i(a)("copy")), 1)
                      ]),
                      _: 1
                    }, 8, ["model-value"]),
                    r("span", {
                      class: "ml-2 cursor-pointer visit-btn",
                      onClick: x
                    }, p(i(a)("clickVisit")), 1)
                  ]),
                  _: 1
                }, 8, ["label"])
              ]),
              _: 1
            }, 8, ["model"])
          ]),
          _: 1
        }),
        r("div", L, [
          r("div", Q, [
            s(N, {
              type: "primary",
              loading: n.value,
              onClick: o[2] || (o[2] = (_) => h(u.value))
            }, {
              default: l(() => [
                U(p(i(a)("save")), 1)
              ]),
              _: 1
            }, 8, ["loading"])
          ])
        ])
      ]);
    };
  }
});
const ie = /* @__PURE__ */ G(W, [["__scopeId", "data-v-e09acd2b"]]);
export {
  ie as default
};
