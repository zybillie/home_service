import { ElInput as F, ElFormItem as U, ElForm as R, ElButton as S, ElDialog as $, ElLoadingDirective as B } from "element-plus/es";
import { _ as I } from "./index-677a7bbf.js";
import { defineComponent as N, ref as _, reactive as L, computed as O, openBlock as h, createBlock as V, unref as o, isRef as w, withCtx as i, createElementVNode as T, createVNode as s, createTextVNode as j, toDisplayString as P, withDirectives as z } from "vue";
import { t as a } from "/admin/assets/shared/admin-lang.js";
import p from "/admin/assets/shared/core-shared.js";
function ee(r) {
  return p.get("tk_business/projectcat", { params: r });
}
function A(r) {
  return p.get(`tk_business/projectcat/${r}`);
}
function G(r) {
  return p.post("tk_business/projectcat", r, { showErrorMessage: !0, showSuccessMessage: !0 });
}
function H(r) {
  return p.put(`tk_business/projectcat/${r.cat_id}`, r, { showErrorMessage: !0, showSuccessMessage: !0 });
}
function te(r) {
  return p.delete(`tk_business/projectcat/${r}`, { showErrorMessage: !0, showSuccessMessage: !0 });
}
const J = { class: "dialog-footer" }, ae = /* @__PURE__ */ N({
  __name: "projectcat-edit",
  emits: ["complete"],
  setup(r, { expose: C, emit: E }) {
    let n = _(!1);
    const d = _(!1), g = {
      cat_id: "",
      name: "",
      desc: "",
      image: "",
      sort: ""
    }, t = L({ ...g }), b = _(), y = O(() => ({
      name: [
        { required: !0, message: a("namePlaceholder"), trigger: "blur" }
      ],
      desc: [
        { required: !0, message: a("descPlaceholder"), trigger: "blur" }
      ],
      image: [
        { required: !0, message: a("imagePlaceholder"), trigger: "blur" }
      ],
      sort: [
        { required: !0, message: a("sortPlaceholder"), trigger: "blur" }
      ]
    })), k = E, D = async (c) => {
      if (d.value || !c)
        return;
      let e = t.cat_id ? H : G;
      await c.validate(async (u) => {
        u && (d.value = !0, e(t).then((f) => {
          d.value = !1, n.value = !1, k("complete");
        }).catch((f) => {
          d.value = !1;
        }));
      });
    };
    return C({
      showDialog: n,
      setFormData: async (c = null) => {
        if (Object.assign(t, g), d.value = !0, c) {
          const e = await (await A(c.cat_id)).data;
          e && Object.keys(t).forEach((u) => {
            e[u] != null && (t[u] = e[u]);
          });
        }
        d.value = !1;
      }
    }), (c, e) => {
      const u = F, m = U, f = I, x = R, v = S, M = $, q = B;
      return h(), V(M, {
        modelValue: o(n),
        "onUpdate:modelValue": e[6] || (e[6] = (l) => w(n) ? n.value = l : n = l),
        title: t.cat_id ? o(a)("updateProjectCat") : o(a)("addProjectCat"),
        width: "50%",
        class: "diy-dialog-wrap",
        "destroy-on-close": !0
      }, {
        footer: i(() => [
          T("span", J, [
            s(v, {
              onClick: e[4] || (e[4] = (l) => w(n) ? n.value = !1 : n = !1)
            }, {
              default: i(() => [
                j(P(o(a)("cancel")), 1)
              ]),
              _: 1
            }),
            s(v, {
              type: "primary",
              loading: d.value,
              onClick: e[5] || (e[5] = (l) => D(b.value))
            }, {
              default: i(() => [
                j(P(o(a)("confirm")), 1)
              ]),
              _: 1
            }, 8, ["loading"])
          ])
        ]),
        default: i(() => [
          z((h(), V(x, {
            model: t,
            "label-width": "120px",
            ref_key: "formRef",
            ref: b,
            rules: y.value,
            class: "page-form"
          }, {
            default: i(() => [
              s(m, {
                label: o(a)("name"),
                prop: "name"
              }, {
                default: i(() => [
                  s(u, {
                    modelValue: t.name,
                    "onUpdate:modelValue": e[0] || (e[0] = (l) => t.name = l),
                    clearable: "",
                    placeholder: o(a)("namePlaceholder"),
                    class: "input-width"
                  }, null, 8, ["modelValue", "placeholder"])
                ]),
                _: 1
              }, 8, ["label"]),
              s(m, {
                label: o(a)("desc")
              }, {
                default: i(() => [
                  s(u, {
                    modelValue: t.desc,
                    "onUpdate:modelValue": e[1] || (e[1] = (l) => t.desc = l),
                    clearable: "",
                    placeholder: o(a)("descPlaceholder"),
                    class: "input-width"
                  }, null, 8, ["modelValue", "placeholder"])
                ]),
                _: 1
              }, 8, ["label"]),
              s(m, {
                label: o(a)("image")
              }, {
                default: i(() => [
                  s(f, {
                    modelValue: t.image,
                    "onUpdate:modelValue": e[2] || (e[2] = (l) => t.image = l)
                  }, null, 8, ["modelValue"])
                ]),
                _: 1
              }, 8, ["label"]),
              s(m, {
                label: o(a)("sort")
              }, {
                default: i(() => [
                  s(u, {
                    modelValue: t.sort,
                    "onUpdate:modelValue": e[3] || (e[3] = (l) => t.sort = l),
                    clearable: "",
                    placeholder: o(a)("sortPlaceholder"),
                    class: "input-width"
                  }, null, 8, ["modelValue", "placeholder"])
                ]),
                _: 1
              }, 8, ["label"])
            ]),
            _: 1
          }, 8, ["model", "rules"])), [
            [q, d.value]
          ])
        ]),
        _: 1
      }, 8, ["modelValue", "title"]);
    };
  }
});
export {
  ae as _,
  te as d,
  ee as g
};
