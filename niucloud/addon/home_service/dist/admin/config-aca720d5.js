import { ElFormItem as k, ElCard as y, ElForm as B, ElButton as G, ElLoadingDirective as N } from "element-plus/es";
import { _ as R } from "./index.vue_vue_type_script_setup_true_lang-abdb005f.js";
import { _ as T } from "./index-8a4c6e7c.js";
import { defineComponent as q, ref as f, reactive as M, computed as S, openBlock as u, createElementBlock as U, withDirectives as j, createBlock as h, withCtx as a, createElementVNode as l, toDisplayString as _, unref as i, createVNode as r, createCommentVNode as A, createTextVNode as I } from "vue";
import { t as n } from "/admin/assets/shared/admin-lang.js";
import x from "/admin/assets/shared/core-shared.js";
import { c as L } from "./cloneDeep-92b84570.js";
import "./index.vue_vue_type_style_index_0_lang-ec4b5118.js";
import "/admin/assets/shared/core-shared.js";

import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "./_plugin-vue_export-helper-dad06003.js";
function O() {
  return x.get("shop_giftcard/config");
}
function P(g) {
  return x.put("shop_giftcard/config", g, { showErrorMessage: !0, showSuccessMessage: !0 });
}
const $ = { class: "main-container" }, z = { class: "text text-[14px] leading-[25px]" }, H = { class: "text-[var(--el-text-color-secondary)] text-[12px] leading-[25px]" }, J = { class: "fixed-footer-wrap" }, K = { class: "fixed-footer" }, pe = /* @__PURE__ */ q({
  __name: "config",
  setup(g) {
    const s = f(!1), t = M({ ...{
      banner: "",
      tips: ""
    } }), V = S(() => ({
      banner: [
        { required: !0, message: n("bannerPlaceholder"), trigger: "blur" }
      ]
    })), v = f();
    (() => {
      s.value = !0, O().then((o) => {
        Object.keys(t).forEach((e) => {
          o.data[e] != null && (t[e] = o.data[e]), t.goods_ids = o.data.goods_ids && o.data.goods_ids != "0" ? o.data.goods_ids.split(",") : [];
        }), s.value = !1;
      });
    })();
    const c = f(!1), w = () => {
      var e;
      const o = L(t);
      (e = v.value) == null || e.validate((d) => {
        if (d) {
          if (c.value)
            return;
          c.value = !0, P(o).then((m) => {
            c.value = !1;
          }).catch(() => {
            c.value = !1;
          });
        }
      });
    };
    return (o, e) => {
      const d = T, m = k, C = R, b = y, E = B, D = G, F = N;
      return u(), U("div", $, [
        j((u(), h(b, {
          class: "card !border-none",
          shadow: "never"
        }, {
          default: a(() => [
            s.value ? A("", !0) : (u(), h(E, {
              key: 0,
              class: "page-form",
              model: t,
              "label-width": "180px",
              rules: V.value,
              ref_key: "formRef",
              ref: v
            }, {
              default: a(() => [
                l("div", z, _(i(n)("titleActivate")), 1),
                r(b, {
                  class: "card !border-none",
                  shadow: "never"
                }, {
                  default: a(() => [
                    r(m, {
                      label: i(n)("labelBalance"),
                      prop: "banner"
                    }, {
                      default: a(() => [
                        l("div", null, [
                          r(d, {
                            modelValue: t.banner,
                            "onUpdate:modelValue": e[0] || (e[0] = (p) => t.banner = p),
                            limit: 1
                          }, null, 8, ["modelValue"]),
                          l("p", H, _(i(n)("balanceTips")), 1)
                        ])
                      ]),
                      _: 1
                    }, 8, ["label"]),
                    r(m, {
                      label: i(n)("labelTips"),
                      prop: "tips"
                    }, {
                      default: a(() => [
                        r(C, {
                          modelValue: t.tips,
                          "onUpdate:modelValue": e[1] || (e[1] = (p) => t.tips = p),
                          height: 300,
                          class: "editor-width"
                        }, null, 8, ["modelValue"])
                      ]),
                      _: 1
                    }, 8, ["label"])
                  ]),
                  _: 1
                })
              ]),
              _: 1
            }, 8, ["model", "rules"]))
          ]),
          _: 1
        })), [
          [F, s.value]
        ]),
        l("div", J, [
          l("div", K, [
            r(D, {
              type: "primary",
              onClick: w
            }, {
              default: a(() => [
                I(_(i(n)("save")), 1)
              ]),
              _: 1
            })
          ])
        ])
      ]);
    };
  }
});
export {
  pe as default
};
