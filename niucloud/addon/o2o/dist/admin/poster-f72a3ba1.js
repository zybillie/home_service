import { ElButton as y, ElFormItem as C, ElForm as D, ElCard as E, ElLoadingDirective as F } from "element-plus/es";
import { defineComponent as B, ref as m, reactive as N, openBlock as _, createElementBlock as R, createVNode as r, withCtx as a, createElementVNode as l, toDisplayString as c, unref as s, withDirectives as V, createBlock as $, createTextVNode as p } from "vue";
import { t as i } from "/admin/assets/shared/admin-lang.js";
import { a as L, b as P } from "./config-1601d299.js";
import { useRouter as S } from "vue-router";
import "/admin/assets/shared/core-shared.js";
const j = { class: "main-container" }, I = { class: "text text-[14px] leading-[25px]" }, O = { class: "fixed-footer-wrap" }, T = { class: "fixed-footer" }, Q = /* @__PURE__ */ B({
  __name: "poster",
  setup(q) {
    const u = S(), o = m(!0), n = N({
      share_content: "",
      poster_bg: ""
    });
    (async () => {
      const t = await (await L()).data;
      Object.keys(n).forEach((e) => {
        t[e] != null && (n[e] = t[e]);
      }), o.value = !1;
    })();
    const d = m(), v = async (t) => {
      o.value || !t || await t.validate(async (e) => {
        e && (o.value = !0, P(n).then(() => {
          o.value = !1;
        }).catch(() => {
          o.value = !1;
        }));
      });
    }, g = (t) => {
      const e = u.resolve(`/setting/agreement/edit?key=${t}`);
      window.open(e.href, " blank");
    };
    return (t, e) => {
      const f = y, x = C, h = D, w = E, b = F;
      return _(), R("div", j, [
        r(w, {
          class: "card !border-none",
          shadow: "never"
        }, {
          default: a(() => [
            l("div", I, c(s(i)("推广规则")), 1),
            V((_(), $(h, {
              class: "page-form mt-[20px]",
              model: n,
              "label-width": "150px",
              ref_key: "formRef",
              ref: d
            }, {
              default: a(() => [
                r(x, {
                  label: s(i)("promotionSettings")
                }, {
                  default: a(() => [
                    r(f, {
                      type: "primary",
                      link: "",
                      onClick: e[0] || (e[0] = (k) => g("fenxiao_poster"))
                    }, {
                      default: a(() => [
                        p(c(s(i)("settings")), 1)
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                }, 8, ["label"])
              ]),
              _: 1
            }, 8, ["model"])), [
              [b, o.value]
            ])
          ]),
          _: 1
        }),
        l("div", O, [
          l("div", T, [
            r(f, {
              type: "primary",
              loading: o.value,
              onClick: e[1] || (e[1] = (k) => v(d.value))
            }, {
              default: a(() => [
                p(c(s(i)("save")), 1)
              ]),
              _: 1
            }, 8, ["loading"])
          ])
        ])
      ]);
    };
  }
});
export {
  Q as default
};
