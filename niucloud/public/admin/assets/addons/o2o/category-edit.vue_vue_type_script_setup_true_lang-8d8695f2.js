import { ElInput as L, ElFormItem as O, ElOption as P, ElSelect as R, ElForm as j, ElButton as G, ElDialog as S, ElLoadingDirective as T } from "element-plus/es";
import { _ as $ } from "./index-db456756.js";
import { defineComponent as q, ref as p, reactive as K, computed as M, openBlock as f, createBlock as _, unref as o, withCtx as i, createElementVNode as z, createVNode as n, createTextVNode as V, toDisplayString as w, withDirectives as A, createElementBlock as H, Fragment as J, renderList as Q } from "vue";
import { t as l } from "/admin/assets/shared/admin-lang.js";
import { n as W, o as X, d as Y, p as Z } from "./vipcard-f4bcf641.js";
import { filterNumber as ee } from "/admin/assets/shared/core-shared.js";
const te = { class: "dialog-footer" }, ue = /* @__PURE__ */ q({
  __name: "category-edit",
  emits: ["complete"],
  setup(ae, { expose: C, emit: E }) {
    const u = p(!1), d = p(!1), y = {
      category_id: 0,
      category_name: "",
      image: "",
      sort: 0,
      pid: 0
    }, t = K({ ...y }), v = p(), D = M(() => ({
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
            for (const r in m.value)
              t.category_id == m.value[r].category_id && m.value.splice(r, 1);
        }
        d.value = !1;
      }
    }), (s, e) => {
      const r = L, c = O, g = P, h = R, k = $, F = j, b = G, U = S, B = T;
      return f(), _(U, {
        modelValue: u.value,
        "onUpdate:modelValue": e[7] || (e[7] = (a) => u.value = a),
        title: t.category_id ? o(l)("updateVipcardGoodsCategory") : o(l)("addVipcardGoodsCategory"),
        width: "500px",
        "destroy-on-close": !0
      }, {
        footer: i(() => [
          z("span", te, [
            n(b, {
              onClick: e[5] || (e[5] = (a) => u.value = !1)
            }, {
              default: i(() => [
                V(w(o(l)("cancel")), 1)
              ]),
              _: 1
            }),
            n(b, {
              type: "primary",
              loading: d.value,
              onClick: e[6] || (e[6] = (a) => N(v.value))
            }, {
              default: i(() => [
                V(w(o(l)("confirm")), 1)
              ]),
              _: 1
            }, 8, ["loading"])
          ])
        ]),
        default: i(() => [
          A((f(), _(F, {
            model: t,
            "label-width": "90px",
            ref_key: "formRef",
            ref: v,
            rules: D.value,
            class: "page-form"
          }, {
            default: i(() => [
              n(c, {
                label: o(l)("categoryName"),
                prop: "category_name"
              }, {
                default: i(() => [
                  n(r, {
                    modelValue: t.category_name,
                    "onUpdate:modelValue": e[0] || (e[0] = (a) => t.category_name = a),
                    modelModifiers: { trim: !0 },
                    maxlength: "30",
                    "show-word-limit": "",
                    clearable: "",
                    placeholder: o(l)("categoryNamePlaceholder"),
                    class: "input-width"
                  }, null, 8, ["modelValue", "placeholder"])
                ]),
                _: 1
              }, 8, ["label"]),
              n(c, {
                label: o(l)("upCategory")
              }, {
                default: i(() => [
                  n(h, {
                    modelValue: t.pid,
                    "onUpdate:modelValue": e[1] || (e[1] = (a) => t.pid = a),
                    class: "input-width"
                  }, {
                    default: i(() => [
                      n(g, {
                        value: 0,
                        label: o(l)("categoryTips")
                      }, null, 8, ["label"]),
                      (f(!0), H(J, null, Q(m.value, (a, I) => (f(), _(g, {
                        key: I,
                        label: a.category_name,
                        value: a.category_id
                      }, null, 8, ["label", "value"]))), 128))
                    ]),
                    _: 1
                  }, 8, ["modelValue"])
                ]),
                _: 1
              }, 8, ["label"]),
              n(c, {
                label: o(l)("image")
              }, {
                default: i(() => [
                  n(k, {
                    modelValue: t.image,
                    "onUpdate:modelValue": e[2] || (e[2] = (a) => t.image = a)
                  }, null, 8, ["modelValue"])
                ]),
                _: 1
              }, 8, ["label"]),
              n(c, {
                label: o(l)("sort"),
                prop: "sort"
              }, {
                default: i(() => [
                  n(r, {
                    modelValue: t.sort,
                    "onUpdate:modelValue": e[3] || (e[3] = (a) => t.sort = a),
                    clearable: "",
                    placeholder: o(l)("sortPlaceholder"),
                    class: "input-width",
                    onKeyup: e[4] || (e[4] = (a) => o(ee)(a))
                  }, null, 8, ["modelValue", "placeholder"])
                ]),
                _: 1
              }, 8, ["label"])
            ]),
            _: 1
          }, 8, ["model", "rules"])), [
            [B, d.value]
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
