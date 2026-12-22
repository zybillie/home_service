import { ElMessage as k, ElInput as O, ElFormItem as $, ElOption as P, ElSelect as S, ElForm as L, ElCard as U, ElButton as H, ElLoadingDirective as T } from "element-plus/es";
import { defineComponent as j, ref as v, reactive as x, openBlock as g, createElementBlock as F, createVNode as s, withCtx as d, withDirectives as q, createBlock as E, createElementVNode as i, toDisplayString as m, unref as a, Fragment as z, renderList as A, createTextVNode as K } from "vue";
import { t as l } from "/admin/assets/shared/admin-lang.js";
import { getMemberConfig as Y, setMemberConfig as Z } from "/admin/assets/shared/core-shared.js";
import { filterNumber as G } from "/admin/assets/shared/core-shared.js";
import { useRouter as J } from "vue-router";
import { getDiyFormList as Q } from "/admin/assets/shared/core-shared.js";
const W = { class: "main-container" }, X = { class: "panel-title !text-sm" }, ee = { class: "form-tip" }, te = { class: "text-lg" }, le = { class: "panel-title" }, oe = { class: "ml-[10px]" }, re = { class: "fixed-footer-wrap" }, ne = { class: "fixed-footer" }, ge = /* @__PURE__ */ j({
  __name: "member",
  setup(ae) {
    const w = J(), f = v(!0), p = v({}), b = v(""), V = x({
      prefix: [
        { validator: (r, e, n) => {
          e && !/^[a-zA-Z]*$/g.test(e) ? n(new Error(l("prefixHint"))) : n();
        }, trigger: "blur" }
      ],
      length: [
        { required: !0, message: l("lengthPlaceholder"), trigger: ["blur", "change"] },
        {
          validator: (r, e, n) => {
            parseInt(e) > 30 || parseInt(e) - o.prefix.length < 4 ? n(new Error(l("lengthHint"))) : n();
          },
          trigger: "blur"
        }
      ]
    }), o = x({
      prefix: "",
      length: 10,
      form_id: ""
    });
    (async () => {
      const r = await (await Y()).data;
      Object.keys(o).forEach((e) => {
        r[e] != null && (o[e] = r[e]);
      }), c(p.value), f.value = !1;
    })();
    const c = async (r) => {
      await r.validate((e) => {
        if (e) {
          let n = "";
          const u = o.length - o.prefix.length - 1;
          for (let _ = 1; _ <= u; _++)
            n += "0";
          b.value = o.prefix + n + "1";
        }
      });
    }, h = x([]), D = () => {
      const r = w.resolve({
        path: "/diy_form/list"
      });
      window.open(r.href);
    }, y = (r = !1) => {
      Q({
        type: "DIY_FORM_MEMBER_INFO",
        status: 1
      }).then((e) => {
        const n = e.data;
        n && (h.splice(0, h.length, ...n), r && k({
          message: l("refreshSuccess"),
          type: "success"
        }));
      });
    };
    y();
    const C = async (r) => {
      f.value || !r || await r.validate((e) => {
        e && Z(o).then(() => {
          f.value = !1, c(p.value);
        }).catch(() => {
          f.value = !1;
        });
      });
    };
    return (r, e) => {
      const n = O, u = $, _ = P, M = S, N = L, R = U, B = H, I = T;
      return g(), F("div", W, [
        s(R, {
          class: "box-card !border-none",
          shadow: "never"
        }, {
          default: d(() => [
            q((g(), E(N, {
              class: "page-form",
              model: o,
              "label-width": "150px",
              ref_key: "ruleFormRef",
              ref: p,
              rules: V
            }, {
              default: d(() => [
                i("h3", X, m(a(l)("memberNoRule")), 1),
                s(u, {
                  label: a(l)("prefix"),
                  prop: "prefix"
                }, {
                  default: d(() => [
                    s(n, {
                      modelValue: o.prefix,
                      "onUpdate:modelValue": e[0] || (e[0] = (t) => o.prefix = t),
                      modelModifiers: { trim: !0 },
                      placeholder: a(l)("prefixPlaceholder"),
                      class: "input-width",
                      clearable: "",
                      maxlength: "20",
                      onChange: e[1] || (e[1] = (t) => c(p.value))
                    }, null, 8, ["modelValue", "placeholder"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                s(u, {
                  label: a(l)("length"),
                  prop: "length"
                }, {
                  default: d(() => [
                    s(n, {
                      modelValue: o.length,
                      "onUpdate:modelValue": e[2] || (e[2] = (t) => o.length = t),
                      modelModifiers: { trim: !0 },
                      placeholder: a(l)("lengthPlaceholder"),
                      class: "input-width",
                      clearable: "",
                      onKeyup: e[3] || (e[3] = (t) => a(G)(t)),
                      onChange: e[4] || (e[4] = (t) => c(p.value)),
                      onBlur: e[5] || (e[5] = (t) => o.length = t.target.value)
                    }, null, 8, ["modelValue", "placeholder"]),
                    i("div", ee, m(a(l)("lengthTips")), 1)
                  ]),
                  _: 1
                }, 8, ["label"]),
                s(u, null, {
                  default: d(() => [
                    i("div", te, m(b.value), 1)
                  ]),
                  _: 1
                }),
                i("h3", le, m(a(l)("diyForm")), 1),
                s(u, {
                  label: a(l)("personalForm")
                }, {
                  default: d(() => [
                    s(M, {
                      modelValue: o.form_id,
                      "onUpdate:modelValue": e[6] || (e[6] = (t) => o.form_id = t),
                      placeholder: a(l)("diyFormPlaceholder"),
                      clearable: ""
                    }, {
                      default: d(() => [
                        (g(!0), F(z, null, A(h, (t) => (g(), E(_, {
                          key: t.form_id,
                          label: t.page_title,
                          value: t.form_id
                        }, null, 8, ["label", "value"]))), 128))
                      ]),
                      _: 1
                    }, 8, ["modelValue", "placeholder"]),
                    i("div", oe, [
                      i("span", {
                        class: "cursor-pointer text-primary mr-[10px]",
                        onClick: e[7] || (e[7] = (t) => y(!0))
                      }, m(a(l)("refresh")), 1),
                      i("span", {
                        class: "cursor-pointer text-primary",
                        onClick: D
                      }, m(a(l)("addDiyForm")), 1)
                    ])
                  ]),
                  _: 1
                }, 8, ["label"])
              ]),
              _: 1
            }, 8, ["model", "rules"])), [
              [I, f.value]
            ])
          ]),
          _: 1
        }),
        i("div", re, [
          i("div", ne, [
            s(B, {
              type: "primary",
              onClick: e[8] || (e[8] = (t) => C(p.value))
            }, {
              default: d(() => [
                K(m(a(l)("save")), 1)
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
  ge as default
};
