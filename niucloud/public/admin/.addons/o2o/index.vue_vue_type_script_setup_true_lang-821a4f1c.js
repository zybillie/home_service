import { ElFormItem as y, ElInput as C, ElForm as E, ElButton as F, ElDialog as w } from "element-plus/es";
import { _ as S } from "./index-a2cf87cf.js";
import { defineComponent as B, reactive as D, ref as d, openBlock as R, createBlock as $, unref as n, withCtx as o, createElementVNode as V, createVNode as t, createTextVNode as b, toDisplayString as f } from "vue";
import { t as r } from "/admin/assets/shared/admin-lang.js";
import { deepClone as j } from "/admin/assets/shared/core-shared.js";
import { getUserInfo as M, setUserInfo as P } from "/admin/assets/shared/core-shared.js";
import { u as T } from "./user-c2bc42f1.js";
const q = { class: "flex justify-end" }, Q = /* @__PURE__ */ B({
  __name: "index",
  setup(z, { expose: h }) {
    const _ = T(), l = D({}), p = d(), m = d(!0), u = d(!1), c = () => {
      M().then((i) => {
        m.value = !1;
        const e = i.data;
        l.head_img = e.head_img, l.real_name = e.real_name, l.username = e.username;
      });
    };
    c();
    const I = () => {
      u.value = !0, c();
    }, x = (i) => {
      m.value || !i || i.validate((e) => {
        if (e)
          m.value = !0, P(l).then((g) => {
            m.value = !1, u.value = !1;
            let s = j(_.userInfo);
            s.head_img = l.head_img, _.setUserInfo(s);
          }).catch(() => {
            m.value = !1;
          });
        else
          return !1;
      });
    };
    return h({
      open: I
    }), (i, e) => {
      const g = S, s = y, U = C, N = E, v = F, k = w;
      return R(), $(k, {
        modelValue: u.value,
        "onUpdate:modelValue": e[4] || (e[4] = (a) => u.value = a),
        title: n(r)("accountSettings"),
        width: "500"
      }, {
        footer: o(() => [
          V("div", q, [
            t(v, {
              type: "primary",
              onClick: e[2] || (e[2] = (a) => x(p.value)),
              loading: m.value
            }, {
              default: o(() => [
                b(f(n(r)("save")), 1)
              ]),
              _: 1
            }, 8, ["loading"]),
            t(v, {
              onClick: e[3] || (e[3] = (a) => u.value = !1)
            }, {
              default: o(() => [
                b(f(n(r)("cancel")), 1)
              ]),
              _: 1
            })
          ])
        ]),
        default: o(() => [
          t(N, {
            model: l,
            "label-width": "90px",
            ref_key: "formRef",
            ref: p,
            class: "page-form"
          }, {
            default: o(() => [
              t(s, {
                label: n(r)("headImg")
              }, {
                default: o(() => [
                  t(g, {
                    modelValue: l.head_img,
                    "onUpdate:modelValue": e[0] || (e[0] = (a) => l.head_img = a),
                    limit: 1,
                    imageFit: "cover"
                  }, null, 8, ["modelValue"])
                ]),
                _: 1
              }, 8, ["label"]),
              t(s, {
                label: n(r)("userName")
              }, {
                default: o(() => [
                  V("span", null, f(l.username), 1)
                ]),
                _: 1
              }, 8, ["label"]),
              t(s, {
                label: n(r)("realName")
              }, {
                default: o(() => [
                  t(U, {
                    modelValue: l.real_name,
                    "onUpdate:modelValue": e[1] || (e[1] = (a) => l.real_name = a),
                    modelModifiers: { trim: !0 },
                    placeholder: n(r)("realNamePlaceholder"),
                    clearable: "",
                    class: "input-width"
                  }, null, 8, ["modelValue", "placeholder"])
                ]),
                _: 1
              }, 8, ["label"])
            ]),
            _: 1
          }, 8, ["model"])
        ]),
        _: 1
      }, 8, ["modelValue", "title"]);
    };
  }
});
export {
  Q as _
};
