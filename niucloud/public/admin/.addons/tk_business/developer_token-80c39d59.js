import { ElInput as E, ElFormItem as w, ElButton as y, ElForm as D, ElCard as V, ElLoadingDirective as T } from "element-plus/es";
import { defineComponent as B, ref as i, reactive as C, openBlock as _, createElementBlock as N, createVNode as n, withCtx as a, withDirectives as R, createBlock as F, createElementVNode as c, toDisplayString as d, unref as s, createTextVNode as I } from "vue";
import { t as r } from "/admin/assets/shared/admin-lang.js";
import { getDeveloperToken as P, setDeveloperToken as q } from "/admin/assets/shared/core-shared.js";
const L = { class: "main-container" }, M = { class: "panel-title !text-sm" }, S = { class: "text-[14px] text-[#a9a9a9] leading-tight mt-[10px]" }, G = /* @__PURE__ */ B({
  __name: "developer_token",
  setup(U) {
    const e = i(!0), l = i({
      token: ""
    });
    P().then(({ data: t }) => {
      e.value = !1, t.token && (l.value = t);
    });
    const u = i(), f = C({
      token: [
        { required: !0, message: r("tokenPlaceholder"), trigger: "blur" }
      ]
    }), v = async (t) => {
      e.value || !t || await t.validate(async (o) => {
        o && (e.value = !0, q(l.value).then(() => {
          e.value = !1;
        }).catch(() => {
          e.value = !1;
        }));
      });
    };
    return (t, o) => {
      const k = E, m = w, h = y, g = D, x = V, b = T;
      return _(), N("div", L, [
        n(x, {
          class: "box-card !border-none",
          shadow: "never"
        }, {
          default: a(() => [
            R((_(), F(g, {
              class: "page-form",
              model: l.value,
              "label-width": "0",
              ref_key: "formRef",
              ref: u,
              rules: f
            }, {
              default: a(() => [
                c("h3", M, d(s(r)("developerTokenEdit")), 1),
                n(m, {
                  label: "",
                  prop: "token"
                }, {
                  default: a(() => [
                    c("div", null, [
                      n(k, {
                        modelValue: l.value.token,
                        "onUpdate:modelValue": o[0] || (o[0] = (p) => l.value.token = p),
                        modelModifiers: { trim: !0 },
                        placeholder: s(r)("tokenPlaceholder"),
                        class: "input-width",
                        clearable: "",
                        maxlength: "30"
                      }, null, 8, ["modelValue", "placeholder"])
                    ]),
                    c("div", S, d(s(r)("tokenTips")), 1)
                  ]),
                  _: 1
                }),
                n(m, { label: "" }, {
                  default: a(() => [
                    n(h, {
                      type: "primary",
                      loading: e.value,
                      onClick: o[1] || (o[1] = (p) => v(u.value))
                    }, {
                      default: a(() => [
                        I(d(s(r)("save")), 1)
                      ]),
                      _: 1
                    }, 8, ["loading"])
                  ]),
                  _: 1
                })
              ]),
              _: 1
            }, 8, ["model", "rules"])), [
              [b, e.value]
            ])
          ]),
          _: 1
        })
      ]);
    };
  }
});
export {
  G as default
};
