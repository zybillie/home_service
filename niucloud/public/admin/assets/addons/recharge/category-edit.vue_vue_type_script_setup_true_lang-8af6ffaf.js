import { ElInput as I, ElFormItem as P, ElOption as R, ElSelect as j, ElForm as G, ElButton as L, ElDialog as M, ElLoadingDirective as S } from "element-plus/es";
import T from "./index-99eb7b66.js";
import { defineComponent as $, ref as p, reactive as q, computed as K, openBlock as f, createBlock as _, unref as a, withCtx as i, createElementVNode as z, createVNode as n, createTextVNode as V, toDisplayString as w, withDirectives as A, createElementBlock as H, Fragment as J, renderList as Q } from "vue";
import { t as l } from "/admin/assets/shared/admin-lang.js";
import { e as W, a as X, b as Y, c as Z } from "./category-53567ab2.js";
import { filterNumber as ee } from "/admin/assets/shared/core-shared.js";
const te = { class: "dialog-footer" }, ue = /* @__PURE__ */ $({
  __name: "category-edit",
  emits: ["complete"],
  setup(oe, { expose: C, emit: E }) {
    const u = p(!1), d = p(!1), y = {
      category_id: 0,
      category_name: "",
      image: "",
      sort: 0,
      pid: 0
    }, t = q({ ...y }), v = p(), D = K(() => ({
      category_name: [
        { required: !0, message: l("categoryNamePlaceholder"), trigger: "blur" }
      ]
    })), x = E, N = async (s) => {
      if (d.value || !s)
        return;
      const e = t.category_id > 0 ? W : X;
      await s.validate(async (r) => {
        r && (d.value = !0, e(t).then((g) => {
          d.value = !1, u.value = !1, x("complete");
        }).catch(() => {
          d.value = !1;
        }));
      });
    }, m = p([]);
    return C({
      showDialog: u,
      setFormData: async (s = null) => {
        if (Object.assign(t, y), m.value = await (await Y({ type: 1 })).data, d.value = !0, s) {
          const e = await (await Z(s.category_id)).data;
          if (e && Object.keys(t).forEach((r) => {
            e[r] != null && (t[r] = e[r]);
          }), t.category_id > 0)
            for (let r in m.value)
              t.category_id == m.value[r].category_id && m.value.splice(r, 1);
        }
        d.value = !1;
      }
    }), (s, e) => {
      const r = I, c = P, g = R, k = j, F = T, h = G, b = L, O = M, U = S;
      return f(), _(O, {
        modelValue: u.value,
        "onUpdate:modelValue": e[7] || (e[7] = (o) => u.value = o),
        title: t.category_id ? a(l)("updateO2oGoodsCategory") : a(l)("addO2oGoodsCategory"),
        width: "500px",
        "destroy-on-close": !0
      }, {
        footer: i(() => [
          z("span", te, [
            n(b, {
              onClick: e[5] || (e[5] = (o) => u.value = !1)
            }, {
              default: i(() => [
                V(w(a(l)("cancel")), 1)
              ]),
              _: 1
            }),
            n(b, {
              type: "primary",
              loading: d.value,
              onClick: e[6] || (e[6] = (o) => N(v.value))
            }, {
              default: i(() => [
                V(w(a(l)("confirm")), 1)
              ]),
              _: 1
            }, 8, ["loading"])
          ])
        ]),
        default: i(() => [
          A((f(), _(h, {
            model: t,
            "label-width": "90px",
            ref_key: "formRef",
            ref: v,
            rules: D.value,
            class: "page-form"
          }, {
            default: i(() => [
              n(c, {
                label: a(l)("categoryName"),
                prop: "category_name"
              }, {
                default: i(() => [
                  n(r, {
                    modelValue: t.category_name,
                    "onUpdate:modelValue": e[0] || (e[0] = (o) => t.category_name = o),
                    modelModifiers: { trim: !0 },
                    clearable: "",
                    placeholder: a(l)("categoryNamePlaceholder"),
                    class: "input-width"
                  }, null, 8, ["modelValue", "placeholder"])
                ]),
                _: 1
              }, 8, ["label"]),
              n(c, {
                label: a(l)("upCategory")
              }, {
                default: i(() => [
                  n(k, {
                    modelValue: t.pid,
                    "onUpdate:modelValue": e[1] || (e[1] = (o) => t.pid = o),
                    class: "input-width"
                  }, {
                    default: i(() => [
                      n(g, {
                        value: 0,
                        label: a(l)("categoryTips")
                      }, null, 8, ["label"]),
                      (f(!0), H(J, null, Q(m.value, (o, B) => (f(), _(g, {
                        key: B,
                        label: o.category_name,
                        value: o.category_id
                      }, null, 8, ["label", "value"]))), 128))
                    ]),
                    _: 1
                  }, 8, ["modelValue"])
                ]),
                _: 1
              }, 8, ["label"]),
              n(c, {
                label: a(l)("image")
              }, {
                default: i(() => [
                  n(F, {
                    modelValue: t.image,
                    "onUpdate:modelValue": e[2] || (e[2] = (o) => t.image = o)
                  }, null, 8, ["modelValue"])
                ]),
                _: 1
              }, 8, ["label"]),
              n(c, {
                label: a(l)("sort"),
                prop: "sort"
              }, {
                default: i(() => [
                  n(r, {
                    modelValue: t.sort,
                    "onUpdate:modelValue": e[3] || (e[3] = (o) => t.sort = o),
                    modelModifiers: { trim: !0 },
                    clearable: "",
                    placeholder: a(l)("sortPlaceholder"),
                    class: "input-width",
                    onKeyup: e[4] || (e[4] = (o) => a(ee)(o)),
                    maxlength: "8"
                  }, null, 8, ["modelValue", "placeholder"])
                ]),
                _: 1
              }, 8, ["label"])
            ]),
            _: 1
          }, 8, ["model", "rules"])), [
            [U, d.value]
          ])
        ]),
        _: 1
      }, 8, ["modelValue", "title"]);
    };
  }
});
export {
  ue as _
};
